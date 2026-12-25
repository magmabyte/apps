// Clothes and souvenirs the player can buy. Pure data (used by people.js, the shops, the wardrobe and the save repair).
// A worn piece is 'garment.colour'; the whole outfit is written into S.look: 'player_a+camisa.rojo+gorra.azul'.
export const COLORES = {
  rojo: { en: 'red', hex: '#d83838' }, naranja: { en: 'orange', hex: '#f08030' }, amarillo: { en: 'yellow', hex: '#f4cc38' }, verde: { en: 'green', hex: '#3f9f54' }, azul: { en: 'blue', hex: '#3f74d8' }, morado: { en: 'purple', hex: '#8a58c8' }, rosa: { en: 'pink', hex: '#f284b4' }, blanco: { en: 'white', hex: '#f4f0ea' }, negro: { en: 'black', hex: '#3c364c' }, gris: { en: 'grey', hex: '#9c9aac' }, dorado: { en: 'golden', hex: '#eeb024', z: 5, x: 5 },
};
export const SLOTS = ['cabeza', 'cara', 'cuello', 'cuerpo', 'piernas', 'pies']; // the order in which they are put on
const body = (top_s, more = {}) => (L, c) => { L.top_s = top_s; L.top = c; delete L.sleeve; delete L.sm; if (L.legs === 'bare' && !L.skirt) { L.legs = 'pants'; L.bot = '#4a5a80'; } Object.assign(L, more); };
const hat = (h, hatC2) => (L, c) => { L.hat = h; L.hatC = c; if (hatC2) L.hatC2 = hatC2; L.acc = (L.acc || []).filter(a => a !== 'headphones'); };
const acc = (k, f) => (L, c) => { L.acc = [...(L.acc || []).filter(a => a !== 'glasses' && a !== 'shades' || !/glasses|shades/.test(k)), k]; f(L, c); };
const trousers = o => L => { if (/dress|robe/.test(L.top_s)) { L.top_s = 'tee'; L.sleeve = 'short'; } delete L.skirt; Object.assign(L, o); };
// art: el la los las · w: its vocabulary word · z: the towns that sell it · legs are put on after the body, so a skirt survives a new shirt
export const ROPA = {
  camiseta: { art: 'la', es: 'camiseta', en: 'T-shirt', slot: 'cuerpo', price: 120, z: [2, 4], fit: body('tee', { sleeve: 'short' }) },
  gorra: { art: 'la', es: 'gorra', en: 'cap', slot: 'cabeza', price: 140, z: [2, 5], fit: hat('cap', '#f8f0e0') },
  sombrero: { art: 'el', es: 'sombrero', en: 'hat', w: 'sombrero', slot: 'cabeza', price: 260, z: [2, 6], fit: hat('wide', '#fbf0d8') },
  flor: { art: 'la', es: 'flor', en: 'flower', w: 'flor', slot: 'cara', price: 90, z: [2, 4], fit: acc('flower', (L, c) => { L.fc = c; }) },
  cortos: { art: 'los', es: 'pantalones cortos', en: 'shorts', slot: 'piernas', price: 180, z: [2, 4], fit: (L, c) => { trousers({ legs: 'shorts', bot: c })(L); } },
  camisa: { art: 'la', es: 'camisa', en: 'shirt', w: 'camisa', slot: 'cuerpo', price: 240, z: [3, 6], fit: body('shirt') },
  gorro: { art: 'el', es: 'gorro', en: 'woolly hat', slot: 'cabeza', price: 280, z: [3], fit: hat('chullo', '#f8ecd0') },
  bufanda: { art: 'la', es: 'bufanda', en: 'scarf', w: 'bufanda', slot: 'cuello', price: 220, z: [3, 6], fit: acc('scarf', (L, c) => { L.scarfC = c; }) },
  zapatos: { art: 'los', es: 'zapatos', en: 'shoes', w: 'zapato', slot: 'pies', price: 260, z: [3, 5], fit: (L, c) => { L.shoe = c; } },
  poncho: { art: 'el', es: 'poncho', en: 'poncho', slot: 'cuerpo', price: 480, z: [3], fit: (L, c) => { body('tee')(L, '#f2e8d4'); L.a = c; L.c = '#f8ecd0'; L.ex = [...(L.ex || []), 'poncho']; } },
  vestido: { art: 'el', es: 'vestido', en: 'dress', w: 'vestido', slot: 'cuerpo', price: 520, z: [4], fit: (L, c) => { body('dress')(L, c); L.legs = 'bare'; delete L.skirt; } },
  falda: { art: 'la', es: 'falda', en: 'skirt', w: 'falda', slot: 'piernas', price: 300, z: [4, 6], fit: (L, c) => { trousers({ legs: 'bare', bot: c })(L); L.skirt = 1; } },
  gafas: { art: 'las', es: 'gafas de sol', en: 'sunglasses', slot: 'cara', price: 350, z: [4], fit: acc('shades', (L, c) => { L.shC = c; }) },
  sudadera: { art: 'la', es: 'sudadera', en: 'hoodie', slot: 'cuerpo', price: 420, z: [4, 5], fit: body('hoodie') },
  pantalones: { art: 'los', es: 'pantalones', en: 'trousers', w: 'pantalon', slot: 'piernas', price: 340, z: [5, 3], fit: (L, c) => { trousers({ legs: 'pants', bot: c })(L); } },
  chaqueta: { art: 'la', es: 'chaqueta', en: 'jacket', slot: 'cuerpo', price: 620, z: [5], fit: body('jacket', { c: '#f8f0e0' }) },
  boina: { art: 'la', es: 'boina', en: 'beret', slot: 'cabeza', price: 440, z: [5], fit: hat('beret') },
  abrigo: { art: 'el', es: 'abrigo', en: 'coat', w: 'abrigo', slot: 'cuerpo', price: 950, z: [5], fit: body('longcoat') },
  traje: { art: 'el', es: 'traje', en: 'suit', slot: 'cuerpo', price: 1200, z: [5], fit: (L, c) => { body('suit', { c: '#c83850' })(L, c); L.legs = 'pants'; delete L.skirt; L.bot = c; } },
  tunica: { art: 'la', es: 'túnica', en: 'robe', slot: 'cuerpo', price: 1100, z: [6], fit: (L, c) => { body('robe', { c: '#f8ecd0' })(L, c); L.legs = 'bare'; delete L.skirt; } },
  auriculares: { art: 'los', es: 'auriculares', en: 'headphones', slot: 'cabeza', price: 700, z: [5], fit: (L, c) => { acc('headphones', (L, c) => { L.earC = c; })(L, c); } },
  // presents: never for sale
  birrete: { art: 'el', es: 'birrete', en: 'graduation cap', slot: 'cabeza', price: 0, z: [], only: 'azul', fit: hat('birrete') },
  corona: { art: 'la', es: 'corona', en: 'crown', slot: 'cabeza', price: 0, z: [], only: 'dorado', fit: hat('corona') },
};
const PL = { los: 1, las: 1 }, FEM = { la: 1, las: 1 };
export const isPl = r => !!PL[r.art], isFem = r => !!FEM[r.art];
// colour word in the right form
export function forma(c, fem, pl) { let w = c; if (/o$/.test(w)) { if (fem) w = w.slice(0, -1) + 'a'; return w + (pl ? 's' : ''); } return !pl ? w : /[aeiou]$/.test(w) ? w + 's' : w + 'es'; }
export const UN = { el: 'un', la: 'una', los: 'unos', las: 'unas' };
export const split = k => { const [g, c] = String(k).split('.'); return ROPA[g] && COLORES[c] ? [g, c] : null; };
export const nombre = (k, un) => { const [g, c] = split(k), r = ROPA[g]; return `${un ? UN[r.art] : r.art} ${r.es} ${forma(c, isFem(r), isPl(r))}`; };
export const nombreEn = (k, a) => { const [g, c] = split(k), r = ROPA[g], q = `${COLORES[c].en} ${r.en}`; return !a || isPl(r) ? q : (/^[aeiou]/.test(q) ? 'an ' : 'a ') + q; };
export const lookOf = (base, wear) => [String(base).split('+')[0], ...SLOTS.map(s => wear?.[s]).filter(k => split(k))].join('+');
// Souvenirs: they appear in the player's room in Rosa's house.  o: object · x,y: its place there · its word comes from the object
export const RECUERDOS = {
  planta: { o: 'planta', x: 5, y: 7, price: 250, z: 2 }, cuadro: { o: 'cuadro', x: 6, y: 1, price: 400, z: 2 },
  tambor: { o: 'tambor_g', x: 1, y: 7, price: 600, z: 3 }, vela: { o: 'vela', x: 9, y: 5, price: 350, z: 3 },
  concha: { o: 'concha', x: 7, y: 7, price: 300, z: 4 }, altavoz: { o: 'altavoz', x: 9, y: 7, price: 900, z: 4 }, microfono: { o: 'microfono', x: 6, y: 7, price: 750, z: 4 },
  television: { o: 'television', x: 1, y: 5, price: 1500, z: 5 }, reloj: { o: 'reloj', x: 8, y: 1, price: 850, z: 5 },
  estante: { o: 'estante', x: 1, y: 2, price: 1200, z: 6 }, piano: { o: 'piano', x: 2, y: 7, price: 3000, z: 6 }, estatua: { o: 'estatua', x: 4, y: 7, price: 5000, z: 6 },
};
