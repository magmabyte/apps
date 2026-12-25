# Data contracts (ES modules, no dependencies, run in node AND browser)

Read DESIGN.md first. Only edit files you own. Never put real names, brands or Nintendo/Pokémon references in the game.

## 1. FORGE art (`src/core/forge.js` — read it, it is short)
Draw with volumes, not pixels: `f.ell(cx,cy,rx,ry,{c})`, `f.poly(pts,{c,smooth})`, `f.limb([[x,y,r],..],{c})`, `f.blob([masks],{c})`, `f.inside(fn)`, `f.line`, `f.px` (stamps), `f.mirror(axis,fn)`, `eye(...)`. Materials: `f.mat('fur','#e84')` → auto 6-tone ramp, address a tone as `'fur:1'`. Draw back-to-front. Options: `bevel`, `tone:-1|+1`, `line:false`, `flat:tone`, `shine:true`, `soft`. The harness calls `f.outline()` for you.
**Creatures** `src/data/art/<file>.js`: `export default { ecoId(f, v, p){...} }`, canvas 64×64, `v` 'front'|'back', `p` 0|1 (second animation frame: small change — blink, flick, bounce). Front: 3/4 view facing LEFT-ish/viewer. Back: seen from behind (for the player's side), facing up-right, NO face. Feet on y≈60-62, stay inside x 2..61, y 2..62. Size language: baby ≈ 34-42px tall, middle ≈ 46-52, final ≈ 56-60 filling the frame. Preview: `node tools/eco.mjs <file> [id,id]` then Read the PNG. Reference quality: `src/data/art/starters.js` llamita.
**Art direction**: strong readable silhouette, 3-5 colours, one focal gimmick that *shows the word's meaning at a glance*, big appealing eyes, personality in the pose. The word must be guessable from the picture.

## 2. Tiles & objects `src/data/art/tiles.js`, `objects.js`, `buildings.js`
16×16 cells. `drawGround(f, ch, info)` f=Forge 16×16; `info={x,y,rnd(n) deterministic hash 0..n-1, same(dx,dy) neighbour is same terrain (edges count as same), ch(dx,dy) neighbour char, frame}`.
`GROUND = { ch: {name, walk:bool, water?:bool, frames?:n} }`:
`.` grass  `,` flowery grass  `-` dirt path  `=` cobbled plaza  `_` sand  `d` desert sand  `~` deep water(3 frames)  `v` shallow water (walk no, 3 frames)  `b` wooden dock/bridge  `m` mountain ground  `^` cliff face (blocked; rock wall seen from the front, with grassy/rocky top lip when the cell above is not `^`)  `>` stone stairs  `c` cave floor  `C` cave wall (blocked)  `a` asphalt street  `p` city pavement  `z` zebra crossing  ` ` void black (blocked)
indoor: `f` wood floor  `t` tiled floor  `s` stone floor  `r` rug  `W` wall (blocked; shows wall face when the cell below is floor, dark top otherwise)  `D` doormat/exit (walk)
Decor grid chars (engine places OBJECTS with these ids): `"` tall grass (ground overlay, encounters)  `T` arbol  `P` palmera  `N` pino  `K` cactus  `B` arbusto  `F` valla  `R` roca  `o` flor (flowers, not solid)  `.`/space nothing
`OBJECTS = { id: {w,h footprint cells, sw,sh sprite px, solid, word: vocabId|null, frames?:n, light?:[dx,dy,radius,'#col'], flatOnFloor?:bool, draw(f, opt, frame)} }` Sprite is bottom-aligned to the footprint and centred horizontally; it may be taller than the footprint (player walks behind).
`BUILDINGS`: `drawBuilding(f, {style, kind, w, h, seed})` f is `w*16` × `(h*16+24)`; footprint w×h cells all solid; door centred at the bottom row, cell `floor(w/2)`. styles: puerto, mercado, raiz, bahia, plata, alhama. kinds: casa, fonda (inn: always a warm lantern + bed sign), tienda (bag sign), maestro (dojo: grand, banner, unique per style), lab, especial.

## 3. People `src/data/art/people.js`, `portraits.js`
`LOOKS = { id: {…params} }`, `drawPerson(f, look, dir, frame)` f = 16×24; dir 'down'|'up'|'left'|'right'; frame 0 stand, 1 step A, 2 step B. Player looks: `player_a`..`player_f` (varied skin/hair/gender presentation).
`PORTRAITS = { speakerId(f, mood) }` 64×64 bust, mood 'neutral'|'happy'|'sad'|'angry'|'surprised'.

## 4. Vocabulary `src/data/vocab/<type>.js`
`export default [ {id, es, en, art, pos, z, ex, exEn, alt?, note?} ]` — `id` ascii slug (matches object/eco ids when it is that thing); `es` lowercase, without article; `art` 'el'|'la'|null; `pos` n|v|adj|adv|phr|num; `z` zone 1-6 where it is introduced; `ex` a short natural example sentence containing the word (A1-A2, ≤8 words, using mostly words of the same or earlier zones); `alt` other accepted English/Spanish answers; `note` one-line insight: gender trap, false friend, regional variant, mnemonic (≤70 chars). `en` short (≤18 chars), unambiguous.

## 5. Grammar `src/data/grammar/z<1-6>.js`
`export default { topics:{ id:{ title, titleEn, short (≤60 chars rule), page:[lines of a friendly explanation, English with Spanish examples, ≤46 chars each, ≤12 lines] } }, guard:[{t:topic, q:'___ mesa', a:'la', b:'el', en:'the table', why}], cloze:[{t, s:'Yo ___ estudiante.', a:'soy', o:['es','eres','está'], en:"I am a student.", why}], frases:[{t, es:'Yo soy de aquí.', en:'I am from here.', x:['extra','decoy']}] }`
guard: a = correct, b = wrong. `why` ≤60 chars, explains the rule. Every item must have exactly ONE defensible answer.

## 6. Dialogue markup (the disappearing subtitle)
A line is a string of chunks `{español|English|n}`; from player Level n the chunk is shown in Spanish, below it in English. The concatenated Spanish must be a perfect natural line (it is voice-acted!), the concatenated English must be natural too, and mixed states must read acceptably → chunk at phrase boundaries, keep word order parallel. `n` 0 = always Spanish. Text outside braces is shown always (names, "…", "¡"/"!" must be inside chunks). Gendered: `querid<o|a>`. Player name: `<name>` (never inside braces; not voiced). Player Levels expected: Z1 1-2, Z2 3-4, Z3 5-6, Z4 7-8, Z5 9-10, Z6 11-12. Target visible Spanish: Z1 25%, Z2 40%, Z3 55%, Z4 70%, Z5 85%, Z6 95%. Line max ≈ 90 chars per box; split longer speech into several says. Greetings, yes/no, please/thanks, cognates → n 0-1.

## 7. Maps & scripts `src/data/maps/z<1-6>.js`
`export const maps = { id: {...} }, scripts = { id: async (s)=>{} }`. Map:
```
{ name:'Puerto Hola', zone:1, music:'puerto', indoor?:true, dark?:true, gray?:'flagName' (map is colourless until that flag is set),
  ground:[rows], decor:[rows] (same size as ground; may be omitted),
  buildings:[{x,y,w,h,style,kind,seed?,door?:'mapId@spot', locked?:'scriptId'}],   // x,y top-left footprint
  objects:[ ['mesa',x,y,{opt}] ],              // x,y top-left footprint cell. opt.text / opt.script overrides interaction
  signs:[ [x,y,'{Puerto Hola|Port Hello|0}', {if:'fin'}?] ],// draws a cartel object (optional if/unless)
  npcs:[ {id,look,x,y,dir,move?:'wander'|'spin'|'still', say?:[lines or 'who:line'], script?:'scriptId', if?:'flag', unless?:'flag', trainer?:{team:[['gatito',5]],see:4,before:'line',after:'line',win:'line', reward:60}} ],
  items:[ [x,y,'te',1] ],
  spots:{ name:[x,y,dir] },
  warps:[ {x,y,w?,h?,to:'mapId@spot'} ],       // stepping on the cell
  triggers:[ {x,y,w,h,script,once?:true,if?,unless?} ],
  grass:[ ['pajarito',weight,minLvl,maxLvl] ], night?:[...], water?:[...fishing], rate?:.12 }
```
Script API `s`: `await s.say(who, line, mood?)` · `await s.ask(who, line, [[label, value],...], opts?)` → value (labels use the same markup) · `s.has(flag)`, `s.set(flag, v=true)`, `s.get(flag)` · `s.give(item,n)`, `s.take(item,n)`, `s.count(item)` · `s.coins(n)` · `await s.battle({name, look, who, team:[[eco,lvl]], intro, win, lose?, canLose?, music?, maestro?, topic?})` → true if won · `await s.gift(ecoId,lvl)` · `await s.walk(who|'player','up 3, left 2')` · `s.face(who,dir)` · `await s.emote(who,'!'|'?'|'♥'|'…'|'♪')` · `s.show(npcId, x, y, dir, look)`, `s.hide(npcId)` · `await s.warp('map@spot')` · `await s.wait(ms)` · `await s.fade(out|in)` · `await s.shake()` · `s.music(track|null)`, `s.sfx(name)` · `await s.color()` (colour floods back into this map; also set its gray flag) · `await s.teach('wordId',...)` (shows new-word cards, adds to Cuaderno) · `await s.quiz({n, type?|ids?|topic?|kind?:'palabra'|'oido'|'gramatica'|'frase', title})` → number correct · `await s.lesson('topicId')` (shows grammar page) · `await s.stamp(n)` (passport stamp ceremony) · `await s.heal()` · `await s.listen({es, en, options:[...], a})` hear a sentence, choose → bool · `await s.order({who, es, items:[wordIds], pool:[wordIds]})` hear an order & fetch items → bool · `s.level` player's Spanish level · `s.quest(id, line|null)` sets/clears current objective text · `s.party` · `await s.page(n)` diary page.
`who` = npc id or speaker id. Flags are free-form; prefix with zone, e.g. `z2_fruta`. Shared flags: `sello1..5`, `has_eco`.

## 8. Music `src/data/music/*.js`
`export default { trackId: { bpm, loop:true, ch:[ {i:'pulse25', v:.5, pan?:-.3, n:'o4 l8 c e g > c4 ...'}, ... ] } }`. MML: `o4` octave, `l8` default length, notes `a-g` with `+`/`-`, optional length and dots `c4.`, `^8` tie/extend, `r` rest, `>` `<` octave up/down, `[ ... ]3` repeat, `v0-9` volume, `|` bar line (ignored). Chords: `(ceg)4`. Instruments: pulse12 pulse25 pulse50 tri saw pluck marimba accordion flute bell bass strings choir. Drum channel `i:'drums'`: `k` kick `s` snare `h` hat `o` open hat `c` clap `m` maraca `t` tom `w` woodblock `y` cymbal, `r` rest with same length syntax. All channels must have equal total length. Validate/preview: `node tools/music.mjs <file>`.
Extra map fields: `fx`: 'rain'|'leaves'|'petals'|'snow'|'sand'|'fireflies'|'fog'|'dust'|'confetti'|'sparks'|'bubbles' ambience · `sky`: 'night'|'dawn'|'day' to force lighting (default follows the player's real clock) · `enter:'scriptId'` runs on every entry (guard with flags) · objects accept opt.if/opt.unless flags · view is 20×11 cells. · A building without `door` is just closed; door interior maps need a `D` cell row with a warp back to a spot one cell below the outside door. Doors open by walking up into the bottom-centre cell `x+(w>>1), y+h-1`.
