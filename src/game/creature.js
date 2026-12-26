// Creature instances and ALL battle maths (pure functions, shared by battle.js and tools/sim.mjs).
import { ECOS } from '../data/ecos.js'; import { MOVES, eff } from '../data/moves.js'; import { S } from '../core/state.js';
export const MAXLVL = 60;
export const xpFor = l => Math.floor(.8 * l ** 3 + 6 * l); let uid = Date.now() % 1e9;
export const E = c => ECOS[c.id]; export const name = c => E(c).name;
// Ecos that never evolve mature slowly instead: 74% of their stats up to level 6, 100% from level 30 (otherwise an owl met in zone 2 beats everything until zone 5)
const grow = c => E(c).evo || E(c).from ? 1 : .74 + .26 * Math.max(0, Math.min(1, (c.lvl - 6) / 24));
export const maxhp = c => Math.floor((2 * E(c).base.hp * grow(c) + c.iv) * c.lvl / 100) + c.lvl + 12;
export const stat = (c, k) => Math.floor((2 * E(c).base[k] * grow(c) + c.iv) * c.lvl / 100) + 5;
export const isFree = id => MOVES[id].cost === 0 && MOVES[id].power > 0; // a creature must always keep one of these, or it could get stuck without VOZ

export function make(id, lvl, o = {}) {
  const E = ECOS[id]; if (!E) throw new Error('no eco ' + id);
  const c = { u: ++uid, id, lvl, xp: xpFor(lvl), iv: 4 + (Math.random() * 12 | 0), shiny: !!o.shiny, moves: [], st: null };
  for (const [l, m] of E.learn) if (l <= lvl && !c.moves.includes(m)) c.moves.push(m);
  if (c.moves.length > 4) { // newest sentence + newest grammar + best free moves (one per type first) + one move without damage (a state or a help)
    const dmg = c.moves.filter(m => MOVES[m].power), sup = c.moves.filter(m => !MOVES[m].power), last = k => dmg.filter(m => MOVES[m].kind === k).pop(); const keep = [last('frase'), last('gramatica')].filter(Boolean), room = 4 - (sup.length ? 1 : 0);
    const free = dmg.filter(isFree).sort((a, b) => MOVES[b].power - MOVES[a].power); const add = m => { if (m && keep.length < room && !keep.includes(m)) keep.push(m); };
    add(free.find(m => E.types.includes(MOVES[m].type) && !keep.some(k => MOVES[k].type === MOVES[m].type))); free.forEach(add); dmg.reverse().forEach(add); if (sup.length) { const st = sup.filter(m => MOVES[m].state), help = sup.filter(m => !MOVES[m].state); keep.push((Math.random() < .5 && st.length || !help.length ? st : help).pop()); }
    c.moves = E.learn.map(x => x[1]).filter((m, i, a) => keep.includes(m) && a.indexOf(m) === i);
  }
  c.hp = maxhp(c); return c;
}
const ST = n => n >= 0 ? 1 + .3 * n : 1 / (1 - .3 * n);
export function damage(a, d, mv, as, ds, mult = 1) {
  const m = MOVES[mv]; if (!m.power) return { dmg: 0, e: 1 }; const e = eff(m.type, E(d).types), stab = E(a).types.includes(m.type) ? 1.3 : 1;
  const A = stat(a, 'atk') * ST(as.atk) * (a.st === 'quemado' ? .8 : 1), D = stat(d, 'def') * ST(ds.def);
  return { dmg: Math.max(1, Math.floor(((2 * a.lvl / 5 + 2) * m.power * A / D / 50 + 2) * e * stab * mult * (.92 + Math.random() * .16))), e };
}
export const spd = (c, s) => stat(c, 'spd') * ST(s.spd) * (c.st === 'paralizado' ? .4 : 1);
export const myFirst = (me, foe, ms, fs) => spd(me, ms) * (.9 + Math.random() * .2) >= spd(foe, fs) * .95;
// how much the player's answer is worth. r = {g:'perfect'|'good'|'bad', mult (GRITO), st (word stage)|undefined}
export const answerMult = (r, combo) => (r.g === 'perfect' ? 1.3 : r.g === 'good' ? 1 : .55) * (r.mult || 1) * (1 + Math.min(10, combo) * .03) * (r.st !== undefined ? 1 + .05 * r.st : 1.1);
// how well a rival's Eco stands up to a hit; who: 'wild'|'trainer'|'maestro'|'boss'
export const tough = (who, lvl) => { const t = { wild: 1.12, trainer: .82, maestro: .82, boss: .5 }[who]; return lvl > 11 || t > 1 ? t : 1.05 + (t - 1.05) * Math.max(0, lvl - 4) / 8; };
// how much of a foe's hit goes through (gentler in the first hours). guard: 'perfect'|'good'|'bad'
export const foeMult = (who, guard, kind, lvl) => ({ wild: .84, trainer: .92, maestro: 1.08, boss: 1 })[who] * Math.min(1, .56 + lvl * .024) * (guard === 'perfect' ? .45 : guard === 'good' ? .62 : 1) * (kind === 'frase' ? .72 : 1);
// ---- states. One at a time. quemado: loses HP every turn (stays after the battle) · dormido: cannot act, sl = turns left to sleep · mareado: one time in three it stumbles · paralizado: slow, sometimes stuck, until the end of the fight · mudo: no VOZ
const strong = who => who === 'maestro' || who === 'boss';
export const usable = (c, mv, voz) => MOVES[mv].cost <= voz && !(c.st === 'mudo' && MOVES[mv].cost);
// how many turns; who = the kind of rival that receives it, undefined for the player's own Eco; sure = by a state move with a perfect answer
export const stLen = (st, who, sure) => st === 'dormido' ? strong(who) ? 1 : 1 + (Math.random() * 2 | 0) + (sure ? 1 : 0) : st === 'mareado' ? 2 + (Math.random() * (who ? 3 : 2) | 0) + (sure ? 1 : 0) : st === 'mudo' ? 3 + (sure ? 1 : 0) : 0;
// chance that the player's state move works; n = how often this rival has already had this state (so nobody can be kept asleep)
export const stHit = (st, g, who, n = 0) => (g === 'perfect' ? 1 : g === 'good' ? .85 : 0) * (strong(who) ? st === 'dormido' || st === 'paralizado' ? .7 : .9 : 1) * .5 ** n;
export const stHitMe = guard => guard === 'perfect' ? 0 : guard === 'good' ? .3 : .85; // … and a rival's, against the player's defence
export const hindered = (c, who) => c.st === 'mareado' && Math.random() < 1 / 3 ? 'stumble' : c.st === 'paralizado' && Math.random() < (strong(who) ? .15 : .25) ? 'stuck' : null;
export const selfHit = c => Math.min(c.hp - 1, Math.max(1, maxhp(c) / 12 | 0)); // hurts, but never knocks out
// ---- NOMBRAR. hp 0..1. Letters to write, and the chance that it breaks out of the orb although the name was right
export const nHidden = (n, hp, less = 0) => Math.max(1, Math.ceil(n * Math.min(1, .18 + .95 * hp) - less));
// o: {clean (no wrong letter), st, gentle (story, legends, golden ones), tries (throws that failed before)}
export const breakOut = (hp, foeLvl, myLvl, o = {}) => { const p = hp <= .2 ? .05 * hp / .2 : hp < .5 ? .05 + .2 * (hp - .2) / .3 : .25 + .43 * (hp - .5) / .5; return Math.min(hp <= .2 ? .05 : .85, p * (1 + Math.max(-.3, Math.min(.5, (foeLvl - myLvl) * .04)))) * (o.clean ? .6 : 1) * (o.st === 'dormido' || o.st === 'paralizado' ? .45 : o.st ? .8 : 1) * (o.gentle ? .45 : 1) * .8 ** (o.tries || 0); };
// Rivals play by the player's rules: they collect VOZ (one per turn) and need 3 for a sentence.
// States: sometimes, never on a target that already has one, never twice in a row. o: {who, last (its move of the turn before)}
export function foePick(foe, me, fv, turns, o = {}) {
  const hp = foe.hp / maxhp(foe); const ops = foe.moves.filter(id => usable(foe, id, fv)).map(id => {
    const m = MOVES[id]; let s = m.power ? m.power * eff(m.type, E(me).types) * (E(foe).types.includes(m.type) ? 1.3 : 1) : turns > 2 ? 8 : 34;
    if (m.healSelf) s = hp < .45 ? 90 : 0; if (m.voz > 0) s = fv < 2 && foe.st !== 'mudo' ? 30 : 0; if (m.state) s = !me.st && !MOVES[o.last]?.state && Math.random() < (o.who === 'wild' ? .12 : o.who === 'boss' ? .2 : .3) ? 400 : 0; return [s * (.5 + Math.random()), id];
  }).sort((a, b) => b[0] - a[0]); return ops[0]?.[1] || foe.moves.find(isFree) || foe.moves[0];
}
// stages a support move gives
export const upBy = (mv, side, g) => MOVES[mv].power || side === 'e' ? 1 : g === 'perfect' ? 3 : g === 'good' ? 2 : 1;
// XP. Beating a stronger Eco teaches more, a weaker one less: teams drift to the level of the place they are in, without grinding.
export const xpYield = (foe, wild, acc = 0) => E(foe).bst * foe.lvl / 29 * (wild ? 1 : 1.45) * (1 + acc * .4);
export const xpShare = (c, foe, base, active) => Math.max(1, Math.floor(base * (active ? 1 : .5) * Math.min(3, ((2 * foe.lvl + 10) / (foe.lvl + c.lvl + 10)) ** 2.5)));
export function gainXp(c, n) { if (c.lvl >= MAXLVL) { c.xp = xpFor(MAXLVL); return 0; } c.xp += n; let ups = 0; while (c.lvl < MAXLVL && c.xp >= xpFor(c.lvl + 1)) { const h = maxhp(c); c.lvl++; if (c.hp > 0) c.hp += maxhp(c) - h; ups++; } if (c.lvl >= MAXLVL) c.xp = xpFor(MAXLVL); return ups; }
export const xpFrac = c => c.lvl >= MAXLVL ? 1 : Math.max(0, Math.min(1, (c.xp - xpFor(c.lvl)) / (xpFor(c.lvl + 1) - xpFor(c.lvl))));
// moves learnt on reaching the current level (from: also those of levels skipped in one go)
export const newMoves = (c, from = c.lvl) => [...new Set(E(c).learn.filter(([l, m]) => l >= from && l <= c.lvl && !c.moves.includes(m)).map(x => x[1]))];
export function heal(party = S.party) { for (const c of party) { c.hp = maxhp(c); c.st = null; } }
export const canEvolve = c => !!E(c).evo && c.lvl >= E(c).evo.lvl;
