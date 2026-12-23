import {readFileSync,writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const root = new URL('./', import.meta.url);
const source = readFileSync(new URL('worker-before.js', root), 'utf8');
const schema = readFileSync(new URL('schema.sql', root), 'utf8').split(';').map(sql => sql.trim()).filter(Boolean);
writeFileSync(new URL('schema.mjs', root), 'export const SCHEMA=' + JSON.stringify(schema) + ';\n');
function readConstant(name) {
  const expression = new RegExp('\\b(?:var|const|let)\\s+' + name + '\\s*=\\s*(`(?:\\\\.|[^`\\\\])*`|"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')\\s*;', 's');
  const literal = source.match(expression)?.[1];
  if (!literal) throw Error(name + ' introuvable');
  if (literal.startsWith('`')) for (let i = 1; i < literal.length - 1; i++) { if (literal[i] === '\\') { i++; continue; } if (literal.slice(i, i + 2) === '${') throw Error('Interpolation non prise en charge'); }
  return runInNewContext('(' + literal + ')', Object.create(null), {timeout: 500});
}
const html = readFileSync(new URL('public/index.html', root), 'utf8');
if (/charly@/i.test(html)) throw Error('Adresse email privée réintroduite sans demande');
if (!html.includes('id="scalensy-calendar"') || !html.includes('Par rendez-vous qualifié et honoré')) throw Error('Modification attendue absente');
const worker = `import {handleContact,retryNotifications} from './contact-api.mjs';
const HTML=${JSON.stringify(html)};
const ROBOTS=${JSON.stringify(readConstant('ROBOTS'))};
const SITEMAP=${JSON.stringify(readConstant('SITEMAP'))};
const ALLOWED_EVENTS=new Set(['page_view','video_discover','video_play','cta_diagnostic','cta_offers','calendar_open','calendar_external','booking_completed','contact_email','contact_phone','contact_linkedin']);
export default {
 async fetch(request,env,ctx){
  const url=new URL(request.url);
  if(url.pathname==='/api/contact') return handleContact(request,env);
  if(url.pathname==='/__events') {
   if(request.method!=='POST') return new Response(null,{status:405,headers:{allow:'POST'}});
   if(Number(request.headers.get('content-length')||0)>4096) return new Response(null,{status:413});
   try { const event=await request.json(); if(!ALLOWED_EVENTS.has(event.name)) return new Response(null,{status:400});
    console.log(JSON.stringify({source:'scalensy_conversion',event:event.name,path:String(event.path||'').slice(0,160),location:String(event.properties?.location||'').slice(0,80),offer:String(event.properties?.offer||'').slice(0,80),timestamp:String(event.timestamp||'').slice(0,40)}));
    return new Response(null,{status:204,headers:{'cache-control':'no-store'}});
   }catch{return new Response(null,{status:400});}
  }
  if(url.pathname==='/robots.txt') return new Response(ROBOTS,{headers:{'content-type':'text/plain; charset=utf-8'}});
  if(url.pathname==='/sitemap.xml') return new Response(SITEMAP,{headers:{'content-type':'application/xml; charset=utf-8'}});
  if(url.pathname==='/'||url.pathname==='/index.html'||url.pathname==='/__home-live-8efd96dc') return new Response(HTML,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=0, must-revalidate'}});
  return env.ASSETS.fetch(request);
 },
 async scheduled(controller,env,ctx){ctx.waitUntil(retryNotifications(env));}
};
`;
writeFileSync(new URL('worker.mjs', root), worker);
console.log('Worker généré avec accueil, formulaire, notifications et reprise des envois.');
