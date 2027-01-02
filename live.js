'use strict';
/* Live opening hours from Google, and the rainy-day page. Loads after plan.js. */

/* ---------- live hours ----------
   Needs the family's own Google key, which travels inside the encrypted trip pack (trip.gkey). Without it we link to Google's listing.
   Google's rules: place ids may be kept, hours may not. So hours live in memory only and go when the app closes. */
const LV={},LVMAX=30;
const gkey=()=>trip&&trip.gkey||'';
const lvLeft=()=>{const x=store.get('lvn',{}),d=new Date().toISOString().slice(0,10);return LVMAX-(x.d===d?x.n:0)};
const lvUse=()=>{const d=new Date().toISOString().slice(0,10);store.set('lvn',{d,n:LVMAX-lvLeft()+1})};
async function gq(path,mask,body){const r=await fetch('https://places.googleapis.com/v1/'+path,{method:body?'POST':'GET',headers:{'X-Goog-Api-Key':gkey(),'X-Goog-FieldMask':mask,...(body?{'Content-Type':'application/json'}:{})},body:body&&JSON.stringify(body)});if(!r.ok)throw Error(r.status);return r.json()}
async function liveHours(p){const o=LV[p.id];if(o&&!o.err&&Date.now()-o.at<18e5)return o;if(!gkey())return null;if(!navigator.onLine)return LV[p.id]={err:'off',at:0};if(lvLeft()<=0)return LV[p.id]={err:'max',at:0};
 try{const G=store.get('gid',{});let id=G[p.id];
  if(!id){const s=await gq('places:searchText','places.id',{textQuery:`${p.n} ${p.j} ${p.a}`,languageCode:'en',pageSize:1,locationBias:{circle:{center:{latitude:p.l[0],longitude:p.l[1]},radius:500}}});id=s.places&&s.places[0]&&s.places[0].id;if(!id)return LV[p.id]={err:'none',at:Date.now()}}
  lvUse();const v=await gq('places/'+encodeURIComponent(id),'id,displayName,location,businessStatus,currentOpeningHours,googleMapsUri');
  if(!v.location||km(p.l,[v.location.latitude,v.location.longitude])>.7)return LV[p.id]={err:'none',at:Date.now()};
  G[p.id]=id;store.set('gid',G);return LV[p.id]={v,at:Date.now()}}
 catch(e){return LV[p.id]={err:/^(4\d\d)$/.test(e.message)?'key':'off',at:0}}}
/* Google's hours on one date: 'shut', 'gone', null when it doesn't say, or [[open,close]] */
function liveOn(o,d){if(!o||!o.v)return null;const v=o.v;if(v.businessStatus==='CLOSED_PERMANENTLY')return 'gone';if(v.businessStatus==='CLOSED_TEMPORARILY')return 'shut';const c=v.currentOpeningHours;if(!c||!c.periods)return null;if(c.periods.length===1&&!c.periods[0].close)return[[0,24]];
 const n=days(nowJ().d,d);if(n<0||n>6)return null;const key=x=>x&&x.date?`${x.date.year}-${String(x.date.month).padStart(2,'0')}-${String(x.date.day).padStart(2,'0')}`:'';
 const r=c.periods.filter(x=>x.open&&(x.open.date?key(x.open)===d:x.open.day===new Date(d+'T00:00:00Z').getUTCDay())).map(x=>{const a=x.open.hour+(x.open.minute||0)/60;let b=x.close?x.close.hour+(x.close.minute||0)/60:24;if(x.close&&x.close.day!==x.open.day)b+=24;return[a,b]});return r.length?r:'shut'}
const GM='<span class="gm">Google Maps</span>';
function liveText(p,d,h){const o=LV[p.id];if(!o)return '';if(o.err)return({off:'No signal, so these are our own hours.',max:'That\'s today\'s limit for live checks. Use the Google link.',none:'Google has no clear match. Use the link to check.',key:'Google turned down the request, so the key may need a look.'})[o.err];const r=liveOn(o,d),t=d===nowJ().d?'today':fmtD(d,{weekday:'long'});
 if(r==='gone')return `<b class="bad">Permanently closed.</b> Skip it. ${GM}`;if(r==='shut')return `<b class="bad">Closed ${t}.</b> ${GM}`;if(!r)return `No live hours for that day yet. Google only lists the next 7 days. ${GM}`;
 const s=r.map(([a,b])=>b-a>=23.9?'all day':`${hm(a)} to ${hm(b)}`).join(', '),on=h==null||r.some(([a,b])=>h>=a-.01&&h<b);return `<b class="${on?'ok':'bad'}">${h==null?'Open '+t:on?(d===nowJ().d&&Math.abs(h-nowJ().h)<.05?'Open now':'Open then'):'Not open at that time'}.</b> ${t[0].toUpperCase()+t.slice(1)}: ${s}. ${GM}`}
