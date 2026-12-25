// The critical path of Zone 1 (plus optional people) for the autoplayer.
export default {
  start: { map: 'puerto_hola', at: 'barco', zone: 1, lvl: 0, party: [], flags: [], run: 'z1_llegada' },
  steps: [
    ['flag', 'z1_muelle'], ['noflag', 'z1_llegado'], ['talk', 'paco'], ['talk', 'pintor'], ['use', 22, 21], ['use', 20, 20], ['flag', 'z1_papelera'], ['use', 20, 20], ['talk', 'nico'], ['exit', 'lab_pena'], ['talk', 'pena'], ['noflag', 'has_eco'], ['exit', 'puerto_hola'],
    ['exit', 'casa_rosa'], ['flag', 'z1_nota'], ['use', 2, 2], ['talk', 'nico'], ['use', 1, 2], ['use', 9, 2], ['flag', 'z1_notas_ok'], ['use', 2, 2], ['use', 2, 2], ['use', 2, 2], ['use', 8, 1], ['use', 13, 5], ['use', 12, 2], ['use', 1, 3], ['use', 9, 2], ['exit', 'puerto_hola'],
    ['use', 10, 15], ['use', 9, 23], ['talk', 'turista1'], ['talk', 'abuelo1'], ['talk', 'mujer1'], ['talk', 'nina1'], ['talk', 'paco'], ['exit', 'lab_pena'], ['talk', 'pena'], ['flag', 'has_eco'], ['flag', 'has_cuaderno'], ['talk', 'estu'], ['talk', 'estu'], ['talk', 'pena'], ['exit', 'puerto_hola'],
    ['exit', 'casita_puerto'], ['talk', 'madre'], ['talk', 'madre'], ['talk', 'nino1'], ['exit', 'puerto_hola'], ['exit', 'fonda_puerto'], ['talk', 'doctora'], ['talk', 'viajero'], ['exit', 'puerto_hola'], ['exit', 'casa_rosa'], ['talk', 'rosa'], ['exit', 'puerto_hola'],
    ['exit', 'ruta_1'], ['to', 13, 47], ['flag', 'z1_nombre'], ['add', 'pajarito', 4], ['use', 24, 46], ['talk', 'pesc'], ['talk', 'pesc'], ['talk', 'chico1'], ['talk', 'granjera1'], ['flag', 'z1_huevos'], ['talk', 'granjera1'], ['talk', 'chica1'], ['use', 22, 16], ['talk', 'nino2'], ['to', 14, 2], ['flag', 'z1_callado'],
  ],
};
