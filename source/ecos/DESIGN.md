# ECOS — El misterio de la Isla Eñe
A creature-collecting RPG in the spirit of early Game Boy classics (100% original IP) in which **Spanish is the magic system**.
The player is an exchange student. Target player: English speaker, zero Spanish → solid A2 by the credits. ~6-8 h story + endless postgame. PC, keyboard. 320×180 pixels, integer-scaled.

## The one idea
On Isla Eñe, when a word is spoken *with meaning* it leaves an **Eco** — a living creature. Every Eco IS a Spanish word. **El Silencio**, a grey hush, is making islanders forget their words; colours drain, Ecos go grey ("mudos"). An islander cannot re-learn a word they already owned. **Only someone hearing a word for the very first time can give it a new Eco. Only a beginner can save the island.** The player's ignorance is their superpower; every mistake is progress.

Theme: *the fear of speaking.* Mistakes are doors ("cada error es una puerta"). Nobody ever mocks the player for errors; comedy comes from misunderstandings, warmly.

## Pillars
1. **Language IS the mechanic** — you attack, defend, catch, evolve, shop, explore and talk with Spanish. Never a quiz bolted on: every challenge is a verb the player performs in the fiction.
2. **Subtitles that disappear** — everybody ALWAYS *speaks* full Spanish (real voice acting). The text box is a subtitle that starts mostly English and dissolves into Spanish, chunk by chunk, as the player's level rises. People also remark on it ("¡Tu español mejora!").
3. **La Carta** — in the first ten minutes Abuela Rosa gives you a letter you cannot read. Every word you learn lights up in it. At the end you can read it all. It is the emotional spine and progress bar of the game.
4. **Morphology is evolution** — Gatito → Gato → Gatazo. Diminutive → word → augmentative.
5. **Label the world** — first time you examine a kind of object you stick a note on it: *la mesa*. Voice, jingle, XP.
6. **Juice & kindness** — snappy, funny, warm, generous. Tone reference: EarthBound/Mother 3 wit + Ghibli warmth. No sarcasm at the player's expense. No national stereotypes: each town is a loving invention, not a caricature.

## Cast (speaker ids → portrait/look ids are the same)
- `rosa` **Abuela Rosa**, 78, host grandmother. Flowered apron, silver bun, huge energy, feeds everyone. SECRET: she was the island's very first exchange student 60 years ago.
- `nico` **Nico**, 16, her grandson; friendly rival. Messy black hair, red hoodie, headphones. Talks fast, brags, big heart.
- `pena` **Profesora Peña**, 50s, linguist. Lab coat, round glasses, wild curly hair, ink on her nose. Excitable.
- `lupe` **Maestra Lupe**, 40, chef of Villa Mercado. Red bandana, giant ladle. Loud, generous. (Sello 1, Fuego, gender & plurals, gustar)
- `inti` **Maestro Inti**, 60, gardener-weaver of Pueblo Raíz. Poncho, chullo hat, sleepy, wise, dry humour. (Sello 2, Planta, ser/estar)
- `celia` **Maestra Celia**, 30, singer of Bahía Ritmo. Yellow dress, big afro with flower, radiant diva. (Sello 3, Agua+Ritmo, present tense)
- `astor` **Maestro Astor**, 45, tango dancer of Ciudad Plata. Black suit, fedora, rose. Melodramatic. (Sello 4, Sombra, ir a / tener que / directions)
- `alma` **Maestra Alma**, 70, librarian of Alhama Blanca. White shawl, long grey braid, speaks softly, remembers everything. (Sello 5, Luz, past tenses)
- `vega` **Vega**, 25, lieutenant of Los Callados. Short white hair, grey coat, scarf over mouth. Quit talking after being laughed at in a speech. Redeemed at the end.
- `nadie` **Don Nadie** ("Mr Nobody"), 78, leader of Los Callados. Tall, long grey coat, faceless in shadow under hat. TRUE NAME **Mateo** (`mateo`): the boy who taught Rosa her first word, "luz". The island's best storyteller, he one day forgot a word on stage, was too ashamed to ask, went quiet — and the Silence was born from it.
- `callado_m`, `callada_f` Callados grunts: grey hoodies, scarf; speak in "..." and terse hushed phrases; comically bad at staying silent.
- Others: `tomas` (boy, 7, lost in the forest with his Perrito), `don_paco` (old fisherman of Puerto Hola), `doctora` (runs La Fonda; each town has a sister: always the same look, "¡Soy otra hermana!" gag), `tendero`/`tendera` (shops).
- Generic look ids: nino, nina, chico, chica, hombre, mujer, abuelo, abuela, pescador, cocinero, estudiante_m, estudiante_f, musico, bailarina, turista, obrero, policia, granjera, pastor, bibliotecario.