const tripOn=()=>trip&&nowJ().d>=addD(trip.start,-1)&&nowJ().d<=trip.end;
const gList=p=>ext(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ename(p)+' '+p.j)}&hl=en`,'Today\'s hours on Google','link sm');
/* goes under "Hours" on a place page and on the dice card */
const liveBox=p=>`<div class="lvb" data-lv="${p.id}" aria-live="polite">${LV[p.id]?`<p class="sm">${liveText(p,nowJ().d,nowJ().h)}</p>`:''}${gkey()&&!(LV[p.id]&&LV[p.id].v)?`<button class="link sm" data-lvgo="${p.id}">Check live hours</button>`:''}${gkey()&&LV[p.id]&&LV[p.id].v?'':gList(p)}</div>`;
async function lvFill(id){const p=P[id];if(!p)return;const b=$(`[data-lvgo="${id}"]`);if(b){b.disabled=true;b.textContent='Checking…'}await liveHours(p);const e=$(`[data-lv="${id}"]`);if(e)e.outerHTML=liveBox(p)}
function lvAuto(){if(!gkey()||!tripOn()||!navigator.onLine)return;const e=$('[data-lv]');if(e&&!LV[e.dataset.lv])lvFill(e.dataset.lv)}
/* check a whole day plan */
async function lvDay(b){const ids=[...new Set(D.out.filter(s=>s.id&&!BEEN[s.id]).map(s=>s.id))];b.disabled=true;let n=0;for(const i of ids){b.textContent=`Checking ${++n} of ${ids.length}…`;const o=await liveHours(P[i]);if(o&&(o.err==='off'||o.err==='max'||o.err==='key'))break}D.live=true;if(S.p==='day')render(true);const bad=D.out.filter(s=>s.id&&lvBad(s,D.d)).length;toast(bad?`${bad} ${bad===1?'stop looks':'stops look'} closed. Tap Swap.`:'No problems found')}
const lvBad=(s,d)=>{const r=liveOn(LV[s.id],d);return r==='shut'||r==='gone'||(Array.isArray(r)&&!r.some(([a,b])=>s.t>=a-.05&&s.t+Math.min(s.m,30)/60<=b+.05))};
const lvStop=(s,d)=>s.id&&LV[s.id]?`<p class="sm">${liveText(P[s.id],d,s.t)}</p>`:'';

/* ---------- rainy day ---------- */
/* the city we're in: by GPS in Japan, else by where we sleep that night */
function cityHere(l=inJapan()?here:null){if(l){if(km(l,[35.68,139.75])<32)return{k:'tokyo',n:'Tokyo',l,r:32};if(km(l,KMID)<15)return{k:'kyoto',n:'Kyoto',l,r:17};const p=PLACES.filter(p=>p.c==='trips').sort((a,b)=>km(l,a.l)-km(l,b.l))[0];return{k:'trips',n:'this area',near:p&&p.a,l,r:20}}
 const c=cityOn(jst())||(trip&&jst()<trip.start?cityOn(trip.start):'')||'tokyo',b=bases().find(b=>b.ci===c);return{k:c,n:c==='kyoto'?'Kyoto':'Tokyo',l:b?b.l:c==='kyoto'?KMID:TST,r:c==='kyoto'?17:32}}
const inCity=(p,c)=>c.k==='trips'?km(c.l,p.l)<c.r:p.c===c.k&&km(c.k==='kyoto'?KMID:[35.68,139.75],p.l)<c.r+14;
const RN={c:''};
V('rain',()=>{const H=cityHere(),c=RN.c&&RN.c!==H.k?{k:RN.c,n:RN.c==='kyoto'?'Kyoto':'Tokyo',l:RN.c==='kyoto'?KMID:TST,r:RN.c==='kyoto'?17:32}:H,n=nowJ(),o=pref(),wx=store.get('wx',null),fc=wx&&wx[c.k]&&wx[c.k].rain?Object.entries(wx[c.k].rain).filter(([d,v])=>d>=n.d&&v!=null).slice(0,6):[],used=new Set();
 const val=p=>rateOf(p.id)*2.4+(sets('saved').has(p.id)?1.5:0)+taste()(kindOf(p))-est(c.l,p.l)/16,A=PLACES.filter(p=>inCity(p,c)&&!BEEN[p.id]&&!WET.has(p.id)&&okFor(p,o)&&rateOf(p.id)>=3).map(p=>[val(p),p]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]),
  take=(f,k)=>A.filter(p=>!used.has(p.id)&&f(p)).slice(0,k).map(p=>(used.add(p.id),p)),row=p=>placeRow(p,`${distNote(c.l,p.l)}, ${openNote(p.id,n.d,n.h)}${(hoursOn(p.id,n.d)||{}).b?'. Needs a booking':''}`),sec=(t,x,L)=>L.length?`<h2>${t}</h2><p class="soft sm" style="margin:-4px 0 10px">${x}</p><div class="stack">${L.map(row).join('')}</div>`:'';
 const big=take(p=>mins(p)>=75&&p.k!=='eat'&&p.k!=='night'&&p.k!=='shop',6),hr=take(p=>mins(p)<75&&!['eat','night','shop'].includes(p.k),6),shop=take(p=>p.k==='shop',6),warm=take(p=>p.k==='eat',4),eve=take(p=>p.k==='night',3),sh=SHOTS.filter(s=>s.wet&&!BEEN['ph_'+s.id]&&(s.c===c.k||s.c==='any')).slice(0,4);
 return sub('Rainy day','雨',{c:'see'})+`<p class="lead">A wet day is a good day for museums, food halls and neon. ${c.near?'You\'re near '+esc(c.near)+'.':''}</p>
 ${c.k==='trips'?'':`<div class="seg">${[['tokyo','Tokyo'],['kyoto','Kyoto']].map(([k,t])=>`<button aria-pressed="${c.k===k}" data-rc="${k}">${t}</button>`).join('')}</div>`}
 ${fc.length?`<div class="card pad"><b>Chance of rain in ${c.n}</b><div class="fcs">${fc.map(([d,v])=>`<span><i style="height:${Math.max(6,v*.56)}px"></i><b>${v}%</b><span class="xs soft">${d===n.d?'Today':fmtD(d,{weekday:'short'})}</span></span>`).join('')}</div></div>`:''}
 <div class="acts"><button class="btn go" data-rainday="${c.k}">Design a rainy day</button><button class="btn" ${go('near')}>What's near me</button></div>
 ${sec('Give it an afternoon','Two hours or more, and you won\'t miss the sun.',big)}${sec('An hour under a roof','Good between showers.',hr)}${sec('Shop and stay dry','Department stores connect to the station, and the food is in the basement.',shop)}${sec('Warm up','Something hot, or a long coffee.',warm)}${sec('Tonight','Nobody notices the rain from in here.',eve)}
 ${sh.length?`<h2>Better in the rain</h2><p class="soft sm" style="margin:-4px 0 10px">Wet streets double the neon.</p><div class="stack">${sh.map(s=>shotRow(s)).join('')}</div>`:''}
 <h2>Rain in Japan</h2><div class="card pad"><ul class="tips" style="--c:var(--see)"><li>Clear umbrellas cost about ¥700 at any convenience store. Everyone's looks the same, so mark yours.</li><li>At shop doors, slide the umbrella into the plastic sleeve or the drying stand. Racks often have little locks.</li><li>Shibuya, Shinjuku, Ginza and Tokyo Station have long underground walkways. Follow the exit numbers and you barely get wet.</li><li>Bring dry socks. You'll take your shoes off somewhere.</li><li>Temple steps and stepping stones get slick. Take the handrail.</li><li>Gardens and shrines are lovely in light rain, and close to empty.</li><li>In heavy wind or rain, rooftops such as Shibuya Sky close. Check before you go.</li></ul></div>`});
function rainLine(){if(!tripOn())return '';const n=nowJ(),c=cityOn(n.d)||'tokyo',a=rainOn(n.d,c),d2=addD(n.d,1),b=d2<=trip.end?rainOn(d2,cityOn(d2)||c):null,t=a>=55&&n.h<19?['today',a]:b>=55?['tomorrow',b]:null;return t?`<button class="card statl" ${go('rain')}><span class="pad"><b>Rain ${t[0]}, ${t[1]}% likely</b><span class="sub sm soft" style="display:block;margin-top:3px">See the best places with a roof</span></span></button>`:''}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.lvgo)return lvFill(d.lvgo);if('lvday'in d)return lvDay(b);if(d.rc){RN.c=d.rc;return render(true)}
 if(d.rainday){const n=nowJ();nav({p:'day'});const days_=trip?Array.from({length:days(trip.start,trip.end)+1},(_,i)=>addD(trip.start,i)).filter(x=>x>=n.d&&cityOn(x)===d.rainday):[];setDate(days_[0]||(trip&&n.d<trip.start?trip.start:n.d));D.ban=[];D.city=d.rainday;D.rain=true;D.keep=false;D.out=build();return render()}});
