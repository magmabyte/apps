import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { melder, pruefeAbo, minute, GRENZEN } from './handler.js';

const abo = (host = 'fcm.googleapis.com', n = 'a') => ({ endpoint: `https://${host}/send/${n}`, keys: { p256dh: randomBytes(65).toString('base64url'), auth: randomBytes(16).toString('base64url') } });
function aufbau(...status) {
  const m = new Map(), post = []; let uhr = Date.UTC(2027, 0, 31, 23, 50), nr = 0;
  const plan = { liste: async () => [...m].map(([id, c]) => ({ id, name: c.name })), neu: async (name, schedule, args) => { assert.match(name, /^[a-z][a-z0-9-]{0,60}[a-z0-9]$/); m.set('c' + nr++, { name, schedule, args }); }, loesch: async id => { m.delete(id); } };
  const w = { m, post, vor: min => { uhr += min * 60000; }, jetzt: () => uhr };
  w.ruf = melder({ plan, sende: async (a, t) => { post.push(JSON.parse(t)); return status.shift() || 201; }, jetzt: () => uhr, warte: async () => {}, takt: 'geheim' });
  w.laeute = () => Promise.all([...m.values()].map(c => w.ruf(c.args)));
  return w;
}
const t = (w, min, id = 'auf') => ({ id, um: w.jetzt() + min * 60000, titel: 'Asche holen', text: 'Fertig.' });

test('meldet genau einmal und räumt danach auf', async () => {
  const w = aufbau(), a = abo(); assert.equal((await w.ruf({ abo: a, timer: [t(w, 8)] }))[0], 200);
  const args = [...w.m.values()][0].args; w.vor(8); await w.laeute(); await w.ruf(args); assert.deepEqual(w.post.map(p => p.titel), ['Asche holen']); assert.equal(w.m.size, 0);
});
test('abgesagt oder ersetzt: alter Zeitplan ist weg, auch wenn er noch einmal läutet. Andere Geräte bleiben', async () => {
  const w = aufbau(), a = abo(), b = abo(undefined, 'b'); await w.ruf({ abo: b, timer: [t(w, 9)] }); await w.ruf({ abo: a, timer: [t(w, 8)] }); const alt = [...w.m.values()][1].args;
  await w.ruf({ abo: a, timer: [t(w, 20, 'neu')] }); assert.equal(w.m.size, 2); await w.ruf(alt); assert.equal(w.post.length, 0); await w.ruf({ abo: a, timer: [] }); assert.equal(w.m.size, 1);
});
test('gleiche Liste noch einmal: nichts doppelt, auch nicht nach dem Melden', async () => {
  const w = aufbau(), a = abo(), x = t(w, 2); await w.ruf({ abo: a, timer: [x] }); await w.ruf({ abo: a, timer: [x] }); assert.equal(w.m.size, 1); w.vor(2); await w.laeute(); await w.ruf({ abo: a, timer: [x] }); assert.equal(w.m.size, 0);
});
test('Push-Dienst gestört: noch einmal versuchen. Viel zu spät: nicht mehr melden', async () => {
  const w = aufbau(503, 201), a = abo(); await w.ruf({ abo: a, timer: [t(w, 2)] }); w.vor(2); await w.laeute(); assert.equal(w.post.length, 2); await w.ruf({ abo: a, timer: [t(w, 2)] }); w.vor(40); await w.laeute(); assert.equal(w.post.length, 2); assert.equal(w.m.size, 0);
});
test('Minute: aufgerundet, UTC, über den Monatswechsel, nie zu knapp', () => {
  const j = Date.UTC(2027, 0, 31, 23, 50); assert.equal(minute(j + 10 * 60000, j), '0 0 1 2 *'); assert.equal(minute(j + 300001, j), '56 23 31 1 *'); assert.equal(minute(j + 1000, j), '52 23 31 1 *');
});
test('fremde Adressen und unsinnige Angaben werden abgelehnt', async () => {
  const w = aufbau(), a = abo();
  for (const h of ['example.com', 'fcm.googleapis.com.example.com', '169.254.169.254', 'localhost']) assert.equal(pruefeAbo(abo(h)), null, h);
  for (const h of ['web.push.apple.com', 'updates.push.services.mozilla.com', 'wns2-par02p.notify.windows.com']) assert.ok(pruefeAbo(abo(h)), h);
  for (const d of [null, 5, {}, { abo: a }, { abo: a, timer: [t(w, 49 * 60)] }, { abo: a, timer: [t(w, -10)] }, { abo: a, timer: [t(w, 1, 'a-b')] }, { abo: a, timer: Array(GRENZEN.timer + 1).fill(t(w, 1)) }, { abo: a, timer: [{ ...t(w, 1), text: 'x'.repeat(201) }] }]) assert.equal((await w.ruf(d))[0], 400);
  assert.equal((await w.ruf({ takt: 'falsch' }))[0], 403); assert.equal((await w.ruf({ takt: '' }))[0], 403); assert.equal(w.m.size, 0);
});
test('Namen der Zeitpläne beginnen immer mit einem Buchstaben', async () => {
  const w = aufbau(); for (let i = 0; i < 30; i++) assert.equal((await w.ruf({ abo: abo(undefined, 'n' + i), timer: [t(w, 5)] }))[0], 200);
});
