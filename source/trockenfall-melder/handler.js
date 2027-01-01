/* Trockenfall-Melder: schickt eine Benachrichtigung, wenn im Spiel eine Arbeit fertig ist.
   Läuft als Serverless Function auf Scaleway. Zwei Aufrufer:
   - das Spiel schickt { abo, timer, probe? } und ersetzt damit ALLE offenen Timer dieses Geräts (leere Liste = nichts mehr melden)
   - ein Zeitplan (CRON) schickt { takt: GEHEIM, name, abo, timer }, wenn ein Timer abgelaufen ist

   Es gibt keinen Speicher. Jeder offene Timer ist ein eigener CRON dieser Function, mit allem Nötigen in seinen Argumenten.
   Name: <gerät>-<zeit>-<kennung>. Nach dem Melden oder beim Absagen wird er gelöscht. */
import { createHash, timingSafeEqual } from 'node:crypto';
import webpush from 'web-push';

const MIN = 60_000;
export const GRENZEN = { timer: 8, voraus: 48 * 60 * MIN, zurueck: 3 * MIN, zuSpaet: 30 * MIN, vorlauf: 75_000, gesamt: 300, text: 200 };
// Nur echte Push-Dienste, sonst könnte man die Function beliebige Adressen aufrufen lassen
const DIENSTE = [/^fcm\.googleapis\.com$/, /(^|\.)push\.apple\.com$/, /(^|\.)push\.services\.mozilla\.com$/, /(^|\.)notify\.windows\.com$/];

export function pruefeAbo(a) {
  if (!a || typeof a.endpoint !== 'string' || a.endpoint.length > 1000) return null;
  let u; try { u = new URL(a.endpoint); } catch { return null; }
  if (u.protocol !== 'https:' || u.port || u.username || !DIENSTE.some(d => d.test(u.hostname))) return null;
  const { p256dh, auth } = a.keys || {};
  if (![p256dh, auth].every(k => typeof k === 'string' && /^[\w-]{10,200}=*$/.test(k))) return null;
  if (Buffer.from(p256dh, 'base64url').length !== 65 || Buffer.from(auth, 'base64url').length !== 16) return null;
  return { endpoint: a.endpoint, keys: { p256dh, auth } };
}
export function pruefeTimer(liste, jetzt) {
  if (!Array.isArray(liste) || liste.length > GRENZEN.timer) return null;
  const aus = [];
  for (const t of liste) {
    if (!t || !Number.isSafeInteger(t.um) || t.um < jetzt - GRENZEN.zurueck || t.um > jetzt + GRENZEN.voraus) return null;
    if (![t.id, t.titel, t.text].every(x => typeof x === 'string' && x && x.length <= GRENZEN.text) || !/^[a-z]{1,20}$/.test(t.id)) return null;
    aus.push({ id: t.id, um: t.um, titel: t.titel, text: t.text });
  }
  return aus;
}
// Das g vorn muss sein: Scaleway lehnt Namen ab, die mit einer Ziffer beginnen
export const geraet = endpoint => 'g' + createHash('sha256').update(endpoint).digest('hex').slice(0, 24);
// CRON kennt nur ganze Minuten (UTC). Aufrunden, damit die Meldung nie vor dem Spiel dran ist, und Scaleway etwas Zeit zum Anlegen lassen.
export function minute(um, jetzt) { const d = new Date(Math.ceil(Math.max(um, jetzt + GRENZEN.vorlauf) / MIN) * MIN); return `${d.getUTCMinutes()} ${d.getUTCHours()} ${d.getUTCDate()} ${d.getUTCMonth() + 1} *`; }

