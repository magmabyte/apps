// Zone 5 for the autoplayer: critical path, every side quest and every interior.
const back = m => ['exit', m];
export default {
  start: { map: 'ciudad_plata', at: 'atras', zone: 5, lvl: 0, known: 4, sellos: 3, party: [['llama', 24], ['gallo', 23], ['cangrejo', 23], ['pajaro', 24]], flags: ['has_eco', 'has_cuaderno'] },
  steps: [
    ['talk', 'clemente'], ['flag', 'z5_llegada'], ['talk', 'rufino'], ['noflag', 'z5_taxi'], ['use', 2, 24],
    // five signs
    ['talk', 'turista5'], ['use', 7, 36], ['flag', 'z5_s_hotel'], ['talk', 'turista5'], ['talk', 'obrero1'], ['use', 8, 9], ['talk', 'obrero1'], ['run', 'z5_hospital'], ['talk', 'estu5'], ['use', 15, 9], ['talk', 'estu5'], ['talk', 'pura'], ['use', 21, 9], ['talk', 'pura'], ['talk', 'hambre'], ['use', 34, 22], ['talk', 'hambre'], ['flag', 'z5_carteles'], ['add', 'gato', 25], /* befriended in the park: wild gato 23-25 */
    // interiors and people
    ['exit', 'fonda_plata'], /* doctora is the shared engine menu; with seals the bot may take her bus to another zone */ ['talk', 'insomne'], back('ciudad_plata'), ['exit', 'tienda_plata'], ['talk', 'cliente'], back('ciudad_plata'), ['exit', 'farmacia_plata'], ['talk', 'farma'], ['talk', 'farma'], back('ciudad_plata'),
    ['exit', 'museo_plata'], ['talk', 'tic'], ['talk', 'tic'], ['talk', 'tic'], ['use', 11, 1], ['talk', 'guarda'], ['talk', 'nino5'], ['exit', 'azotea_plata'], ['talk', 'astro'], ['use', 13, 6], ['use', 7, 7], ['exit', 'museo_plata'], back('ciudad_plata'),
    ['exit', 'cafe_plata'], ['talk', 'camarero5'], ['flag', 'z5_cafe'], ['talk', 'pianista'], ['talk', 'poeta'], back('ciudad_plata'), ['exit', 'casa_irma'], ['talk', 'irma'], ['flag', 'z5_irma'], back('ciudad_plata'),
    ['talk', 'malena'], ['talk', 'malena'], ['talk', 'berta'], ['talk', 'bruno'], ['talk', 'zoe'], ['talk', 'ajedrez'], ['talk', 'pesc5'], ['talk', 'lampara5'], ['talk', 'obrero2'], ['talk', 'bando'], ['talk', 'mimo'], ['use', 25, 33], ['use', 14, 45], ['use', 34, 2], ['use', 41, 3], ['use', 2, 21], ['use', 50, 38], ['use', 37, 44], ['use', 51, 24],
    // taxi, Astor
    ['talk', 'portero'], ['noflag', 'open:z5_mudo_puerta'], ['talk', 'rufino'], ['flag', 'z5_taxi'], ['talk', 'rufino'], ['exit', 'milonga'], ['talk', 'par1'], ['talk', 'viuda'], ['talk', 'alumno'], ['talk', 'astor'], ['flag', 'z5_astor1'], ['talk', 'astor'], back('ciudad_plata'), ['to', 25, 4], ['run', 'z5_norte'], ['noflag', 'sello4'],
    // the Mute Building
    ['talk', 'portero'], ['flag', 'open:z5_mudo_puerta'], ['talk', 'nico_e1'], ['talk', 'recep'], ['flag', 'z5_form'], ['talk', 'espera1'], ['talk', 'espera2'], ['use', 9, 2], ['exit', 'edificio_2'], ['talk', 'nico_e2'], ['talk', 'profe'], ['talk', 'alum1'], ['talk', 'alum2'], ['talk', 'ramiro'], ['until', 'z5_dora', ['talk', 'dora']], ['talk', 'guardia3'], ['use', 1, 18], ['noflag', 'z5_agenda'], ['to', 20, 14], ['use', 19, 17], ['flag', 'z5_agenda'], ['talk', 'muro2'],
    ['exit', 'edificio_3'], ['to', 8, 8], ['flag', 'z5_vega'], ['use', 8, 2], ['exit', 'edificio_2'], ['talk', 'ramiro'], ['flag', 'z5_dora_casa'], ['talk', 'profe'], ['exit', 'edificio_1'], ['talk', 'recep'], ['talk', 'espera1'], ['talk', 'guardia1b'], back('ciudad_plata'), ['flag', 'z5_suena'], ['talk', 'portero2'], ['talk', 'guardia'], ['noflag', 'sello4'],
    // Rosa, the dance, the duel
    ['use', 40, 10], ['flag', 'z5_rosa_tel'], ['use', 40, 10], ['talk', 'clemente'], ['exit', 'milonga'], ['talk', 'astor'], ['flag', 'sello4'], ['talk', 'par2'], ['talk', 'astor'], back('ciudad_plata'), ['exit', 'casa_irma'], ['talk', 'irma'], ['talk', 'dora2'], back('ciudad_plata'), ['exit', 'edificio_1'], ['talk', 'recep'], back('ciudad_plata'), ['talk', 'portero2'], ['talk', 'lampara5'], ['talk', 'clemente'], ['talk', 'pesc5'], ['talk', 'guardia'], ['use', 1, 2],
    // the desert
    ['exit', 'desierto_nada'], ['flag', 'z5_desierto'], ['flag', 'z5_voz'], ['until', 'z5_car_si', ['talk', 'jefa0']], ['use', 19, 48], ['use', 20, 46], ['use', 30, 51], ['use', 31, 45], ['talk', 'paciencio'], ['talk', 'd1'], ['flag', 'z5_d1'], ['talk', 'v0d1'], ['use', 11, 48], ['flag', 'z5_p_quien'], ['talk', 'sombra'], ['talk', 'd2'], ['flag', 'z5_car1'], ['use', 14, 35], ['use', 5, 36], ['use', 31, 36], ['use', 31, 40], ['talk', 'd3'], ['flag', 'z5_d3'], ['talk', 'jefa1'], ['talk', 'v1d3'], ['to', 10, 28], ['flag', 'z5_espejismo'], ['talk', 'banista'], ['use', 4, 27], ['use', 5, 28], ['talk', 'hermana'], ['talk', 'd4'], ['talk', 'v1d4'], ['use', 31, 26], ['flag', 'z5_p_por_que'],
    ['talk', 'paciencio'], ['flag', 'z5_bus'], ['to', 17, 25], ['flag', 'z5_esfinge'], ['use', 22, 24], ['use', 23, 24], ['talk', 'pastor5'], ['use', 5, 18], ['talk', 'd5'], ['talk', 'd6'], ['flag', 'z5_car2'], ['use', 30, 14], ['talk', 'jefa2'], ['noflag', 'z5_noche'], ['talk', 'd7'], ['use', 30, 6], ['until', 'z5_noche', ['talk', 'jefa2']], ['talk', 'jefa2'], ['talk', 'v2d6'], ['use', 23, 9], ['use', 28, 8], ['exit', 'alhama_blanca'],
  ],
};
