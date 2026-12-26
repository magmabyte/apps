// Alhama Blanca from the desert road to the gate of the tower: the whole critical path, every side quest, every interior.
export default {
  start: { map: 'alhama_blanca', at: 'atras', zone: 6, lvl: 0, known: 5, sellos: 4, party: [['llama', 29], ['gallo', 30], ['cangrejo', 29], ['pajarraco', 29], ['gatazo', 30], ['reloj', 30]], flags: ['has_eco', 'has_cuaderno', 'z5_nico'] },
  steps: [
    ['flag', 'z6_llegado'], ['talk', 'benita'], ['talk', 'turista'], ['talk', 'turista'], ['talk', 'cuentista'], ['talk', 'blas'], ['noflag', 'z6_blas'],
    ['exit', 'fonda_alhama'], ['talk', 'doctora'], ['talk', 'huesped'], ['exit', 'alhama_blanca'], ['exit', 'tienda_alhama'], ['talk', 'cliente'], ['exit', 'alhama_blanca'], ['talk', 'curro'], ['talk', 'tapones'], ['talk', 'poeta'], ['talk', 'pintora'],
    ['to', 38, 6], ['run', 'z6_benito_para'], ['flag', 'z6_benito'], ['use', 43, 8],
    ['exit', 'patio_naranjos'], ['talk', 'nico'], ['noflag', 'z6_nico'], ['talk', 'hermana'], ['talk', 'jardinero'], ['use', 1, 13], ['exit', 'alhama_blanca'],
    ['exit', 'biblioteca'], ['talk', 'fila1'], ['talk', 'fila2'], ['talk', 'lector'], ['use', 23, 5], ['use', 1, 7], ['talk', 'alma'], ['flag', 'z6_alma1'], ['talk', 'alma'], ['talk', 'eusebio'], ['talk', 'lectora'], ['flag', 'z6_lectora'], ['exit', 'alhama_blanca'],
    // Blas
    ['talk', 'zapatero'], ['talk', 'lucia'], ['talk', 'lucia'], ['use', 14, 32], ['exit', 'casa_blas'], ['use', 5, 3], ['use', 6, 1], ['exit', 'alhama_blanca'], ['talk', 'blas'], ['flag', 'z6_blas'], ['talk', 'lucia'], ['talk', 'lucia'], ['flag', 'z6_lucia'],
    // Maripaz, then the olive grove
    ['exit', 'patio_macetas'], ['talk', 'maripaz'], ['talk', 'maripaz'], ['talk', 'maripaz'], ['talk', 'maripaz'], ['flag', 'z6_almohada'], ['talk', 'marido'], ['exit', 'alhama_blanca'],
    ['exit', 'olivar'], ['talk', 'remedios'], ['flag', 'won:olivar:remedios'], ['talk', 'ivan'], ['use', 24, 3], ['talk', 'rocio'], ['talk', 'callado_o'], ['talk', 'mercedes'], ['use', 4, 4], ['flag', 'z6_olivo'], ['use', 6, 4], ['use', 2, 2], ['talk', 'quique'], ['talk', 'pastor'], ['flag', 'z6_libro'], ['use', 2, 28], ['use', 23, 31], ['use', 41, 28], ['use', 42, 7], ['use', 46, 30], ['use', 47, 7],
    // the harvest festival: six baskets on the scale, what everybody says about the stone, the feast
    ['flag', 'z6_fiesta0'], ['noflag', 'z6_fiesta'], ...['remedios', 'ivan', 'rocio', 'quique', 'callado_o', 'mercedes'].flatMap(i => [['flag', 'won:olivar:' + i], ['talk', i]]), ['use', 40, 20], ['use', 38, 14], ['talk', 'severo'], ['flag', 'z6_fiesta'], ['talk', 'severo'], ['use', 42, 15], ['use', 40, 20], ['use', 46, 21], ...['remedios', 'ivan', 'rocio', 'quique', 'callado_o', 'mercedes'].map(i => ['talk', i]), ['use', 4, 4], ['flag', 'z6_olivo_pan'], ['exit', 'alhama_blanca'],
    // the wedding and the bell
    ['talk', 'anselmo'], ['talk', 'pura'], ['exit', 'casa_pura'], ['use', 6, 1], ['use', 3, 4], ['use', 1, 6], ['exit', 'alhama_blanca'], ['talk', 'pura'], ['flag', 'z6_boda'], ['talk', 'pura2'], ['talk', 'anselmo2'],
    ['exit', 'campanario'], ['talk', 'fermin'], ['use', 6, 1], ['use', 6, 5], ['use', 1, 5], ['talk', 'fermin'], ['flag', 'z6_fermin'], ['flag', 'z6_ayer'], ['talk', 'fermin'], ['exit', 'alhama_blanca'],
    ['talk', 'benita'], ['talk', 'curro'], ['talk', 'zapatero'], ['talk', 'tapones'], ['use', 45, 33], ['use', 2, 4], ['use', 45, 21], ['use', 3, 40], ['use', 34, 25],
    ['exit', 'biblioteca'], ['talk', 'eusebio'], ['flag', 'z6_libro_ok'], ['talk', 'alma'], ['flag', 'z6_permiso'], ['exit', 'alhama_blanca'],
    ['exit', 'patio_naranjos'], ['talk', 'nico'], ['flag', 'z6_nico'], ['talk', 'jardinero'], ['talk', 'nico'], ['exit', 'alhama_blanca'],
    ['exit', 'biblioteca'], ['talk', 'alma'], ['flag', 'z6_alma_arriba'], ['use', 23, 5], ['talk', 'nico'], ['talk', 'alma'], ['until', 'sello5', ['talk', 'alma']], ['talk', 'alma'], ['use', 14, 6], ['talk', 'lectora'], ['exit', 'alhama_blanca'],
    ['flag', 'z6_puerta'], ['talk', 'rosa'], ['talk', 'nico'], ['talk', 'benito2'], ['talk', 'poeta'], ['to', 37, 2],
  ],
};
