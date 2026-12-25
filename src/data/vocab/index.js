import hogar from './hogar.js'; import fuego from './fuego.js'; import agua from './agua.js'; import planta from './planta.js'; import tierra from './tierra.js'; import aire from './aire.js'; import luz from './luz.js'; import sombra from './sombra.js'; import ritmo from './ritmo.js';
const F = { hogar, fuego, agua, planta, tierra, aire, luz, sombra, ritmo };
export const VOCAB = Object.entries(F).flatMap(([type, a]) => a.map(v => ({ ...v, type })));
export const WORD = Object.fromEntries(VOCAB.map(v => [v.id, v]));
