// Zone 4: every musician, the pier, the theatre, the show, all side stories, then Playa Larga to the far exit.
export default {
  start: { map: 'bahia_ritmo', at: 'atras', zone: 4, lvl: 0, known: 3, sellos: 2, party: [['llama', 18], ['gato', 17], ['mariposa', 17], ['piedra', 17]], flags: ['has_eco', 'has_cuaderno'] },
  steps: [
    ['to', 5, 6], ['flag', 'z4_llegado'], ['talk', 'pipo'], ['talk', 'estu4'], ['talk', 'pura'], ['flag', 'z4_gallo'], ['talk', 'pura'], ['use', 40, 4], ['use', 45, 12], ['talk', 'agente'], ['to', 44, 23], ['run', 'z4_bloqueo'], ['noflag', 'sello3'],
    ['talk', 'tono'], ['noflag', 'z4_tono'], ['talk', 'celia'], ['flag', 'z4_celia'], ['talk', 'celia'],
    ['exit', 'casa_musica'], ['talk', 'chispa'], ['talk', 'abuelo4'], ['exit', 'bahia_ritmo'], ['talk', 'tono'], ['flag', 'z4_tono'], ['exit', 'casa_musica'], ['talk', 'chispa'], ['talk', 'chispa'], ['use', 10, 2], ['exit', 'bahia_ritmo'], ['talk', 'marisol'], ['flag', 'z4_marisol'],
    ['exit', 'casa_carmela'], ['talk', 'carmen'], ['flag', 'z4_recado'], ['exit', 'bahia_ritmo'], ['talk', 'ramon'], ['flag', 'z4_ramon'], ['flag', 'z4_recado_ok'], ['talk', 'julio'], ['exit', 'casa_carmela'], ['talk', 'carmen'], ['use', 5, 1], ['exit', 'bahia_ritmo'],
    ['exit', 'casa_yuli'], ['talk', 'hermano'], ['talk', 'yuli'], ['flag', 'z4_yuli'], ['talk', 'hermano'], ['exit', 'bahia_ritmo'],
    ['talk', 'tono2'], ['talk', 'marisol2'], ['talk', 'ramon2'], ['talk', 'yuli2'], ['talk', 't_mimo'], ['talk', 't_trom'], ['talk', 'poeta'], ['flag', 'z4_verso'], ['talk', 'poeta'], ['talk', 'helada'], ['talk', 'helada'], ['talk', 'electricista'], ['talk', 'turista4'], ['talk', 'nina4'],
    ['exit', 'fonda_bahia'], ['talk', 'doctora'], ['talk', 'huesped'], ['exit', 'bahia_ritmo'], ['exit', 'tienda_bahia'], ['talk', 'tendera'], ['talk', 'clienta'], ['exit', 'bahia_ritmo'], ['use', 2, 35], ['use', 13, 19], ['to', 10, 19], ['to', 10, 23], ['to', 11, 20], ['to', 10, 23], ['to', 11, 19], ['to', 10, 22], ['use', 46, 33],
    ['exit', 'teatro_ritmo'], ['talk', 'tramoya'], ['talk', 'acomoda'], ['use', 6, 1], ['flag', 'z4_foto'], ['use', 15, 3], ['exit', 'bahia_ritmo'], ['talk', 'celia'], ['flag', 'z4_altavoz'], ['talk', 'pesc4'], ['flag', 'z4_micro'], ['use', 21, 37],
    ['exit', 'teatro_ritmo'], ['talk', 'coro1'], ['talk', 'coro2'], ['talk', 'tramoya2'], ['talk', 'celia'], ['talk', 'celia'], ['talk', 'celia'], ['talk', 'celia'], ['flag', 'sello3'], ['flag', 'z4_show'], ['exit', 'bahia_ritmo'], ['talk', 'pipo'], ['talk', 'agente'], ['exit', 'casa_carmela'], ['talk', 'carmen'], ['flag', 'z4_carmen_fin'], ['exit', 'bahia_ritmo'], ['exit', 'teatro_ritmo'], ['talk', 'celia'], ['exit', 'bahia_ritmo'], ['exit', 'casa_musica'], ['talk', 'chispa'], ['use', 10, 2], ['exit', 'bahia_ritmo'],
    ['exit', 'playa_larga'], ['use', 1, 21], ['talk', 'perla'], ['talk', 'vera'], ['talk', 'gus'], ['talk', 'santi'], ['use', 14, 11], ['use', 19, 12], ['talk', 't_surf'], ['talk', 'mago'], ['talk', 'mago'], ['talk', 'socorro'], ['talk', 't_nino'], ['use', 6, 23], ['use', 23, 12], ['use', 20, 23], ['flag', 'z4_botella'], ['use', 22, 2],
    ['talk', 't_rojo'], ['talk', 'fogata'], ['talk', 't_mus'], ['use', 31, 3], ['use', 35, 27], ['flag', 'item:playa_larga:0'], ['use', 44, 22], ['talk', 't_pesc'], ['use', 52, 21], ['talk', 't_calf'], ['talk', 't_calm'], ['use', 50, 3], ['talk', 't_bail'],
    ['talk', 'perla'], ['flag', 'z4_perla_fin'], ['to', 53, 12], ['exit', 'bahia_ritmo'], ['to', 47, 24], ['exit', 'playa_larga'],
  ],
};
