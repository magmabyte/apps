// Zone 2: Villa Mercado, Bosque Susurro. Full critical path plus every side quest and interior.
export default {
  start: { map: 'villa_mercado', at: 'atras', zone: 2, lvl: 0, known: 1, sellos: 0, party: [['llamita', 7], ['gatito', 7], ['pajarito', 6], ['florecita', 6]], flags: ['has_eco', 'has_cuaderno', 'z1_llegado', 'z1_callado'] },
  steps: [
    ['to', 23, 37], ['flag', 'z2_llego'], ['noflag', 'z2_color'], ['talk', 'chuy'], ['talk', 'nico'], ['talk', 'lupita'], ['talk', 'lupe'], ['flag', 'z2_lupe1'], ['talk', 'eusebio'], ['to', 13, 4], ['noflag', 'sello1'],
    ['exit', 'fonda_mercado'], ['talk', 'insomne'], ['talk', 'doctora'], ['exit', 'villa_mercado'], ['exit', 'casa_carmen'], ['talk', 'carmen'], ['talk', 'hermana'], ['use', 4, 1], ['use', 1, 7], ['exit', 'villa_mercado'],
    ['talk', 'chuy'], ['flag', 'z2_fruta'], ['talk', 'meche'], ['flag', 'z2_viento'], ['use', 8, 32], ['use', 38, 6], ['use', 17, 37], ['flag', 'z2_et3'], ['talk', 'callado'], ['talk', 'meche'], ['flag', 'z2_pan'],
    ['talk', 'papa'], ['until', 'turista', 'z2_turista'], ['until', 'callado', 'z2_callado'], ['talk', 'chisme'], ['talk', 'pesca'], ['use', 42, 6], ['use', 36, 7], ['to', 41, 12], ['run', 'z2_loro'], ['to', 6, 11], ['run', 'z2_ducha'], ['to', 18, 12], ['run', 'z2_siesta'], ['exit', 'mercado_viejo'], ['talk', 'goyo'], ['flag', 'z2_goyo'], ['talk', 'tomatito'], ['talk', 'cebolla'], ['use', 2, 9], ['exit', 'villa_mercado'],
    ['until', 'fermin', 'z2_pescado'], ['flag', 'z2_color'], ['until', 'chema', 'z2_chema'], ['until', 'petra', 'z2_burrito'], ['until', 'pepe', 'z2_pinata'], ['until', 'lupita', 'z2_lupita'], ['talk', 'chuy'], ['use', 12, 26],
    ['exit', 'tienda_mercado'], ['talk', 'tendera'], ['talk', 'indeciso'], ['exit', 'villa_mercado'], ['exit', 'casa_nieves'], ['until', 'nieves', 'z2_gatos'], ['exit', 'villa_mercado'], ['use', 24, 6], ['use', 27, 6], ['use', 44, 39], ['use', 44, 30], ['use', 3, 9],
    ['to', 24, 14], ['flag', 'z2_nico'], ['exit', 'cocina_lupe'], ['talk', 'memo'], ['flag', 'won:cocina_lupe:memo'], ['talk', 'memo'], ['talk', 'tere'], ['talk', 'tere'], ['until', 'lupe', 'sello1'], ['flag', 'z2_receta'], ['talk', 'lupe'], ['talk', 'lupe'], ['talk', 'lupe'], ['exit', 'villa_mercado'], ['talk', 'carmen2'], ['talk', 'eusebio'],
    ['exit', 'bosque_susurro'], ['flag', 'z2_club_ok'], ['talk', 'ines'], ['flag', 'won:bosque_susurro:ines'], ['talk', 'tomas'], ['flag', 'z2_tomas'], ['talk', 'nico'], ['talk', 'sereno'], ['talk', 'sereno'], ['use', 28, 37], ['use', 28, 37], ['use', 25, 35], ['use', 22, 39], ['talk', 'ines_c'], ['use', 21, 35], ['flag', 'z2_buho'], ['talk', 'rita'], ['use', 5, 37], ['talk', 'olvido'], ['talk', 'ramon'], ['use', 33, 46], ['use', 41, 42], ['use', 38, 34], ['talk', 'olvido'], ['flag', 'z2_setas'], ['use', 40, 38],
    ['talk', 'callado1'], ['talk', 'callada2'], ['talk', 'olga'], ['use', 40, 7], ['talk', 'elias'], ['use', 18, 12], ['use', 9, 17], ['flag', 'z2_perro'], ['talk', 'tomas'], ['use', 17, 16], ['use', 30, 14], ['use', 5, 18], ['to', 18, 8], ['flag', 'z2_vega'], ['flag', 'z2_bosque_color'], ['talk', 'tomas2'],
    // the whisper club: all five members beaten, the bear wakes up
    ['flag', 'z2_club_5'], ['talk', 'rita_c'], ['talk', 'olga_c'], ['talk', 'ramon_c'], ['talk', 'elias_c'], ['noflag', 'z2_club_fin'], ['talk', 'sereno'], ['flag', 'z2_club_fin'], ['use', 28, 37], ['use', 28, 37], ['talk', 'sereno'], ['use', 22, 39], ['use', 25, 35],
    ['exit', 'villa_mercado'], ['exit', 'casa_carmen'], ['talk', 'carmen3'], ['flag', 'z2_carmen_fin'], ['exit', 'villa_mercado'], ['exit', 'casa_carmen'], ['talk', 'tomas3'], ['use', 2, 7], ['exit', 'villa_mercado'], ['talk', 'chisme'],
    ['exit', 'cocina_lupe'], ['talk', 'lupe'], ['exit', 'villa_mercado'], ['exit', 'bosque_susurro'], ['use', 34, 5], ['use', 42, 45], ['to', 29, 1], ['flag', 'sello1'],
  ]
  // 'until' = talk a few times: people let you retry until it works (a repeat after success is just small talk)
  .flatMap(st => st[0] === 'until' ? Array(4).fill(['talk', st[1]]) : [st]),
};
