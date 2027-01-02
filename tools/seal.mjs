// node tools/seal.mjs  ->  encrypts private/trip.json with the family code in private/code.txt
import{readFileSync as R,writeFileSync as W}from'node:fs';import{webcrypto as c}from'node:crypto';
process.chdir(new URL('..',import.meta.url).pathname);
const code=R('private/code.txt','utf8').trim().toLowerCase().replace(/[^a-z0-9]+/g,'-'),n=2000000,e=new TextEncoder,b=u=>Buffer.from(u).toString('base64');
const T=JSON.parse(R('private/trip.json','utf8'));
// photos of where we stay live in private/home and are sealed inside the same pack
for(const s of T.stays)for(const p of s.ph||[])p[0]='data:image/webp;base64,'+b(R('private/home/'+p[0]));
// optional: a Google key for live hours, and the link to the family's shared photo album, each in a file of its own
const one=f=>{try{return R('private/'+f,'utf8').trim()}catch{return ''}};const gk=one('google-key.txt'),al=one('album.txt');
if(gk){if(!/^AIza[\w-]{30,}$/.test(gk))throw Error('private/google-key.txt does not look like a Google key');T.gkey=gk}
if(al){if(!/^https:\/\/(photos\.app\.goo\.gl|photos\.google\.com)\//.test(al))throw Error('private/album.txt is not a Google Photos link');T.album=al}
const trip=JSON.stringify(T);
const salt=c.getRandomValues(new Uint8Array(16)),iv=c.getRandomValues(new Uint8Array(12));
const km=await c.subtle.importKey('raw',e.encode(code),'PBKDF2',false,['deriveKey']);
const key=await c.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:n},km,{name:'AES-GCM',length:256},false,['encrypt']);
W('data/trip.enc.json',JSON.stringify({v:1,n,salt:b(salt),iv:b(iv),ct:b(await c.subtle.encrypt({name:'AES-GCM',iv},key,e.encode(trip)))}));console.log('sealed',trip.length,'bytes');
