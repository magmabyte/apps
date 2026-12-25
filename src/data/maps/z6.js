// ZONA 6 — Alhama Blanca: the white town that lost its yesterday. Library, courtyards, bell tower, olive grove.
import { grid, room } from './_b.js';
const only = (G, on = '.,') => ({ a: G.a.map(r => r.map(c => on.includes(c) ? '.' : '#')) });
// ---------- Alhama Blanca: three white terraces joined by stairs. The library on top, the gate to the tower behind it.
const ag = grid(48, 42, '='), ad = grid(48, 42, '.');
// upper terrace
ag.rect(0, 0, 48, 3, '.').rect(0, 0, 2, 42, '.').rect(46, 0, 2, 42, '.').rect(2, 3, 12, 10, '.').rect(3, 9, 12, 2, '=').rect(6, 9, 3, 2, '=').rect(2, 11, 5, 2, ',').rect(11, 11, 4, 2, ',').rect(28, 3, 6, 6, '.').rect(29, 4, 4, 3, ',');
ag.rect(34, 0, 12, 3, '^').rect(34, 3, 2, 2, '^').rect(40, 3, 6, 2, '^').rect(37, 0, 2, 3, '-').rect(36, 3, 4, 2, '=').rect(41, 9, 5, 4, '.');
// the two terrace walls
ag.rect(0, 13, 48, 2, '^').rect(21, 13, 3, 2, '>').rect(41, 13, 2, 2, '>').rect(0, 26, 48, 2, '^').rect(21, 26, 3, 2, '>').rect(5, 26, 2, 2, '>');
// middle terrace: gardens
ag.rect(2, 22, 3, 4, '.').rect(9, 23, 5, 3, ',').rect(31, 23, 8, 3, ',').rect(42, 20, 4, 6, '.');
// lower terrace
ag.rect(28, 35, 17, 5, '.').rect(30, 36, 5, 3, ',').rect(39, 36, 4, 3, ',').rect(35, 35, 2, 5, '=').rect(2, 39, 3, 2, '.').rect(17, 35, 2, 4, '.').rect(0, 41, 48, 1, '.').rect(21, 41, 3, 1, '=').rect(0, 32, 2, 2, '=').rect(44, 28, 2, 6, '.');
ad.rect(0, 0, 34, 2, 'T').rect(0, 0, 1, 13, 'T').rect(47, 3, 1, 10, 'T').rect(0, 15, 1, 11, 'T').rect(47, 15, 1, 11, 'T').rect(0, 28, 1, 4, 'T').rect(0, 34, 1, 8, 'T').rect(47, 28, 1, 14, 'T').rect(1, 41, 20, 1, 'T').rect(24, 41, 24, 1, 'T');
for (const [x, y] of [[2, 3], [12, 3], [2, 7], [13, 6], [29, 3], [32, 3], [30, 7], [45, 10], [44, 12], [2, 22], [4, 24], [43, 22], [45, 24], [43, 25], [29, 39], [33, 35], [38, 35], [43, 39], [45, 29], [45, 32], [2, 40], [17, 38], [44, 36]]) ad.put(x, y, 'T');
for (const [x, y] of [[14, 3], [28, 8], [33, 8], [14, 23], [30, 25], [39, 25], [8, 25], [28, 37], [34, 39], [44, 34], [18, 35], [1, 20], [46, 7]]) ad.put(x, y, 'B');
ad.scatter('o', 26, 5, '.', only(ag, '.'));
// ---------- El olivar: walled garden, water channel, groves, the hill with the thousand-year-old olive tree
const og = grid(50, 34, '.'), od = grid(50, 34, '.');
og.rect(36, 11, 13, 13, '=').rect(37, 12, 4, 4, ',').rect(43, 12, 5, 4, ',').rect(37, 19, 4, 4, ',').rect(43, 19, 5, 4, ',').rect(49, 17, 1, 2, '=')
  .path([[35, 17], [29, 17], [29, 8], [22, 8]], 2, '-').path([[29, 18], [29, 27], [22, 27]], 2, '-').rect(26, 0, 3, 34, '~').rect(25, 0, 1, 34, 'v').rect(25, 8, 4, 2, 'b').rect(25, 27, 4, 2, 'b')
  .path([[23, 8], [18, 8], [18, 19], [8, 19], [8, 27], [23, 27]], 2, '-').path([[8, 19], [8, 13]], 2, '-').rect(2, 10, 21, 2, '^').rect(17, 10, 4, 2, '-').rect(8, 10, 2, 2, '>').path([[8, 9], [8, 6], [5, 6]], 2, '-').rect(2, 2, 7, 4, ',').rect(17, 2, 1, 9, '^').rect(21, 10, 2, 2, '.');
