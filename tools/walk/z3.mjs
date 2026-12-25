// The critical path of Zone 3 (Pueblo Raíz → El Monte → Cueva Eco) plus every side quest and interior, for the autoplayer.
const again = (id, flag, n = 8) => [...Array.from({ length: n }, () => ['talk', id]), ['flag', flag]]; // the player may say 'not yet'
export default {
  start: { map: 'pueblo_raiz', at: 'atras', zone: 3, lvl: 0, known: 2, sellos: 1, party: [['llamita', 13], ['burrito', 12], ['pajaro', 12], ['gato', 13]], flags: ['has_eco', 'has_cuaderno', 'z2_color'] },
  steps: [
    ['to', 21, 38], ['flag', 'z3_llegada'], ['talk', 'illa'], ['talk', 'paz'], ['talk', 'nilo'], ['flag', 'z3_zapato'], ['talk', 'nilo'], ['exit', 'casa_sami'], ['talk', 'sami'], ['talk', 'sami'], ['talk', 'sami'], ['talk', 'sami'], ['talk', 'cliente'], ['exit', 'pueblo_raiz'],
    ['talk', 'amaru'], ['flag', 'z3_amaru'], ['talk', 'amaru'], ['talk', 'amaru'], ['talk', 'amaru'], ['talk', 'amaru'], ['talk', 'kusi'], ['talk', 'tur'], ['talk', 'lia'], ['talk', 'lia'], ['talk', 'lla_juego'], ['talk', 'tino'], ['flag', 'z3_tino'], ['talk', 'tino'],
    ['exit', 'fonda_raiz'], ['talk', 'doctora'], ['talk', 'viajera'], ['talk', 'andino'], ['exit', 'pueblo_raiz'], ['talk', 'ciclo'], ['exit', 'tienda_raiz'], ['talk', 'tendera'], ['talk', 'indeciso'], ['exit', 'pueblo_raiz'],
    ['to', 38, 19], ['run', 'z3_puente'], ['noflag', 'sello2'], ['talk', 'romulo'], ['talk', 'poli'], ['exit', 'escuela_raiz'], ['talk', 'al1'], ['talk', 'rumi'], ['flag', 'z3_rumi'], ['talk', 'rumi'], ['talk', 'al2'], ['use', 5, 1], ['exit', 'pueblo_raiz'],
    ['exit', 'casa_chaska'], ['talk', 'nieto'], ['talk', 'chaska'], ['flag', 'z3_chaska'], ['talk', 'nieto'], ['exit', 'pueblo_raiz'], ['exit', 'taller_raiz'], ['talk', 'sarina'], ...again('hilo', 'z3_hugo_w', 5), ['exit', 'pueblo_raiz'],
    ['talk', 'wayra'], ['talk', 'estela'], ['flag', 'z3_estela'], ['flag', 'z3_curados'], ['talk', 'wayra'], ['flag', 'z3_llamas'], ['talk', 'noche'], ['flag', 'z3_l_n'], ['talk', 'nieve'], ['flag', 'z3_l_b'], ['talk', 'canela'], ['flag', 'z3_l_p'], ['talk', 'flora'], ['talk', 'vieja'], ...again('poli', 'z3_poli_w', 4), ['talk', 'wayra'], ['flag', 'z3_llamas_fin'], ['talk', 'wayra'],
    ['exit', 'jardin_inti'], ...again('aprendiz', 'z3_beno_w', 5), ['talk', 'illa3'], ['talk', 'inti'], ['flag', 'z3_inti'], ['exit', 'pueblo_raiz'], ['talk', 'illa2'], ['exit', 'taller_raiz'], ['talk', 'sarina'], ['flag', 'z3_poncho'], ['use', 6, 4], ['talk', 'hilo'], ['exit', 'pueblo_raiz'],
    ['exit', 'jardin_inti'], ...again('inti', 'sello2'), ['talk', 'inti'], ['talk', 'aprendiz'], ['exit', 'pueblo_raiz'], ['exit', 'casa_chaska'], ['talk', 'chaska'], ['exit', 'pueblo_raiz'], ['talk', 'romulo'], ['talk', 'vieja'],
    ['use', 4, 4], ['use', 38, 42], ['use', 3, 21], ['use', 36, 3], ['use', 43, 22], ['exit', 'ruta_3'],
    ['talk', 'pastor1'], ['talk', 'obrera'], ['talk', 'geo'], ['talk', 'mojado'], ['talk', 'mojado'], ['use', 10, 30], ['use', 10, 30], ['talk', 'tur3'], ['talk', 'gemela'], ['talk', 'princesa'], ['flag', 'z3_princesa'], ['talk', 'princesa2'], ['talk', 'ermita'], ['use', 28, 6], ['use', 29, 5], ['talk', 'yodel'], ...again('nico', 'z3_nico_w'), ['talk', 'nico'],
    ['use', 2, 53], ['use', 29, 42], ['use', 29, 29], ['use', 1, 20], ['use', 2, 8], ['talk', 'guia'], ['exit', 'cueva_eco'],
    ['talk', 'espel'], ['to', 14, 35], ['flag', 'z3_eco1'], ['talk', 'espel'], ['talk', 'asust'], ['to', 14, 21], ['flag', 'z3_eco2'], ['talk', 'poeta'], ['to', 14, 10], ['flag', 'z3_eco3'], ['use', 3, 44], ['use', 26, 34], ['use', 4, 21], ['use', 5, 9], ['use', 14, 6],
    ['to', 13, 38], ['flag', 'z3_campa'], ...again('cal3', 'z3_callada'), ['talk', 'cal3'], ['use', 16, 38], ['flag', 'z3_frasco'], ['use', 24, 40], ['use', 3, 31], ['to', 13, 17], ['flag', 'z3_eco4'], ['to', 13, 12], ['flag', 'z3_luz'], ['flag', 'z3_fin'], ['use', 19, 15], ['to', 13, 7],
  ],
};
