// node tools/build.mjs  ->  regenerates sw.js so phones pick up changes. Run after any edit.
import{readFileSync as R,writeFileSync as W,readdirSync as D,existsSync as X}from'node:fs';import{createHash}from'node:crypto';
process.chdir(new URL('..',import.meta.url).pathname);
const h=b=>createHash('sha256').update(b).digest('hex').slice(0,8);
const shell=['index.html','styles.css','app.js','mapview.js','plan.js','live.js','journal.js','plane.js','data/weird.js','data/shops.js','data/meds.js','data/pics.js','data/plane.js','data/places.js','data/guide.js','data/more.js','data/gems.js','data/scores.js','data/hours.js','data/around.js','data/photos.js','data/lines.js','data/credits.js','manifest.webmanifest','icons/apple-touch-icon.png','icons/icon-192.png',...(X('data/trip.enc.json')?['data/trip.enc.json']:[])];
const walk=d=>D(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+'/'+e.name):[d+'/'+e.name]);
// saved for offline in this order: lead photos, map, then slideshow photos (img/s)
const files=[...walk('img').filter(f=>f.endsWith('.webp')&&!f.startsWith('img/s/')).sort(),...walk('lib').filter(f=>/\.(js|css)$/.test(f)),...walk('map').sort(),...(X('img/s')?walk('img/s').sort():[])];
const imgs=Object.fromEntries(files.map(f=>[f,h(R(f))]));
// linked pictures (data/pics.js) are saved for offline too
globalThis.window=globalThis;(0,eval)(R('data/pics.js','utf8'));const exts=Object.values(PICS);
const body=R('sw.tpl.js','utf8');
let html=R('index.html','utf8');
const v=()=>h(body+shell.map(f=>f==='index.html'?html.replace(/TABI_V="[^"]*"/,''):R(f)).map(b=>h(b)).join()+JSON.stringify(imgs));
const ver=v();html=html.includes('TABI_V=')?html.replace(/TABI_V="[^"]*"/,`TABI_V="${ver}"`):html.replace('<script src="data/places.js">',`<script>window.TABI_V="${ver}"</script>\n<script src="data/places.js">`);W('index.html',html);
W('sw.js',body.replace('__V__',ver).replace('__SHELL__',JSON.stringify(shell)).replace('__IMGS__',JSON.stringify(imgs)).replace('__EXTS__',JSON.stringify(exts)));
console.log('built',ver,shell.length,'shell files,',Object.keys(imgs).length,'photos and map files');
