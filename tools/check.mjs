// node tools/check.mjs -> lists gaps and mistakes in the data. Problems stop with an error; gaps are only advice.
import{readFileSync as R,readdirSync as D,existsSync as X}from'node:fs';import vm from'node:vm';
process.chdir(new URL('..',import.meta.url).pathname);globalThis.window=globalThis;
for(const f of['places','guide','more','gems','weird','shops','meds','pics','scores','hours','around','photos','lines','credits'])vm.runInThisContext(R(`data/${f}.js`,'utf8'));
const g=vm.runInThisContext('({PLACES,FOOD,STREET,DRINKS,KONBINI,GEMS,STORIES,POP})'),bad=[],gap=[],ids=g.PLACES.map(p=>p.id),S=new Set(ids);
ids.filter((x,i)=>ids.indexOf(x)!==i).forEach(x=>bad.push('two places share the id '+x));
for(const p of g.PLACES){for(const k of['c','k','n','j','a','l','h','t','f'])if(p[k]==null)bad.push(`${p.id} has no ${k}`);if(!RATE[p.id])gap.push(p.id+' has no score');if(!HOURS[p.id])gap.push(p.id+' has no hours');if(!CREDITS[p.id]&&!PICS[p.id]&&!CREDITS[p.img]&&!(SLIDES[p.id]||[]).length)gap.push(p.id+' has no photo')}
for(const x of[...g.FOOD.flatMap(f=>f.items),...g.STREET.items,...g.DRINKS.flatMap(d=>d.i),...g.KONBINI.shops])if(!RATE[x.id])gap.push(x.id+' (food or drink) has no score');
for(const[n,l]of[['GEMS',[...g.GEMS.tokyo,...g.GEMS.kyoto,...g.GEMS.also]],['STORIES',g.STORIES.flatMap(s=>s.see)],['POP',g.POP.flatMap(p=>p.see)],['HOURS',Object.keys(HOURS)]])l.filter(i=>!S.has(i)).forEach(i=>bad.push(`${n} points to ${i}, which doesn't exist`));
for(const s of SHOTS){if(s.p&&!S.has(s.p))bad.push(`photo ${s.id} points to ${s.p}, which doesn't exist`);if(!s.img.some(i=>CREDITS[i]))gap.push('photo '+s.id+' has no example')}
for(const m of MEDS.flatMap(a=>a.i))if(!PICS[m.id])gap.push('medicine '+m.id+' has no picture');
for(const s of[...new Set(g.PLACES.map(p=>p.g).filter(Boolean))])if(!SHOPTHEMES.some(t=>t.g===s))bad.push(`shop theme ${s} doesn't exist`);
for(const k of Object.keys(CREDITS))if(!X(`img/${k}.webp`))bad.push(`photo ${k} is listed but missing`);
if(X('private/words.txt')){const W=R('private/words.txt','utf8').split('\n').map(x=>x.trim()).filter(Boolean);for(const f of[...D('data').map(f=>'data/'+f),'app.js','plan.js','live.js','journal.js','mapview.js','index.html','README.md','PLAYBOOK.md','AGENTS.md'])if(!f.endsWith('.enc.json')){const t=R(f,'utf8');W.forEach(w=>new RegExp('\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i').test(t)&&bad.push(`${f} contains a private word (line in private/words.txt: ${W.indexOf(w)+1})`))}}
// all scripts share one page, so no two files may use the same name at the top level
{const J=['app.js','mapview.js','plan.js','live.js','journal.js','plane.js'],seen={};try{new vm.Script(J.map(f=>R(f,'utf8')).join('\n;\n'))}catch(e){bad.push('scripts clash: '+e.message)}
for(const f of J)for(const m of R(f,'utf8').matchAll(/^(?:async )?function (\w+)|^(?:const|let) (\w+)/gm)){const n=m[1]||m[2];if(seen[n]&&seen[n]!==f)bad.push(`${n} is defined in both ${seen[n]} and ${f}`);seen[n]=f}}
gap.forEach(x=>console.log('gap:',x));bad.forEach(x=>console.log('PROBLEM:',x));console.log(`${ids.length} places, ${bad.length} problems, ${gap.length} gaps`);process.exit(bad.length?1:0);
