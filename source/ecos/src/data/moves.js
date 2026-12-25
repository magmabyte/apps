// id: [es infinitive, imperative/3sg, en, type, kind, power, extra]
// kinds: palabra (cost 0) oido (cost 0) gramatica (cost 1) frase (cost 3)
const R = {
  // hogar
  empujar: ['empujar', 'empuja', 'push', 'hogar', 'palabra', 44], morder: ['morder', 'muerde', 'bite', 'hogar', 'palabra', 50], abrazar: ['abrazar', 'abraza', 'hug', 'hogar', 'gramatica', 70, { heal: .25 }], barrer: ['barrer', 'barre', 'sweep', 'hogar', 'oido', 48], cuidar: ['cuidar', 'cuida', 'take care', 'hogar', 'palabra', 0, { healSelf: .4 }], defender: ['defender', 'defiende', 'defend', 'hogar', 'frase', 115, { up: 'def' }], arañar: ['arañar', 'araña', 'scratch', 'hogar', 'palabra', 44],
  // fuego
  quemar: ['quemar', 'quema', 'burn', 'fuego', 'palabra', 44, { status: ['quemado', .15] }], hervir: ['hervir', 'hierve', 'boil', 'fuego', 'oido', 48], cocinar: ['cocinar', 'cocina', 'cook', 'fuego', 'gramatica', 74, { status: ['quemado', .25] }], encender: ['encender', 'enciende', 'light up', 'fuego', 'palabra', 0, { up: 'atk' }], asar: ['asar', 'asa', 'roast', 'fuego', 'palabra', 56], explotar: ['explotar', 'explota', 'explode', 'fuego', 'frase', 125],
  // agua
  mojar: ['mojar', 'moja', 'soak', 'agua', 'palabra', 44], salpicar: ['salpicar', 'salpica', 'splash', 'agua', 'oido', 48], nadar: ['nadar', 'nada', 'swim', 'agua', 'palabra', 54, { up: 'spd' }], llover: ['llover', 'llueve', 'rain', 'agua', 'gramatica', 74], congelar: ['congelar', 'congela', 'freeze', 'agua', 'gramatica', 62, { status: ['dormido', .25] }], inundar: ['inundar', 'inunda', 'flood', 'agua', 'frase', 120],
  // planta
  crecer: ['crecer', 'crece', 'grow', 'planta', 'palabra', 0, { up: 'atk' }], cortar: ['cortar', 'corta', 'cut', 'planta', 'palabra', 44], picar: ['picar', 'pica', 'sting', 'planta', 'oido', 46], florecer: ['florecer', 'florece', 'bloom', 'planta', 'gramatica', 66, { heal: .25 }], enredar: ['enredar', 'enreda', 'entangle', 'planta', 'palabra', 50, { down: 'spd' }], brotar: ['brotar', 'brota', 'sprout', 'planta', 'frase', 118, { heal: .15 }],
  // tierra
  golpear: ['golpear', 'golpea', 'hit', 'tierra', 'palabra', 46], tirar: ['tirar', 'tira', 'throw', 'tierra', 'oido', 48], pisar: ['pisar', 'pisa', 'stomp', 'tierra', 'palabra', 56], cavar: ['cavar', 'cava', 'dig', 'tierra', 'gramatica', 72], resistir: ['resistir', 'resiste', 'endure', 'tierra', 'palabra', 0, { up: 'def' }], temblar: ['temblar', 'tiembla', 'quake', 'tierra', 'frase', 124],
  // aire
  soplar: ['soplar', 'sopla', 'blow', 'aire', 'palabra', 44], volar: ['volar', 'vuela', 'fly', 'aire', 'gramatica', 70, { up: 'spd' }], girar: ['girar', 'gira', 'spin', 'aire', 'oido', 46], correr: ['correr', 'corre', 'run', 'aire', 'palabra', 50, { up: 'spd' }], caer: ['caer', 'cae', 'fall', 'aire', 'palabra', 58], despegar: ['despegar', 'despega', 'take off', 'aire', 'frase', 118],
  // luz
  brillar: ['brillar', 'brilla', 'shine', 'luz', 'palabra', 44], contar: ['contar', 'cuenta', 'count', 'luz', 'oido', 48], pintar: ['pintar', 'pinta', 'paint', 'luz', 'palabra', 52, { down: 'def' }], recordar: ['recordar', 'recuerda', 'remember', 'luz', 'palabra', 0, { voz: 2 }], iluminar: ['iluminar', 'ilumina', 'illuminate', 'luz', 'gramatica', 74], amanecer: ['amanecer', 'amanece', 'dawn', 'luz', 'frase', 122],
  // sombra
  asustar: ['asustar', 'asusta', 'scare', 'sombra', 'palabra', 44, { down: 'atk' }], esconder: ['esconder', 'esconde', 'hide', 'sombra', 'palabra', 0, { up: 'def' }], susurrar: ['susurrar', 'susurra', 'whisper', 'sombra', 'oido', 48], robar: ['robar', 'roba', 'steal', 'sombra', 'palabra', 54, { heal: .3 }], soñar: ['soñar', 'sueña', 'dream', 'sombra', 'gramatica', 66, { status: ['dormido', .25] }], olvidar: ['olvidar', 'olvida', 'forget', 'sombra', 'frase', 120], callar: ['callar', 'calla', 'hush', 'sombra', 'palabra', 60, { voz: -1 }],
  // ritmo
  gritar: ['gritar', 'grita', 'shout', 'ritmo', 'palabra', 44], cantar: ['cantar', 'canta', 'sing', 'ritmo', 'oido', 48, { status: ['dormido', .15] }], bailar: ['bailar', 'baila', 'dance', 'ritmo', 'palabra', 50, { up: 'spd' }], tocar: ['tocar', 'toca', 'play (music)', 'ritmo', 'gramatica', 72], reir: ['reír', 'ríe', 'laugh', 'ritmo', 'palabra', 0, { healSelf: .3, up: 'atk' }], sonar: ['sonar', 'suena', 'sound', 'ritmo', 'frase', 122],
};
export const MOVES = Object.fromEntries(Object.entries(R).map(([id, [es, imp, en, type, kind, power, x]]) => [id, { id, es, imp, en, type, kind, power, cost: { palabra: 0, oido: 0, gramatica: 1, frase: 3 }[kind], ...x }]));
export const CHART = { fuego: ['planta', 'hogar'], agua: ['fuego', 'tierra'], planta: ['agua', 'tierra'], tierra: ['fuego', 'ritmo'], aire: ['planta', 'sombra'], luz: ['sombra', 'ritmo'], sombra: ['hogar', 'luz'], hogar: ['aire', 'agua'], ritmo: ['aire', 'luz'] };
export const TYPES = Object.keys(CHART);
export const TYPE_COL = { fuego: '#f0683c', agua: '#3c8cf0', planta: '#4caf50', tierra: '#b98a4e', aire: '#7fc8e8', luz: '#f5c542', sombra: '#6c5a94', hogar: '#d98f8f', ritmo: '#e65ca8' };
export function eff(t, types) { let m = 1; for (const d of types) { if (CHART[t].includes(d)) m *= 1.6; else if (t === d || CHART[d].includes(t)) m *= .6; } return m; }
