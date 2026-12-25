// Rosa's letter. Tokens: [surface text, vocabulary id | null]. `/` = line break.
const T = `Querid<o|a>=querido estudiante:=estudiante /
Hoy=hoy llegas=llegar a mi casa=casa con=con una maleta=maleta y=y muchas=mucho preguntas.=pregunta /
Hace=hace muchos=mucho años,=ano yo=yo también=tambien llegué=llegar a esta=este isla.=isla /
No=no hablaba=hablar español.=espanol Tenía=tener miedo.=miedo /
Un chico=chico me enseñó=ensenar mi primera=primero palabra:=palabra «luz».=luz /
Después=despues aprendí=aprender otra,=otro y=y otra=otro más.=mas /
Hice mil=mil errores.=error Cada=cada error=error fue=ser una puerta.=puerta /
Ahora=ahora esta=este isla=isla es=ser mi hogar.=hogar /
Habla.=hablar Escucha.=escuchar Pregunta.=preguntar /
No=no tengas=tener miedo=miedo del silencio.=silencio /
El día=dia que entiendas=entender esta=este carta,=carta /
ya=ya no=no serás=ser extranjer<o|a>:=extranjero serás=ser mi familia.=familia /
Te quiere,=querer / Rosa`;
export const CARTA = T.split(/\s+/).map(t => { if (t === '/') return null; const m = t.match(/^(.*?)(?:=([a-z_]+))?$/); return [m[1], m[2] || null]; });
export const CARTA_IDS = [...new Set(CARTA.filter(t => t && t[1]).map(t => t[1]))];
export const CARTA_EN = 'Dear student:\nToday you arrive at my house with a suitcase and many questions.\nMany years ago, I too arrived on this island.\nI did not speak Spanish. I was afraid.\nA boy taught me my first word: "light".\nThen I learned another, and another.\nI made a thousand mistakes. Each mistake was a door.\nNow this island is my home.\nSpeak. Listen. Ask.\nDo not be afraid of the silence.\nThe day you understand this letter,\nyou will no longer be a stranger: you will be my family.\nWith love,\nRosa';
export const CARTA_ES = g => CARTA.map(t => t ? t[0].replace(/<([^|]*)\|([^>]*)>/g, (_, o, a) => g === 'a' ? a : o) : '').join(' ').replace(/\s+/g, ' ').trim();
