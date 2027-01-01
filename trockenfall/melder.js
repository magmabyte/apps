/* Melder: Benachrichtigungen, wenn eine Arbeit fertig ist oder man gebraucht wird. Gegenstück: source/trockenfall-melder.
   Das Spiel schickt nach jedem Speichern die Liste der offenen Timer, aber nur, wenn sie sich geändert hat. */
const Melder = (() => {
  // Trägt source/trockenfall-melder/einrichten.mjs ein. Solange leer, gibt es den Knopf nicht.
  const ADRESSE = 'https://trockenfallzvuxflu8-trockenfall-melder.functions.fnc.fr-par.scw.cloud/', SCHLUESSEL = 'BKHBbkhIEsTNY1mm8minscYsk8o5n9R72i3klUo57DnwS7GgLZkLU4-41XGhGKV7PImyoGXDU0GhJUMnws0iZHk';
  const KEY = 'trockenfall.melder.1', MIN = 60000;
  const merk = { lies: () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, setz: x => { try { localStorage.setItem(KEY, JSON.stringify({ ...merk.lies(), ...x })); } catch { } } };
  const kann = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  /* nichts = kein Dienst eingetragen, fehlt = der Browser kann es nicht, app = iPhone: erst auf den Startbildschirm, verboten, aus, an */
  function stand() {
    if (!ADRESSE) return 'nichts';
    if (!kann) return iphone && !navigator.standalone ? 'app' : 'fehlt';
    if (Notification.permission === 'denied') return 'verboten';
    return merk.lies().an && Notification.permission === 'granted' ? 'an' : 'aus';
  }

  // Was noch kommt. Die Dauer geheimer Arbeiten wird nicht verraten.
  function offen(s, jetzt = Date.now()) {
    const aus = [], a = s.auf && AUFGABEN[s.auf.id];
    if (a) {
      const um = anteil => Math.round(s.auf.von + a.minuten * MIN * anteil);
      if (a.ereignis && !s.auf.ev && um(a.ereignis.bei) > jetzt) aus.push({ id: 'ereignis', um: um(a.ereignis.bei), titel: a.name, text: 'Da ist etwas los. Schau schnell nach.' });
      if (um(1) > jetzt) aus.push({ id: 'fertig', um: um(1), titel: a.name, text: 'Du bist fertig. Schau vorbei.' });
    }
    for (const id in s.neben || {}) {
      const n = NEBEN[id], um = s.neben[id].von + n.minuten * MIN;
      // Kurz nach Ablauf stehen lassen, sonst sagt das offene Spiel die Meldung ab, bevor sie kommt
      if (!n.geheim && um > jetzt - 2 * MIN) aus.push({ id, um, titel: n.name, text: n.fertig });
    }
    return aus;
  }

  let laeuft = false, nochmal = false;
  async function schick(abo, timer, probe) {
    // text/plain: einfache Anfrage ohne Vorabfrage. keepalive: geht auch noch raus, wenn man das Spiel sofort zumacht
    const r = await fetch(ADRESSE, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ abo: abo.toJSON(), timer, probe }) });
    if (!r.ok) throw new Error('Melder ' + r.status);
    merk.setz({ gesendet: abo.endpoint + JSON.stringify(timer) });
  }
  const abo = async () => (await navigator.serviceWorker.ready).pushManager.getSubscription();
  async function abgleich() {
    if (stand() !== 'an') return;
    if (laeuft) { nochmal = true; return; }
    laeuft = true;
    try {
      const a = await abo();
      if (!a) merk.setz({ an: 0 });
      else { const t = offen(Motor.s); if (merk.lies().gesendet !== a.endpoint + JSON.stringify(t)) await schick(a, t); }
    } catch { /* ohne Netz: beim nächsten Speichern oder Öffnen noch einmal */ }
    laeuft = false; if (nochmal) { nochmal = false; abgleich(); }
  }

  const bytes = b => Uint8Array.from(atob(b.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  async function an() {      // nur aus einem Tippen heraus aufrufen
    if (await Notification.requestPermission() !== 'granted') return false;
    await navigator.serviceWorker.register('sw.js');
    const pm = (await navigator.serviceWorker.ready).pushManager, a = await pm.getSubscription() || await pm.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(SCHLUESSEL) });
    await schick(a, offen(Motor.s), true);
    merk.setz({ an: 1 }); return true;
  }
  async function aus() {
    merk.setz({ an: 0, gesendet: '' });
    const a = await abo(); if (!a) return;
    try { await schick(a, []); } catch { /* die Abmeldung unten genügt */ }
    merk.setz({ gesendet: '' }); await a.unsubscribe();
  }
  function start() {
    if (stand() === 'an') navigator.serviceWorker.register('sw.js').then(abgleich, () => { });
    addEventListener('online', abgleich);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) abgleich(); });
  }
  return { stand, offen, abgleich, an, aus, start };
})();
