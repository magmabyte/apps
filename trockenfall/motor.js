/* Motor: liest die Inhalte (inhalt/*.js) und führt sie aus. Hier steht kein Spieltext außer Bedienhinweisen. */
const Motor = (() => {
  const SZ = {};           // alle Szenen, aus dem Textformat gelesen
  let s;                   // Spielstand
  const neu = () => ({ n: 0, v: { geld: 0, leben: 40, maxleben: 40, kraft: 100 }, t: 8 * 60, ort: 'schlick', rast: 'kieloben',
    szene: 'start', wissen: [], leute: [], auf: null, kampf: null, spiel: null, neben: {}, gesehen: {}, merk: 2 });
  let wuerfel = Math.random;   // Prüfungen setzen hier einen festen Wert ein

  /* ---------- Textformat ---------- */
  function lies(text) {
    let z = null;
    for (const roh of text.split('\n')) {
      const l = roh.trim();
      if (!l) continue;
      if (l.startsWith('# ')) { z = SZ[l.slice(2).trim()] = { text: [], wahl: [], eff: [], um: [] }; continue; }
      let r = l, wenn = '', art = '';
      if (/^[!>]/.test(r)) { art = r[0]; r = r.slice(1).trim(); }
      const m = r.match(/^\[([^\]]+)\]\s*/);
      if (m) { wenn = m[1]; r = r.slice(m[0].length); }
      if (art === '!') z.eff.push({ wenn, eff: r });
      else if (art === '>') {
        const [a, b = ''] = r.split('=>');
        const [ziel, eff = ''] = b.split('|');
        z.wahl.push({ wenn, text: a.trim(), ziel: ziel.trim(), eff: eff.trim() });
      } else if (r.startsWith('=>')) z.um.push({ wenn, ziel: r.slice(2).trim() });
      else {
        const p = r.match(/^([A-ZÄÖÜ]{2,}(?: [A-ZÄÖÜ]{2,})*):\s*(.*)$/);
        z.text.push(p ? { wenn, wer: p[1], text: p[2] } : { wenn, text: r });
      }
    }
  }

  /* ---------- Werte, Bedingungen, Wirkungen ---------- */
  const std = () => (s.t / 60) % 24;
  const tag = () => Math.floor(s.t / 1440) + 1;
  const hol = k => k === 'std' ? std() : k === 'tag' ? tag() : k === 'neu' ? s.neu : k === 'allein' ? !anwesend().length : k.startsWith('n.') ? nebenStand(k.slice(2)) : (s.v[k] || 0);
  const anwesend = () => (ORTE[s.ort].leute || []).filter(p => gilt(p.wenn) && std() >= p.von && std() < p.bis);
  function gilt(c) {
    if (!c) return true;
    return c.split('&').every(x => {
      x = x.trim();
      const m = x.match(/^([\wäöüß.]+)\s*(!=|>=|<=|<|>|=)\s*(\d+)$/);
      if (m) { const a = hol(m[1]), b = +m[3]; return { '!=': a !== b, '>=': a >= b, '<=': a <= b, '<': a < b, '>': a > b, '=': a === b }[m[2]]; }
      return x[0] === '!' ? !hol(x.slice(1)) : !!hol(x);
    });
  }
  /* Regel: Kein Name taucht auf, bevor man ihn gelesen oder gehört hat.
     Jeder gezeigte Text wird nach Namen durchsucht. w.nele = Name bekannt, da.pegel = war schon dort. */
  const NAMEN = {};
  for (const [k, p] of Object.entries(PERSONEN)) NAMEN[k.toLowerCase()] = p[0].split(' ')[0];
  for (const o of ORTSNAMEN) NAMEN[o.toLowerCase()] = o;
  for (const k in NAMEN) NAMEN[k] = new RegExp('\\b' + NAMEN[k] + 's?\\b');
  const NEUE_NAMEN = ['hedde', 'ohle', 'schluck', 'kapelle'];
  const lern = t => { for (const k in NAMEN) if (!s.v['w.' + k] && NAMEN[k].test(t)) s.v['w.' + k] = 1; };
  const ruf = k => s.v['w.' + k.toLowerCase()] ? PERSONEN[k][0].split(' ')[0] : PERSONEN[k][2];
  // Spielstände von vor dieser Regel: aus den gesehenen Szenen nachtragen
  function nachtragen() {
    if (s.v.kraft == null) s.v.kraft = Math.max(20, Math.round(100 - KRAFT.stunde * ((std() + 17) % 24)));
    if (!s.neben) s.neben = {};
    if (s.merk === 1) {     // später dazugekommene Namen aus den schon gesehenen Szenen nachtragen
      s.merk = 2;
      for (const k in s.gesehen) if (SZ[k]) for (const t of SZ[k].text) if (!t.wenn) for (const n of NEUE_NAMEN) if (NAMEN[n].test(t.text)) s.v['w.' + n] = 1;
      return;
    }
    if (s.merk) return;
    s.merk = 2;
    for (const k in s.gesehen) if (SZ[k]) for (const t of SZ[k].text) lern(t.text);
    for (const k of s.leute) s.v['w.' + k.toLowerCase()] = 1;
    for (const o of ['ufer', ...(s.v.tor_gesehen ? ['unterfisch', 'tor'] : []), ...(s.v.nele_kennt ? ['pegel'] : []), ...(s.v.jette_kennt ? ['steg'] : [])]) s.v['da.' + o] = 1;
    if (s.v['da.ufer']) for (const o of ['gerberei', 'siedehaus', 'schmiede', 'unterfisch']) s.v['w.' + o] = 1;
  }
  let meld = [];
  function wirke(e) {
    if (!e) return;
    for (let x of e.split(';')) {
      x = x.trim(); if (!x) continue;
      if (x.startsWith('wissen:')) { const k = x.slice(7); if (!s.wissen.includes(k)) { s.wissen.push(k); meld.push('Tagebuch: ' + WISSEN[k].titel); } continue; }
      if (x.startsWith('rast:')) { s.rast = x.slice(5); continue; }
      if (x.startsWith('ort:')) { s.ort = x.slice(4); continue; }
      if (x.startsWith('neben:')) { s.neben[x.slice(6)] = { von: Date.now() }; continue; }
      if (x.startsWith('nebenaus:')) { delete s.neben[x.slice(9)]; continue; }
      if (x.startsWith('bis:')) { const h = +x.slice(4); let d = h * 60 - (s.t % 1440); if (d <= 0) d += 1440; zeit(d); continue; }
      // schlaf:N = bis 7 Uhr schlafen, mindestens vier Stunden. ruhe:N = bis 18 Uhr ausruhen. N ist die Kraft, die jede Stunde bringt.
      if (/^(schlaf|ruhe):/.test(x)) { const [a, n] = x.split(':'); let d = (a === 'ruhe' ? 18 : 7) * 60 - (s.t % 1440); if (d <= 0) d += 1440; if (a === 'schlaf') d = Math.max(240, d); zeit(d, 1); s.v.kraft = Math.min(100, s.v.kraft + d / 60 * n); continue; }
      const m = x.match(/^([\wäöüß.]+)\s*([+\-=])\s*(\d+)$/);
      if (!m) { s.v[x] = 1; continue; }
      const [, k, op, z] = m, n = +z;
      if (k === 'zeit' || k === 'ruhe') { zeit(n, k === 'ruhe'); continue; }
      const alt = s.v[k] || 0;
      let w = op === '+' ? alt + n : op === '-' ? alt - n : n;
      if (k === 'geld' || k.startsWith('i.')) w = Math.max(0, w);
      if (k === 'kraft') w = Math.max(0, Math.min(100, w));
      if (k === 'leben') w = Math.max(1, Math.min(s.v.maxleben, w));
      s.v[k] = w;
      const d = w - alt;
      if (!d) continue;
      if (k === 'geld') meld.push((d > 0 ? '+' : '−') + Math.abs(d) + ' ' + (Math.abs(d) === 1 ? WELT.geld1 : WELT.geld));
      else if (k.startsWith('i.')) meld.push((d > 0 ? 'Erhalten: ' : 'Weg: ') + (Math.abs(d) > 1 ? Math.abs(d) + ' × ' : '') + DINGE[k.slice(2)].name);
      else if (k.startsWith('a.')) meld.push(w >= 9 ? 'Erledigt: ' + AUFTRAEGE[k.slice(2)].titel : 'Aufgabe: ' + AUFTRAEGE[k.slice(2)].titel);
    }
  }
  /* ---------- Was nebenher läuft (echte Zeit, blockiert nichts) ---------- */
  const nebenAnteil = id => s.neben[id] ? Math.max(0, Math.min(1, (Date.now() - s.neben[id].von) / (NEBEN[id].minuten * 60000))) : 0;
  const nebenStand = id => !s.neben[id] ? 0 : nebenAnteil(id) >= 1 ? 2 : 1;      // Bedingung n.reuse: 0 = nichts, 1 = läuft, 2 = fertig

  /* ---------- Unterwegs ---------- */
  // Kürzester Weg über Orte, an denen man schon war. Der letzte Schritt darf an einen neuen Ort führen, wenn man den Weg dorthin sieht.
  function wege() {
    const d = { [s.ort]: { min: 0, eff: [], ueber: [] } }, offen = [s.ort], fertig = {};
    while (offen.length) {
      offen.sort((a, b) => d[a].min - d[b].min); const n = offen.shift(); if (fertig[n]) continue; fertig[n] = 1;
      if (n !== s.ort && !s.v['da.' + n]) continue;
      for (const p of ORTE[n].wege || []) if (gilt(p.wenn)) { const m = d[n].min + p.min; if (!d[p.ziel] || m < d[p.ziel].min) { d[p.ziel] = { min: m, eff: [...d[n].eff, p.eff], ueber: n === s.ort ? [] : [...d[n].ueber, n] }; offen.push(p.ziel); } }
    }
    return d;
  }
  function reise(ziel, min, eff) {
    s.v['da.' + s.ort] = 1; for (const x of eff) wirke(x);
    const nacht = std() >= 21 || std() < 5; zeit(min); s.ort = ziel;
    if (min >= 8 && s.v.haut_getan && tag() >= 2 && !s.v.heute_weg && !nacht && s.v.kraft > 5 && wuerfel() < .3) {
      const m = UNTERWEGS.filter(u => (!u.ziel || u.ziel.includes(ziel)) && gilt(u.wenn));
      if (m.length) { s.v.heute_weg = 1; s.szene = null; return geh(m[Math.floor(wuerfel() * m.length)].szene); }
    }
    geh('@');
  }
  // Wach sein kostet Kraft. Wer ruht (ruhe+N, ruhe:Uhrzeit), verliert keine.
  function zeit(min, ruht) {
    const a = tag(); s.t += min;
    if (!ruht) s.v.kraft = Math.max(0, s.v.kraft - min / 60 * KRAFT.stunde);
    if (tag() !== a) for (const k in s.v) if (k.startsWith('heute_')) delete s.v[k];
    s.v.leben = Math.min(s.v.maxleben, s.v.leben + Math.floor(min / 60));
  }
  const fuell = t => t.replace(/\{(\w+)\}/g, (_, k) => k === 'anrede' ? WELT.anrede(hol) : WELT[k] ?? _);

  /* ---------- Ablauf ---------- */
  let block = null;
  function geh(ziel, zusatz) {
    if (!ziel || ziel === '@') return zeigOrt(zusatz);
    if (ziel[0] === '@') { s.ort = ziel.slice(1); return zeigOrt(zusatz); }
    const [a, b] = ziel.split(':');
    if (a === 'kampf') return kampfStart(b);
    if (a === 'spiel') return SPIELE[b].start(api);
    if (a === 'aufgabe') return aufgabeStart(b);
    const z = SZ[ziel];
    if (!z) throw new Error('Szene fehlt: ' + ziel);
    for (const u of z.um) if (gilt(u.wenn)) return geh(u.ziel, zusatz);
    s.neu = s.szene ? 0 : 1;   // Bedingung „neu“: Gespräch beginnt gerade, kein Rücksprung aus einer Nachfrage
    s.szene = ziel; s.kampf = null; s.spiel = null;
    // Texte vor den Wirkungen auswählen, damit Bedingungen den Stand beim Betreten meinen
    let texte = z.text.filter(t => gilt(t.wenn));
    for (const e of z.eff) if (gilt(e.wenn)) wirke(e.eff);
    s.gesehen[ziel] = 1; s.texte = texte = benenne(texte);
    zeig(texte, z.wahl.filter(w => gilt(w.wenn)).map(w => ({ text: w.text, tu: () => { wirke(w.eff); geh(w.ziel); } })), zusatz);
  }
  // Wer spricht, heißt so, wie man ihn in diesem Moment kennt
  const benenne = texte => texte.map(t => { lern(t.text); return t.wer && PERSONEN[t.wer] ? { ...t, als: ruf(t.wer) } : t; });
  const erster = x => typeof x === 'string' ? x : x.find(t => gilt(t[0]))[1];
  function zeigOrt(zusatz) {
    s.szene = null; s.kampf = null; s.spiel = null;
    if (s.auf) return zeigAufgabe();
    const o = ORTE[s.ort];
    if (s.v.kraft <= 0 && !(o.bett || []).some(gilt)) return geh('umgefallen', zusatz);
    for (const a of o.auto || []) if (gilt(a.wenn)) return geh(a.szene, zusatz);
    const texte = (o.text || []).filter(t => gilt(t[0])).slice(0, 1).map(t => ({ text: t[1] }));
    const da = anwesend();
    for (const p of da) if (p.tut) texte.push({ text: p.tut });
    for (const id in s.neben) if (nebenStand(id) === 2 && NEBEN[id].fertig && !s.neben[id].gemeldet) { s.neben[id].gemeldet = 1; texte.push({ text: NEBEN[id].fertig }); }
    if (s.v.kraft <= KRAFT.muede) texte.push({ text: s.v.kraft <= 0 ? KRAFT.am_ende : KRAFT.text });
    for (const t of texte) lern(t.text);
    lern(o.name);
    const w = [];
    for (const p of da) w.push({ text: p.wahl, tu: () => { zeit(3); geh(p.szene); } });
    for (const p of o.tun || []) if (gilt(p.wenn)) w.push({ text: p.text, tu: () => { wirke(p.eff); geh(p.ziel); } });
    for (const p of o.wege || []) if (gilt(p.wenn)) w.push({ text: erster(p.text), weg: p.min, tu: () => reise(p.ziel, p.min, [p.eff]) });
    zeig(texte, w, { ...zusatz, ziel: ZIELE.find(z => gilt(z[0]))[1] });
  }
  function zeig(texte, wahl, zusatz) {
    for (const t of texte) if (t.wer && PERSONEN[t.wer] && !s.leute.includes(t.wer)) s.leute.push(t.wer);
    block = { texte: texte.map(t => ({ ...t, text: fuell(t.text) })), wahl: wahl.map(w => ({ ...w, text: fuell(w.text) })), zusatz, meld };
    meld = []; sichere(); Ansicht.zeichne(block);
  }
  function waehle(i) { const w = block && block.wahl[i]; if (!w) return; block = null; w.tu(); }

  /* ---------- Kampf: lesen, dann handeln ---------- */
  // Jede Absicht des Gegners hat eine richtige, eine halbe und zwei falsche Antworten.
  const REGEL = {
    schwinger: { ausweichen: 2, decken: 1, schlagen: 0, abstand: 1 },
    stoss:     { decken: 2, ausweichen: 1, schlagen: 0, abstand: 1 },
    sturm:     { ausweichen: 2, decken: 0, schlagen: 0, abstand: 0 },
    luft:      { schlagen: 3, ausweichen: 1, decken: 1, abstand: 1 },
  };
  const HAND = [['schlagen', 'Zuschlagen'], ['ausweichen', 'Zur Seite gehen'], ['decken', 'Arme hoch und blocken'], ['abstand', 'Abstand halten']];
  const muede = () => s.v.kraft <= KRAFT.muede;
  function kampfStart(id) {
    const g = GEGNER[id];
    s.szene = null; s.kampf = { id, l: g.leben, zug: 0, puste: muede() ? 1 : 3, letzt: '' };
    kampfZug([{ text: g.anfang }, ...(muede() ? [{ text: KRAFT.kampf }] : [])]);
  }
  function kampfZug(vor) {
    const k = s.kampf, g = GEGNER[k.id];
    if (!k.absicht) {
      const m = g.muster.filter(x => x !== k.letzt || Math.random() < .3);
      k.absicht = m[Math.floor(Math.random() * m.length)];
      // Wer nichts gelernt hat, sieht oft nur, DASS etwas kommt.
      k.klar = Math.random() < [.25, .55, .8, 1][Math.min(3, hol(g.koennen))] * (muede() ? .6 : 1);
      k.satz = Math.floor(Math.random() * 2);
    }
    const a = g.zeichen[k.absicht];
    const t = k.klar ? a.klar[k.satz % a.klar.length] : g.vage[(k.zug + k.satz) % g.vage.length];
    const w = (g.hand || HAND).map(([h, n]) => ({ text: n, tu: () => kampfTat(h) }));
    if (g.aufgeben) w.push({ text: g.aufgeben, tu: () => { s.kampf = null; geh(g.aufgegeben); } });
    zeig([...vor, { text: t, zeichen: 1 }], w, { kampf: { name: g.name, l: k.l, max: g.leben, puste: k.puste } });
  }
  function kampfTat(h) {
    const k = s.kampf, g = GEGNER[k.id], a = k.absicht, gut = REGEL[a][h], out = [];
    const T = g.zeichen[a], kr = hol(g.koennen);
    if (h === 'schlagen' || h === 'ausweichen') k.puste--; else k.puste = Math.min(4, k.puste + 1);
    const atemlos = k.puste < 0; if (atemlos) k.puste = 0;
    if (gut === 3 || (gut === 2 && !atemlos)) {
      const d = Math.round((gut === 3 ? 7 : 4) + hol('faust') * 1.5 + hol('waffe'));
      k.l -= d; out.push({ text: gut === 3 ? g.treffer[Math.min(kr, g.treffer.length - 1)] : T.richtig });
    } else if (gut) out.push({ text: atemlos ? 'Du bist außer Atem und zu langsam für einen Gegenschlag. Aber er trifft dich auch nicht.' : T.halb || 'Er trifft dich nicht, du ihn aber auch nicht.' });
    else {
      s.v.leben -= Math.max(1, g.schaden - hol('schutz')); out.push({ text: T.falsch });
      if (atemlos) out.push({ text: 'Du bist außer Atem. Mit Blocken oder Abstand erholst du dich.' });
    }
    k.zug++; k.letzt = a; k.absicht = null;
    if (k.l <= 0) { s.kampf = null; s.v.leben = Math.max(1, s.v.leben); return geh(g.sieg, { vor: out }); }
    if (s.v.leben <= 0) { s.v.leben = 1; s.kampf = null; return geh(g.niederlage, { vor: out }); }
    kampfZug(out);
  }

  /* ---------- Lange Aufgaben in echter Zeit ---------- */
  function aufgabeStart(id) { s.auf = { id, von: Date.now(), ev: 0, uebrig: null }; s.szene = null; zeigAufgabe(); }
  function anteil() { const a = AUFGABEN[s.auf.id]; return Math.max(0, Math.min(1, (Date.now() - s.auf.von) / (a.minuten * 60000))); }
  function zeigAufgabe() {
    const d = AUFGABEN[s.auf.id], p = anteil(), ev = d.ereignis;
    if (ev && !s.auf.ev && p >= ev.bei) {
      if (p >= 1) { s.auf.ev = 1; wirke(ev.verpasst); }
      else { s.auf.ev = 1; s.auf.offen = 1; return zeig([{ text: ev.text }], ev.wahl.map(w => ({ text: w.text, tu: () => { s.auf.offen = 0; wirke(w.eff); s.meldung = w.folge; zeigAufgabe(); } })), { aufgabe: true }); }
    }
    if (p >= 1) { if (s.auf.offen) wirke(ev.verpasst); return aufgabeFertig(d.fertig); }
    if (s.auf.offen) { s.auf.ev = 0; return zeigAufgabe(); }
    const w = [];
    if (d.dabei) w.push({ text: d.dabei.text, tu: () => { s.auf = null; geh(d.dabei.ziel); } });
    w.push({ text: 'Arbeit abbrechen (kein Lohn)', tu: () => { s.auf = null; geh(d.abbruch); } });
    const t = [{ text: s.meldung || d.text }]; s.meldung = null;
    zeig(t, w, { aufgabe: true });
  }
  function aufgabeFertig(z) { const d = AUFGABEN[s.auf.id]; s.auf = null; if (d.eff) wirke(d.eff); geh(z); }
  function tick() {
    if (!s || !s.auf || !block || !block.zusatz || !block.zusatz.aufgabe) return;
    const d = AUFGABEN[s.auf.id], p = anteil();
    Ansicht.balken(p, d.minuten * (1 - p));
    if (s.auf.offen && p < 1) return;   // Entscheidung liegt schon auf dem Tisch
    if (p >= 1 || (d.ereignis && !s.auf.ev && p >= d.ereignis.bei)) zeigAufgabe();
  }

  /* ---------- Speichern ---------- */
  const KEY = 'trockenfall.stand.1';
  let wolke = null, wolkeT = 0, lokalOk = true;
  function sichere() {
    s.n++; s.wann = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { lokalOk = false; }
    if (wolke) { clearTimeout(wolkeT); wolkeT = setTimeout(schreibWolke, 1500); }
    Melder.abgleich();
  }
  let schreibt = false, nochmal = false;
  async function schreibWolke() {
    if (!wolke) return;
    if (schreibt) { nochmal = true; return; }
    schreibt = true;
    try { await wolke.set({ stand: JSON.stringify(s), n: s.n, wann: s.wann }); Ansicht.speicher('Gesichert, auch außerhalb dieses Geräts.'); }
    catch { Ansicht.speicher(lokalOk ? 'Gesichert auf diesem Gerät.' : 'Achtung: Speichern klappt gerade nicht.'); }
    schreibt = false; if (nochmal) { nochmal = false; schreibWolke(); }
  }
  async function verbinde() {
    try {
      if (!window.claude || !claude.use) return;
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
      const id = db && user && await user.id();
      if (!id) return;
      const doc = db.doc('data/users/' + id + '/stand'), snap = await doc.get();
      if (!snap.exists && snap.metadata && snap.metadata.fromCache) return;
      const d = snap.exists ? snap.data() : null;
      wolke = doc;
      if (d && d.n > s.n) {
        const f = JSON.parse(d.stand);
        if (s.n <= 2) { s = f; weiter(); }                    // hier noch nichts gespielt
        else { wolke = null; Ansicht.frage('Es gibt einen neueren Spielstand von einem anderen Gerät.', 'Den neueren nehmen', () => { s = f; wolke = doc; weiter(); }, 'Hier weiterspielen', () => { s.n = d.n + 1; wolke = doc; sichere(); }); }
      } else schreibWolke();
    } catch { /* ohne Wolke geht es auch */ }
  }
  function weiter() {
    nachtragen();
    if (s.auf) return zeigAufgabe();
    if (s.kampf) return kampfZug([]);
    if (s.spiel) return SPIELE[s.spiel.id].zeig(api);
    if (s.szene && SZ[s.szene]) {           // Szene ohne ihre Wirkungen noch einmal zeigen
      const z = SZ[s.szene];
      return zeig(s.texte || z.text.filter(t => gilt(t.wenn)), z.wahl.filter(w => gilt(w.wenn)).map(w => ({ text: w.text, tu: () => { wirke(w.eff); geh(w.ziel); } })));
    }
    zeigOrt();
  }
  function start() {
    for (const t of SZENEN) lies(t);
    let r = null; try { r = JSON.parse(localStorage.getItem(KEY)); } catch { }
    if (r && r.v) { s = r; weiter(); } else { s = neu(); geh('start'); }
    setInterval(tick, 1000);
    document.addEventListener('visibilitychange', () => { if (document.hidden) { if (wolke) schreibWolke(); } else tick(); });
    verbinde();
  }
  const api = { get s() { return s; }, ruf, wege, reise, nebenAnteil, nebenStand, wuerfel: () => wuerfel(), frei: () => !s.szene && !s.kampf && !s.spiel && !s.auf, NAMEN, hol, gilt, wirke, zeig, geh, waehle, std, tag, fuell, start, SZ, lies,
    get block() { return block; }, neuStart() { const n = s.n; s = neu(); s.n = n; geh('start'); },
    code: () => btoa(unescape(encodeURIComponent(JSON.stringify(s)))),
    ausCode(c) { const x = JSON.parse(decodeURIComponent(escape(atob(c.trim())))); if (!x.v || !x.t) throw 0; x.n = Math.max(x.n, s.n) + 1; s = x; weiter(); },
    test: { neu: () => { s = neu(); meld = []; geh('start'); }, setze: f => f(s), wuerfel: f => { wuerfel = f || Math.random; }, neben: (id, anteil = 1) => { if (s.neben[id]) s.neben[id].von = Date.now() - anteil * NEBEN[id].minuten * 60000; }, vorspulen: () => { if (s.auf) { s.auf.von -= 1e9; zeigAufgabe(); } } } };
  return api;
})();
