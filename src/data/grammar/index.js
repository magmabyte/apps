import z1 from './z1.js'; import z2 from './z2.js'; import z3 from './z3.js'; import z4 from './z4.js'; import z5 from './z5.js'; import z6 from './z6.js';
export const GRAMMAR = { 1: z1, 2: z2, 3: z3, 4: z4, 5: z5, 6: z6 };
export const TOPICS = {}; for (const z in GRAMMAR) for (const k in GRAMMAR[z].topics) TOPICS[k] = { ...GRAMMAR[z].topics[k], id: k, zone: +z };
