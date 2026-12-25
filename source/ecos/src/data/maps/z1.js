// ZONA 1 — Puerto Hola & Ruta 1. (Reference zone: written as the model for the others.)
import { grid, room } from './_b.js';
// ---------- Puerto Hola
const pg = grid(38, 34, '.'), pd = grid(38, 34, '.');
pg.rect(0, 25, 38, 9, '~').rect(0, 24, 38, 1, 'v').rect(0, 22, 38, 2, '_').rect(12, 13, 15, 8, '=').path([[18, 0], [18, 13]], 2, '-').path([[18, 20], [18, 23]], 2, '-').rect(18, 22, 2, 9, 'b').rect(15, 29, 8, 2, 'b').path([[7, 16], [12, 16]], 2, '-').path([[27, 15], [30, 15]], 2, '-').rect(30, 13, 2, 3, '-').path([[13, 10], [13, 13]], 1, '-').path([[24, 10], [24, 13]], 1, '-').rect(0, 15, 1, 1, '.');
pg.rect(3, 18, 6, 3, ','); pg.rect(28, 18, 7, 3, ',');
pd.rect(0, 0, 38, 2, 'T').rect(18, 0, 2, 2, '.').rect(0, 0, 2, 22, 'T').rect(36, 0, 2, 22, 'T').rect(2, 2, 6, 2, 'T').rect(30, 2, 6, 3, 'T').rect(8, 2, 3, 1, 'T').rect(3, 20, 6, 1, 'F').rect(2, 21, 1, 1, 'B').put(9, 11, 'B').put(3, 16, 'B').put(27, 12, 'B').put(34, 12, 'B').rect(28, 20, 7, 1, 'F');
pd.scatter('o', 26, 3, '.', { a: pg.a.map(r => r.map(c => c === '.' || c === ',' ? '.' : '#')) });
pd.put(1, 22, 'P').put(6, 22, 'P').put(12, 22, 'P').put(27, 22, 'P').put(33, 22, 'P').put(18, 0, '.').put(19, 0, '.').rect(5, 11, 5, 5, '.').rect(26, 9, 8, 6, '.').rect(11, 6, 5, 5, '.').rect(22, 6, 5, 5, '.');
// ---------- Ruta 1
const rg = grid(28, 52, '.'), rd = grid(28, 52, '.');
rg.path([[13, 51], [13, 42], [6, 42], [6, 33], [18, 33], [18, 22], [9, 22], [9, 10], [14, 10], [14, 0]], 2, '-').blob(20, 43, 4.5, 3, '~', 2).rect(14, 0, 2, 11, '-');
rd.rect(0, 0, 28, 52, 'T'); // carve clearings out of forest
const carve = (x, y, w, h) => rd.rect(x, y, w, h, '.'); carve(12, 46, 4, 6); carve(9, 40, 17, 8); carve(3, 30, 20, 14); carve(13, 20, 11, 13); carve(3, 19, 13, 6); carve(5, 8, 15, 13); carve(12, 0, 6, 9); carve(21, 12, 5, 8); carve(18, 14, 4, 3);
rd.rect(9, 44, 4, 3, '"').rect(4, 36, 2, 5, '"').rect(9, 36, 6, 4, '"').rect(14, 26, 4, 5, '"').rect(21, 25, 3, 5, '"').rect(4, 20, 4, 4, '"').rect(12, 13, 6, 4, '"').rect(21, 13, 4, 3, '"').rect(12, 4, 2, 3, '"').rect(16, 5, 2, 3, '"');
rd.rect(15, 41, 1, 5, 'F').rect(8, 31, 6, 1, 'F').put(20, 31, 'R').put(21, 31, 'R').put(22, 31, 'R').put(5, 28 + 3, 'B').put(12, 19, 'B').put(7, 13, 'B').put(7, 14, 'B');
rd.scatter('o', 40, 9, '.', { a: rg.a.map(r => r.map(c => c === '.' ? '.' : '#')) });
const lab = room(15, 11, 't'), rosa = room(15, 11, 'f'), cuarto = room(11, 9, 'f'), fonda = room(11, 9, 'f'), casita = room(10, 8, 'f'); cuarto.put(5, 8, 'W'); rosa.rect(10, 6, 3, 2, 'f');
export const maps = {
  puerto_hola: {
    name: 'Puerto Hola', zone: 1, music: 'puerto', ground: pg.rows, decor: pd.rows,
    buildings: [{ x: 5, y: 12, w: 5, h: 4, style: 'puerto', kind: 'casa', seed: 1, door: 'casa_rosa@puerta' }, { x: 27, y: 9, w: 7, h: 4, style: 'puerto', kind: 'lab', seed: 2, door: 'lab_pena@puerta' }, { x: 11, y: 6, w: 5, h: 4, style: 'puerto', kind: 'fonda', seed: 3, door: 'fonda_puerto@puerta' }, { x: 22, y: 6, w: 5, h: 4, style: 'puerto', kind: 'casa', seed: 4, door: 'casita_puerto@puerta' }],
    objects: [['fuente', 18, 15], ['banco', 14, 14], ['banco', 23, 14], ['farola', 12, 13], ['farola', 26, 13], ['farola', 12, 20], ['farola', 26, 20], ['barco', 23, 27], ['barril', 16, 29], ['barril', 16, 30], ['red', 15, 30], ['ancla', 21, 23], ['concha', 9, 23, { text: '{Escuchas el mar. El mar dice «hola».|You hear the sea. The sea says "hola".|3}' }], ['concha', 31, 23, { text: '{Esta concha no dice nada. Está pensando.|This shell says nothing. It is thinking.|4}' }], ['sombrilla', 4, 22], ['toalla', 5, 23], ['maceta', 6, 16], ['buzon', 10, 15, { text: '{Una carta para «Nadie».|A letter for "Nobody".|3} {Nadie viene a buscarla.|Nobody comes to fetch it.|5}' }], ['papelera', 20, 20, { script: 'z1_papelera' }], ['cartel', 22, 21, { unless: 'fin', text: '{ISLA ENE. ¡Bienvenidos!|ISLA ENE. Welcome!|0}' }], ['cartel', 22, 21, { if: 'fin', text: '{ISLA EÑE. ¡Bienvenidos!|ISLA EÑE. Welcome!|0}' }], ['maceta', 28, 13], ['hamaca', 29, 22]],
    signs: [[16, 11, '{Puerto Hola|Port Hello|0}. {«Aquí todos dicen hola».|"Here everybody says hello."|3}'], [21, 2, '{Ruta 1 — al norte: Villa Mercado|Route 1 — north: Market Town|3}'], [33, 14, '{Laboratorio de Palabras|Word Laboratory|2}. {Profesora Peña|Professor Peña|0}']],
    npcs: [
      { id: 'paco', look: 'don_paco', x: 18, y: 28, dir: 'down', script: 'z1_paco' }, { id: 'nina1', look: 'nina', x: 15, y: 18, dir: 'down', move: 'wander', script: 'z1_nina' }, { id: 'mujer1', look: 'mujer', x: 25, y: 17, dir: 'left', move: 'spin', script: 'z1_mujer' }, { id: 'abuelo1', look: 'abuelo', x: 14, y: 15, dir: 'down', script: 'z1_abuelo' }, { id: 'turista1', look: 'turista', x: 7, y: 22, dir: 'down', script: 'z1_turista' }, { id: 'pintor', look: 'obrero', name: 'Chema', x: 23, y: 21, dir: 'left', script: 'z1_pintor' },
      { id: 'nico', look: 'nico', x: 18, y: 3, dir: 'down', unless: 'has_eco', script: 'z1_nico_norte' }],
    items: [[34, 19, 'te', 1], [4, 19, 'lupa', 2]],
    spots: { barco: [19, 29, 'up'], rosa: [7, 16, 'down'], lab: [30, 13, 'down'], fonda: [13, 10, 'down'], casita: [24, 10, 'down'], norte: [18, 1, 'down'] },
    warps: [{ x: 18, y: 0, w: 2, to: 'ruta_1@sur' }], triggers: [{ x: 18, y: 2, w: 2, h: 1, script: 'z1_bloqueo', unless: 'has_eco' }],
    water: [['pececito', 6, 4, 6], ['ola', 1, 5, 6]],
  },
  casa_rosa: {
    name: 'Casa de Rosa', zone: 1, music: 'casa', indoor: true, enter: 'z1_casa', ground: rosa.rows,
    objects: [['nevera', 1, 2], ['cocina', 2, 2, { script: 'z1_sopa' }], ['horno', 3, 2], ['ventana', 5, 1], ['cuadro', 7, 1], ['foto', 8, 1, { script: 'z1_foto' }], ['estante', 9, 2], ['reloj', 11, 1], ['escalera_sube', 12, 2, { script: 'z1_sube' }], ['mesa_grande', 3, 5], ['silla', 2, 5, { dir: 'right' }], ['silla', 6, 5, { dir: 'left' }], ['fruta', 4, 5], ['sofa', 9, 5], ['alfombra', 9, 6], ['television', 9, 9], ['planta', 13, 5], ['planta', 1, 8], ['lampara', 13, 8], ['radio', 12, 9], ['caja', 2, 9]],
    npcs: [{ id: 'rosa', look: 'rosa', x: 4, y: 3, dir: 'down', script: 'z1_rosa' }, { id: 'nico', look: 'nico', x: 8, y: 7, dir: 'left', if: 'z1_nota', unless: 'z1_notas_ok', script: 'z1_nico_casa' }],
    spots: { puerta: [7, 9, 'up'], escalera: [12, 3, 'down'], cama: [7, 7, 'down'] }, warps: [{ x: 7, y: 10, to: 'puerto_hola@rosa' }],
  },
  casa_rosa_2: {
    name: 'Tu cuarto', zone: 1, music: 'casa', indoor: true, ground: cuarto.rows,
    objects: [['cama', 1, 3], ['ventana', 3, 1], ['armario', 5, 2], ['escalera_baja', 9, 2, { script: 'z1_baja' }], ['escritorio', 6, 5], ['computadora', 8, 5], ['lampara', 3, 3], ['espejo', 7, 1], ['maleta', 1, 6], ['alfombra', 3, 5], ['guitarra', 9, 6], ['mapa', 4, 1]], npcs: [], spots: { sube: [9, 3, 'down'] }, warps: [],
  },
  lab_pena: {
    name: 'Laboratorio de Palabras', zone: 1, music: 'lab', indoor: true, ground: lab.rows,
    objects: [['pizarra', 6, 1, { text: '{llama · gota · hoja|three words on the board|0}' }], ['estante', 1, 2], ['estante', 3, 2], ['maquina', 10, 2], ['maquina', 12, 2], ['computadora', 9, 2], ['escritorio', 9, 6], ['telefono', 13, 5], ['mapa', 3, 1], ['planta', 1, 9], ['planta', 13, 9], ['caja', 12, 8], ['caja', 13, 8], ['ventana', 12, 1], ['reloj', 5, 1], ['silla', 9, 7, { dir: 'up' }]].filter(o => o[0] !== 'telefono' || true),
    npcs: [{ id: 'pena', look: 'pena', x: 7, y: 4, dir: 'down', script: 'z1_pena' }, { id: 'estu', look: 'estudiante_f', x: 3, y: 6, dir: 'up', script: 'z1_estu' }],
    spots: { puerta: [7, 9, 'up'] }, warps: [{ x: 7, y: 10, to: 'puerto_hola@lab' }],
  },
  fonda_puerto: {
    name: 'La Fonda', zone: 1, music: 'fonda', indoor: true, ground: fonda.rows, objects: [['mostrador_fonda', 4, 3], ['cama', 1, 5], ['lampara', 1, 2], ['cuadro', 3, 1], ['reloj', 7, 1], ['sofa', 7, 6], ['planta', 9, 2], ['mesa', 7, 5], ['ventana', 9, 1], ['vela', 1, 4]],
    npcs: [{ id: 'doctora', look: 'doctora', x: 5, y: 2, dir: 'down', script: 'fonda' }, { id: 'viajero', look: 'hombre', x: 9, y: 4, dir: 'left', script: 'z1_viajero' }], spots: { puerta: [5, 7, 'up'] }, warps: [{ x: 5, y: 8, to: 'puerto_hola@fonda' }],
  },
  casita_puerto: {
    name: 'Casa', zone: 1, music: 'casa', indoor: true, ground: casita.rows, objects: [['mesa', 3, 3], ['silla', 2, 3, { dir: 'right' }], ['silla', 5, 3, { dir: 'left' }], ['cocina', 1, 2], ['nevera', 2, 2], ['cama', 7, 2], ['ventana', 4, 1], ['cuadro', 6, 1], ['alfombra', 3, 5], ['armario', 8, 5], ['botella', 3, 3]],
    npcs: [{ id: 'madre', look: 'mujer', name: 'Marta', x: 3, y: 4, dir: 'down', script: 'z1_madre' }, { id: 'nino1', look: 'nino', name: 'Leo', x: 6, y: 5, dir: 'left', move: 'wander', script: 'z1_nino' }], spots: { puerta: [5, 6, 'up'] }, warps: [{ x: 5, y: 7, to: 'puerto_hola@casita' }],
  },
  ruta_1: {
    name: 'Ruta 1', zone: 1, music: 'ruta1', fx: 'petals', ground: rg.rows, decor: rd.rows,
    signs: [[15, 48, '{Hierba alta: ¡aquí viven los Ecos!|Tall grass: Ecos live here!|4}'], [16, 34, '{Consejo: un Eco cansado necesita menos letras.|Tip: a tired Eco needs fewer letters to name.|5}'], [12, 9, '{Norte: Villa Mercado|North: Market Town|3}'], [16, 2, '{Villa Mercado|Market Town|0} ↑']],
    objects: [['banco', 20, 38], ['flor', 24, 40], ['tronco', 22, 16, { script: 'z1_tronco' }], ['seta', 24, 17], ['nido', 4, 32], ['roca', 11, 25]].filter(o => o[0] !== 'roca'),
    npcs: [
      { id: 'chico1', look: 'chico', name: 'Beto', x: 11, y: 34, dir: 'down', trainer: { team: [['pajarito', 4]], see: 3, before: '{¡Hola! Yo soy Beto.|Hi! I am Beto.|1} {¿Quieres practicar?|Want to practise?|3}', win: '{¡Uf! Hablas bien.|Phew! You speak well.|3}', after: '{La hierba alta está llena de Ecos.|The tall grass is full of Ecos.|4}', reward: 40 } },
      { id: 'chica1', look: 'chica', name: 'Lola', x: 20, y: 24, dir: 'left', trainer: { team: [['oruga', 5], ['florecita', 5]], see: 3, before: '{Yo soy Lola. Me gustan las flores.|I am Lola. I like flowers.|3} {¿Y a ti?|And you?|2}', win: '{¡Mis flores están cansadas!|My flowers are tired!|4}', after: '{«La flor». Es femenina: LA flor.|"La flor". It is feminine: LA flor.|3}', reward: 50 } },
      { id: 'nino2', look: 'nino', name: 'Pepe', x: 8, y: 16, dir: 'right', trainer: { team: [['piedrita', 6]], see: 4, before: '{¡Alto! ¡Tengo una piedra!|Stop! I have a stone!|3}', win: '{¡Mi piedra! ¡Mi pobre piedra!|My stone! My poor stone!|3}', after: '{Las piedras no hablan.|Stones do not talk.|3} {¡Pero hay un tronco que ronca!|But there is a log that snores!|5}', reward: 40 } },
      { id: 'callado', look: 'callado_m', x: 15, y: 6, dir: 'down', unless: 'z1_callado', script: 'z1_callado_s' }, { id: 'pesc', look: 'pescador', name: 'Simón', x: 16, y: 41, dir: 'right', script: 'z1_pescador' },
      { id: 'nico', look: 'nico', x: 14, y: 46, dir: 'left', unless: 'z1_nombre', script: 'z1_nombrar' }, { id: 'granjera1', look: 'granjera', name: 'Paula', x: 6, y: 32, dir: 'left', script: 'z1_granjera' }, { id: 'callado2', look: 'callado_m', x: 19, y: 38, dir: 'down', if: 'sello1', script: 'z1_callado2' }],
    items: [[24, 46, 'te', 1], [4, 24, 'lupa', 1], [24, 14, 'cafe', 1], [22, 29, 'caramelo', 1]],
    spots: { sur: [13, 50, 'up'], norte: [14, 1, 'down'] }, warps: [{ x: 13, y: 51, w: 2, to: 'puerto_hola@norte' }, { x: 14, y: 0, w: 2, to: 'villa_mercado@atras' }], triggers: [{ x: 12, y: 8, w: 6, h: 1, script: 'z1_callado_s', unless: 'z1_callado', if: 'has_eco' }, { x: 12, y: 47, w: 4, h: 1, script: 'z1_nombrar', unless: 'z1_nombre', if: 'has_eco' }],
    grass: [['gatito', 24, 3, 5], ['pajarito', 24, 3, 5], ['oruga', 18, 3, 5], ['pollito', 14, 3, 5], ['piedrita', 10, 4, 6], ['florecita', 8, 4, 6], ['perrito', 6, 5, 6]], night: [['aranita', 26, 4, 6], ['estrellita', 8, 5, 6]], water: [['pececito', 8, 4, 7], ['gotita', 1, 5, 6]], rate: .12,
  },
};
// What people say changes three times: before the first stamp, after it (sello1), after the credits (fin).
const world = () => import('../../game/world.js');
export const scripts = {
  // --- the dock. Short: hello, how are you, and then the player walks.
  async z1_llegada(s) {
    const { M } = await world(); M.hour = 7.2; // the first day always begins at dawn (the real clock takes over after the laboratory)
    s.show('rosa', 19, 23, 'down'); s.show('nico', 18, 23, 'down'); await s.fade('in', 1200); await s.wait(400);
    await s.emote('rosa', '!'); await s.say('rosa', '{¡Ya está aquí! ¡Ya está aquí!|Our guest is here! Our guest is here!|3}', 'happy'); await s.walk('rosa', 'down 5', 7);
    await s.say('rosa', '{¡Hola! ¡Hola, hola, hola!|Hello! Hello, hello, hello!|0} {Yo soy Rosa.|I am Rosa.|1}', 'happy');
    const a = await s.ask('rosa', '{¡Bienvenid<o|a> a la Isla Eñe!|Welcome to Isla Eñe!|1} {¿Cómo estás?|How are you?|1}', [['{Bien, gracias.|Fine, thank you.|1}', 0], ['{Tengo hambre.|I am hungry.|2}', 1], ['{…¿Hola?|…Hello?|0}', 2]]);
    if (a === 0) await s.say('rosa', '{¡Bien! ¡Dice «bien, gracias»!|Fine! "Fine, thank you", just like that!|2} {¿Escuchas, Nico?|Do you hear that, Nico?|3}', 'happy');
    if (a === 1) { await s.emote('rosa', '♥'); await s.say('rosa', '{¿Hambre? ¡Hambre!|Hungry? HUNGRY!|2} {¡Mi palabra favorita!|My favourite word!|1}', 'surprised'); }
    if (a === 2) await s.say('rosa', '{«Hola» es perfecto.|"Hola" is perfect.|1} {Con «hola» empieza todo.|Everything begins with "hola".|4}', 'happy');
    await s.walk('nico', 'down 4', 10); s.face('nico', 'right'); await s.say('nico', '{Abuela, tranquila…|Grandma, easy…|2} {Hola. Soy Nico,|Hola. I am Nico,|1} {su nieto.|her grandson.|2}', 'neutral');
    await s.say('nico', '{Aquí hablamos español. Contigo, despacio.|We speak Spanish here. With you, slowly.|3} {Por ahora.|For now.|3}', 'happy');
    await s.emote('rosa', '!'); await s.say('rosa', '{¡La sopa!|The soup!|1} {¡La sopa está sola!|The soup is all alone!|2}', 'surprised'); await s.walk('rosa', 'up 6', 5); s.hide('rosa');
    s.face('nico', 'down'); await s.say('nico', '{Nuestra casa es la casa azul.|Our house is the blue house.|3} {Di «hola» a todos. Es gratis.|Say "hola" to everybody. It is free.|3}', 'happy'); await s.walk('nico', 'up 5', 7); s.hide('nico'); s.show('nico', 18, 3, 'down');
    s.set('z1_muelle'); await s.say(null, s.I.touch ? 'Drag your thumb anywhere: walk. Further out: run. Or tap a place, a thing or a person to go there. Say hello to anyone you like!' : 'Arrow keys: walk. Hold Shift: run. Enter: talk and look at things. Say hello to anyone you like!'); s.quest('main', '{Ve a la casa azul de Rosa.|Go to Rosa\'s blue house.|3}');
  },
  // --- first time in the house: the letter and the sticky notes. Runs on every entry, guarded by flags.
  async z1_casa(s) {
    if (s.has('z1_nota') && !s.has('z1_notas_ok')) return watchNotes(s);
    if (!s.has('z1_muelle') || s.has('z1_llegado')) return;
    s.show('nico', 8, 5, 'down'); await s.walk('player', 'up 3'); s.set('z1_llegado'); await s.say('rosa', '{¡Pasa, pasa!|Come in, come in!|1}', 'happy'); await s.walk('rosa', 'right 3, down 2', 8); s.face('nico', 'left');
    await s.say('rosa', '{Esta es mi casa.|This is my house.|1} {Ahora es tu casa también.|Now it is your house too.|3}', 'happy'); await s.teach('casa'); await s.say('rosa', '{Y esto es para ti.|And this is for you.|3}', 'neutral'); s.S.items.carta = 1; await s.jingle('j_objeto'); await s.say(null, '{Recibes la carta.|You receive the letter.|1}');
    await s.carta(); await s.say('rosa', '{No la entiendes. Lo sé.|You do not understand it. I know.|4} {¡Está bien!|That is fine!|2}', 'happy'); await s.say('rosa', '{Un día vas a leer esta carta.|One day you are going to read this letter.|5} {Y yo voy a llorar.|And I am going to cry.|6}', 'sad'); await s.say(null, 'Every word you learn lights up in the letter. You can open it from the menu (M) at any time.');
    await s.say('nico', '{Toma. Notas adhesivas.|Here. Sticky notes.|4} {Para aprender, pon notas en todo.|To learn, put notes on everything.|5}', 'happy'); await s.say('nico', '{La mesa. La silla. La abuela.|The table. The chair. Grandma.|1}', 'happy'); s.face('rosa', 'right'); await s.say('rosa', '{¡La abuela no!|Not Grandma!|1}', 'surprised');
    s.set('z1_nota'); await s.walk('rosa', 'up 2, left 3', 8); s.face('rosa', 'down'); await s.walk('nico', 'down 2'); s.face('nico', 'left'); await s.say(null, 'Things that glint do not have a note yet. Face one and press Enter to label it.');
    s.quest('main', '{Pon notas en tres cosas de la casa.|Put notes on three things in the house.|4}'); await watchNotes(s);
  },
  async z1_rosa(s) {
    if (!s.has('z1_llegado') && !s.has('has_eco')) return;
    if (!s.has('z1_notas_ok') && Object.keys(s.S.labels).length >= 3) return s.run('z1_nico_casa');
    if (!s.has('z1_notas_ok')) { await s.say('rosa', '{¡Mira la casa! ¡Toca todo!|Look at the house! Touch everything!|4} {Menos la sopa.|Except the soup.|4}', 'happy'); return; }
    if (!s.has('has_eco')) { await s.say('rosa', '{La Profesora Peña te espera.|Professor Peña is waiting for you.|4} {Su casa es grande, a la derecha.|Her building is big, on the right.|4}', 'happy'); return; }
    if (s.has('fin')) await s.say('rosa', '{Mateo viene a cenar. Sesenta años tarde.|Mateo is coming to dinner. Sixty years late.|7} {Pero trae pan.|But he brings bread.|5}', 'happy');
    else if (s.has('sello1') && !s.has('z1_rosa_sello')) { s.set('z1_rosa_sello'); await s.say('rosa', '{¡Un sello! ¡Un sello de verdad!|A stamp! A real stamp!|2} {Se lo cuento a toda la plaza.|I am telling the whole square.|7}', 'happy'); }
    const a = await s.ask('rosa', '{¡Mi niñ<o|a>! ¿Qué quieres?|My child! What would you like?|2}', [['{Descansar|Rest|1}', 'r'], ['{Leer la carta|Read the letter|2}', 'c'], ['{Un abrazo|A hug|2}', 'h'], ['{Nada, gracias|Nothing, thanks|1}', 0]], { cancel: 0 });
    if (a === 'r') { await s.say('rosa', '{Come, duerme, y mañana más.|Eat, sleep, and tomorrow we go on.|5}', 'happy'); await s.heal(); } if (a === 'c') await s.carta(); if (a === 'h') { await s.emote('rosa', '♥'); await s.say('rosa', ['{Tu español crece como una planta.|Your Spanish is growing like a plant.|5}', '{Hoy hablas mejor que ayer.|Today you speak better than yesterday.|6}', '{Cada error es una puerta, ¿eh?|Every mistake is a door, eh?|4}'][Math.random() * 3 | 0], 'happy'); }
  },
  // the soup: forbidden, and therefore worth three visits
  async z1_sopa(s) {
    if (!s.S.labels.cocina) { s.S.labels.cocina = Date.now(); s.sfx('stick'); await s.teach('cocina'); return; }
    const n = (s.get('z1_sopa') || 0) + 1; s.set('z1_sopa', n); if (n === 1) { await s.emote('rosa', '!'); await s.say('rosa', '{¡La sopa no!|Not the soup!|1} {La sopa es para la cena.|The soup is for dinner.|4}', 'surprised'); }
    else if (n === 2) { await s.emote('rosa', '…'); await s.say('rosa', '{…Bueno. Una cucharada.|…All right. One spoonful.|3} {Pequeña.|A small one.|2}', 'neutral'); await s.teach('sopa'); await s.heal(); }
    else await s.say('rosa', s.has('fin') ? '{Come, come. Mateo ya comió cuatro platos.|Eat, eat. Mateo has already had four bowls.|7}' : '{La cuchara es más grande cada día.|The spoon is bigger every day.|5}', 'happy');
  },
  async z1_nico_casa(s) {
    const n = Object.keys(s.S.labels).length; if (n < 3) { await s.say('nico', ['{No tienes notas.|You have no notes.|2} {¡Tres, por favor!|Three, please!|1}', '{Tienes una nota.|You have one note.|2} {¡Tres, por favor!|Three, please!|1}', '{Tienes dos notas.|You have two notes.|2} {¡Una más!|One more!|2}'][n], 'neutral'); return; }
    if (s.has('z1_notas_ok')) return; await s.emote('nico', '!'); await s.say('nico', '{¡Tres notas! ¡Muy bien!|Three notes! Very good!|1} {Ya tienes tres palabras.|You already have three words.|4}', 'happy'); await s.say('nico', '{La Profesora Peña quiere verte.|Professor Peña wants to see you.|4} {Es… un poco rara. Pero buena.|She is… a bit odd. But nice.|4}', 'happy'); s.show('nico', ...s.at('nico'), 'left'); s.set('z1_notas_ok'); s.quest('main', '{Ve al laboratorio de la Profesora Peña.|Go to Professor Peña\'s laboratory.|4}'); await s.walk('nico', 'down 2, left 1', 9); s.hide('nico');
  },
  async z1_sube(s) { await s.warp('casa_rosa_2@sube', true); }, async z1_baja(s) { await s.warp('casa_rosa@escalera', true); },
  async z1_foto(s) {
    s.learn('foto'); s.S.labels.foto ||= Date.now();
    if (s.has('fin')) { await s.say(null, '{Rosa, con su maleta. Y Mateo, con el pelo negro.|Rosa, with her suitcase. And Mateo, with black hair.|5}'); await s.say(null, '{Al lado hay una foto nueva. Estás tú.|Next to it there is a new photo. You are in it.|5}'); return; }
    await s.say(null, '{Una foto vieja: una chica con una maleta y un chico alto.|An old photo: a girl with a suitcase and a tall boy.|6}'); await s.say(null, '{Detrás dice: «luz».|On the back it says: "luz".|4}');
  },
  async z1_nico_norte(s) {
    if (s.has('z1_muelle') && !s.has('z1_llegado')) { await s.say('nico', '{¡No, no! Nuestra casa es la azul.|No, no! Our house is the blue one.|2} {A la izquierda. Con sopa.|On the left. With soup.|3}', 'happy'); return; }
    await s.say('nico', '{¡Alto! Sin un Eco, no puedes pasar.|Stop! Without an Eco, you cannot pass.|3} {El Silencio está en el camino.|The Silence is on the road.|5}', 'neutral'); await s.say('nico', '{Primero, la Profesora Peña.|First, Professor Peña.|2}');
  },
  async z1_bloqueo(s) { s.face('nico', 'down'); await s.run('z1_nico_norte'); await s.walk('player', 'down 1'); },
  // --- the lab: the first word
  async z1_pena(s) {
    if (s.has('has_eco')) return penaLater(s);
    if (s.has('z1_muelle') && !s.has('z1_llegado')) { await s.say('pena', '{¡Hola! ¡Eres tú! Pero primero, Rosa.|Hello! It is you! But first, Rosa.|2} {Nadie puede pensar sin sopa.|Nobody can think without soup.|4}', 'happy'); return; }
    s.set('z1_notas_ok'); const { M } = await world();
    await s.say('pena', '{¡Un momento, un momento! Busco mi…|One moment, one moment! I am looking for my…|3} {mi…|my…|1} {la cosa para los ojos.|the thing for the eyes.|4}', 'surprised');
    await s.ask('pena', '{¿Dónde está?|Where is it?|2}', [['{¡En la cabeza!|On your head!|2}', 1], ['{¿En la mesa?|On the table?|2}', 0], ['{No sé.|I do not know.|2}', 0]]); s.learn('cabeza'); await s.say('pena', '{¡En la cabeza! ¡Siempre en la cabeza!|On my head! Always on my head!|1}', 'happy');
    if (s.S.startLvl) await s.say('pena', '{¡Eres tú! ¿Ya hablas un poco de español?|It is you! You already speak some Spanish?|3} {¡Mejor! Siempre hay palabras nuevas.|Even better! There are always new words.|4}', 'surprised'); else await s.say('pena', '{¡Eres tú! ¡Por fin!|It is you! At last!|1} {¿No hablas español? ¿Nada? ¡Qué suerte!|You speak no Spanish? None? What luck!|3}', 'surprised');
    await s.say('pena', '{En esta isla, las palabras están vivas.|On this island, words are alive.|5} {Una palabra con corazón deja un Eco.|A word said with heart leaves an Eco.|5}', 'happy');
    await s.say('pena', '{Pero hay un problema: el Silencio.|But there is a problem: the Silence.|1} {Todos olvidamos palabras.|We are all forgetting words.|5}', 'sad'); await s.say('pena', '{Ayer olvidé la palabra… la palabra…|Yesterday I forgot the word… the word…|6}', 'sad'); await s.emote('pena', '…'); await s.say('pena', '{¿Ves?|You see?|2} {Y una palabra olvidada no vuelve.|And a forgotten word does not come back.|6}', 'sad');
    await s.say('pena', '{Pero para ti todo es nuevo.|But for you everything is new.|4} {No saber… ¡es tu poder!|Not knowing… is your power!|5}', 'happy');
    await s.say('pena', '{En la pizarra hay tres palabras.|There are three words on the blackboard.|4} {Di una. ¡Con corazón!|Say one. With heart!|3}', 'happy'); const id = await starter(s); s.learn(id === 'llamita' ? 'llama' : id === 'gotita' ? 'gota' : 'hoja'); await s.gift(id, 5); s.set('starter', id);
    await s.say('pena', '{¡Nació! ¡Nació de tu voz!|It was born! Born from your voice!|5}', 'surprised'); await s.say('pena', '{«-ita» significa «pequeña».|"-ita" means "small".|2} {Un día va a ser grande. Como tú.|One day it will be big. Like you.|5}', 'happy');
    s.show('nico', 7, 9, 'up'); s.sfx('door'); await s.walk('nico', 'up 1, left 1, up 3', 9); const [px] = s.at('player'); s.face('player', px > 6 ? 'left' : 'down'); s.face('nico', px > 6 ? 'right' : 'up');
    await s.say('nico', '{¿Ya tienes un Eco? ¡No es justo!|You already have an Eco? No fair!|4} {¡Gatito, ven! ¡Vamos a practicar!|Gatito, come! Let us practise!|3}', 'surprised');
    await s.say(null, 'BATTLE: choose HABLAR and a move, then answer. Right answers hit harder and fill your VOZ. When a rival attacks, react: EL or LA? Mistakes are fine. They teach you.');
    const w = await s.battle({ who: 'nico', team: [['gatito', 3]], topic: 'genero', canLose: true, intro: '{¡Escucha bien y habla fuerte!|Listen well and speak up!|4}', win: '{¡Guau! ¿Es tu primer día?|Wow! Is this your first day?|2}', reward: 60 });
    await s.say('nico', w ? '{Sabes tres palabras y ya ganas…|You know three words and you already win…|4}' : '{¡Gané! Pero tú aprendes muy rápido.|I won! But you learn very fast.|4}', 'happy'); await s.heal(); await s.say('pena', '{Toma este cuaderno.|Take this notebook.|2} {Escribe aquí cada Eco y cada palabra.|Write every Eco and every word here.|5}', 'happy'); s.set('has_cuaderno');
    await s.say('pena', '{Al norte hay un mercado. Está gris.|To the north there is a market. It is grey.|5} {La Maestra Lupe necesita ayuda.|Maestra Lupe needs help.|4}', 'sad'); await s.say('nico', '{¡Yo voy primero!|I am going first!|2} {¡Hasta luego!|See you later!|1}', 'happy'); await s.walk('nico', 'down 3, right 1, down 1', 7); s.hide('nico'); await s.give('te', 3);
    await s.say('pena', '{En el camino, los Ecos esperan su nombre.|On the road, the Ecos are waiting for their name.|5} {Con «el» o con «la».|With "el" or with "la".|1}', 'neutral'); await s.lesson('genero'); M.hour = undefined; s.quest('main', '{Ve al norte: Villa Mercado.|Go north: Villa Mercado.|3}');
  },
  async z1_estu(s) {
    if (s.has('fin')) { await s.say('estu', '{Ya sé todas las palabras con «ñ».|Now I know all the words with "ñ".|5} {Ahora empiezo con la «z». Qué sueño.|Now I am starting on "z". So sleepy.|6}'); return; }
    if (!s.has('z1_estu')) { s.set('z1_estu'); await s.say('estu', '{Estudio las palabras con «ñ».|I study the words with "ñ".|4} {Niño, año, sueño, mañana…|Child, year, dream, tomorrow…|5}'); await s.say('estu', '{Sin la ñ, «año» es… otra cosa.|Without the ñ, "año" is… something else.|6} {¡Cuidado!|Careful!|1}'); return; }
    await s.say('estu', s.has('z1_buho') ? '{¿Encontraste el búho? ¿Y qué lee?|You found the owl? And what does he read?|5}' : '{En la Ruta 1 vive un búho. Duerme en un tronco.|An owl lives on Route 1. He sleeps in a log.|4} {Para él, el día es la noche.|For him, day is night.|4}');
  },
  async z1_paco(s) {
    if (s.has('fin')) { await s.say('paco', '{El faro tiene luz. ¡Los peces me ven!|The lighthouse has light. The fish can see me!|5} {Ahora digo «buenas noches» también.|Now I say "good night" too.|4}', 'happy'); return; }
    if (!s.has('z1_paco')) { await s.say('paco', '{Buenos días.|Good morning.|0} {Yo digo «buenos días» todo el día.|I say "good morning" all day.|3}'); await s.say('paco', '{Por la noche es «buenas noches».|At night it is "buenas noches".|2} {Pero los peces no dicen nada.|But the fish say nothing.|4}', 'happy'); s.set('z1_paco'); await s.teach('buenos_dias', 'buenas_noches'); return; }
    if (s.has('sello1') && !s.has('z1_paco2')) { s.set('z1_paco2'); await s.say('paco', '{Hoy un pez me dice «buenos días».|Today a fish says "good morning" to me.|4} {O necesito dormir.|Or I need to sleep.|4}', 'happy'); return; }
    await s.say('paco', s.has('has_eco') ? '{Mira el agua. Pulsa Enter y espera.|Face the water. Press Enter and wait.|5} {Cuando escuches «¡ya!»… ¡rápido!|When you hear "¡ya!"… quick!|4}' : '{Con un Eco, puedes pescar aquí.|With an Eco, you can fish here.|4} {Sin un Eco, puedes mirar el agua. También es bueno.|Without one, you can look at the water. That is good too.|5}');
  },
  async z1_nina(s) {
    if (s.has('fin')) { await s.say('nina1', '{El faro mira mi ventana cada noche.|The lighthouse looks at my window every night.|6} {Ya no tengo miedo.|I am not afraid any more.|5}'); return; }
    if (s.has('sello1')) { await s.say('nina1', '{¡Hablas mucho! ¿Ya tienes cuatro años?|You talk a lot! Are you four now?|3}'); return; }
    const a = await s.ask('nina1', '{¡Hola! ¿Cómo te llamas?|Hi! What is your name?|1}', [['{Me llamo |My name is |1}<name>.', 1], ['{Estoy bien, gracias.|I am fine, thanks.|1}', 0], ['{Tengo tres años.|I am three years old.|2}', 2]]);
    if (a === 1) { await s.say('nina1', '{¡Qué nombre tan bonito!|What a pretty name!|3}'); if (!s.has('z1_nina')) { s.set('z1_nina'); await s.coins(20); } } else if (a === 2) await s.say('nina1', '{¿Tres? ¡Eres muy grande!|Three? You are very big!|3}'); else await s.say('nina1', '{Jaja. ¡No, no! Tu nombre.|Haha. No, no! Your name.|2} {¿Cómo te llamas?|What is your name?|1}');
  },
  async z1_mujer(s) {
    if (s.has('fin')) { await s.say('mujer1', '{Rosa cocina para toda la isla.|Rosa cooks for the whole island.|5} {Y todavía sobra sopa.|And there is still soup left.|7}'); return; }
    if (s.has('sello1')) { await s.say('mujer1', '{Rosa habla de ti en la plaza. Mucho.|Rosa talks about you in the square. A lot.|4} {Ya sé tu comida favorita.|I already know your favourite food.|5}'); return; }
    await s.say('mujer1', '{La casa de Rosa es la casa azul.|Rosa\'s house is the blue house.|3} {Huele a sopa.|It smells of soup.|5}'); await s.say('mujer1', '{Rosa cocina para diez personas.|Rosa cooks for ten people.|4} {Son dos. ¡Ahora tres!|There are two of them. Now three!|3}');
  },
  async z1_abuelo(s) {
    if (s.has('fin')) { await s.say('abuelo1', '{¡Mateo! ¡Se llama Mateo!|Mateo! His name is Mateo!|3} {Esta vez lo escribo en la mano.|This time I am writing it on my hand.|7}'); return; }
    if (s.has('sello1')) { await s.say('abuelo1', '{Recuerdo un cuento del faro.|I remember a story from the lighthouse.|6} {Empieza: «Había una vez…». Y ya está.|It begins: "Once upon a time…". And that is all.|7}'); return; }
    await s.say('abuelo1', '{Antes, el faro tenía luz.|Once, the lighthouse had light.|7} {Y un hombre contaba historias.|And a man used to tell stories.|7}'); await s.say('abuelo1', '{¿Su nombre? No me acuerdo.|His name? I do not remember.|6} {Nadie se acuerda.|Nobody does.|6}'); await s.emote('abuelo1', '…');
  },
  // running joke in three acts: the tourist who is not pregnant
  async z1_turista(s) {
    if (s.has('fin')) { await s.say('turista1', '{¡Mi hermana está embarazada! De verdad.|My sister is pregnant! For real.|5} {¡Y yo ya tengo toda la ropa!|And I already have all the clothes!|5}'); return; }
    if (s.has('sello1')) { await s.say('turista1', '{Ahora digo «tengo vergüenza». ¡Bien!|Now I say "I am embarrassed". Good!|4} {Pero me quedo con el gorrito.|But I am keeping the little hat.|6}'); return; }
    await s.say('turista1', '{Yo digo: «Estoy embarazado».|I say: "Estoy embarazado".|2} {¡Y todos me traen ropa de bebé!|And everybody brings me baby clothes!|5}'); await s.say(null, 'It looks like "embarrassed". It means PREGNANT. For "I am embarrassed", say «Tengo vergüenza».');
  },
  // the painter and the line of the Ñ (it is a very small bird; see the lighthouse)
  async z1_pintor(s) {
    if (s.has('fin')) { await s.say('pintor', '{¡Isla Eñe! ¡Perfecto!|Isla Eñe! Perfect!|1} {La línea duerme. No hables fuerte.|The line is asleep. Do not talk loudly.|4}'); return; }
    if (s.has('sello1')) { await s.say('pintor', '{La línea de la Ñ está en un árbol.|The line of the Ñ is in a tree.|5} {¡Tiene plumas! Y yo no tengo escalera.|It has feathers! And I have no ladder.|6}'); return; }
    await s.say('pintor', '{Mira: «Isla Ene». Falta la línea de la Ñ.|Look: "Isla Ene". The line of the Ñ is missing.|4}'); await s.say('pintor', '{Pongo la línea en la N…|I put the line on the N…|4} {¡y se va volando!|and it flies away!|5}'); await s.emote('pintor', '…');
  },
  async z1_viajero(s) {
    if (s.has('fin')) { await s.say('viajero', '{¿Y si es una sola doctora?|What if there is only one doctor?|5} {¿Una doctora muy, muy rápida?|One very, very fast doctor?|4}'); return; }
    if (s.has('sello1')) { await s.say('viajero', '{En el mercado también hay una. ¡Igual!|There is one at the market too. Identical!|4} {Hasta el té es igual.|Even the tea is identical.|5}'); return; }
    await s.say('viajero', '{Esta fonda es fantástica.|This inn is fantastic.|1} {La doctora tiene muchas hermanas.|The doctor has many sisters.|4}'); await s.say('viajero', '{Una en cada pueblo. Todas iguales.|One in every town. All identical.|5}');
  },
  async z1_madre(s) {
    if (s.has('fin')) { await s.say('madre', '{El gorrito ya tiene un bebé.|The little hat has a baby at last.|5} {Leo quiere uno también. Un gorrito.|Leo wants one too. A hat.|4}'); return; }
    if (s.has('z1_madre')) { await s.say('madre', '{Hago un gorrito para el bebé del turista.|I am making a little hat for the tourist\'s baby.|5} {¡Está tan contento!|He is so happy!|3}'); return; }
    s.set('z1_madre'); await s.say('madre', '{Hola, pasa. Mi casa es tu casa.|Hello, come in. My house is your house.|2}'); const a = await s.ask('madre', '{Leo no come verdura.|Leo does not eat vegetables.|3} {¿Tú comes verdura?|Do you eat vegetables?|3}', [['{Sí, todos los días.|Yes, every day.|3}', 1], ['{No, gracias.|No, thank you.|1}', 0]]); await s.say('madre', a ? '{¿Escuchas, Leo? ¡Todos los días!|Do you hear, Leo? Every day!|3}' : '{Ay. Otro Leo.|Oh dear. Another Leo.|2}');
  },
  async z1_nino(s) {
    if (s.has('fin')) { await s.say('nino1', '{Hoy como verdura. Una.|Today I am eating vegetables. One.|3}'); return; }
    if (s.has('sello1')) { await s.say('nino1', '{La Maestra Lupe hace pan de verdura.|Maestra Lupe makes vegetable bread.|4} {¡Es una trampa!|It is a trap!|4}'); return; }
    await s.say('nino1', '{No como verdura. Como pan.|I do not eat vegetables. I eat bread.|3} {Pan con pan.|Bread with bread.|2}');
  },
  async z1_papelera(s) {
    if (!s.S.labels.papelera) { s.S.labels.papelera = Date.now(); s.sfx('stick'); await s.teach('papelera'); }
    if (s.has('z1_papelera')) { await s.say(null, '{Un plátano. Es muy viejo.|A banana. It is very old.|2} {Ya es tu amigo.|You are friends by now.|4}'); return; }
    s.set('z1_papelera'); await s.say(null, '{Un plátano. Una moneda. Otra moneda.|A banana. A coin. Another coin.|3}'); await s.coins(15);
  },
  // --- Ruta 1. Nico shows how NOT to name an Eco; then it is the player's turn. The chick starts tired and cannot be knocked out.
  async z1_nombrar(s) {
    if (s.has('z1_nombre')) return; const { M } = await world(), { mini } = await import('../../game/ecoart.js'), { g } = await import('../../core/gfx.js'), K = await import('../../game/creature.js'); const bot = !!window.ECOS?.L.bot;
    s.face('nico', 'left'); await s.say('nico', '{¡Shhh! Mira. En la hierba.|Shhh! Look. In the grass.|2}', 'neutral');
    const c = { x: 12, y: 46, up: 0, j: 0 }; const off = s.layer(() => { if (!c.up || !M.visible) return; const h = Math.round(22 * c.up), sp = mini('pollito', false, 22); g.drawImage(sp, 0, 0, 22, h, Math.round(c.x * 16 - M.camx - 3), Math.round(c.y * 16 - M.camy + 14 - h - c.j), 22, h); }, 1);
    const hop = n => s.tween(260 * n, k => { c.j = Math.abs(Math.sin(k * 3.1416 * n)) * 7; });
    try {
      s.sfx('grass'); await s.tween(220, k => { c.up = k; }); await hop(2); await s.say('nico', '{¡Un pollito! Es fácil: digo su nombre y…|A chick! It is easy: I say its name and…|3}', 'happy'); await s.say('nico', '{¡Ven, pollo frito!|Come here, fried chicken!|3}', 'happy');
      s.sfx('bump'); await hop(3); await s.say(null, '{(El pollito no está contento.)|(The chick is not happy.)|2}'); await s.say('nico', '{Ay. No es su nombre.|Oops. That is not its name.|2} {Ahora tú.|Now you.|1}', 'surprised');
    } finally { c.up = 0; }
    await s.say(null, 'Choose NOMBRAR (name it). First: EL or LA? Then type the missing letters.');
    const p = K.make('pollito', 3); p.hp = Math.max(1, Math.floor(K.maxhp(p) * .3)); let r;
    for (let i = 0; i < 5; i++) {
      r = await s.wild('pollito', 3, { wild: p, noFaint: true }); if (r === 'caught' || bot) break;
      if (r === 'run') await s.say('nico', '{Tranquil<o|a>. El pollito también tiene miedo.|Easy. The chick is scared too.|4} {Otra vez.|Once more.|2}', 'happy'); else await s.say('nico', '{¡Uf! Está muy cansado. Ahora, su nombre.|Phew! It is very tired. Now, its name.|3} {¡NOMBRAR!|NOMBRAR!|0}', 'surprised');
    }
    off(); s.set('z1_nombre'); s.show('nico', 14, 46, 'left'); if (r === 'caught') { p.hp = K.maxhp(p); await s.say('nico', '{¡Pollito! ¡Claro!|Pollito! Of course!|1} {«Pollo» es comida. «Pollito» es un amigo.|"Pollo" is food. "Pollito" is a friend.|3}', 'happy'); } else await s.say('nico', '{Hay más Ecos en la hierba.|There are more Ecos in the grass.|3} {¡Todos tienen nombre!|They all have a name!|3}', 'happy');
    await s.say('nico', '{Toma. Con una lupa ves más letras.|Here. With a magnifier you see more letters.|4}', 'happy'); await s.give('lupa', 3); await s.say('nico', '{¡Nos vemos en el mercado!|See you at the market!|3} {Tengo hambre. ¡Pero no de pollo!|I am hungry. But not for chicken!|3}', 'happy'); await s.walk('nico', 'up 4, left 5', 7); s.hide('nico');
  },
  // the snoring log: by day an owl needs «buenas noches»
  async z1_tronco(s) {
    if (!s.S.labels.tronco) { s.S.labels.tronco = Date.now(); s.sfx('stick'); await s.teach('tronco'); }
    if (s.has('z1_buho')) { await s.say(null, '{El tronco está vacío. Hay un libro muy pequeño.|The log is empty. There is a very small book.|4}'); return; }
    await s.say(null, '{Un ruido en el tronco: «Zzz…».|A noise in the log: "Zzz…".|2} {¡El tronco duerme!|The log is asleep!|3}');
    const a = await s.ask(null, '{¿Qué dices?|What do you say?|2}', [['{¡Buenos días!|Good morning!|0}', 1], ['{¡Hola!|Hello!|0}', 2], ['{¡Buenas noches!|Good night!|0}', 3], ['{Nada|Nothing|1}', 0]], { cancel: 0 }); if (!a) return;
    if (a < 3) { await s.say(null, a === 1 ? '{«Cinco minutos más, por favor…»|"Five more minutes, please…"|3}' : '{«¿Hola? Es muy temprano… Zzz…»|"Hello? It is very early… Zzz…"|4}'); return; }
    await s.shake(500, 3); await s.say(null, '{«¿Ya es de noche? ¡Por fin!»|"Is it night already? At last!"|4}'); const r = await s.wild('buho', 5);
    if (r === 'caught') { s.set('z1_buho'); await s.say(null, '{El búho mira el sol. Te mira a ti.|The owl looks at the sun. He looks at you.|4} {Trae su libro.|He is bringing his book.|4}'); } else await s.say(null, '{El búho vuelve al tronco. «Buenas noches…»|The owl goes back into the log. "Good night…"|4}');
  },
  async z1_granjera(s) {
    if (s.has('fin')) { await s.say('granjera1', '{¡Mis pollitos ya son gallos!|My chicks are roosters now!|4} {Cantan a las cinco. Todos. Ayuda.|They sing at five. All of them. Help.|5}'); return; }
    if (s.has('sello1') && s.has('z1_huevos')) { await s.say('granjera1', '{¡Ya tengo cuatro pollitos!|Now I have four chicks!|2} {Y uno tiene tu nombre.|And one of them has your name.|3}'); return; }
    if (s.has('z1_huevos')) { await s.say('granjera1', '{Cuatro huevos. Hoy también.|Four eggs. Today too.|2} {Los cuento cada hora.|I count them every hour.|5}'); return; }
    const a = await s.ask('granjera1', '{¡Shhh! Cuento mis huevos.|Shhh! I am counting my eggs.|3} {Uno, dos, tres… ¿y después?|One, two, three… and then?|1}', [['{¡Tres y medio!|Three and a half!|0}', 0], ['{¡Cuatro!|Four!|0}', 1], ['{¡Adiós!|Goodbye!|0}', 2]]); s.learn('cuatro');
    if (a === 1) { await s.say('granjera1', '{¡Cuatro! ¡Claro! Siempre me pierdo en el tres.|Four! Of course! I always get lost at three.|4}'); } else await s.say('granjera1', '{Mmm, casi. Uno, dos, tres… ¡cuatro!|Hmm, almost. One, two, three… four!|1} {¡Gracias! Contigo es más fácil.|Thank you! It is easier with you.|4}');
    s.set('z1_huevos'); await s.give('miel');
  },
  async z1_pescador(s) {
    if (!s.has('z1_pez')) { s.set('z1_pez'); await s.say('pesc', '{Aquí hay peces.|There are fish here.|3} {«Pez» en el agua. «Pescado» en el plato.|"Pez" in the water. "Pescado" on the plate.|3}'); await s.say('pesc', '{Si dices «quiero un pez», te dan un amigo.|If you say "quiero un pez", you get a friend.|5}'); return; }
    await s.say('pesc', s.has('fin') ? '{Un pez me pregunta por ti.|A fish is asking me about you.|5} {Dice «buenos días». ¿Quién le enseña?|He says "good morning". Who teaches him?|5}' : '{A veces no es un pez. Es una gota con una flor.|Sometimes it is not a fish. It is a drop with a flower.|3} {Hay muy pocas.|There are very few.|5}');
  },
  async z1_callado_s(s) {
    if (s.has('z1_callado')) return; s.music('callados'); await s.emote('callado', '!'); s.face('player', 'up'); await s.say('callado', '…', 'neutral'); await s.say('callado', '{…Silencio.|…Silence.|1} {No hables.|Do not talk.|3}', 'neutral'); const a = await s.ask('callado', '…', [['{¡Hola!|Hello!|0}', 0], ['…', 1], ['{¿Quién eres?|Who are you?|3}', 2]]);
    if (a === 1) { await s.say('callado', '{…Muy bien. Perfecto. Así.|…Very good. Perfect. Like that.|3}', 'happy'); await s.say('callado', '{¡Ay! ¡Hablé!|Argh! I talked!|4}', 'surprised'); } else await s.say('callado', '{¡Shhh! ¡No digas nada!|Shhh! Say nothing!|4} {¡Las palabras hacen daño!|Words hurt!|6}', 'angry'); await s.walk('callado', 'down 1');
    const ok = await s.battle({ who: 'callado_m', team: [['raton', 5], ['aranita', 6]], name: 'Callado', win: '{¡Noooo! …Digo: «…».|Noooo! …I mean: "…".|3}', reward: 90 }); if (!ok) return; await s.say('callado', '{Don Nadie va a estar enojado.|Don Nadie is going to be angry.|5} {No va a decir nada. Pero enojado.|He will not say anything. But angry.|6}', 'sad'); await s.walk('callado', 'up 5', 6); s.set('z1_callado'); s.hide('callado'); s.amb(); await s.say(null, '{«Nadie» significa «nobody».|"Nadie" means "nobody".|3} {¿Quién es Don Nadie?|Who is Mr Nobody?|2}');
  },
  async z1_callado2(s) {
    if (s.has('fin')) { await s.say('callado2', '{¡HOLA! ¡BUENOS DÍAS! ¡QUÉ ÁRBOL TAN BONITO!|HELLO! GOOD MORNING! WHAT A PRETTY TREE!|3}', 'happy'); await s.say('callado2', '{Perdón. Tengo muchas palabras guardadas.|Sorry. I have a lot of words saved up.|6}', 'happy'); return; }
    await s.say('callado2', '{…Hola.|…Hello.|0}', 'neutral'); await s.say('callado2', '{Practico. En secreto. No se lo digas a nadie.|I am practising. In secret. Do not tell anybody.|5}', 'neutral'); await s.emote('callado2', '!'); await s.say('callado2', '{¡A Don Nadie tampoco!|Not Don Nadie either!|6}', 'surprised');
  },
};
async function penaLater(s) {
  if (!s.has('sello1')) { await s.say('pena', '{Ve al norte. Busca a la Maestra Lupe.|Go north. Look for Maestra Lupe.|4} {¡Y escribe todo en tu cuaderno!|And write everything in your notebook!|4}', 'happy'); return; }
  if (s.has('fin') && !s.has('z1_gafas')) { s.set('z1_gafas'); await s.say('pena', '{¡La palabra! ¡Ya tengo la palabra!|The word! I have the word!|3} {La cosa para los ojos es… es…|The thing for the eyes is… is…|5}', 'surprised'); await s.emote('pena', '…'); await s.say('pena', '{¡Las gafas! ¡Son las GAFAS!|Glasses! They are GLASSES!|2} {…¿Dónde están?|…Where are they?|3}', 'happy'); return; }
  const n = Object.values(s.S.dex).filter(e => e.c).length; await s.say('pena', `{¡Tienes ${n} Ecos! ¡Increíble!|You have ${n} Ecos! Incredible!|3}`, 'happy'); if (n >= 20 && !s.has('pena20')) { s.set('pena20'); await s.say('pena', '{Un regalo: este silbato llama a los Ecos de oro.|A gift: this whistle calls golden Ecos.|6}', 'happy'); await s.give('silbato'); } else await s.say('pena', '{Hay setenta y cinco. Creo.|There are seventy-five. I think.|5} {Contar es difícil.|Counting is hard.|5}');
}
// Nico notices the third note by himself, so the player never has to guess whom to tell.
let watching = null;
async function watchNotes(s) { const { M } = await world(); watching?.(); const off = s.layer(() => { if (s.has('z1_notas_ok') || M.id !== 'casa_rosa') { off(); if (watching === off) watching = null; } else if (!M.lock && !M.pending && Object.keys(s.S.labels).length >= 3) M.pending = 'z1_nico_casa'; }, 1); watching = off; }
// Three words on the blackboard: the player literally speaks one into existence.
async function starter(s) {
  const { eco } = await import('../../game/ecoart.js'); const { W, H, g, text, rect, rrect, C, tint, win, burst } = await import('../../core/gfx.js'); const { drawWord, sayWord } = await import('../../game/ui.js'); const { voice, vkey } = await import('../../core/audio.js');
  const O = [['llamita', 'llama', 'flame (and llama)', '#ff7a2a', 'fuego — cooking & food words'], ['gotita', 'gota', 'drop', '#4aa8f0', 'agua — sea & weather words'], ['hojita', 'hoja', 'leaf', '#4caf50', 'planta — nature & animal words']]; let i = 1, k = 0, typed = '', phase = 0; const off = s.layer(t => { rect(0, 0, W, H, '#4a2f22'); rrect(12, 10, W - 24, 120, '#8a5a34'); rrect(16, 14, W - 32, 112, '#2f5a48'); for (let q = 0; q < 40; q++) rect(20 + (q * 67) % 270, 20 + (q * 31) % 100, 14, 1, '#38654f'); O.forEach(([id, w, en, col], n) => { const x = 66 + n * 94, on = n === i; if (on) { g.globalAlpha = .25 + .1 * Math.sin(t * .1); rrect(x - 42, 20, 84, 100, col); g.globalAlpha = 1; } const sp = eco(id, 'front', 0); g.globalAlpha = on ? .55 + .2 * Math.sin(t * .08) : .2; g.drawImage(tint(sp, '#e8f4e8', id + 'chalk'), x - 32, 24 + (on ? Math.round(Math.sin(t * .08) * 2) : 0)); g.globalAlpha = 1; text(w, x, 94, { font: 'big', al: 'c', col: on ? '#fff' : '#9fbfae' }); text(en, x, 112, { font: 'tiny', al: 'c', col: on ? '#ffe27a' : '#7fa391' }); }); win(4, 134, W - 8, 42, {}); if (phase === 0) { text('Elige una palabra (choose a word): ← →  Enter', W / 2, 144, { al: 'c' }); text(O[i][4], W / 2, 160, { font: 'tiny', al: 'c', col: C.soft }); } else { text('¡Escribe la palabra!  (type it)', W / 2, 141, { font: 'tiny', al: 'c', col: C.soft }); const w = O[i][1]; const x0 = W / 2 - w.length * 9; [...w].forEach((c, q) => text(q < typed.length ? c : '_', x0 + q * 18 + 9, 154, { font: 'big', al: 'c', col: q < typed.length ? O[i][3] : '#c9bda6' })); } }, 65);
  s.I.clear(); voice(vkey('word', 'la ' + O[i][1])); for (; ;) { await s.tick(); const d = (s.I.rep('right') ? 1 : 0) - (s.I.rep('left') ? 1 : 0); if (d) { i = (i + d + 3) % 3; s.sfx('move'); voice(vkey('word', 'la ' + O[i][1])); } if (s.I.hit('a')) { s.sfx('ok'); phase = 1; s.I.clear(); s.I.typing = true; const w = O[i][1]; let back = false; while (typed.length < w.length && !back) { await s.tick(); for (const c of s.I.chars()) { if (c === '\nEscape') { back = true; break; } if (c.toLowerCase() === w[typed.length]) { typed += c.toLowerCase(); s.sfx('letter', typed.length); if (typed.length >= w.length) break; } else if (c.length === 1 && c > ' ') s.sfx('bump'); } } s.I.typing = false; s.I.clear(); if (back) { phase = 0; typed = ''; continue; } break; } }
  voice(vkey('word', 'la ' + O[i][1])); await s.wait(500); s.sfx('evo'); for (let q = 0; q < 5; q++) { burst(66 + i * 94, 60, 16, { c: [O[i][3], '#fff', '#ffe27a'], v: 2 }); await s.wait(130); } await s.flash('#fff', 700); off(); return O[i][0];
}
