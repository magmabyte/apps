// Every word in the game. VOCAB: all entries in order, each with `type` = its file. WORD: id → entry.
import hogar from './hogar.js'; import fuego from './fuego.js'; import agua from './agua.js'; import planta from './planta.js'; import tierra from './tierra.js'; import aire from './aire.js'; import luz from './luz.js'; import sombra from './sombra.js'; import ritmo from './ritmo.js';
const F = { hogar, fuego, agua, planta, tierra, aire, luz, sombra, ritmo };
// Bare glosses: 'fish (food)' → 'fish'; 'to want; to love' → both. Folded into `alt`, because the quiz never offers
// two words whose alts overlap: pez/pescado, volver/regresar and friends can then never both be "right".
const bare = en => en.replace(/\s*\([^)]*\)/g, '').split(/\s*[;/]\s*/).filter(Boolean);
export const VOCAB = Object.entries(F).flatMap(([type, a]) => a.map(v => { return { ...v, alt: [...new Set([...(v.alt || []), ...bare(v.en)])], type }; }));
export const WORD = Object.fromEntries(VOCAB.map(v => [v.id, v]));
