/* Ansicht: zeichnet, was der Motor vorgibt. */
const Ansicht = (() => {
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  let gemalt = '', seite = 'spiel', speicherText = 'Gesichert auf diesem Gerät.', letzte = '';
  const uhr = h => (h < 5 ? 'Nacht' : h < 9 ? 'Früher Morgen' : h < 12 ? 'Vormittag' : h < 14 ? 'Mittag' : h < 17 ? 'Nachmittag' : h < 21 ? 'Abend' : 'Nacht');
  function kopf() {
    const s = Motor.s, o = ORTE[s.ort], h = Motor.std(), k = s.ort + Bild.zeitArt(h) + (h >= 19.5);
    if (k !== gemalt) { $('maler').innerHTML = Bild.zeichne(o.bild, h); gemalt = k; }
    $('ortname').textContent = o.name; $('uhr').textContent = 'Tag ' + Motor.tag() + ', ' + uhr(h) + ', ' + Math.floor(h) + ':' + String(Math.floor(s.t % 60)).padStart(2, '0') + ' Uhr';
    const kr = s.v.kraft, st = Math.floor(kr / KRAFT.stunde + 1e-6); $('kraftb').firstElementChild.style.width = kr + '%'; $('kraftb').classList.toggle('knapp', kr <= KRAFT.muede);
    $('kraftt').textContent = st >= 1 ? 'Kraft für ' + st + ' Std.' : 'Sehr müde'; $('kraftb').setAttribute('aria-label', 'Kraft ' + Math.round(kr) + ' von 100');
    const l = Math.max(0, s.v.leben); $('lebenb').firstElementChild.style.width = l / s.v.maxleben * 100 + '%';
    $('lebenb').setAttribute('aria-label', 'Leben ' + l + ' von ' + s.v.maxleben); $('lebent').textContent = 'Leben ' + l;
    $('geld').textContent = s.v.geld + ' ' + (s.v.geld === 1 ? WELT.geld1 : WELT.geld);
  }
  function absatz(t, neu) {
    const p = el('p', (t.wer ? 'rede' : '') + (t.zeichen ? ' zeichen' : ''));
    if (t.wer) p.append(el('b', '', (t.als || (PERSONEN[t.wer] ? Motor.ruf(t.wer) : t.wer)) + ':'));
    p.append(t.text); return p;
  }
  const leiste = (links, rechts, anteil) => { const b = el('div', 'brett'), z = el('div'); z.append(el('span', '', links), el('span', '', rechts)); const w = el('span', 'balken'), i = el('i'); i.style.width = anteil * 100 + '%'; w.append(i); b.append(z, w); return b; };
  function zeichne(b) {
    kopf(); const buch = $('buch'), z = b.zusatz || {};
    const d = el('div', 'szene');
    if (letzte) d.append(el('p', 'getan', letzte)); letzte = '';
    if (z.ziel) { const g = el('p', 'ziel'); g.append(el('b', '', 'Dein Ziel: '), z.ziel); d.append(g); }
    for (const t of z.vor || []) d.append(absatz(t));
    if (z.kampf) d.append(leiste(z.kampf.name, 'Deine Puste: ' + ['keine', 'wenig', 'mittel', 'gut', 'voll'][Math.max(0, z.kampf.puste)], z.kampf.l / z.kampf.max));
    if (z.feuer != null) d.append(leiste('Feuer', z.nacht, z.feuer / 10));
    if (z.aufgabe) { const a = AUFGABEN[Motor.s.auf.id], l = leiste(a.name, '', 0); l.id = 'lauf'; const alt = $('lauf'); if (alt) alt.removeAttribute('id'); d.append(l); }
    for (const t of b.texte) d.append(absatz(t));
    if (z.aufgabe && ['aus', 'app'].includes(Melder.stand())) d.append(meldeknopf('Benachrichtige mich, wenn es so weit ist', 'glocke'));
    if (z.karten) { const k = el('div', 'karten'); for (const x of z.karten) { const c = el('button'); c.innerHTML = Bild.haut(x.haut, x.offen); c.append(el('b', '', x.titel), x.text); c.setAttribute('aria-pressed', x.aktiv); c.onclick = x.tu; k.append(c); } d.append(k); }
    if (b.meld && b.meld.length) { const m = el('ul', 'meld'); for (const x of b.meld) m.append(el('li', '', x)); d.append(m); }
    const w = el('div', 'wahl');
    b.wahl.forEach((x, i) => { const k = el('button', x.weg != null ? 'weg' : '', x.text); if (x.weg != null) k.append(el('small', '', x.weg + ' Min. Weg')); k.onclick = () => { if (d.classList.contains('alt')) return; letzte = x.weg != null || z.feuer != null || z.kampf ? '' : x.text; Motor.waehle(i); }; w.append(k); });
    d.append(w);
    if (z.karten && buch.lastElementChild && buch.lastElementChild.querySelector('.karten')) buch.lastElementChild.remove();
    for (const c of buch.children) c.classList.add('alt');
    buch.append(d); while (buch.children.length > 12) buch.firstElementChild.remove();
    if (seite !== 'spiel') blaettern('spiel');
    const v = d.offsetTop - buch.offsetTop; buch.scrollTo({ top: Math.max(0, v - 10), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    if (z.aufgabe) { const a = AUFGABEN[Motor.s.auf.id], p = Math.min(1, (Date.now() - Motor.s.auf.von) / a.minuten / 6e4); balken(p, a.minuten * (1 - p)); }
  }
  function balken(p, rest) { const l = $('lauf'); if (!l) return; l.querySelector('i').style.width = p * 100 + '%'; l.querySelectorAll('div span')[1].textContent = rest > 1 ? 'noch ' + Math.ceil(rest) + ' Min. in echt' : 'gleich fertig'; }
  function eintrag(titel, text, art) { const e = el('div', 'eintrag'); if (art) e.append(el('span', 'art a-' + art, ARTEN[art][0])); e.append(el('b', '', titel), el('p', '', Motor.fuell(text))); return e; }
  function link(q) { const a = el('a', '', 'Quelle: ' + q[0]); a.href = q[1]; a.target = '_blank'; a.rel = 'noopener'; return a; }
  /* ---------- Karte ---------- */
  const NS = 'http://www.w3.org/2000/svg', svg = (n, at, ...k) => { const e = document.createElementNS(NS, n); for (const x in at) e.setAttribute(x, at[x]); e.append(...k); return e; };
  // Kleine Federzeichnungen um 0/0. t = Linie, f = Fläche
  let ziel = null;
  function karte(b) {
    const s = Motor.s, frei = Motor.frei(), weg = Motor.wege(), stufe = {};
    for (const o in KARTE) stufe[o] = o === s.ort || s.v['da.' + o] ? 3 : weg[o] ? 2 : KARTE[o].ahnung && Motor.gilt(KARTE[o].ahnung[0]) ? 1 : 0;
    const name = o => stufe[o] === 3 ? ORTE[o].name.replace('Am Großen', 'Großer').replace(/^Am |^Dorf |^Stadttor von /, '') : KARTE[o].vorher;
    const L = KARTENBILD.lage, bild = svg('svg', { id: 'karte', viewBox: '0 20 360 500', role: 'group', 'aria-label': 'Karte der Gegend' });
    const strecke = (a, c, cls) => svg('path', { class: cls, d: KARTENBILD.wege[a + ' ' + c] || KARTENBILD.wege[c + ' ' + a] || `M${L[a]}L${L[c]}` });
    // Wege zwischen Orten, die man kennt
    const paare = new Map();
    for (const a in KARTE) if (stufe[a] === 3) for (const w of ORTE[a].wege || []) if (KARTE[w.ziel] && Motor.gilt(w.wenn)) paare.set([a, w.ziel].sort().join(), [a, w.ziel]);
    // Das Kartenbild (werkzeuge/karte.py) zeigt sich nur dort, wo man war. Der Rest bleibt leeres Pergament.
    const grund = svg('g', {}); grund.innerHTML = '<defs><filter id="weich" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter><mask id="bekannt" maskUnits="userSpaceOnUse" x="0" y="20" width="360" height="500"><g filter="url(#weich)" fill="#fff" stroke="#fff"></g></mask></defs>' +
      `<path class="ufer" d="${KARTENBILD.ufer}"/>${stufe.tor > 1 || stufe.kapelle > 1 ? '' : '<text class="gross" x="180" y="110">Der See</text>'}<g class="ufer" transform="translate(30 58)"><path d="M0 20V-14M-5 -8L0 -16L5 -8M-14 6H14"/></g><image href="kunst/karte.webp" x="0" y="20" width="360" height="500" mask="url(#bekannt)"/><rect class="rand" x="1.5" y="21.5" width="357" height="497"/><rect class="rand innen" x="5" y="25" width="350" height="490"/>`;
    const auf = grund.querySelector('mask g');
    for (const o in KARTE) { const [x, y] = L[o]; if (stufe[o] === 3) for (const [dx, dy, r] of [[0, o === 'tor' ? -16 : -6, o === 'tor' ? 64 : 50], [30, 8, 27], [-31, 4, 29], [6, 32, 28], [-8, -38, 27]]) auf.append(svg('circle', { cx: x + dx, cy: y + dy, r, stroke: 'none' })); else if (stufe[o] === 2) auf.append(svg('circle', { cx: x, cy: y - (o === 'tor' ? 12 : 5), r: o === 'tor' ? 48 : 27, opacity: .7, stroke: 'none' })); }
    for (const [a, c] of paare.values()) { const w = strecke(a, c, ''); w.setAttribute('fill', 'none'); w.setAttribute('stroke-width', 20); if (stufe[c] < 3) w.setAttribute('opacity', .55); auf.append(w); }
    bild.append(grund); for (const [a, c] of paare.values()) bild.append(strecke(a, c, 'pfad unten'), strecke(a, c, 'pfad'));
    const wohin = el('div'); wohin.id = 'wohin';
    const um = x => Math.floor(x % 1440 / 60) + ':' + String(Math.floor(x % 60)).padStart(2, '0') + ' Uhr';
    const zeigZiel = () => {
      bild.querySelectorAll('.ort').forEach(g => g.classList.toggle('gewaehlt', g.dataset.ort === ziel)); bild.querySelectorAll('.reise').forEach(x => x.remove()); wohin.textContent = '';
      if (!ziel) { wohin.append(el('p', '', 'Es ist ' + um(s.t) + '. ' + (frei ? 'Tippe einen Ort an.' : 'Bring erst zu Ende, was du gerade tust. Dann kannst du von hier aus losgehen.'))); return; }
      const st = stufe[ziel];
      if (st === 1) { wohin.append(el('b', '', KARTE[ziel].vorher), el('p', '', KARTE[ziel].ahnung[1] + ' Den Weg dorthin kennst du noch nicht.')); return; }
      wohin.append(el('b', '', name(ziel)));
      if (ziel === s.ort) { wohin.append(el('p', '', 'Hier bist du gerade.')); return; }
      const w = weg[ziel]; if (!w) { wohin.append(el('p', '', 'Von hier aus kommst du gerade nicht dorthin.')); return; }
      wohin.append(el('p', '', w.min + ' Minuten Weg. Es ist ' + um(s.t) + ', du kommst um ' + um(s.t + w.min) + ' an.' + (st === 2 ? ' Dort warst du noch nie.' : '')));
      let a = s.ort; for (const c of [...w.ueber, ziel]) { if (KARTE[a] && KARTE[c]) bild.insertBefore(strecke(a, c, 'reise'), bild.querySelector('.ort')); a = c; }
      const k = el('button', 'knopf', frei ? 'Hingehen' : 'Erst zu Ende bringen, was du gerade tust'); k.disabled = !frei; k.onclick = () => { const z = ziel; ziel = null; letzte = 'Unterwegs: ' + name(z); blaettern('spiel'); Motor.reise(z, w.min, w.eff); }; wohin.append(k);
    };
    for (const o in KARTE) { const p = KARTE[o], st = stufe[o]; if (!st) continue;
      const g = svg('g', { class: 'ort' + (st === 2 ? ' neu' : st === 1 ? ' ahnung' : ''), transform: `translate(${L[o]})`, tabindex: 0, role: 'button', 'aria-label': st === 1 ? 'Gehört: ' + p.vorher : name(o) + (o === s.ort ? ', hier bist du' : '') }); g.dataset.ort = o;
      g.append(svg('circle', { class: 'tipp', r: o === 'tor' ? 38 : 22, cy: o === 'tor' ? -22 : -3 }));
      const t = svg('text', { y: st === 1 ? 6 : o === 'tor' ? -57 : 19 }); t.textContent = st === 1 ? '?' : kurz(name(o)); g.append(t);
      if (o === s.ort) g.append(svg('path', { class: 'hier', d: 'M0 -14L-7 -27A8 8 0 1 1 7 -27z' }));
      g.onclick = () => { ziel = o; zeigZiel(); }; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); g.onclick(); } }; bild.append(g); }
    b.append(bild);
    const n = Object.keys(s.neben || {}); if (n.length) { b.append(el('h2', '', 'Läuft nebenher')); for (const id of n) b.append(nebenzeile(id)); }
    b.append(wohin); if (ziel && !stufe[ziel]) ziel = null; zeigZiel();
  }
  const kurz = n => n.replace('Letztes ', '').replace('Versunkene ', '').replace('Alter Fischerkahn', 'Alter Kahn').replace('Höhle unter dem Felsen', 'Höhle').replace('Dunkler ', '').replace('Schwarzes ', '').replace('Hellmaut (Tor)', 'Hellmaut');
  function nebenzeile(id) {
    const d = NEBEN[id], a = Motor.nebenAnteil(id), e = el('div', 'neben'), std = Math.floor((Date.now() - Motor.s.neben[id].von) / 36e5), rest = Math.ceil(d.minuten * (1 - a));
    e.append(el('b', '', d.name), el('p', '', d.geheim ? 'Liegt seit ' + (std < 1 ? 'weniger als einer Stunde' : std === 1 ? 'einer Stunde' : std + ' Stunden') + ' in dieser Brühe (in echt).' : a >= 1 ? 'Fertig.' : 'Noch ' + rest + ' Min. in echt.'));
    if (!d.geheim) { const w = el('span', 'balken'), i = el('i'); i.style.width = a * 100 + '%'; w.append(i); e.append(w); } return e;
  }
  /* ---------- Benachrichtigungen ---------- */
  function meldeknopf(text, cls) {
    const k = el('button', cls, text);
    k.onclick = async () => {
      if (Melder.stand() === 'app') return blaettern('mehr');      // dort steht, wie es auf dem iPhone geht
      k.disabled = true; k.textContent = 'Einen Moment …';
      try { if (await Melder.an()) { k.textContent = 'Eingeschaltet. Gleich kommt eine Probe.'; return; } k.textContent = 'Nicht erlaubt. Mehr dazu steht unter „Mehr“.'; }
      catch (f) { k.disabled = false; k.textContent = 'Hat nicht geklappt. Noch einmal versuchen (' + (f.message || f.name) + ')'; }
    };
    return k;
  }
  function melden(b) {
    const st = Melder.stand(); if (st === 'nichts') return;
    b.append(el('h2', '', 'Benachrichtigungen'), el('p', '', {
      app: 'Auf dem iPhone geht das nur, wenn das Spiel auf dem Startbildschirm liegt. Tippe in Safari auf „Teilen“, dann auf „Zum Home-Bildschirm“, und öffne das Spiel von dort. Es fängt dort von vorn an. Nimm deinen Spielstand mit dem Sicherungstext von hier unten mit.',
      fehlt: 'Dieser Browser kann keine Benachrichtigungen empfangen. Öffne das Spiel in einem anderen, zum Beispiel in Chrome oder Firefox. Deinen Spielstand nimmst du mit dem Sicherungstext von hier unten mit.',
      verboten: 'Benachrichtigungen sind für dieses Spiel gesperrt. Erlaube sie in den Einstellungen deines Geräts oder Browsers.',
      aus: 'Du bekommst Bescheid, wenn eine Arbeit fertig ist oder du gebraucht wirst, auch wenn das Spiel zu ist. Dafür merkt sich ein Server die Uhrzeit, den Text und die Adresse deines Browsers, bis die Meldung verschickt ist.',
      an: 'Eingeschaltet. Meldungen kommen bis zu einer Minute nach Ablauf.' }[st]));
    if (st === 'aus') b.append(meldeknopf('Benachrichtigungen einschalten', 'knopf'));
    if (st === 'an') { const k = el('button', 'knopf', 'Benachrichtigungen ausschalten'); k.onclick = async () => { k.disabled = true; try { await Melder.aus(); } catch { } blaettern('mehr'); }; b.append(k); }
  }
  const SEITEN = {
    karte,
    tage(b) {
      const s = Motor.s;
      b.append(el('h2', '', 'Was ansteht'));
      const auf = Object.keys(AUFTRAEGE).filter(k => s.v['a.' + k]).sort((x, y) => (s.v['a.' + x] >= 9) - (s.v['a.' + y] >= 9));
      for (const k of auf) { const n = s.v['a.' + k], e = eintrag(AUFTRAEGE[k].titel, AUFTRAEGE[k][n]); if (n >= 9) e.classList.add('fertig'); b.append(e); }
      for (const id of Object.keys(s.neben || {})) b.append(nebenzeile(id));
      b.append(el('h2', '', 'Was ich weiß'));
      if (!s.wissen.length) b.append(el('p', 'leise', 'Noch nichts.'));
      for (const k of [...s.wissen].reverse()) { const w = WISSEN[k], e = eintrag(w.titel, w.text, w.art); if (w.quelle) e.append(link(w.quelle)); if (w.quelle2) e.append(link(w.quelle2)); b.append(e); }
      b.append(el('h2', '', 'Leute'));
      for (const k of s.leute) { const kenn = s.v['w.' + k.toLowerCase()]; b.append(eintrag(kenn ? PERSONEN[k][0] : PERSONEN[k][2], kenn ? PERSONEN[k][1] : 'Den Namen kenne ich noch nicht.')); }
      b.append(el('h2', '', 'Zeichen im Tagebuch'));
      for (const k in ARTEN) b.append(eintrag('', ARTEN[k][1], k));
    },
    beutel(b) {
      const s = Motor.s; b.append(el('h2', '', 'Beutel')); let kg = 0;
      for (const k in DINGE) { if (!s.v['i.' + k]) continue; const d = DINGE[k]; kg += d.kg * s.v['i.' + k]; const e = eintrag((s.v['i.' + k] > 1 ? s.v['i.' + k] + ' × ' : '') + d.name, d.text);
        e.append(el('p', 'leise', String(d.kg).replace('.', ',') + ' kg' + (d.wert ? ', etwa ' + d.wert + ' ' + (d.wert === 1 ? WELT.geld1 : WELT.geld) + ' wert' : '')));
        if (d.iss && !s.kampf) { const c = el('button', 'knopf', 'Essen'); c.onclick = () => { s.v['i.' + k] = 0; s.v.leben = Math.min(s.v.maxleben, s.v.leben + d.iss); s.v.kraft = Math.min(100, s.v.kraft + (d.kraft || 0)); kopf(); blaettern('beutel'); }; e.append(c); }
        b.append(e); }
      b.append(el('p', 'leise', 'Zusammen ' + kg.toFixed(1).replace('.', ',') + ' kg.'));
    },
    mehr(b) {
      melden(b);
      b.append(el('h2', '', 'Zeit und Kraft'), el('p', '', 'Für die Geschichte gibt es keine Frist. Du kannst so viele Tage brauchen, wie du willst.'), el('p', '', 'Aber du kannst nicht ewig wach bleiben. Der gelbe Balken zeigt, wie viele Stunden du noch durchhältst. Schwere Arbeit macht schneller müde, Essen hilft etwas. Ist der Balken leer, schläfst du ein, wo du gerade bist, und wirst vielleicht bestohlen.'), el('p', '', 'Am besten erholst du dich nachts in einem richtigen Bett. Draußen schläfst du schlechter. Tagsüber kannst du dich an manchen Orten ausruhen, das bringt weniger.'), el('p', '', 'Manches läuft nebenher in echter Zeit weiter, auch wenn das Spiel zu ist. Du siehst es unter der Karte und im Tagebuch.'));
      b.append(el('h2', '', 'Spielstand'), el('p', '', speicherText));
      const ta = el('textarea'); ta.id = 'code'; ta.setAttribute('aria-label', 'Sicherungstext');
      const k1 = el('button', 'knopf', 'Sicherungstext erzeugen und kopieren'); k1.onclick = async () => { ta.value = Motor.code(); try { await navigator.clipboard.writeText(ta.value); k1.textContent = 'Kopiert'; } catch { ta.select(); } };
      const k2 = el('button', 'knopf', 'Spielstand aus diesem Text laden'); k2.onclick = () => { try { Motor.ausCode(ta.value); } catch { k2.textContent = 'Das ist kein gültiger Sicherungstext'; } };
      const k3 = el('button', 'knopf', 'Neu anfangen'); k3.onclick = () => { if (k3.dataset.ja) { $('buch').textContent = ''; Motor.neuStart(); } else { k3.dataset.ja = 1; k3.textContent = 'Wirklich? Der alte Stand ist dann weg. Noch einmal tippen.'; } };
      b.append(k1, ta, k2, k3, el('h2', '', 'Über dieses Spiel'), el('p', '', 'Alle Namen sind vorläufig. Was im Tagebuch „Wahr“ heißt, hat eine Quelle.'), el('p', '', 'Die Ortsbilder sind alte, gemeinfreie Gemälde von Wikimedia Commons: ' + Object.values(BILDER).filter(b => b.werk).map(b => b.werk).join('; ') + '. Wo noch ein Bild fehlt, steht eine Beschreibung.'));
    },
  };
  function blaettern(n) {
    seite = n; document.body.classList.toggle('auf-karte', n === 'karte'); for (const x of ['spiel', 'karte', 'tage', 'beutel', 'mehr']) $('n-' + x).setAttribute('aria-pressed', x === n);
    $('buch').hidden = n !== 'spiel'; const b = $('blatt'); b.hidden = n === 'spiel'; b.textContent = ''; if (SEITEN[n]) { SEITEN[n](b); b.scrollTop = 0; }
  }
  function frage(text, a, fa, b, fb) { const d = el('div', 'szene'), w = el('div', 'wahl'); d.append(el('p', 'zeichen', text)); for (const [t, f] of [[a, fa], [b, fb]]) { const k = el('button', '', t); k.onclick = () => { d.remove(); f(); }; w.append(k); } d.append(w); $('buch').prepend(d); $('buch').scrollTop = 0; }
  for (const x of ['spiel', 'karte', 'tage', 'beutel', 'mehr']) $('n-' + x).onclick = () => blaettern(x);
  return { zeichne, balken, frage, speicher: t => { speicherText = t; } };
})();
Motor.start(); Melder.start();