od.rect(0, 0, 50, 2, 'T').rect(0, 32, 50, 2, 'T').rect(0, 0, 2, 34, 'T').rect(49, 0, 1, 17, 'T').rect(49, 19, 1, 15, 'T').rect(26, 0, 3, 2, '.').rect(26, 32, 3, 2, '.');
od.rect(35, 10, 14, 1, 'F').rect(35, 24, 14, 1, 'F').rect(35, 11, 1, 6, 'F').rect(35, 19, 1, 6, 'F');
for (const [x0, y0, x1, y1] of [[3, 14, 7, 17], [11, 13, 17, 18], [3, 22, 7, 31], [11, 22, 24, 26], [11, 30, 24, 31], [31, 3, 48, 9], [31, 26, 48, 31], [19, 3, 24, 7], [21, 13, 24, 19]]) for (let y = y0; y <= y1; y += 3) for (let x = x0; x <= x1; x += 3) od.put(x, y, 'T');
for (const [x, y] of [[37, 12], [40, 12], [43, 12], [47, 12], [37, 22], [40, 22], [43, 22], [47, 22], [37, 15], [47, 15], [37, 19], [47, 19]]) od.put(x, y, 'B');
const grass = (x, y, w, h) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (od.get(i, j) === '.' && og.get(i, j) === '.') od.put(i, j, '"'); };
grass(11, 13, 6, 5); grass(20, 14, 5, 5); grass(3, 21, 4, 6); grass(11, 22, 9, 4); grass(32, 4, 9, 4); grass(33, 27, 10, 3); grass(11, 4, 5, 4); grass(19, 3, 4, 4);
od.scatter('o', 34, 11, '.', only(og, '.'));
// ---------- interiors
const bib = room(25, 17, 't'), alta = room(17, 12, 'f'), pat = room(21, 15, '='), mac = room(15, 11, '='), fon = room(13, 9, 't'), tie = room(11, 8, 't'), pura = room(13, 9, 'f'), blas = room(9, 8, 't'), camp = room(9, 10, 's');
bib.rect(11, 9, 3, 7, 'r').rect(9, 5, 7, 4, 'r'); alta.rect(4, 5, 9, 5, 'r');
pat.rect(3, 4, 4, 3, '.').rect(14, 4, 4, 3, '.').rect(3, 9, 4, 3, '.').rect(14, 9, 4, 3, '.'); mac.rect(2, 3, 3, 2, '.').rect(10, 3, 3, 2, '.');
const shelf = (x, y, n, seed = 1) => Array.from({ length: n }, (_, i) => ['estante', x + i * 2, y, { seed: seed + i }]);
export const maps = {
  alhama_blanca: {
    name: 'Alhama Blanca', zone: 6, music: 'alhama', fx: 'petals', enter: 'z6_entrar', ground: ag.rows, decor: ad.rows,
    buildings: [
      { x: 17, y: 4, w: 9, h: 5, style: 'alhama', kind: 'maestro', seed: 1, door: 'biblioteca@puerta' }, { x: 4, y: 5, w: 6, h: 4, style: 'alhama', kind: 'casa', seed: 6, door: 'patio_naranjos@puerta' },
      { x: 3, y: 15, w: 5, h: 4, style: 'alhama', kind: 'fonda', seed: 2, door: 'fonda_alhama@puerta' }, { x: 11, y: 15, w: 5, h: 4, style: 'alhama', kind: 'tienda', seed: 3, door: 'tienda_alhama@puerta' }, { x: 27, y: 15, w: 4, h: 4, style: 'alhama', kind: 'casa', seed: 4, door: 'campanario@puerta' }, { x: 34, y: 15, w: 5, h: 4, style: 'alhama', kind: 'casa', seed: 5, door: 'casa_pura@puerta' },
      { x: 9, y: 28, w: 5, h: 4, style: 'alhama', kind: 'casa', seed: 8, door: 'casa_blas@puerta' }, { x: 16, y: 28, w: 4, h: 4, style: 'alhama', kind: 'casa', seed: 9 }, { x: 27, y: 28, w: 5, h: 4, style: 'alhama', kind: 'casa', seed: 11, door: 'patio_macetas@puerta' }, { x: 34, y: 28, w: 4, h: 4, style: 'alhama', kind: 'casa', seed: 12 }, { x: 39, y: 28, w: 4, h: 4, style: 'alhama', kind: 'casa', seed: 14 },
      { x: 5, y: 35, w: 5, h: 4, style: 'alhama', kind: 'casa', seed: 15 }, { x: 12, y: 35, w: 4, h: 4, style: 'alhama', kind: 'casa', seed: 17 }],
    objects: [['fuente', 21, 21], ['banco', 17, 20], ['banco', 25, 20], ['farola', 19, 19], ['farola', 26, 24], ['farola', 18, 24], ['mesa_cafe', 10, 20], ['mesa_cafe', 13, 21], ['maceta', 2, 19], ['maceta', 9, 19], ['maceta', 16, 19], ['maceta', 32, 19], ['maceta', 33, 19], ['maceta', 40, 19], ['maceta', 40, 18],
      ['estatua', 21, 11, { text: '{Una estatua sin nombre: un chico con la boca abierta.|A statue with no name: a boy with his mouth open.|10} {Cuenta algo. ¿Qué?|He is telling something. What?|7}' }], ['columna', 16, 9], ['columna', 26, 9], ['farola', 18, 11], ['farola', 24, 11], ['banco', 28, 10], ['maceta', 15, 9], ['maceta', 27, 9], ['pozo', 11, 7], ['banco', 11, 9], ['maceta', 3, 8], ['maceta', 10, 8], ['banco', 43, 8, { script: 'z6_mirador' }], ['farola', 40, 6], ['farola', 35, 6], ['maceta', 41, 6], ['maceta', 45, 6],
      ['barril', 14, 32, { script: 'z6_pista_botes' }], ['barril', 14, 33, { script: 'z6_pista_botes' }], ['barril', 15, 32, { script: 'z6_pista_botes' }], ['buzon', 8, 32], ['farola', 19, 32], ['farola', 25, 32], ['maceta', 26, 32], ['maceta', 33, 32], ['maceta', 38, 32], ['maceta', 43, 32], ['maceta', 20, 28], ['maceta', 24, 28], ['maceta', 10, 39], ['maceta', 11, 39], ['maceta', 4, 38], ['bicicleta', 16, 39], ['banco', 32, 34], ['fuente', 40, 34], ['farola', 27, 39], ['farola', 19, 40], ['papelera', 27, 24], ['telefono', 34, 20], ['carro', 1, 31 + 4], ['barril', 3, 36]],
    signs: [[25, 39, '{Alhama Blanca|White Alhama|0}. {«El pueblo que lo recuerda todo».|"The town that remembers everything".|9} {(Alguien añadió: «casi».)|(Somebody added: "almost".)|9}'], [2, 34, '{Oeste: El Olivar. Cuidado con las raíces.|West: The Olive Grove. Mind the roots.|7}'], [19, 12 - 2, '{Biblioteca. Silencio, por favor…|Library. Silence, please…|4} {(«Silencio» está tachado.) Hablen bajito, por favor.|("Silence" is crossed out.) Please speak softly.|9}'], [41, 9 - 2, '{Mirador del Faro|Lighthouse Viewpoint|7}. {Antes, desde aquí se veía la luz.|Once, you could see the light from here.|10}'], [3, 11, '{Patio de los Naranjos|Courtyard of the Orange Trees|6}']],
    npcs: [
      { id: 'benita', look: 'abuela', name: 'Benita', x: 24, y: 37, dir: 'left', script: 'z6_benita' }, { id: 'blas', look: 'obrero', name: 'Blas', x: 16, y: 33, dir: 'up', keep: false, script: 'z6_blas' }, { id: 'lucia', look: 'nina', name: 'Lucía', x: 33, y: 37, dir: 'down', move: 'wander', script: 'z6_lucia' },
      { id: 'cuentista', look: 'nino', name: 'Martín', x: 37, y: 34, dir: 'down', script: 'z6_cuentista' }, { id: 'turista', look: 'turista', name: 'Trevor', x: 6, y: 33, dir: 'down', script: 'z6_turista' },
      { id: 'pura', look: 'abuela', name: 'Pura', x: 19, y: 22, dir: 'right', unless: 'z6_boda', script: 'z6_pura' }, { id: 'anselmo', look: 'abuelo', name: 'Anselmo', x: 25, y: 22, dir: 'left', unless: 'z6_boda', script: 'z6_anselmo' }, { id: 'pura2', look: 'abuela', name: 'Pura', x: 24, y: 24, dir: 'right', if: 'z6_boda', script: 'z6_pura2' }, { id: 'anselmo2', look: 'abuelo', name: 'Anselmo', x: 25, y: 24, dir: 'left', if: 'z6_boda', script: 'z6_anselmo2' },
      { id: 'curro', look: 'musico', name: 'Curro', x: 12, y: 22, dir: 'down', script: 'z6_curro' }, { id: 'tapones', look: 'mujer', name: 'Inés', x: 32, y: 21, dir: 'down', script: 'z6_tapones' }, { id: 'zapatero', look: 'hombre', name: 'Rufino', x: 8, y: 21, dir: 'right', move: 'wander', script: 'z6_rufino' },
      { id: 'poeta', look: 'chico', name: 'Gonzalo', x: 12, y: 10, dir: 'down', script: 'z6_poeta' }, { id: 'pintora', look: 'estudiante_f', name: 'Noa', x: 44, y: 9, dir: 'up', script: 'z6_noa' }, { id: 'benito', look: 'policia', name: 'Benito', x: 37, y: 4, dir: 'down', unless: 'z6_puerta', script: 'z6_benito' }, { id: 'benito2', look: 'policia', name: 'Benito', x: 39, y: 5, dir: 'left', if: 'z6_puerta', script: 'z6_benito' },
      { id: 'rosa', look: 'rosa', x: 36, y: 5, dir: 'down', if: 'z6_puerta', script: 'z6_rosa_puerta' }, { id: 'nico', look: 'nico', x: 36, y: 7, dir: 'down', if: 'z6_puerta', script: 'z6_nico_puerta' }],
    items: [[45, 34 - 1, 'miel', 2], [2, 4, 'chocolate', 1], [45, 21, 'caramelo', 1], [3, 40, 'lupa', 2], [34, 25, 'cafe', 2]],
    spots: { atras: [22, 39, 'up'], adelante: [37, 3, 'down'], biblioteca: [21, 9, 'down'], naranjos: [7, 9, 'down'], fonda: [5, 19, 'down'], tienda: [13, 19, 'down'], campanario: [29, 19, 'down'], pura: [36, 19, 'down'], blas: [11, 32, 'down'], macetas: [29, 32, 'down'], olivar: [2, 32, 'right'], mirador: [38, 9, 'up'] },
    warps: [{ x: 21, y: 41, w: 3, to: 'desierto_nada@adelante' }, { x: 37, y: 0, w: 2, to: 'torre_1@atras' }, { x: 0, y: 32, h: 2, to: 'olivar@pueblo' }],
    triggers: [{ x: 36, y: 5, w: 4, h: 1, script: 'z6_benito_para', unless: 'z6_puerta' }],
  },
  olivar: {
    name: 'El Olivar', zone: 6, music: 'ruta1', fx: 'leaves', ground: og.rows, decor: od.rows,
    objects: [['fuente', 41, 17], ['columna', 36, 11], ['columna', 48, 11], ['columna', 36, 23], ['columna', 48, 23], ['banco', 41, 13], ['banco', 41, 21], ['maceta', 42, 15], ['maceta', 42, 19], ['carro', 31, 15], ['barril', 33, 15], ['barril', 33, 16], ['tronco', 13, 20], ['nido', 24, 21], ['pozo', 21, 25], ['caja', 13, 28 + 1], ['caja', 14, 29], ['roca', 15, 9], ['roca', 11, 8], ['tronco', 12, 3], ['seta', 14, 3], ['arbol', 4, 4, { script: 'z6_olivo' }], ['banco', 6, 4, { script: 'z6_olivo_banco' }], ['valla', 2, 6], ['valla', 3, 6]],
    signs: [[34, 16, '{Jardín viejo.|Old garden.|4} {Aquí paseaban los poetas.|Poets used to stroll here.|10} {Ahora pasean las gallinas.|Now chickens do.|7}'], [23, 10, '{Acequia: el agua recuerda el camino.|Water channel: the water remembers the way.|9}'], [10, 12, '{Arriba: el olivo de los mil años.|Up: the thousand-year-old olive tree.|8} {Habla despacio. Es mayor.|Speak slowly. It is elderly.|7}']],
    npcs: [
      { id: 'remedios', look: 'granjera', name: 'Remedios', x: 31, y: 19, dir: 'up', trainer: { team: [['flor', 30], ['mariposa', 31]], see: 3, before: '{Ayer recogí mil aceitunas.|Yesterday I picked a thousand olives.|9} {Hoy recojo rivales.|Today I pick rivals.|7}', win: '{Perdí. Pero las aceitunas no lo saben.|I lost. But the olives do not know.|9}', after: '{La aceituna es la fruta. El olivo es el árbol.|The olive is the fruit. The olivo is the tree.|7} {Yo soy Remedios. Soy la jefa.|I am Remedios. I am the boss.|6}', reward: 320 } },
      { id: 'ivan', look: 'estudiante_m', name: 'Iván', x: 21, y: 7, dir: 'down', trainer: { team: [['reloj', 31], ['papelon', 31]], see: 3, before: '{Mañana tengo un examen de historia.|Tomorrow I have a history exam.|6} {Estudié… no. Estudiaba… no. ¡Ay!|I studied… no. I was studying… no. Argh!|9}', win: '{Perdí. ¿Ves? ¡El pretérito! ¡Me salió!|I lost. See? The preterite! I did it!|9}', after: '{«Estudiaba toda la noche» es mentira.|"I used to study all night" is a lie.|10} {«Estudié cinco minutos» es verdad.|"I studied for five minutes" is true.|9}', reward: 330 } },
      { id: 'rocio', look: 'bailarina', name: 'Rocío', x: 19, y: 14, dir: 'left', trainer: { team: [['estrella', 32], ['mariposa', 32]], see: 2, before: '{Yo bailaba sola en el olivar.|I was dancing alone in the olive grove.|10} {Y entonces llegaste tú.|And then you came along.|9}', win: '{¡Olé! Digo… ¡ay!|Olé! I mean… ouch!|3}', after: '{Los árboles son buen público.|Trees are a good audience.|8} {Nunca se van antes del final.|They never leave before the end.|9}', reward: 340 } },
      { id: 'quique', look: 'nino', name: 'Quique', x: 10, y: 24, dir: 'left', trainer: { team: [['gallo', 31], ['gatazo', 32]], see: 3, before: '{Cuando era pequeño, tenía miedo de las cabras.|When I was little, I was afraid of goats.|10} {¡Eso fue el martes!|That was on Tuesday!|7}', win: '{¡Crecí demasiado rápido!|I grew up too fast!|9}', after: '{Una cabra me miró. La miré. Ganó ella.|A goat looked at me. I looked at her. She won.|9}', reward: 330 } },
      { id: 'callado_o', look: 'callado_m', name: 'Callado', x: 9, y: 14, dir: 'down', trainer: { team: [['fantasma', 33], ['buho', 33]], see: 3, before: '{…No subas. Ese árbol habla demasiado.|…Do not go up. That tree talks too much.|9}', win: '{…Vale. Sube. Yo no vi nada. Ni dije nada.|…Fine. Go up. I saw nothing. And I said nothing.|9}', after: '{…Anoche el árbol me contó un cuento.|…Last night the tree told me a story.|9} {…Lloré.|…I cried.|8}', reward: 380 } },
      { id: 'mercedes', look: 'abuela', name: 'Doña Mercedes', x: 14, y: 5, dir: 'left', trainer: { team: [['pedrusco', 33], ['arbol', 34], ['montana', 34]], see: 2, before: '{Subí esta colina cada día durante sesenta años.|I climbed this hill every day for sixty years.|10} {Tú subiste una vez. ¡Y sudas!|You climbed it once. And you are sweating!|10}', win: '{Muy bien. Mañana subo dos veces.|Very good. Tomorrow I climb it twice.|7}', after: '{La montaña no tiene prisa. Por eso llega.|The mountain is in no hurry. That is why it arrives.|10}', reward: 480 } },
      { id: 'pastor', look: 'pastor', name: 'Tobías', x: 16, y: 28 + 1, dir: 'down', script: 'z6_pastor' }],
    items: [[2, 2, 'pagina', 5], [47, 7, 'churro', 1], [46, 30, 'chocolate', 1], [23, 31, 'cafe', 2], [24, 3, 'lupa', 2], [3, 31, 'caramelo', 1]],
    spots: { pueblo: [47, 17, 'left'] }, warps: [{ x: 49, y: 17, h: 2, to: 'alhama_blanca@olivar' }],
    grass: [['campana', 16, 28, 31], ['buho', 14, 28, 31], ['flor', 16, 28, 31], ['mariposa', 16, 28, 32], ['papelon', 12, 29, 32], ['guitarra', 10, 28, 30], ['reloj', 10, 29, 32], ['arbol', 9, 29, 32], ['montana', 3, 31, 33]], night: [['estrella', 24, 29, 33], ['buho', 14, 29, 32]], water: [['pez', 6, 28, 31], ['tortuga', 3, 28, 32], ['oleaje', 1, 30, 33]], rate: .11,
  },
  biblioteca: {
    name: 'Biblioteca de Alhama', zone: 6, music: 'alhama', indoor: true, fx: 'dust', ground: bib.rows,
    objects: [...shelf(1, 2, 4), ...shelf(16, 2, 4, 5), ['ventana', 10, 1], ['reloj', 12, 1], ['ventana', 14, 1], ['mapa', 11 + 2 - 4, 0 + 1].slice(0, 0), ...shelf(2, 6, 3, 9), ...shelf(17, 6, 3, 13), ...shelf(2, 9, 3, 17), ...shelf(17, 9, 3, 21), ['escritorio', 11, 6], ['vela', 13, 6], ['columna', 9, 4], ['columna', 15, 4], ['columna', 9, 12], ['columna', 15, 12], ['mesa', 3, 13], ['silla', 2, 13, { dir: 'right' }], ['silla', 5, 13, { dir: 'left' }], ['lampara', 1, 12], ['mesa', 19, 13], ['silla', 18, 13, { dir: 'right' }], ['silla', 21, 13, { dir: 'left' }], ['planta', 1, 15], ['planta', 23, 15], ['lampara', 23, 12], ['escalera_sube', 23, 5, { script: 'z6_sube' }], ['caja', 7, 15], ['caja', 8, 15]].filter(o => o.length),
    npcs: [{ id: 'alma', look: 'alma', x: 12, y: 5, dir: 'down', unless: 'z6_alma_arriba', script: 'z6_alma' }, { id: 'eusebio', look: 'bibliotecario', name: 'Eusebio', x: 17, y: 11, dir: 'left', script: 'z6_eusebio' }, { id: 'lectora', look: 'callada_f', name: 'Callada', x: 22, y: 8, dir: 'left', script: 'z6_lectora' }, { id: 'fila1', look: 'hombre', name: 'Rufino', x: 12, y: 9, dir: 'up', unless: 'z6_alma1', say: ['{Yo solo quiero saber dónde está mi zapato.|I only want to know where my shoe is.|7}'] }, { id: 'fila2', look: 'chica', name: 'Carmen', x: 12, y: 10, dir: 'up', unless: 'z6_ayer', script: 'z6_carmen' }, { id: 'lector', look: 'abuelo', name: 'Don Pío', x: 4, y: 14, dir: 'up', script: 'z6_pio' }],
    items: [[1, 7, 'te', 3]],
    spots: { puerta: [12, 15, 'up'], escalera: [23, 6, 'down'] }, warps: [{ x: 12, y: 16, to: 'alhama_blanca@biblioteca' }],
  },
  biblioteca_alta: {
    name: 'Sala de las Sombras', zone: 6, music: 'alhama', indoor: true, fx: 'dust', ground: alta.rows,
    objects: [['telon', 5, 2], ['telon', 10, 2], ['vela', 4, 3], ['vela', 12, 3], ...shelf(1, 2, 1), ...shelf(14, 2, 1, 4), ['silla', 5, 8, { dir: 'up' }], ['silla', 7, 8, { dir: 'up' }], ['silla', 9, 8, { dir: 'up' }], ['silla', 11, 8, { dir: 'up' }], ['silla', 5, 10, { dir: 'up' }], ['silla', 11, 10, { dir: 'up' }], ['lampara', 1, 9], ['planta', 15, 9], ['escalera_baja', 14, 6, { script: 'z6_baja' }], ['caja', 1, 5], ['caja', 1, 6], ['caja', 2, 5]],
    npcs: [{ id: 'alma', look: 'alma', x: 8, y: 4, dir: 'down', script: 'z6_alma_sombras' }, { id: 'nico', look: 'nico', x: 6, y: 5, dir: 'right', unless: 'sello5', script: 'z6_nico_sala' }],
    spots: { sube: [14, 7, 'down'] }, warps: [],
  },
  patio_naranjos: {
    name: 'Patio de los Naranjos', zone: 6, music: 'alhama', grayMusic: 'carta', gray: 'z6_nico', sky: 'day', fx: 'petals', ground: pat.rows,
    objects: [['fuente', 10, 6], ['arbol', 4, 5], ['arbol', 16, 5], ['arbol', 4, 10], ['arbol', 16, 10], ['columna', 7, 3], ['columna', 13, 3], ['columna', 2, 3], ['columna', 18, 3], ['columna', 7, 12], ['columna', 13, 12], ['columna', 2, 12], ['columna', 18, 12], ['banco', 10, 3], ['maceta', 1, 7], ['maceta', 19, 7], ['maceta', 5, 3], ['maceta', 15, 3], ['flor', 3, 6], ['flor', 6, 4], ['flor', 14, 6], ['flor', 17, 4], ['flor', 3, 11], ['flor', 6, 9], ['flor', 14, 11], ['flor', 17, 9]],
    npcs: [{ id: 'nico', look: 'nico', x: 10, y: 4, dir: 'down', unless: 'z6_alma_arriba', script: 'z6_nico' }, { id: 'hermana', look: 'doctora', name: 'La Doctora', x: 12, y: 4, dir: 'left', unless: 'z6_nico', script: 'z6_hermana' }, { id: 'jardinero', look: 'abuelo', name: 'Don Jacinto', x: 8, y: 10, dir: 'right', move: 'spin', script: 'z6_jacinto' }],
    items: [[1, 13, 'chocolate', 1]], spots: { puerta: [10, 13, 'up'] }, warps: [{ x: 10, y: 14, to: 'alhama_blanca@naranjos' }],
  },
  patio_macetas: {
    name: 'Patio de Maripaz', zone: 6, music: 'alhama', sky: 'day', fx: 'petals', ground: mac.rows,
    objects: [['pozo', 7, 5], ...[[1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [9, 2], [10, 2], [11, 2], [12, 2], [13, 2], [1, 4], [1, 6], [1, 8], [13, 4], [13, 6], [13, 8], [3, 9], [11, 9], [1, 9], [13, 9]].map(([x, y]) => ['maceta', x, y]), ['mesa_cafe', 4, 6], ['flor', 2, 3], ['flor', 4, 4], ['flor', 10, 3], ['flor', 12, 4], ['ventana', 6, 1], ['ventana', 8, 1]],
    npcs: [{ id: 'maripaz', look: 'mujer', name: 'Maripaz', x: 7, y: 3, dir: 'down', script: 'z6_maripaz' }, { id: 'marido', look: 'hombre', name: 'Paco', x: 11, y: 6, dir: 'up', say: ['{Yo solo riego.|I only do the watering.|7} {Mi mujer habla. Las flores crecen. Yo riego.|My wife talks. The flowers grow. I water.|6}'] }],
    spots: { puerta: [7, 9, 'up'] }, warps: [{ x: 7, y: 10, to: 'alhama_blanca@macetas' }],
  },
  fonda_alhama: {
    name: 'La Fonda', zone: 6, music: 'fonda', indoor: true, ground: fon.rows, objects: [['mostrador_fonda', 5, 3], ['cama', 1, 3], ['cama', 1, 6], ['lampara', 3, 2], ['ventana', 4, 1], ['cuadro', 8, 1], ['reloj', 10, 1], ['chimenea', 11, 2], ['sofa', 9, 6], ['mesa', 9, 4], ['planta', 11, 7], ['sopa', 9, 4], ['espejo', 9, 1]],
    npcs: [{ id: 'doctora', look: 'doctora', x: 6, y: 2, dir: 'down', script: 'fonda' }, { id: 'huesped', look: 'chica', name: 'Olga', x: 11, y: 5, dir: 'left', script: 'z6_olga' }], spots: { puerta: [6, 7, 'up'] }, warps: [{ x: 6, y: 8, to: 'alhama_blanca@fonda' }],
  },
  tienda_alhama: {
    name: 'Ultramarinos Alhama', zone: 6, music: 'tienda', indoor: true, ground: tie.rows, objects: [['mostrador', 4, 3], ['mostrador', 5, 3], ['mostrador', 6, 3], ...shelf(1, 2, 1, 3), ...shelf(8, 2, 1, 6), ['caja', 1, 5], ['caja', 1, 6], ['barril', 9, 5], ['barril', 9, 6], ['fruta', 4, 3], ['ventana', 5, 1], ['botella', 6, 3]],
    npcs: [{ id: 'tendera', look: 'tendera', x: 5, y: 2, dir: 'down', script: 'tienda', stock: ['te', 'cafe', 'churro', 'miel', 'chocolate', 'lupa'] }, { id: 'cliente', look: 'mujer', name: 'Lola', x: 3, y: 5, dir: 'up', script: 'z6_lola' }], spots: { puerta: [5, 6, 'up'] }, warps: [{ x: 5, y: 7, to: 'alhama_blanca@tienda' }],
  },
  casa_pura: {
    name: 'Casa de Pura', zone: 6, music: 'casa', indoor: true, ground: pura.rows, objects: [['cocina', 1, 2], ['nevera', 2, 2], ['ventana', 4, 1], ['foto', 6, 1, { script: 'z6_pista_foto' }], ['ventana', 8, 1], ['chimenea', 10, 2], ['mesa', 3, 4], ['silla', 2, 4, { dir: 'right' }], ['silla', 5, 4, { dir: 'left' }], ['taza', 3, 4, { script: 'z6_pista_tazas' }], ['taza', 4, 4, { script: 'z6_pista_tazas' }], ['sofa', 9, 5], ['alfombra', 8, 6], ['escritorio', 1, 6], ['carta', 1, 6, { script: 'z6_pista_carta' }], ['planta', 11, 7], ['radio', 11, 4], ['lampara', 7, 2]],
    npcs: [], spots: { puerta: [6, 7, 'up'] }, warps: [{ x: 6, y: 8, to: 'alhama_blanca@pura' }],
  },
  casa_blas: {
    name: 'Casa de Blas', zone: 6, music: 'casa', indoor: true, ground: blas.rows, objects: [['cama', 1, 2], ['ventana', 4, 1], ['mesa', 5, 3], ['carta', 5, 3, { script: 'z6_pista_nota' }], ['silla', 7, 3, { dir: 'left' }], ['barril', 7, 5], ['barril', 7, 6], ['barril', 6, 6], ['cuadro', 6, 1, { text: '{Un cuadro todo blanco. Título: «Mi pared, de noche».|An all-white painting. Title: "My wall, at night".|7}' }], ['espejo', 3, 1], ['planta', 1, 6]],
    npcs: [], spots: { puerta: [4, 6, 'up'] }, warps: [{ x: 4, y: 7, to: 'alhama_blanca@blas' }],
  },
  campanario: {
    name: 'El Campanario', zone: 6, music: 'alhama', indoor: true, fx: 'dust', ground: camp.rows, objects: [['ventana', 2, 1], ['reloj', 4, 1, { script: 'z6_pista_reloj' }], ['ventana', 6, 1], ['cama', 1, 5], ['mesa', 6, 5], ['plato', 6, 5, { script: 'z6_pista_plato' }], ['caja', 7, 7], ['vela', 1, 3], ['vela', 7, 3], ['columna', 3, 3], ['columna', 5, 3]].map(o => o[0] === 'cama' ? ['cama', 1, 5, { script: 'z6_pista_cama' }] : o),
    npcs: [{ id: 'fermin', look: 'hombre', name: 'Fermín', x: 4, y: 3, dir: 'down', script: 'z6_fermin' }], spots: { puerta: [4, 8, 'up'] }, warps: [{ x: 4, y: 9, to: 'alhama_blanca@campanario' }],
  },
};
export const scripts = {};
