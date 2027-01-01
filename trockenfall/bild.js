/* Ortsbilder. Mit Datei: Gemälde aus kunst/. Ohne Datei: Platzhalter, der beschreibt, was dort zu sehen sein soll.
   Neues Bild: Datei nach kunst/ legen und hier "datei" eintragen. "mitte" ist der Bildausschnitt. */
const BILDER = {
  schlick: { datei: 'stadt.webp', mitte: '50% 28%', werk: 'El Greco: Ansicht von Toledo', text: 'Ein ausgetrockneter See im Morgennebel. In der Ferne eine Stadt auf einem Felsen.' },
  ufer: { datei: 'ufer.webp', mitte: '50% 35%', werk: 'Landschaft (Commons: SM 870)', text: 'Das alte Ufer. Boote liegen auf dem Trockenen, dahinter stehen Werkstätten.' },
  unterfisch: { datei: 'dorf.webp', mitte: '50% 60%', werk: 'Jacob van Ruisdael: Dorf am Waldrand', text: 'Ein Dorf aus Holzhütten und umgedrehten Booten. Rauch steigt auf.' },
  tor: { text: 'Ein mächtiges Stadttor aus hellem Stein. Davor eine Schlange von Menschen und eine Wache.' },
  gerberei: { innen: 1, text: 'Eine Gerberei. Tierhäute hängen an Stangen über Gruben mit brauner Brühe.' },
  siedehaus: { datei: 'siedehaus.webp', mitte: '25% 55%', werk: 'David Teniers: Der Alchemist', innen: 1, text: 'Ein dunkler Raum. In der Mitte ein riesiger Kessel über dem Feuer.' },
  schmiede: { datei: 'schmiede.webp', mitte: '50% 62%', werk: 'Joseph Wright of Derby: Eine Eisenschmiede', innen: 1, text: 'Eine Schmiede. Glühendes Eisen auf dem Amboss, Funken in der Dunkelheit.' },
  steg: { text: 'Ein alter Bootssteg, der über eine Wiese führt. Am Ende ein Übungspfosten.' },
  pegel: { text: 'Ein hoher Holzturm mit eingeritzten Strichen und einem Häuschen ganz oben.' },
  wrack: { text: 'Das Wrack eines großen Schiffs im Schlamm. Die Luke steht offen.' },
  kieloben: { datei: 'schenke.webp', mitte: '50% 45%', werk: 'Adriaen Brouwer: Wirtshaus mit betrunkenen Bauern', innen: 1, text: 'Eine verrauchte Schenke in einem umgedrehten Schiff. Kerzen, Krüge, raue Gesichter.' },
  eichenhang: { text: 'Ein Hang voller Eichen, manche ohne Rinde. Auf der Lichtung raucht ein Kohlenmeiler.' },
  wolfsschlucht: { text: 'Eine enge, dunkle Schlucht zwischen Felswänden. Am Eingang liegen Knochen.' },
  binsenfeld: { text: 'Binsen bis zum Horizont, höher als ein Mensch. Dazwischen steht schwarzes Wasser.' },
  kahn: { text: 'Ein alter Fischerkahn liegt schief zwischen den Binsen. Durch den Boden wächst Gras.' },
  wasserloch: { text: 'Ein kleiner, stiller See am Morgen. Ein alter Mann sitzt auf einem Eimer am Ufer.' },
  schluck: { text: 'Ein gewaltiges schwarzes Loch im Seegrund. Am Rand stehen Winden, Seile hängen in die Tiefe.' },
  kapelle: { text: 'Eine kleine Kapelle, bis zu den Fenstern im Schlick versunken. Muscheln kleben am Dach.' },
  hoehle: { text: 'Ein Loch am Fuß eines hohen Felsens. Drinnen ist es stockdunkel. Der Boden davor ist festgetreten.' },
};
const Bild = (() => {
  const zeitArt = h => h < 5 || h >= 21 ? 'nacht' : h < 8 ? 'morgen' : h < 18 ? 'tag' : 'abend';
  const rnd = n => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); };
  const viele = (n, f) => Array.from({ length: n }, (_, i) => f(i, rnd(i + 1), rnd(i + 77), rnd(i + 191))).join('');
  function zeichne(ort, h) {
    const b = BILDER[ort] || BILDER.schlick;
    if (!b.datei) return `<div class="platz"><p>${b.text}</p></div>`;
    return `<img class="${zeitArt(h)}${b.innen ? ' innen' : ''}" src="kunst/${b.datei}" alt="${b.text}" style="object-position:${b.mitte || '50% 50%'}"><i></i>`;
  }
  function haut(x, offen) {
    const a = x.dunkel ? '#3a1d0d' : ['#8f5226', '#a5642f'][x.dick], hd = x.dick ? 18 : 7, st = hd * x.strich;
    if (!offen) return `<svg viewBox="0 0 90 60"><path d="M14 6q6 22 -6 46q20 -8 36 0q18 -8 38 0q-10 -24 -4 -46q-32 8 -64 0z" fill="${a}"/><path d="M10 5H82" stroke="#5b4330" stroke-width="4"/></svg>`;
    return `<svg viewBox="0 0 90 60"><rect x="4" y="${30 - hd}" width="82" height="${hd * 2}" rx="3" fill="${a}"/>${st ? `<rect x="4" y="${30 - st}" width="82" height="${st * 2}" fill="#efe2c4"/>` : ''}${viele(16, (i, p, q) => `<circle cx="${8 + p * 74}" cy="${30 + (q - .5) * hd * 1.7}" r=".8" fill="#2a1408" opacity=".4"/>`)}</svg>`;
  }
  return { zeichne, haut, zeitArt };
})();
