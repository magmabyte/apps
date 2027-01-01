/* Richtet alles auf Scaleway ein oder spielt neuen Code ein. Darf beliebig oft laufen.
   Braucht SCW_SECRET_KEY und SCW_DEFAULT_ORGANIZATION_ID. Geheimnisse entstehen beim ersten Lauf und stehen danach nur in der Function. */
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { setTimeout as warte } from 'node:timers/promises';
import webpush from 'web-push';

const { SCW_SECRET_KEY: KEY, SCW_DEFAULT_ORGANIZATION_ID: ORG } = process.env;
const REGION = 'fr-par', PROJEKT = 'Grimm', NAME = 'trockenfall-melder', SEITE = 'https://magmabyte.github.io/apps/trockenfall/';
const api = async (method, pfad, body) => {
  const r = await fetch('https://api.scaleway.com' + pfad, { method, headers: { 'X-Auth-Token': KEY, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  const t = await r.text(); if (!r.ok) throw new Error(`${method} ${pfad.split('?')[0]}: ${r.status} ${t.slice(0, 400)}`);
  return t ? JSON.parse(t) : {};
};
const F = `/functions/v1beta1/regions/${REGION}`;
const bis = async (pfad, gut) => { for (let i = 0; i < 120; i++) { const x = await api('GET', pfad); if (gut.includes(x.status)) return x; if (x.status === 'error') throw new Error(x.error_message || x.build_message || 'Fehler: ' + pfad); await warte(5000); } throw new Error('Dauert zu lange: ' + pfad); };

const projekte = (await api('GET', `/account/v3/projects?organization_id=${ORG}&page_size=100`)).projects;
const projekt = projekte.find(p => p.name === PROJEKT) || await api('POST', '/account/v3/projects', { name: PROJEKT, organization_id: ORG, description: 'Trockenfall: Benachrichtigungen' });
console.log('Projekt', projekt.name, projekt.id);

const raum = (await api('GET', `${F}/namespaces?project_id=${projekt.id}`)).namespaces.find(n => n.name === 'trockenfall') || await api('POST', F + '/namespaces', { name: 'trockenfall', project_id: projekt.id });
await bis(`${F}/namespaces/${raum.id}`, ['ready']);
let fn = (await api('GET', `${F}/functions?namespace_id=${raum.id}`)).functions.find(f => f.name === NAME);
if (!fn) {
  // Eigener Schlüssel, der nur Functions (und ihre Zeitpläne) in diesem einen Projekt ändern darf
  const apps = (await api('GET', `/iam/v1alpha1/applications?organization_id=${ORG}&page_size=100`)).applications;
  const app = apps.find(a => a.name === NAME) || await api('POST', '/iam/v1alpha1/applications', { name: NAME, organization_id: ORG, description: 'Die Function legt damit ihre eigenen Zeitpläne an, nur im Projekt Grimm' });
  const regeln = (await api('GET', `/iam/v1alpha1/policies?organization_id=${ORG}&page_size=100`)).policies;
  if (!regeln.some(p => p.name === NAME)) await api('POST', '/iam/v1alpha1/policies', { name: NAME, organization_id: ORG, application_id: app.id, rules: [{ project_ids: [projekt.id], permission_set_names: ['FunctionsFullAccess'] }] });
  const k = await api('POST', '/iam/v1alpha1/api-keys', { application_id: app.id, default_project_id: projekt.id, description: NAME });
  const v = webpush.generateVAPIDKeys();
  fn = await api('POST', F + '/functions', { name: NAME, namespace_id: raum.id, runtime: 'node24', handler: 'handler.handle', privacy: 'public', http_option: 'redirected', min_scale: 0, max_scale: 3, memory_limit: 256, timeout: '50s',
    environment_variables: { SEITE, REGION, VAPID_OEFFENTLICH: v.publicKey },
    secret_environment_variables: [{ key: 'PLAN_SCHLUESSEL', value: k.secret_key }, { key: 'VAPID_PRIVAT', value: v.privateKey }, { key: 'TAKT', value: randomBytes(32).toString('base64url') }] });
  fn = await api('PATCH', `${F}/functions/${fn.id}`, { environment_variables: { ...fn.environment_variables, FUNKTION: fn.id }, redeploy: false });
}
execFileSync('npm', ['ci', '--omit=dev', '--silent', '--no-audit', '--no-fund']);
rmSync('function.zip', { force: true }); execFileSync('zip', ['-qr', 'function.zip', 'package.json', 'handler.js', 'node_modules']);
const zip = readFileSync('function.zip'), ziel = await api('GET', `${F}/functions/${fn.id}/upload-url?content_length=${zip.length}`);
const kopfz = {}; for (const [k, v] of Object.entries(ziel.headers || {})) if (!/^(host|content-length)$/i.test(k)) kopfz[k] = (v.values || v.value || [v]).join(',');
const hoch = await fetch(ziel.url, { method: 'PUT', body: zip, headers: { 'Content-Type': 'application/octet-stream', ...kopfz } }); if (!hoch.ok) throw new Error('Hochladen: ' + hoch.status + await hoch.text());
await api('POST', `${F}/functions/${fn.id}/deploy`, {}); await warte(5000);
fn = await bis(`${F}/functions/${fn.id}`, ['ready']);
console.log('Adresse  https://' + fn.domain_name); console.log('Schlüssel', fn.environment_variables.VAPID_OEFFENTLICH);
// Adresse und öffentlichen Schlüssel ins Spiel eintragen. Damit erscheint dort der Knopf.
const datei = new URL('../../trockenfall/melder.js', import.meta.url), alt = readFileSync(datei, 'utf8');
const neu = alt.replace(/const ADRESSE = '[^']*', SCHLUESSEL = '[^']*';/, () => `const ADRESSE = 'https://${fn.domain_name}/', SCHLUESSEL = '${fn.environment_variables.VAPID_OEFFENTLICH}';`);
if (neu !== alt) { writeFileSync(datei, neu); console.log('In trockenfall/melder.js eingetragen. Jetzt noch hochladen (git push).'); }
