// The critical path of Zone 1 (plus optional people) for the autoplayer.
export default {
  start: { map: 'puerto_hola', at: 'barco', zone: 1, lvl: 0, party: [], flags: [], run: 'z1_llegada' },
  steps: [
    ['use', 1, 2], ['use', 2, 2], ['use', 9, 2], ['use', 13, 5], ['talk', 'nico'], ['flag', 'z1_notas_ok'], ['use', 12, 2], ['use', 1, 3], ['use', 9, 2], ['exit', 'puerto_hola'],
    ['talk', 'abuelo1'], ['talk', 'mujer1'], ['talk', 'nina1'], ['talk', 'paco'], ['exit', 'lab_pena'], ['talk', 'pena'], ['flag', 'has_eco'], ['exit', 'puerto_hola'],
    ['exit', 'casita_puerto'], ['talk', 'madre'], ['talk', 'nino1'], ['exit', 'puerto_hola'], ['exit', 'fonda_puerto'], ['talk', 'doctora'], ['talk', 'viajero'], ['exit', 'puerto_hola'],
    ['exit', 'ruta_1'], ['add', 'pajarito', 4], ['use', 24, 46], ['talk', 'pesc'], ['talk', 'chico1'], ['talk', 'chica1'], ['talk', 'nino2'], ['to', 14, 2], ['flag', 'z1_callado'],
  ],
};