/* ---------- Zeitpläne bei Scaleway ---------- */
export function zeitplaene({ region, funktion, schluessel }) {
  const ruf = async (method, pfad, body, ok = []) => {
    const r = await fetch(`https://api.scaleway.com/functions/v1beta1/regions/${region}/crons${pfad}`, { method, headers: { 'X-Auth-Token': schluessel, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(8000) });
    if (!r.ok && !ok.includes(r.status)) throw new Error(`Zeitplan ${method} ${r.status}`);
    return r.ok ? r.json().catch(() => ({})) : {};
  };
  return {
    async liste() {
      const aus = [];
      for (let seite = 1; seite < 20; seite++) { const d = await ruf('GET', `?function_id=${funktion}&page_size=100&page=${seite}`); aus.push(...d.crons); if (!d.crons.length || aus.length >= d.total_count) break; }
      return aus.filter(c => c.status !== 'deleting').map(c => ({ id: c.id, name: c.name }));
    },
    neu: (name, schedule, args) => ruf('POST', '', { function_id: funktion, name, schedule, args }),
    loesch: id => ruf('DELETE', '/' + id, undefined, [404]),
  };
}

/* ---------- Ablauf, ohne feste Abhängigkeiten, damit er sich prüfen lässt ---------- */
export function melder({ plan, sende, jetzt = Date.now, warte = ms => new Promise(r => setTimeout(r, ms)), takt }) {
  const nachricht = t => JSON.stringify({ id: t.id, titel: t.titel, text: t.text });
  async function setze(d) {
    const abo = pruefeAbo(d.abo), timer = pruefeTimer(d.timer, jetzt());
    if (!abo || !timer) return [400, 'Ungültige Angaben'];
    const g = geraet(abo.endpoint), alle = await plan.liste(), da = alle.filter(c => c.name.startsWith(g + '-'));
    const soll = new Map(timer.map(t => [`${g}-${t.um}-${t.id}`, t]));
    await Promise.all(da.filter(c => !soll.has(c.name)).map(c => plan.loesch(c.id)));
    // Vergangene werden nicht neu angelegt, sonst käme die Meldung doppelt
    const neu = [...soll].filter(([name, t]) => t.um > jetzt() && !da.some(c => c.name === name));
    if (neu.length && alle.length + neu.length > GRENZEN.gesamt) return [503, 'Gerade zu viele Timer'];
    await Promise.all(neu.map(([name, t]) => plan.neu(name, minute(t.um, jetzt()), { takt, name, abo, timer: t })));
    if (d.probe) { const s = await sende(abo, nachricht({ id: 'probe', titel: 'Trockenfall', text: 'Es klappt. Ab jetzt bekommst du hier Bescheid.' }), 60); if (s >= 300) return [502, 'Der Push-Dienst hat abgelehnt']; }
    return [200, 'ok'];
  }
  async function laeute({ name, abo, timer }) {
    // Erst nachsehen, ob es den Zeitplan noch gibt: Er kann gerade abgesagt oder schon gemeldet worden sein
    const c = (await plan.liste()).find(c => c.name === name);
    if (!c) return [200, 'abgesagt'];
    let s = 0;
    if (jetzt() - timer.um < GRENZEN.zuSpaet) for (const pause of [0, 2000, 6000]) { if (pause) await warte(pause); s = await sende(abo, nachricht(timer), 6 * 3600); if (s !== 429 && s < 500) break; }
    await plan.loesch(c.id);      // sonst käme er nächstes Jahr wieder
    return [200, 'gemeldet: ' + s];
  }
  const gleich = (a, b) => typeof a === 'string' && !!b && a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
  return async d => !d || typeof d !== 'object' ? [400, 'Ungültige Angaben'] : d.takt !== undefined ? (gleich(d.takt, takt) ? laeute(d) : [403, 'Nein']) : setze(d);
}

/* ---------- Anschluss an Scaleway ---------- */
let dienst;
function bau() {
  const e = process.env;
  const vapidDetails = { subject: e.SEITE, publicKey: e.VAPID_OEFFENTLICH, privateKey: e.VAPID_PRIVAT };
  const sende = async (abo, text, TTL) => {
    try { return (await webpush.sendNotification(abo, text, { vapidDetails, TTL, urgency: 'high', timeout: 8000 })).statusCode; }
    catch (f) { console.error('Push:', f.statusCode || f.message); return f.statusCode || 599; }
  };
  return melder({ plan: zeitplaene({ region: e.REGION, funktion: e.FUNKTION, schluessel: e.PLAN_SCHLUESSEL }), sende, takt: e.TAKT });
}
export async function handle(event) {
  const headers = { 'Access-Control-Allow-Origin': new URL(process.env.SEITE).origin, 'Access-Control-Allow-Headers': 'Content-Type', 'Content-Type': 'text/plain; charset=utf-8' };
  const gib = (statusCode, body) => ({ statusCode, headers, body });
  if (event.httpMethod === 'OPTIONS') return gib(204, '');
  if (event.httpMethod !== 'POST') return gib(405, 'Nur POST');
  let d = event.body;
  try {
    if (typeof d === 'string') { if (event.isBase64Encoded) d = Buffer.from(d, 'base64').toString(); if (d.length > 8000) return gib(413, 'Zu groß'); d = JSON.parse(d); }
  } catch { return gib(400, 'Ungültige Angaben'); }
  try { dienst ??= bau(); return gib(...await dienst(d)); }
  catch (f) { console.error(f.message); return gib(500, 'Fehler: ' + f.message); }
}