## World & story (zone → theme → grammar)
**Z1 Puerto Hola** (harbour, dawn light) — greetings, home & family; el/la, ser. Ferry arrival → Rosa & Nico → house, letter, sticky notes → Peña's lab: three words on the blackboard; you say one for the first time; an Eco is born (starter) → Nico battle → Cuaderno + Pasaporte → Ruta 1 north.
**Z2 Villa Mercado** (Mexican-inspired market town, papel picado) — food, numbers, quiero/me gusta, plurals. The market is GREY: vendors forgot their food words ("¡Compre... la cosa redonda!"). Learn food words from Ecos/labels, serve three vendors → colour floods back → Maestra Lupe's kitchen dojo → Sello 1. Then **Bosque Susurro** (forest): animals; lost boy Tomás; first meeting with Vega.
**Z3 Pueblo Raíz** (Andean terraces, llamas, weaving) — nature, body, adjectives, feelings; ser/estar, agreement. Everyone mixes up *soy aburrido / estoy aburrido*; chaos. Inti's garden dojo → Sello 2. **Ruta 3 (monte)** and **Cueva Eco** (cave: the passages echo a word; follow the right meaning).
**Z4 Bahía Ritmo** (Caribbean pastel town, sea) — weather, music, daily actions; present tense. The carnival band has lost its verbs; the show is tonight. Celia's theatre dojo (rhythm conjugation) → Sello 3. **Playa Larga** (beach route).
**Z5 Ciudad Plata** (big port city, Buenos Aires-inspired, night neon + tango) — city, transport, directions, plans; ir a, tener que, por/para. All signs are blank. Los Callados HQ **Edificio Mudo**. Nico, protecting you, is silenced: he can only say "…". Astor's milonga dojo → Sello 4. **Desierto Nada** (desert of questions).
**Z6 Alhama Blanca** (white Andalusian hill town, courtyards, library) — memory, stories; preterite & imperfect. Alma reads Mateo's diary with you. ROLE REVERSAL: you teach Nico his words back; he replies in broken beginner Spanish, *you* adapt to *him*. Sello 5. **Torre del Silencio** (the dead lighthouse): Vega's redemption → Don Nadie → the legendary Eco **Silencio** — cannot be beaten by force; you give Mateo back the word he once gave Rosa: **LUZ**. The lighthouse lights, colour returns. Rosa & Mateo reunite. You open the letter and can read it.
Mateo's **diary pages** (5, one per zone Z2–Z6) are hidden pickups: short Spanish texts.

## Types (each type = a semantic field of vocabulary)
| type | words it teaches | strong against |
|---|---|---|
| fuego | food, drink, kitchen | planta, hogar |
| agua | sea, weather, seasons, beach | fuego, tierra |
| planta | nature, animals | agua, tierra |
| tierra | body, health, places, geography | fuego, ritmo |
| aire | travel, transport, directions, motion verbs | planta, sombra |
| luz | numbers, time, colours, school, connectors | sombra, ritmo |
| sombra | feelings, adjectives, question words | hogar, luz |
| hogar | home, family, people, clothes | aire, agua |
| ritmo | communication, greetings, music, action verbs | aire, luz |
Attack x1.6 when strong, x0.6 against own type or a type that beats it. To beat a Maestro you want the counter-type, which means learning that word field.

## Battle
Turn: choose HABLAR (move) / NOMBRAR (befriend, wild only) / EQUIPO / MOCHILA / HUIR.
Every move is a Spanish verb; you call it as a command: «¡Llama, quema!». Four kinds of moves: **palabra** (vocab), **oído** (listening), **gramática**, **frase** (build a sentence; ultimate). Correct answers fill **VOZ** pips (max 5) which pay for gramática (1) and frase (3) moves. Wrong → the move still comes out, at half power, and the right answer is shown and explained. Speed and streaks give criticals. GRITO (type the word instead of choosing) = ×1.5.
Typed modes join in as words get stronger: **Ráfaga** ×1.15 (type three half-known words in a row; young words show their first letter) and **Completa** ×1.25 (type the missing word in a sentence). Matching also runs English → Spanish and by ear. How many new and how many typed words appear follows recent accuracy (`pace()` in srs.js).
**Palabra regalo:** a well-fought win gives you a new word from the beaten Eco's field.
Defence: when attacked, a snap two-way choice (EL or LA? SER or ESTAR?) blocks 40–65% of the damage. Reflex grammar.
Befriending: **you must name it.** Fill in the missing letters of its Spanish name before the ring closes. The lower its HP, the more letters are already filled in.
Spaced repetition decides which word is asked. Mastered words hit harder.
