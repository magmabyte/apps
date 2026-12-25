// After the credits: the lit lighthouse, its people, Mateo's three legends, the Eñe Cup, the Endless Stairs.
const done = ['has_eco', 'z6_llegado', 'z6_benito', 'z6_alma1', 'z6_blas', 'z6_boda', 'z6_fermin', 'z6_ayer', 'z6_libros', 'z6_permiso', 'z6_nico', 'z6_alma_arriba', 'z6_sombras', 'z6_reto', 'sello5', 'has_cuaderno', 'z6_puerta', 'z7_llegar', 'z7_vega', 'z7_nadie', 'z7_luz', 'fin_luz', 'z7_fiesta', 'fin', 'farol0', 'farol1', 'farol2', 'farol3', 'farol4'];
export default { start: { map: 'torre_1', at: 'atras', zone: 6, lvl: 0, known: 6, sellos: 5, party: [['aguacero', 44], ['gatazo', 43], ['pedrusco', 43], ['estrella', 43], ['flor', 43]], flags: done },
  steps: [['use', 17, 37], ['talk', 'pescador'], ['use', 22, 27], ['talk', 'nena'], ['talk', 'c2b'], ['talk', 'c3b'], ['talk', 'nico'], ['talk', 'nico'], ['talk', 'vega'], ['use', 13, 9], ['use', 3, 11], ['use', 17, 11], ['talk', 'g3'], ['talk', 'g4'], ['use', 10, 2], ['use', 8, 6], ['talk', 'cantante'], ['talk', 'vecino'], ['talk', 'quesera'], ['use', 15, 9], ['use', 14, 2],
    ['talk', 'mateo'], ['run', 'z7_sol'], ['run', 'z7_luna'], ['run', 'z7_ene'], ['run', 'z7_ene'], ['use', 14, 6], ['use', 8, 4], ['use', 6, 1], ['run', 'z7_escalera'], ['run', 'z7_copa_go'],
    ['use', 2, 2], ['use', 2, 2], ['exit', 'torre_1'], ['run', 'z7_escalera'],
    // everyone in Alhama Blanca has something new to say
    ['exit', 'alhama_blanca'], ...['benito2', 'benita', 'blas', 'lucia', 'turista', 'pura2', 'anselmo2', 'curro', 'tapones', 'zapatero', 'poeta', 'pintora'].map(i => ['talk', i]), ['use', 26, 12], ['use', 41, 7], ['use', 25, 39], ['use', 43, 8],
    ['exit', 'campanario'], ['talk', 'fermin'], ['exit', 'alhama_blanca'], ['exit', 'biblioteca'], ['talk', 'eusebio'], ['talk', 'lectora'], ['use', 23, 5], ['talk', 'alma'], ['use', 14, 6], ['exit', 'alhama_blanca'],
    ['exit', 'olivar'], ...['remedios', 'ivan', 'callado_o', 'pastor'].map(i => ['talk', i])] };
