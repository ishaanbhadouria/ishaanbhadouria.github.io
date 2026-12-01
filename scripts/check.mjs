import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import profile from '../src/data/profile.mjs';
import { render } from '../src/render.mjs';
const html=await readFile('dist/index.html','utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size,'IDs must be unique');
for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
 const url=m[1];
 if(url.startsWith('#'))assert(ids.includes(url.slice(1)),`Broken anchor ${url}`);
 else if(!/^(https:|mailto:)/.test(url)){await stat(resolve('dist',url));}
 else assert(!url.includes('undefined'),'No undefined URLs');
}
assert.equal((html.match(/<h1>/g)||[]).length,1);
assert(html.includes('<html lang="en">'));
assert(html.includes('aria-controls="navigation"'));
assert(html.includes('aria-expanded="false"'));
assert(!html.includes('—'),'No em dashes');
assert(!html.includes('href=""'));
assert(!html.includes('Download résumé'),'Résumé must stay hidden until supplied');
assert(html.includes('href="mailto:ishaan.bhadouria@gmail.com"'),'Approved public email is clickable');
assert(!/TEDx|Tampa/.test(html),'Removed outdated personal references');
assert(html.includes('Watch Basketball Highlights'));
assert.equal(profile.basketballPhotos.length,2,'Both basketball photographs are configured');
for(const photo of profile.basketballPhotos)assert(html.includes(`src="${photo.src}"`),'Basketball photographs appear in the gallery');
assert(html.includes('Career Fellow | Career and Professional Development Office, Washington and Lee University'));
assert(html.includes('Pitching Vocalytix, the former name of Avaixa AI.'));
assert(!html.includes('Portrait coming soon'),'Headshot is integrated');
for(const m of html.matchAll(/<img\b([^>]+)>/g)){assert(/alt="[^"]+"/.test(m[1]));assert(/width="\d+"/.test(m[1]));assert(/height="\d+"/.test(m[1]));}
const assets=['site.css','site.js','assets/photos/ishaan-headshot.jpg','assets/photos/ishaan-pitching.jpg','social-preview.jpg',...profile.basketballPhotos.map(photo=>photo.src)];
let total=Buffer.byteLength(html);for(const path of assets)total+=(await stat('dist/'+path)).size;
assert(total<900000,`Page assets exceed 900 KB: ${total}`);
assert((await readFile('dist/site.css','utf8')).includes('prefers-reduced-motion:reduce'));
const sitemap=await readFile('dist/sitemap.xml','utf8');assert(sitemap.includes('https://ishaanbhadouria.github.io/'));
const withResume=structuredClone(profile);withResume.assets.resume='assets/documents/resume.pdf';assert(render(withResume,new URL('https://example.com/')).includes('download>Download résumé'));
const injection=structuredClone(profile);injection.name='<script>alert(1)</script>';assert(!render(injection,new URL('https://example.com/')).includes('<script>alert(1)</script>'));
console.log(`PASS: all anchors, local assets, metadata, image attributes, privacy defaults, résumé activation, escaping, and reduced-motion support. Total page and sharing assets: ${(total/1024).toFixed(1)} KB.`);
