const RECIPIENT = 'charly@scalensy.com';
const SENDER = {email: 'site@notifications.scalensy.com', name: 'Scalensy — demandes du site'};
const INTERESTS = Object.freeze({data: 'Comptes et contacts qualifiés', setup: 'Construction du système de prospection', managed: 'Campagnes email et LinkedIn opérées', existing: 'Amélioration du dispositif existant', discovery: 'Définir le bon accompagnement'});
const ORIGINS = new Set(['https://scalensy.com', 'https://www.scalensy.com']);
const MAX_BODY = 12 * 1024;
const RETENTION = 180 * 24 * 60 * 60;
const schemasReady = new WeakMap();

async function ensureSchema(db) {
  if (!schemasReady.has(db)) schemasReady.set(db, db.batch(SCHEMA.map(sql => db.prepare(sql))).catch(error => {schemasReady.delete(db); throw error;}));
  await schemasReady.get(db);
}

function clean(value, max) { return typeof value === 'string' ? value.trim().replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').slice(0, max) : ''; }
function line(value, max) { return clean(value, max).replace(/[\r\n]/g, ' '); }
function json(data, status = 200, headers = {}) { return new Response(JSON.stringify(data), {status, headers: {'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...headers}}); }

function attributionFrom(value, request) {
  let candidate = value;
  if (typeof value === 'string') { try { candidate = JSON.parse(value); } catch (_) { candidate = {}; } }
  if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) candidate = {};
  let referer;
  try { referer = new URL(request.headers.get('referer')); } catch (_) {}
  const ownReferer = referer && ORIGINS.has(referer.origin) ? referer : null;
  const result = {};
  for (const field of ['source', 'medium', 'campaign', 'content', 'term']) {
    result[field] = line(candidate[field], 120) || line(ownReferer?.searchParams.get('utm_' + field), 120);
  }
  result.source ||= 'direct';
  result.medium ||= 'none';
  const host = line(candidate.referrer_host, 253).toLowerCase();
  result.referrer_host = /^[a-z0-9.-]+$/.test(host) ? host : '';
  const path = line(candidate.landing_path, 200);
  result.landing_path = path.startsWith('/') && !path.startsWith('//') ? path.split(/[?#]/)[0] : '/';
  return result;
}

async function readBody(request) {
  const length = Number(request.headers.get('content-length') || 0);
  if (!Number.isFinite(length) || length > MAX_BODY) throw Object.assign(new Error('Demande trop volumineuse.'), {status: 413});
  const reader = request.body?.getReader();
  if (!reader) throw Object.assign(new Error('Demande vide.'), {status: 400});
  const chunks = []; let total = 0;
  while (true) {
    const {done, value} = await reader.read(); if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY) { await reader.cancel(); throw Object.assign(new Error('Demande trop volumineuse.'), {status: 413}); }
    chunks.push(value);
  }
  const joined = new Uint8Array(total); let offset = 0;
  for (const chunk of chunks) { joined.set(chunk, offset); offset += chunk.byteLength; }
  const text = new TextDecoder().decode(joined);
  const type = request.headers.get('content-type')?.split(';')[0].trim();
  try {
    if (type === 'application/json') return JSON.parse(text);
    if (type === 'application/x-www-form-urlencoded') return Object.fromEntries(new URLSearchParams(text));
  } catch (_) { throw Object.assign(new Error('Demande invalide.'), {status: 400}); }
  throw Object.assign(new Error('Format de demande invalide.'), {status: 415});
}

async function rateLimit(db, request, now) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + ':' + Math.floor(now / 86400)));
  const ipKey = Array.from(new Uint8Array(hash)).map(n => n.toString(16).padStart(2, '0')).join('');
  for (const [key, window, maximum] of [[ipKey, 1800, 5], ['all', 3600, 60]]) {
    const start = Math.floor(now / window) * window;
    const result = await db.prepare('INSERT INTO contact_rate_limits (key,window_start,count) VALUES (?,?,1) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN window_start=excluded.window_start THEN count+1 ELSE 1 END, window_start=excluded.window_start RETURNING count').bind(key, start).first();
    if (result.count > maximum) return false;
  }
  return true;
}

function emailBody(lead) {
  const source = lead.source + ' / ' + lead.medium;
  return [
    lead.is_test ? 'TEST D’INSTALLATION — ce message ne correspond pas à un prospect.' : 'Nouvelle demande reçue depuis scalensy.com.',
    '',
    'Entreprise : ' + lead.company,
    'Email : ' + lead.email,
    'Besoin : ' + INTERESTS[lead.interest],
    '',
    'Projet :', lead.message || 'Non précisé.',
    '',
    'Provenance : ' + source,
    'Campagne : ' + (lead.campaign || 'Non renseignée'),
    'Contenu : ' + (lead.content || 'Non renseigné'),
    'Mot-clé / terme : ' + (lead.term || 'Non renseigné'),
    'Site référent : ' + (lead.referrer_host || 'Non disponible'),
    'Page d’arrivée : ' + lead.landing_path,
    'Point de contact : ' + lead.entry_point,
    'Reçue le : ' + new Date(lead.created_at * 1000).toISOString(),
    'Référence : ' + lead.id,
    '',
    'Répondez à ce message pour contacter directement la personne.',
    'Copie privée : Cloudflare D1 > scalensy-contact > contact_leads.',
    'La provenance déclarée ne constitue pas une preuve d’identité et peut être absente.',
  ].join('\n');
}

export async function notifyLead(env, id, now = Math.floor(Date.now() / 1000)) {
  const claimed = await env.CONTACT_DB.prepare("UPDATE contact_leads SET notification_status='sending',notification_attempts=notification_attempts+1,last_attempt_at=? WHERE id=? AND notification_status!='sent' AND (notification_status!='sending' OR last_attempt_at<?) RETURNING *").bind(now, id, now - 300).first();
  if (!claimed) return;
  try {
    const sent = await env.CONTACT_EMAIL.send({
      from: SENDER, to: RECIPIENT, replyTo: claimed.email,
      subject: (claimed.is_test ? '[TEST] ' : '') + 'Nouvelle demande Scalensy — ' + line(claimed.company, 100),
      text: emailBody(claimed),
      headers: {'X-Scalensy-Lead-Id': claimed.id}
    });
    await env.CONTACT_DB.prepare("UPDATE contact_leads SET notification_status='sent',email_message_id=?,last_error_code='' WHERE id=?").bind(line(sent.messageId, 200), id).run();
  } catch (error) {
    const code = /^[A-Z0-9_]+$/.test(error?.code) ? error.code : 'NOTIFICATION_UNAVAILABLE';
    const delay = Math.min(3600, 300 * (2 ** Math.min(claimed.notification_attempts, 4)));
    await env.CONTACT_DB.prepare("UPDATE contact_leads SET notification_status='pending',last_error_code=?,next_attempt_at=? WHERE id=?").bind(code, now + delay, id).run();
    console.error(JSON.stringify({event: 'contact_notification_retry', lead_id: id, code}));
  }
}

export async function retryNotifications(env) {
  await ensureSchema(env.CONTACT_DB);
  const now = Math.floor(Date.now() / 1000);
  const pending = await env.CONTACT_DB.prepare("SELECT id FROM contact_leads WHERE notification_status!='sent' AND notification_attempts<12 AND next_attempt_at<=? AND last_attempt_at<? ORDER BY created_at LIMIT 15").bind(now, now - 300).all();
  for (const lead of pending.results) await notifyLead(env, lead.id, now);
  await env.CONTACT_DB.prepare('DELETE FROM contact_rate_limits WHERE window_start<?').bind(now - 86400).run();
  await env.CONTACT_DB.prepare('DELETE FROM contact_leads WHERE created_at<?').bind(now - RETENTION).run();
}

function finish(request, result, status = 200, headers = {}) {
  if ((request.headers.get('accept') || '').includes('application/json')) return json(result, status, headers);
  const title = result.ok ? 'Votre demande a bien été reçue.' : 'Votre demande n’a pas été envoyée.';
  const message = result.ok ? 'Scalensy vous recontacte à l’adresse indiquée pour préciser votre projet.' : result.message;
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
  return new Response(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} — Scalensy</title><style>body{margin:0;padding:32px;background:#071722;color:#f6f8f2;font:17px/1.7 system-ui,sans-serif}main{max-width:650px;margin:12vh auto}h1{font-size:clamp(32px,6vw,48px);line-height:1.2}a{color:#ffd84a}</style></head><body><main><p>SCALENSY</p><h1>${title}</h1><p>${escape(message)}</p><a href="/#reservation">Retour au site</a></main></body></html>`, {status, headers: {'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...headers}});
}

export async function handleContact(request, env) {
  if (request.method !== 'POST') return json({ok: false, message: 'Méthode non autorisée.'}, 405, {Allow: 'POST'});
  if (!ORIGINS.has(request.headers.get('origin'))) return json({ok: false, message: 'Origine de la demande non autorisée.'}, 403);
  try {
    const input = await readBody(request);
    if (!input || typeof input !== 'object' || Array.isArray(input)) return finish(request, {ok: false, message: 'Demande invalide.'}, 400);
    if (input.website_confirm) return finish(request, {ok: false, message: 'La demande n’a pas pu être validée.'}, 422);
    const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : '';
    const company = line(input.company, 120);
    const message = clean(input.message, 1800);
    if (!email || email.length > 254 || email.split('@')[0].length > 64 || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(email)) return finish(request, {ok: false, message: 'Vérifiez votre adresse email.'}, 422);
    if (!company || typeof input.company !== 'string' || input.company.trim().length > 120) return finish(request, {ok: false, message: 'Indiquez le nom de votre entreprise.'}, 422);
    if (!Object.hasOwn(INTERESTS, input.interest)) return finish(request, {ok: false, message: 'Sélectionnez votre besoin principal.'}, 422);
    if (typeof input.message === 'string' && input.message.length > 1800) return finish(request, {ok: false, message: 'Votre message dépasse 1 800 caractères.'}, 422);
    if (!env.CONTACT_DB || !env.CONTACT_EMAIL) return finish(request, {ok: false, message: 'Le formulaire est momentanément indisponible. Réessayez dans quelques instants.'}, 503);
    await ensureSchema(env.CONTACT_DB);
    const id = typeof input.submission_id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.submission_id) ? input.submission_id.toLowerCase() : crypto.randomUUID();
    const previous = await env.CONTACT_DB.prepare('SELECT id,is_test FROM contact_leads WHERE id=?').bind(id).first();
    if (previous) return finish(request, {ok: true, received: true, id, is_test: Boolean(previous.is_test)}, 200);
    const now = Math.floor(Date.now() / 1000);
    if (!await rateLimit(env.CONTACT_DB, request, now)) return finish(request, {ok: false, message: 'Plusieurs demandes viennent d’être envoyées. Merci de réessayer dans 30 minutes.'}, 429, {'Retry-After': '1800'});
    const attribution = attributionFrom(input.attribution, request);
    const entryPoint = ['hero', 'navigation', 'offer_data', 'offer_setup', 'offer_managed', 'contact'].includes(input.entry_point) ? input.entry_point : 'contact';
    const isTest = email === RECIPIENT && company === 'SCALENSY — TEST INSTALLATION';
    const saved = await env.CONTACT_DB.prepare('INSERT INTO contact_leads (id,created_at,email,company,interest,message,entry_point,source,medium,campaign,content,term,referrer_host,landing_path,is_test) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(id, now, email, company, input.interest, message, entryPoint, attribution.source, attribution.medium, attribution.campaign, attribution.content, attribution.term, attribution.referrer_host, attribution.landing_path, isTest ? 1 : 0).run();
    if (saved.meta.changes) await notifyLead(env, id, now);
    return finish(request, {ok: true, received: true, id, is_test: isTest}, 201);
  } catch (error) {
    const status = error.status || 503;
    if (!error.status) console.error(JSON.stringify({event: 'contact_submission_error', code: 'PERSISTENCE_UNAVAILABLE'}));
    return finish(request, {ok: false, message: error.status ? error.message : 'Votre demande n’a pas pu être enregistrée. Réessayez dans quelques instants.'}, status);
  }
}
import {SCHEMA} from './schema.mjs';

