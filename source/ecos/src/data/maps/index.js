import * as z1 from './z1.js'; import * as z2 from './z2.js'; import * as z3 from './z3.js'; import * as z4 from './z4.js'; import * as z5 from './z5.js'; import * as z6 from './z6.js'; import * as zt from './torre.js'; import * as zx from './extra.js';
const Z = [z1, z2, z3, z4, z5, z6, zt, zx];
export const MAPS = Object.assign({}, ...Z.map(z => z.maps)); export const SCRIPTS = Object.assign({}, ...Z.map(z => z.scripts));
