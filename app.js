'use strict';
/* Tabi: a small offline-first guide. No framework, no trackers, no dependencies. */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('tabi.'+k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem('tabi.'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem('tabi.'+k)}catch{}}};
const P=Object.fromEntries(PLACES.map(p=>[p.id,p]));
const CAT={see:['See','見'],do:['Do','遊'],eat:['Eat','食'],shop:['Shop','買'],night:['Night','夜']};
const FOOT=['','Easy on the feet','Some walking or steps','Hills, stairs or a long day'];
const RATE0={r:162,t:Date.parse('2026-12-30T12:00:00Z')};
V.after={};
let S={p:'today'}, trip=store.get('trip',null), here=null, offline={n:0,of:0,ready:false};
const F={city:'tokyo',k:'all',q:'',near:false}, sets=k=>new Set(store.get(k,[]));
/* check-ins: {id:{t:'2027-01-31',l:1 if loved}}. Ids are places, foods, street foods, drinks, shops. */
let BEEN=store.get('been',{});if(!store.get('beenv')){store.get('eaten',[]).forEach(i=>BEEN[i]=BEEN[i]||{t:''});store.set('been',BEEN);store.set('beenv',1)}
const rateOf=id=>(window.RATE||{})[id]||3, rt=(n,w)=>`<span class="rt" role="img" aria-label="Our score: ${n} of 5"><i style="width:${n*20}%"></i></span>${w?` <span class="sm">${RATEWORD[n]}</span>`:''}`;
const tickB=(id,a='Tried it',b='Mark as tried')=>`<button class="btn${BEEN[id]?' on':''}" data-been="${id}" aria-pressed="${!!BEEN[id]}">${BEEN[id]?'✓ '+a:b}</button>`;

/* ---------- small pieces ---------- */
const ico={
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.500C5 14.700 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.300"/></svg>',
 dir:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M20.5 3.5 3.5 10.8l7 2.7 2.7 7z"/></svg>',
 tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M5 3.5h4l1.6 4.6-2.3 1.6a13 13 0 0 0 6 6l1.6-2.3 4.6 1.6v4A1.9 1.9 0 0 1 18.4 21 15.5 15.5 0 0 1 3 5.6 1.9 1.9 0 0 1 5 3.5z"/></svg>',
 web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
 taxi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M3 17v-5l2-1 2-4h10l2 4 2 1v5zM9 7V4h6v3M6 17v2M18 17v2"/></svg>',
 save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M6 3.5h12V21l-6-4.5L6 21z"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2"/></svg>'};
/* a photo is ours (img/, from Commons) or linked (data/pics.js, the shop's or maker's own) */
const hasPic=id=>CREDITS[id]||PICS[id], picTag=(id,k='旅')=>CREDITS[id]?`<img src="img/${id}.webp" alt="" loading="lazy" decoding="async">`:`<img src="${esc(PICS[id])}" alt="" loading="lazy" decoding="async" data-alt="${k}">`;
addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.dataset.alt){window.caches&&caches.open('tabi-ext').then(c=>c.delete(i.src)).catch(()=>{});const d=document.createElement('div');d.className='noim';d.style.cssText='height:100%;min-height:100%';d.textContent=i.dataset.alt;i.replaceWith(d)}},true);
const img=(id,k='旅',cls='')=>hasPic(id)?picTag(id,k):`<div class="noim ${cls}" style="height:100%;min-height:100%">${k}</div>`;
const LIKE=new Set('lily ichiran jdmtour nakiryu hikiniku eagle oedo sample yadoroku pigment morioka keibun naito dawn nonbei kaikado haibara rasin komehyo jackroad shellman bestvintage ibasen edoya ubukeya kiya hands loft muji matsuya maisen manten irokawa hannosuke tsujihan kaneyo smart daiichi izuju okutan highfive benfiddich pitinn rockingchair karaokekan gashapon batting okura mapcamera berberjin ragtag beams aoyamasquare sousou travelers kakimori takashimayak uniqlo donki samurairest nintendo ippodo gearkyoto'.split(' '));
const shots=id=>[id,...((window.SLIDES||{})[id]||[])].filter(hasPic);
const slides=(ids,k)=>{ids=[...new Set(ids)].filter(hasPic);return ids.length<2?img(ids[0]||'-',k):`<div class="sl" tabindex="0" role="group" aria-label="${ids.length} photos, swipe to see more">${ids.map(i=>picTag(i,k)).join('')}</div><div class="dots" aria-hidden="true">${ids.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`};
const pic=p=>[p.img||p.id,p.id,...((window.SLIDES||{})[p.id]||[])].find(hasPic)||p.id;
const go=(p,x={})=>`data-go='${esc(JSON.stringify({p,...x}))}'`;
/* Map links: English names and hl=en, so Google shows English; coordinates back up Apple Maps. */
const CITYN={tokyo:'Tokyo',kyoto:'Kyoto',trips:'Japan'}, ename=p=>{const e=p.e||p.n,c=CITYN[p.c];return e.toLowerCase().includes(c.toLowerCase())?e:`${e}, ${c}`};
const gto=(q,l,mode='transit')=>store.get('maps','g')==='a'?`https://maps.apple.com/?daddr=${l?l.join(','):encodeURIComponent(q)}&dirflg=r`:`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}&travelmode=${mode}&hl=en`;
const gmap=p=>gto(ename(p),p.l);
const near=q=>store.get('maps','g')==='a'?`https://maps.apple.com/?q=${encodeURIComponent(q)}`:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}&hl=en`;
const ext=(u,label,cls='btn',i='')=>`<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener">${i}${label}</a>`;
/* cherry blossoms, drawn once and reused */
const fl=(x,y,r,a=0,c='sp-f')=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${r/12})"><g class="${c}">${[0,72,144,216,288].map(d=>`<path transform="rotate(${d})" d="M0 0C-6-3-5-9-2-11.5L0-9.6 2-11.5C5-9 6-3 0 0z"/>`).join('')}</g><circle class="sp-h" r="2.1"/></g>`;
const bud=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path class="sp-l" d="M0-9C3-8 3-4 0-3-3-4-3-8 0-9z"/><path class="sp-f" d="M0 7C-5 3-4-3 0-5 4-3 5 3 0 7z"/></g>`;
const sprig=(c='')=>`<svg class="sprig ${c}" viewBox="0 0 236 150" aria-hidden="true"><g class="sp-b"><path stroke-width="6" d="M240 18C205 20 182 34 150 40"/><path stroke-width="3.6" d="M150 40C120 45 92 40 58 56"/><path stroke-width="3" d="M186 30C176 54 166 74 144 92"/><path stroke-width="2" d="M58 56 34 74M96 45 84 24M144 92 128 116M166 66 190 88"/></g>${bud(32,80,20)}${bud(83,18,170)}${bud(126,122,15)}${fl(196,92,15,20,'sp-g')}${fl(60,54,17,10)}${fl(96,50,14,40,'sp-g')}${fl(128,40,18,-12)}${fl(160,48,15,30,'sp-g')}${fl(146,92,18,5)}${fl(174,30,20,18)}${fl(212,26,17,-20,'sp-g')}${fl(170,72,13,0)}</svg>`;
const sign=(k,t,o={})=>`<header class="sign ${o.home?'home':''}" style="--line:var(--${o.c||'brand'})"><div class="top">${sprig()}${o.home?sprig('b')+'<div class="petals" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>':''}${o.back!==false&&o.back!==undefined?'<button class="back" data-back aria-label="Back">‹</button>':''}<div class="k" lang="ja">${k}</div><h1>${t}</h1></div><div class="band"><svg viewBox="-16 -16 32 32" aria-hidden="true">${fl(0,0,14)}</svg></div><div class="foot">${o.l||'<span></span>'}${o.r||'<span></span>'}</div></header>`;
const sub=(t,k,x)=>sign(k,t,{back:true,...x});
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2400)}
const jst=(d=new Date())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo'}).format(d);
const clock=tz=>new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit'}).format(new Date());
const wday=tz=>new Intl.DateTimeFormat('en-US',{timeZone:tz,weekday:'short',month:'short',day:'numeric'}).format(new Date());
const fmtD=(d,o={weekday:'long',month:'long',day:'numeric'})=>new Intl.DateTimeFormat('en-US',{timeZone:'UTC',...o}).format(new Date(d+'T00:00:00Z'));
const days=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
const km=(a,b)=>{const r=Math.PI/180,x=(b[1]-a[1])*r*Math.cos((a[0]+b[0])/2*r),y=(b[0]-a[0])*r;return Math.hypot(x,y)*6371};
const standalone=()=>navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;

/* ---------- today ---------- */
function curStay(t){if(!trip)return null;return trip.stays.find(s=>t>=s.from&&t<s.to)||trip.stays.find(s=>t<s.from)||null}
const sdate=(s,y)=>`${fmtD(s.from,{weekday:'short',month:'short',day:'numeric'})} to ${fmtD(s.to,{weekday:'short',month:'short',day:'numeric'})}`;
const homePics=s=>s.ph?`<div class="fh tall"><div class="sl" tabindex="0" role="group" aria-label="${s.ph.length} photos of the apartment, swipe to see more">${s.ph.map(([u,c])=>`<figure><img src="${u}" alt="${esc(c)}" decoding="async"><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div><div class="dots" aria-hidden="true">${s.ph.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div></div>`:s.sl?`<div class="fh tall">${slides(s.sl,s.city)}</div>`:'';
const stayActs=s=>`<div class="acts" style="margin-bottom:4px">${ext(gto(s.e||s.ad,s.l),'Take me home','btn go',ico.dir)}<button class="btn" ${go('map',{home:1})}>${ico.pin}On the map</button><button class="btn" data-taxi='${esc(JSON.stringify({j:s.jn||'',ad:s.ad,n:s.n,tel:s.tel}))}'>${ico.taxi}Show driver</button>${s.tel?`<a class="btn" href="tel:${s.tel}">${ico.tel}Call host</a>`:''}${s.w?ext(s.w,'Airbnb listing','btn',ico.web):''}</div>`;
function stayCard(s){if(!s)return '';
 return `<section><h2>Home base: ${esc(s.city)}</h2><div class="card food">${homePics(s)}<div class="pad"><b>${s.ad?esc(s.n):'Not booked yet'}</b><p class="sm soft">${sdate(s)}</p>${s.ad?`<p class="sm" style="margin-top:6px">${esc(s.when||'')}</p>${stayActs(s)}`:`<p class="sm" style="margin-top:6px">${esc(s.note||'')}</p>`}<p style="margin-top:12px"><button class="btn" style="width:100%" ${go('bases')}>All home bases, with maps</button></p></div></div></section>`}
V('bases',()=>{if(!trip)return sub('Home bases','宿',{c:'brand'})+needCode();const N=trip.stays;
 return sub('Home bases','宿',{c:'brand'})+`<div class="card pad"><ol class="route">${N.map(s=>`<li><b>${esc(s.city)}</b><span class="sm soft">${sdate(s)}${s.ad?'':', not booked yet'}</span></li>`).join('')}</ol></div>`
 +N.map((s,i)=>{const near=s.l?STN.filter(x=>x.ci===s.city.toLowerCase()).map(x=>[km(s.l,x.l),x]).sort((a,b)=>a[0]-b[0]).slice(0,3):[],pl=s.l?PLACES.filter(p=>km(s.l,p.l)<1.3).sort((a,b)=>km(s.l,a.l)-km(s.l,b.l)).slice(0,6):[];
 return `<h2>${esc(s.city)}<small class="soft" style="font-weight:400;font-size:15px;margin-left:8px">${sdate(s)}</small></h2><div class="card food">${homePics(s)}<div class="pad">${s.ad?`<h3>${esc(s.n)}</h3><p class="sm">${esc(s.e||'')}</p><p class="jp sm soft" lang="ja">${esc(s.ad)}</p><p class="sm" style="margin-top:8px">${esc(s.when||'')}</p>${stayActs(s)}`:`<h3>Not booked yet</h3><p class="sm soft">${esc(s.note||'')}</p>`}</div>
 ${s.l||s.areas?`<button class="minib" ${go('map',s.l?{home:1}:{city:s.city.toLowerCase(),mode:'places'})} aria-label="Open the full ${esc(s.city)} map"><div class="mini" data-i="${i}"></div><span>Open full map</span></button>`:''}
 <div class="pad">${s.areas?`<ul class="steps">${s.areas.map(([n,,t],j)=>`<li><div class="ins"><span class="box">${'ABC'[j]}</span><span><b>${esc(n)}</b><span class="sm soft">${esc(t)}</span></span></div></li>`).join('')}</ul>`:''}
 ${near.length?`<b>Nearest stations</b>${near.map(([d,x])=>`<div class="row sm" style="justify-content:space-between;margin-top:8px"><span>${esc(x.n)}, ${Math.max(1,Math.round(d*15))} min walk</span><span class="bds">${x.lines.map(l=>`<i style="--lc:${l.col}">${esc(l.num||l.c)}</i>`).join('')}</span></div>`).join('')}`:''}
 ${(s.tips||[]).length?`<ul class="tips sm" style="margin-top:12px">${s.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}</div></div>${pl.length?`<h3 style="margin:18px 0 10px">Around the corner</h3><div class="stack">${pl.map(placeRow).join('')}</div>`:''}`}).join('')});
function planDay(d,t){return `<div class="day ${d.d===t?'today':d.d<t?'past':''}"><h3>${esc(d.n)}<small>${fmtD(d.d)}</small></h3><ul>${d.i.map(i=>`<li>${i.t?`<time>${esc(i.t)}</time> `:''}${i.id&&P[i.id]?`<button class="link" ${go('place',{id:i.id})}>${esc(i.x)}</button>`:esc(i.x)}${i.id&&BEEN[i.id]?' <span class="dn">✓</span>':''}${i.m?` <span class="soft sm">${esc(i.m)}</span>`:''}${i.id&&P[i.id]&&d.d<=t&&!BEEN[i.id]?` <button class="link sm tk" data-been="${i.id}">Mark done</button>`:''}</li>`).join('')}</ul></div>`}
function nextBook(){if(!trip)return[];const d=sets('done');return trip.book.filter(b=>!d.has('b:'+b.id)&&Date.parse(b.until||b.at)>Date.now()).sort((a,b)=>Date.parse(a.at)-Date.parse(b.at))}
const home=at=>new Intl.DateTimeFormat('en-US',{timeZone:trip.homeTz,weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date(at));
V('today',()=>{const t=jst();let head;
 if(trip){const n=days(t,trip.start),e=days(t,trip.end);
  if(n>0){const b=nextBook()[0];head=`<button class="now" ${go(b?'book':'speak')}><div class="big">${n} ${n===1?'day':'days'} until Japan</div><p>${b?(b.now?`Book now: ${esc(b.n)}`:`Next to book: ${esc(b.n)}, ${home(b.at)}`):'Everything is booked. Learn a phrase.'}</p></button>`}
  else if(e>=0){const d=trip.plan.find(x=>x.d===t);head=`<div class="now"><div class="big">${d?esc(d.n):'In Japan'}</div><p>Day ${1-n}. ${fmtD(t)}</p></div>`}
  else head=`<div class="now"><div class="big">Okaerinasai. Welcome home.</div><p>Your saved places are still here for next time.</p></div>`}
 else head=`<button class="now" ${go('unlock')}><div class="big">Got the family code?</div><p>Four numbers add our dates, flights, Airbnb and daily plan.</p></button>`;
 const d=trip&&trip.plan.find(x=>x.d===t), my=(store.get('myday',{})[t]||null), ev=trip?trip.events.filter(e=>e.to>=t).slice(0,3):[];
 const w=store.get('wx',null), wc=c=>w&&w[c]?`${w[c].now}°F, ${w[c].txt}`:'';
 return sign('旅','Tabi: our Japan guide',{home:true,l:`<button ${go('about')}>${offline.ready?'Ready offline':offline.of?`Saving ${offline.n}/${offline.of}`:'Offline & settings'}</button>`,r:`<button ${go('help')}>Emergency</button>`})
 +(store.get('relog')?`<button class="card pad" style="width:100%;margin-bottom:12px" ${go('unlock')}><b>The family code changed</b><p class="sm soft">Tap to enter the new one and get the latest plan.</p></button>`:'')
 +head
 +`${planeLine(1)}${nudge()}<div class="tiles trio"><button class="tile" ${go('dice')}><span class="k" lang="ja">賽</span><b>Roll the dice<span class="sub">Pick something for us</span></b></button><button class="tile" ${go('near')}><span class="k" lang="ja">近</span><b>What\'s near me<span class="sub">Not done yet, open now</span></b></button><button class="tile" ${go('day')}><span class="k" lang="ja">日</span><b>Design my day<span class="sub">Around what\'s left to do</span></b></button><button class="tile" ${go('around')}><span class="k" lang="ja">昔</span><b>The story here<span class="sub">History around you</span></b></button></div><button class="card statl" ${go('stats')}>${statLine()}</button>${rainLine()}${journalLine()}${lightLine()}`
 +`<div class="clocks"><div class="card clock"><span class="sm soft">Japan</span><b>${clock('Asia/Tokyo')}</b><span class="xs soft">${wday('Asia/Tokyo')}</span></div><div class="card clock"><span class="sm soft">Home</span><b>${clock(trip?trip.homeTz:'America/Chicago')}</b><span class="xs soft">${wday(trip?trip.homeTz:'America/Chicago')}</span></div></div>`
 +(w?`<div class="card pad sm" style="margin-top:12px"><b>Weather</b><br>Tokyo ${wc('tokyo')}<br>Kyoto ${wc('kyoto')}</div>`:'')
 +(my?`<h2>Our day</h2>${myDay(t,my)}`:'')+(d?`<h2>${my?'The original plan':"Today's plan"}</h2>${planDay(d,t)}`:'')
 +`<h2>Quick help</h2><div class="tiles">
 <button class="tile" ${go('money')}><span class="k" lang="ja">円</span><b>Yen to dollars<span class="sub">¥1,000 is about $${(1000/rate().r).toFixed(2)}</span></b></button>
 <button class="tile" ${go('speak')}><span class="k" lang="ja">話</span><b>Say it in Japanese<span class="sub">Tap to hear or show</span></b></button>
 <button class="tile" ${go('trains')}><span class="k" lang="ja">駅</span><b>Ride the train<span class="sub">Route finder and rules</span></b></button>
 <button class="tile" ${go('food')}><span class="k" lang="ja">食</span><b>What to eat<span class="sub">And how to eat it</span></b></button>
 <button class="tile" ${go('map')}><span class="k" lang="ja">地</span><b>City map<span class="sub">English, works offline</span></b></button>
 <button class="tile" ${go('map',{mode:'subway'})}><span class="k" lang="ja">鉄</span><b>Subway map<span class="sub">Every line, every station</span></b></button></div>`
 +`<button class="card bloomcard" ${go('blossoms')}><span class="pad"><b>Cherry blossoms</b><span class="sub sm soft" style="display:block;margin-top:3px">Which trees flower first, and where to stand</span></span><span class="im">${img('ajisaidori','桜')}</span></button>`
 +(trip&&trip.flights?(()=>{const f=trip.flights.find(f=>t<=f.last);return f?`<h2>Next flight</h2>${flight(f)}`:''})():'')
 +(trip?stayCard(curStay(t)):'')
 +`<h2>Find the nearest</h2><div class="chips">${[['7-Eleven','7-Eleven'],['Lawson','Lawson'],['FamilyMart','FamilyMart'],['ATM','7-Eleven OR Lawson ATM'],['Restroom','public restroom'],['Pharmacy','drugstore'],['Coffee','coffee'],['Coin lockers','coin lockers'],['Taxi stand','taxi stand'],['Police box','koban police box']].map(([a,b])=>ext(near(b),a,'chip" style="text-decoration:none;display:flex;align-items:center')).join('')}</div>`
 +(ev.length?`<h2>While you're there</h2><div class="stack">${ev.map(evCard).join('')}</div><p style="margin-top:12px"><button class="btn" style="width:100%" ${go('events')}>All festivals and events</button></p>`:'')
 +(trip?`<h2>The whole trip</h2><p class="lead sm">A suggestion, not a schedule. Everything underlined opens its page.</p>${trip.plan.map(x=>planDay(x,t)).join('')}`:'')
});
const evCard=e=>`<article class="card storybox" style="--c:var(--${e.star?'brand':'night'})"><span class="tag">${e.d===e.to?fmtD(e.d):`${fmtD(e.d,{month:'short',day:'numeric'})}–${fmtD(e.to,{month:'short',day:'numeric'})}`}${e.time?`, ${esc(e.time)}`:''}</span><h3>${esc(e.n)}</h3>${e.rt?rt(e.rt):''}<p class="sm" style="margin-top:4px">${esc(e.x)}</p><p class="xs soft" style="margin-top:6px">${esc(e.status)}</p>${e.id&&P[e.id]?`<p style="margin-top:8px"><button class="link" ${go('place',{id:e.id})}>About ${esc(P[e.id].n)}</button></p>`:''}${e.w?`<p style="margin-top:8px"><a class="link" href="${esc(e.w)}" target="_blank" rel="noopener">Official site</a></p>`:''}</article>`;
V('events',()=>sub('Festivals and events','祭')+(trip?`<p class="lead">What lines up with your dates. The pink ones are worth rearranging a day for.</p><div class="stack">${trip.events.map(evCard).join('')}</div>`:needCode()));
V('book',()=>{if(!trip)return sub('What to book, and when','予約')+needCode();const done=sets('done');
 return sub('What to book, and when','予約')+`<p class="lead">Times are shown in your home time zone. Tap when it's done.</p><div class="card pad"><ul class="steps">${trip.book.map(b=>`<li><button role="checkbox" aria-checked="${done.has('b:'+b.id)}" data-tick="b:${b.id}"><span class="box">${done.has('b:'+b.id)?'✓':''}</span><span><b>${esc(b.n)}</b><span class="sm">${b.now?'Now':home(b.at)}</span><span class="sm">${esc(b.x)}</span></span></button>${b.w?`<p style="padding:0 0 13px 42px"><a class="link sm" href="${esc(b.w)}" target="_blank" rel="noopener">Open booking site</a></p>`:''}</li>`).join('')}</ul></div>`});
const needCode=()=>`<div class="card pad"><b>This page needs the family code</b><p class="sm soft" style="margin:4px 0 12px">It holds your dates, so it stays locked until you enter it.</p><button class="btn go" ${go('unlock')}>Enter code</button></div>`;

/* ---------- blossoms ---------- */
V('blossoms',()=>{const pos=d=>{const[m,x]=d.split('-').map(Number);return Math.min(100,((m-2)*30.4+x-1)/91*100)},ev=trip?trip.events.filter(e=>/cherry bloss/i.test(e.n)):[];
 return sub('Cherry blossoms','桜')+`<p class="hook" style="margin:0 0 16px">${BLOOM.intro}</p>`+(ev.length?`<h2>This year</h2><div class="stack">${ev.map(evCard).join('')}</div>`:'')
 +`<h2>When each one usually flowers</h2><div class="card pad"><div class="bloom"><div class="ax"><span>February</span><span>March</span><span>April</span></div>${BLOOM.when.map(w=>`<div class="${w.main?'main':''}"><b>${w.n}<span>${w.t}</span></b><div class="tr"><i style="left:${pos(w.a)}%;width:${pos(w.b)-pos(w.a)}%"></i></div></div>`).join('')}</div><p class="sm soft" style="margin-top:14px">${BLOOM.note}</p><div class="acts" style="margin-bottom:0">${ext('https://weathernews.jp/sakura/','Live bloom map (Japanese)','btn go')}</div></div>
 <h2>Early trees</h2><div class="stack">${BLOOM.see.map(x=>placeRow(P[x])).join('')}</div>
 <h2>Words on the news</h2><div class="card pad"><table>${BLOOM.words.map(([j,r,e])=>`<tr><th><span class="jp" lang="ja" style="font-size:19px">${j}</span><br><span class="soft sm" style="font-weight:400">${r}</span></th><td>${e}</td></tr>`).join('')}</table></div>
 <h2>Under the trees</h2><div class="card pad"><ul class="tips">${BLOOM.tips.map(t=>`<li>${t}</li>`).join('')}</ul></div>`});

/* ---------- explore ---------- */
function placeRow(p,x){const d=here&&km(here,p.l);x=typeof x==='string'?x:'';return `<button class="place c-${p.k}${BEEN[p.id]?' isdone':''}" ${go('place',{id:p.id})}><span class="im">${img(pic(p),CAT[p.k][1])}</span><span class="tx"><span class="tag"><i class="dot"></i>${CAT[p.k][0]}, ${esc(p.a)}${d&&d<300?`, ${d<1?Math.round(d*10)*100+' m':d.toFixed(1)+' km'}`:''}</span><h3>${esc(p.n)}</h3>${rt(rateOf(p.id))}${BEEN[p.id]?'<span class="dn">✓ Done</span>':''}<p>${x||esc(p.h)}</p></span></button>`}
const FL={museum:'m',culture:'cu',eighteen:'y',street:'sf',gems:'hg',weird:'wd'};
function list(){const sv=sets('saved'),q=F.q.trim().toLowerCase();
 let r=PLACES.filter(p=>(q||(F.city==='saved'?sv.has(p.id):p.c===F.city))&&(F.k==='all'||(F.k==='easy'?p.f===1:FL[F.k]?p[FL[F.k]]:p.k===F.k))&&(!q||[p.n,p.j,p.a,p.h,CAT[p.k][0],...p.t].join(' ').toLowerCase().includes(q)));
 if(F.todo)r=r.filter(p=>!BEEN[p.id]);r=r.slice().sort((a,b)=>rateOf(b.id)-rateOf(a.id));if(F.near&&here)r=r.slice().sort((a,b)=>km(here,a.l)-km(here,b.l));
 return r.length?r.map(placeRow).join(''):`<div class="card pad"><b>${F.city==='saved'&&!q?'Nothing saved yet':'No match'}</b><p class="sm soft">${F.city==='saved'&&!q?'Open any place and tap Save to keep it here.':'Try another word, or clear the filters.'}</p></div>`}
V('explore',()=>sign('歩','Explore',{l:`<button ${go('events')}>Festivals</button>`,r:`<button ${go('tours')}>Tours and classes</button>`})
 +`<input id="q" type="search" placeholder="Search places, food, shops" value="${esc(F.q)}" aria-label="Search places" autocomplete="off" style="margin-bottom:12px">
 <div class="seg" role="group" aria-label="City">${[['tokyo','Tokyo'],['kyoto','Kyoto'],['trips','Day trips'],['saved','Saved']].map(([k,n])=>`<button aria-pressed="${F.city===k}" data-city="${k}">${n}</button>`).join('')}</div>
 <div class="chips"><button class="chip" aria-pressed="${F.near}" data-near>Nearest first</button><button class="chip" aria-pressed="${!!F.todo}" data-todo>Not done yet</button>${[['all','All'],...Object.entries(CAT).map(([k,v])=>[k,v[0]]),['gems','Local finds'],['weird','Weird'],['museum','Museums'],['culture','Culture'],['eighteen','Fun at 18'],['street','Street food'],['easy','Easy on feet']].map(([k,n])=>`<button class="chip" aria-pressed="${F.k===k}" data-k="${k}">${n}</button>`).join('')}</div>
 <div class="stack" id="list">${list()}</div>`);
V('place',({id})=>{const p=P[id],sv=sets('saved').has(id),st=STORIES.filter(s=>s.see.includes(id));
 return `<div class="c-${p.k}"><div class="hero">${slides([...shots(p.id),...(window.SLIDES&&SLIDES[p.id]?[]:[p.img||p.id])],p.j.slice(0,2))}<button class="back" data-back aria-label="Back">‹</button></div>${LIKE.has(id)?'<p class="xs soft like">Photos show the kind of thing, not this exact place.</p>':''}
 <div class="title"><span class="tag"><i class="dot"></i>${CAT[p.k][0]}, ${esc(p.a)}</span><h1>${esc(p.n)}</h1><p class="jp" lang="ja">${esc(p.j)}</p><p class="rate">${rt(rateOf(id),1)}</p><p class="hook">${esc(p.h)}</p></div>
 ${BEEN[id]?`<div class="card pad donebox"><b>✓ Done${BEEN[id].t?', '+fmtD(BEEN[id].t,{month:'long',day:'numeric'}):''}</b><div class="acts"><button class="btn${BEEN[id].l?' on':''}" data-love="${id}" aria-pressed="${!!BEEN[id].l}">${BEEN[id].l?'♥ Loved it':'♡ Loved it?'}</button><button class="btn" data-been="${id}">Undo</button></div>${memo(id)}</div>`:''}
 <div class="acts">${BEEN[id]?'':`<button class="btn go" data-been="${id}">✓ We did this</button>`}${ext(gmap(p),'Directions','btn go',ico.dir)}${p.c==='trips'?'':`<button class="btn" ${go('map',{id})}>${ico.pin}On the map</button>`}<button class="btn" data-taxi='${esc(JSON.stringify({j:p.j,ad:p.ad,n:p.n,tel:p.tel}))}'>${ico.taxi}Show driver</button>${p.tel?`<a class="btn" href="tel:${p.tel}">${ico.tel}Call</a>`:''}${p.w?ext(p.w,'Website','btn',ico.web):''}<button class="btn" data-save="${id}" aria-pressed="${sv}">${ico.save}${sv?'Saved':'Save'}</button></div>
 <div class="card pad"><dl class="facts">${p.hr?`<dt>Hours</dt><dd>${esc(p.hr)}</dd>`:''}<dt>Live</dt><dd>${liveBox(p)}</dd>${p.p?`<dt>Cost</dt><dd>${esc(p.p)}</dd>`:''}${p.age?`<dt>Age</dt><dd><b>${esc(p.age)}</b></dd>`:''}${p.book?`<dt>Book</dt><dd><b>${esc(p.book)}</b></dd>`:''}<dt>Effort</dt><dd>${FOOT[p.f]}</dd></dl></div>
 <h2>Good to know</h2><div class="card pad"><ul class="tips">${p.t.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>
 ${SHOTS.some(s=>s.p===id)?`<h2>The photo to get</h2><div class="stack">${SHOTS.filter(s=>s.p===id).map(s=>shotRow(s)).join('')}</div>`:''}
 ${p.s?`<h2>The story</h2><div class="card storybox story"><p>${esc(p.s)}</p></div>`:''}
 ${st.length?`<h2>Read more</h2><div class="card">${st.map(storyLi).join('')}</div>`:''}
 <h2>${BEEN[id]?'Next, while you\'re here':'Close by'}</h2><div class="stack">${closeBy(p).map(x=>placeRow(x,nearNote(p.l,x))).join('')||'<p class="soft">You\'ve done everything we know of near here.</p>'}</div><div class="acts"><button class="btn" ${go('near',{id})}>Everything near here</button><button class="btn" ${go('around',{id})}>The story of this area</button></div>
 <p class="xs soft" style="margin-top:18px">Hours and prices were gathered in December 2026 and do change. Check the website before a special trip.</p></div>`});

/* ---------- speak ---------- */
let pg=0;
const phr=([e,j,r,s])=>`<div class="ph"><button data-show='${esc(JSON.stringify({e,j,r}))}'><b>${esc(e)}</b><div class="j" lang="ja">${j}</div><div class="r">${esc(s)}</div></button><button class="play" data-say="${esc(j)}" aria-label="Hear: ${esc(e)}">${ico.play}</button></div>`;
V('speak',()=>sign('話','Speak',{l:'<span>Tap a phrase to show it</span>',r:'<span>Speaker to hear it</span>'})
 +`<div class="chips">${PHRASES.map((g,i)=>`<button class="chip" aria-pressed="${i===pg}" data-pg="${i}">${g.g}</button>`).join('')}<button class="chip" aria-pressed="${pg===-1}" data-pg="-1">Read signs</button></div>`
 +(pg<0?`<div class="card pad"><table>${SIGNS.map(([a,b])=>`<tr><th class="jp" lang="ja" style="font-size:22px">${a}</th><td>${b}</td></tr>`).join('')}</table></div>`
 :`<div class="card">${PHRASES[pg].i.map(phr).join('')}</div>`)
 +`<h2>Three that do most of the work</h2><div class="card pad"><ul class="tips"><li><b>Sumimasen</b> gets attention, says sorry, and says thanks.</li><li><b>Kore, kudasai</b>, while pointing, orders anything.</li><li><b>Daijōbu desu</b> with a small wave politely declines bags, receipts and refills.</li></ul></div>`);

/* ---------- street food, drinks, convenience stores, pop, 18, tours ---------- */
const th=(id,k)=>CREDITS[id]||(window.SLIDES&&SLIDES[id])?`<span class="thumb">${img(CREDITS[id]?id:SLIDES[id][0],k)}</span>`:`<span class="thumb"><span class="noim" style="height:100%">${k}</span></span>`;
V('street',()=>sub('Street food','屋台',{c:'eat'})+`<p class="lead">${STREET.intro}</p><div class="stack">${STREET.items.map(f=>`<article class="card food" style="--c:var(--eat)">${shots(f.id).length?`<div class="fh">${slides(shots(f.id),'食')}</div>`:''}<div class="pad"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><h3>${f.n}</h3><span class="jp soft" lang="ja">${f.j}</span></div><span class="soft sm" style="white-space:nowrap">${f.p}</span></div><p style="margin-top:6px">${f.d}</p><p class="sm soft" style="margin-top:5px"><b>Where:</b> ${f.w}</p><div class="row" style="justify-content:space-between;margin-top:10px">${rt(rateOf(f.id))}${tickB(f.id)}</div></div></article>`).join('')}</div><h2>At a festival</h2><div class="card pad"><p>${STREET.festival}</p></div><h2>Best streets for it</h2><div class="stack">${PLACES.filter(p=>p.sf).map(placeRow).join('')}</div>`);
V('drinks',()=>sub('Drinks, decoded','飲',{c:'eat'})+`<p class="lead">Point at the can, find it here, know what you're in for.</p>`+DRINKS.map(g=>`<h2>${g.g}</h2><div class="card">${g.i.map(d=>`<div class="dr">${th(d.id,'飲')}<div><b>${d.n}</b> <span class="jp soft sm" lang="ja">${d.j}</span><p class="us"><span>Like</span> ${d.us}</p><p class="sm soft">${d.d}</p><div class="row" style="justify-content:space-between;margin-top:6px">${rt(rateOf(d.id))}<button class="link sm tk" data-been="${d.id}" aria-pressed="${!!BEEN[d.id]}">${BEEN[d.id]?'✓ Tried it':'Mark as tried'}</button></div></div></div>`).join('')}</div>`).join('')+`<h2>Reading the can</h2><div class="card pad"><ul class="tips" style="--c:var(--eat)">${DRINKNOTES.map(t=>`<li>${t}</li>`).join('')}</ul></div>`);
V('konbini',()=>sub('Convenience stores','便利店',{c:'shop'})+`<p class="lead">${KONBINI.intro}</p><div class="stack">${KONBINI.shops.map(k=>`<article class="card food">${shots(k.id).length?`<div class="fh">${slides(shots(k.id),'便')}</div>`:''}<div class="pad"><h3>${k.n} <span class="jp soft" lang="ja" style="font-weight:400">${k.j}</span></h3><p style="margin-top:6px"><b>Get:</b> ${k.best}</p><p class="sm soft" style="margin-top:6px">${k.also}</p><p style="margin-top:8px">${rt(rateOf(k.id))}</p><div class="acts" style="margin:12px 0 0">${tickB(k.id,'Been in','Mark as done')}${ext(near(k.q),'Nearest '+k.n,'btn go',ico.dir)}</div></div></article>`).join('')}</div><h2>How it works</h2><div class="card pad"><ul class="tips" style="--c:var(--shop)">${KONBINI.how.map(t=>`<li>${t}</li>`).join('')}</ul></div>`);
V('pop',()=>sub('Pop culture','推し',{c:'do'})+`<p class="lead">Half of what the world plays, watches and hums came from a few neighborhoods here.</p><div class="stack">${POP.map(p=>`<article class="card food" style="--c:var(--do)">${shots(p.id).length?`<div class="fh">${slides(shots(p.id),'推')}</div>`:''}<div class="pad"><h3>${p.n} <span class="jp soft" lang="ja" style="font-weight:400">${p.j}</span></h3>${rt(rateOf(p.id))}<p style="margin-top:5px">${p.d}</p><ul class="tips" style="margin-top:8px">${p.try.map(t=>`<li>${t}</li>`).join('')}</ul><p style="margin-top:8px">${p.see.map(i=>`<button class="link" style="padding:6px 0;margin-right:16px" ${go('place',{id:i})}>${esc(P[i].n)}</button>`).join('')}</p></div></article>`).join('')}</div>`);
let WF='tokyo';
V('weird',()=>sub('Weird and wonderful','奇',{c:'night'})+`<p class="lead">A cursed head, a stone that ends relationships, a well to hell. The ones you'll still be telling people about at Christmas.</p><div class="stick"><div class="chips" role="group" aria-label="Where">${[['tokyo','Tokyo'],['kyoto','Kyoto'],['trips','Day trips'],['also','Also odd'],['spot','Tiny things']].map(([k,n])=>`<button class="chip" aria-pressed="${WF===k}" data-wf="${k}">${n}${WEIRD[k]?' '+WEIRD[k].length:''}</button>`).join('')}</div></div>${WF==='spot'?`<p style="margin-bottom:12px">Not worth a trip. Very worth looking up for.</p><div class="card pad"><table>${WEIRD.spot.map(([a,b])=>`<tr><th style="width:34%">${a}</th><td style="text-align:left;padding-left:12px">${b}</td></tr>`).join('')}</table></div>`:`<div class="stack">${WEIRD[WF].slice().sort((a,b)=>rateOf(b)-rateOf(a)).map(i=>placeRow(P[i])).join('')}</div>`}<div class="acts" style="margin-top:16px"><button class="btn go" data-oddroll>Roll for a weird one</button></div><h2>Keep digging</h2><div class="card">${WEIRD.links.map(([n,u])=>`<a class="li" href="${u}" target="_blank" rel="noopener"><span class="g"><b>${n}</b></span><span class="ch">›</span></a>`).join('')}</div>`);
V('gems',()=>sub('Local finds','穴場',{c:'brand'})+`<p class="lead">Places regulars and specialists send their friends. None are secret. They're just easy to walk past.</p><h2>Tokyo</h2><div class="stack">${GEMS.tokyo.map(i=>placeRow(P[i])).join('')}</div><h2>Kyoto</h2><div class="stack">${GEMS.kyoto.map(i=>placeRow(P[i])).join('')}</div><h2>What locals know</h2><div class="card pad"><ul class="tips">${GEMS.tricks.map(t=>`<li>${t}</li>`).join('')}</ul></div><h2>Same spirit</h2><div class="stack">${GEMS.also.map(i=>placeRow(P[i])).join('')}</div>`);
V('eighteen',()=>sub('Fun at 18','十八',{c:'do'})+`<p class="lead">Old enough for most of it. Japan turns 20 into the big number, so here's who checks what.</p><div class="card pad"><table>${EIGHTEEN.rules.map(([a,b])=>`<tr><th>${a}</th><td style="text-align:left;padding-left:12px">${b}</td></tr>`).join('')}</table></div><h2>Start with these</h2><div class="stack">${EIGHTEEN.top.map(i=>placeRow(P[i])).join('')}</div><h2>Small ideas</h2><div class="card pad"><ul class="tips" style="--c:var(--do)">${EIGHTEEN.ideas.map(t=>`<li>${t}</li>`).join('')}</ul></div><p style="margin-top:14px"><button class="btn" style="width:100%" ${go('tours')}>Tours and classes</button></p>`);
/* the listing's own picture, loaded from Viator, over one of ours for when there's no signal */
const tpic=t=>{const[u,f]=(window.TOURPICS||{})[t]||[];return `<span class="thumb tp">${img(f||'-','券')}${u?`<img class="ov" src="${u}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:''}</span>`};
const tour=t=>`<a class="li" href="${t.u}" target="_blank" rel="noopener">${tpic(t.n)}<span class="g"><b>${t.n}</b>${rt((window.RATETOURS||{})[t.n]||3)}<span class="soft">${t.d}</span><span class="soft" style="display:block;margin-top:2px">From ${t.p}, ${t.t}, guests rate it ${t.r}${t.y?'. Good at 18':''}</span></span><span class="ch">›</span></a>`;
V('tours',()=>sub('Tours and classes','券',{c:'do'})+`<div class="card pad"><ul class="tips" style="--c:var(--do)">${TOURS.pick.map(t=>`<li>${t}</li>`).join('')}</ul></div><h2>Tokyo, on Viator</h2><div class="card">${TOURS.tokyo.map(tour).join('')}</div><h2>Kyoto, on Viator</h2><div class="card">${TOURS.kyoto.map(tour).join('')}</div><h2>Airbnb Experiences</h2><div class="card">${TOURS.airbnb.map(([a,b,u])=>`<a class="li" href="${u}" target="_blank" rel="noopener">${tpic(a)}<span class="g"><b>${a}</b><span class="soft">${b}</span></span><span class="ch">›</span></a>`).join('')}</div><p class="sm soft" style="margin-top:14px">${TOURS.warn}</p><p class="xs soft" style="margin-top:8px">${TOURS.note}</p>`);
/* ---------- flights (private) ---------- */
const flight=f=>`<article class="card pad fl"><div class="row" style="justify-content:space-between"><b>${esc(f.n)}</b><span class="soft sm">${fmtD(f.d)}</span></div><div class="ft"><div><b>${esc(f.from)}</b><span>${esc(f.dep)}</span><small>${esc(f.fromn)}</small></div><svg viewBox="0 0 60 12" aria-hidden="true"><path d="M0 6h58M52 1l6 5-6 5" fill="none" stroke="currentColor" stroke-width="2"/></svg><div><b>${esc(f.to)}</b><span>${esc(f.arr)}</span><small>${esc(f.ton)}</small></div></div><p class="sm" style="margin-top:10px">${esc(f.arrd)}</p><dl class="facts" style="margin-top:12px">${f.facts.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl><div class="acts" style="margin-bottom:0">${ext(f.track,'Live status','btn go')}<a class="btn" href="https://www.aa.com/reservation/view/find-your-reservation" target="_blank" rel="noopener">Manage on AA</a></div></article>`;
V('flights',()=>sub('Our flights','空',{c:'night'})+(trip&&trip.flights?`<div class="stack">${trip.flights.map(flight).join('')}</div><h2>Good to know</h2><div class="card pad"><ul class="tips">${trip.flightTips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:needCode()));

/* ---------- trains ---------- */
let tc='tokyo';
const loop=()=>{const st=[['Ueno',52,'JY05',1],['Akihabara',78,'JY03'],['Tokyo',104,'JY01',1],['Shimbashi',130,'JY29'],['Shinagawa',165,'JY25'],['Shibuya',222,'JY20',1],['Harajuku',248,'JY19'],['Shinjuku',276,'JY17',1],['Ikebukuro',316,'JY13']];
 const X=a=>180+118*Math.sin(a*Math.PI/180),Y=a=>150-108*Math.cos(a*Math.PI/180);
 return `<svg class="loop" viewBox="-34 14 428 272" role="img" aria-label="Simplified map: the green Yamanote loop with the orange Chuo Line crossing from Shinjuku to Tokyo"><ellipse cx="180" cy="150" rx="118" ry="108" fill="none" stroke="#80c241" stroke-width="11"/><path d="M${X(276)} ${Y(276)}C130 120 220 190 ${X(104)} ${Y(104)}" fill="none" stroke="#f15a22" stroke-width="7"/>${st.map(([n,a,c,h])=>{const x=X(a),y=Y(a),r=a<180;return `<circle cx="${x}" cy="${y}" r="${h?8:6}" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><text class="${h?'hub':''}" x="${x+(r?14:-14)}" y="${y+4}" text-anchor="${r?'start':'end'}">${n}</text>`}).join('')}<text x="180" y="112" text-anchor="middle" style="fill:var(--soft)">Yamanote loop, about 1 hour round</text></svg>`};
V('trains',()=>sign('駅','Trains & taxis',{c:'shop',l:`<button ${go('setup',{id:'suica'})}>Suica setup</button>`,r:`<button ${go('setup',{id:'shinkansen'})}>Bullet train</button>`})
 +`<div class="card pad" id="rfind">${rform()}</div>
 <div class="acts"><button class="btn" ${go('map',{mode:'subway',city:tc})}>${ico.pin}Subway map</button>${ext(tc==='kyoto'?'https://www2.city.kyoto.lg.jp/kotsu/webguide/files/tikabusnavi/en_tikabusnavi_1.pdf':'https://www.tokyometro.jp/station/pdf/202305/202305_number_en.pdf','Official map (PDF)')}</div>
 <h2>How to ride, start to finish</h2><div class="card pad">${TRAINS.how.map(([a,b],i)=>`<div class="num"><i>${i+1}</i><div><b>${a}</b><p class="sm soft">${b}</p></div></div>`).join('')}</div>
 <h2>The lines you'll use</h2><div class="seg"><button aria-pressed="${tc==='tokyo'}" data-tc="tokyo">Tokyo</button><button aria-pressed="${tc==='kyoto'}" data-tc="kyoto">Kyoto</button></div>
 ${tc==='tokyo'?`<div class="card" style="margin-bottom:12px">${loop()}</div>`:''}<div class="card">${TRAINS.lines[tc].map(([c,n,col,d])=>`<div class="line"><span class="rd ${c.length>2?'w':''}" style="--lc:${col}">${c}</span><div><b>${n}</b><p class="sm soft">${d}</p></div></div>`).join('')}</div>
 ${tc==='kyoto'?'<p class="sm soft" style="margin-top:10px">Kyoto\'s sights sit around the edges with trains between them. Pick one side of town per day, and take a taxi for the awkward gaps.</p>':''}
 <h2>Which kind of train?</h2><div class="card pad"><table>${TRAINS.types.map(([a,b,c])=>`<tr><th>${a}<br><span class="jp soft" lang="ja">${b}</span></th><td>${c}</td></tr>`).join('')}</table></div>
 <h2>On board</h2><div class="card pad"><ul class="tips">${TRAINS.rules.map(t=>`<li>${t}</li>`).join('')}</ul></div>
 <h2>Taxis</h2><div class="card pad"><ul class="tips">${TRAINS.taxi.map(t=>`<li>${t}</li>`).join('')}</ul></div>
 <h2>Narita to Tokyo</h2><div class="card pad"><ul class="tips">${TRAINS.airport.map(([a,b])=>`<li><b>${a}.</b> ${b}</li>`).join('')}</ul></div>`);
/* stations: merge the same name on different lines */
const STN=(()=>{const o=[];for(const L of LINES)L.st.forEach((x,i)=>{let s=o.find(s=>s.ci===L.ci&&s.n.toLowerCase()===x[0].toLowerCase()&&km(s.l,[x[3],x[4]])<.7);if(!s)o.push(s={n:x[0],j:x[1],ci:L.ci,l:[x[3],x[4]],lines:[]});if(!s.lines.some(l=>l.L===L))s.lines.push({c:L.c,n:L.n,num:x[2],col:L.col,L,i})});return o})();
const fold=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9\u3040-\u9fff]+/g,' ').trim();
const walk=k=>Math.max(1,Math.round(k*1.25/4.7*60));
const INDEX=()=>INDEX.c&&INDEX.t===trip?INDEX.c:(INDEX.t=trip,INDEX.c=[...(trip?trip.stays.filter(s=>s.l).map(s=>({n:'Our Airbnb, '+s.city,s:s.e||'',q:s.e||s.ad,l:s.l,ci:s.city.toLowerCase(),w:5})):[]),
 ...STN.map(x=>({n:x.n,s:'Station',b:x.lines,q:`${x.n.replace(/ \(.*| '.*/,'')} Station, ${CITYN[x.ci]}`,l:x.l,ci:x.ci,w:3+Math.min(x.lines.length,6)/3,st:x,a:x.j+' '+x.lines.map(l=>l.num).join(' ')})),
 ...FARST.map(x=>({n:x[0],s:'Station or airport',q:x[0].replace(/ \(.*/,'')+(/Airport/.test(x[0])?'':' Station')+', Japan',l:[x[3],x[4]],ci:'far',w:3,a:x[1]})),
 ...PLACES.map(p=>({n:p.n,s:`${CAT[p.k][0]}, ${p.a}`,q:ename(p),l:p.l,ci:p.c==='trips'?'far':p.c,w:2,a:p.j+' '+(p.e||'')}))].map(x=>({...x,f:fold(x.n),fa:fold(x.a||'')})));
const R={from:null,to:null,open:''};
const find=n=>n&&(typeof n==='object'?n:INDEX().find(x=>x.n===n));
function suggest(q){q=fold(q);const I=INDEX();if(!q){const nr=here?STN.map(x=>[km(here,x.l),x]).sort((a,b)=>a[0]-b[0]).filter(x=>x[0]<4).slice(0,3).map(([,x])=>I.find(i=>i.st===x)):[];return[...I.filter(x=>x.w===5),...nr,...(nr.length?[]:['Tokyo','Shinjuku','Shibuya','Ueno','Ginza','Kyoto'].map(n=>I.find(x=>x.n===n)))].filter(Boolean)}
 return I.map(x=>{const a=x.f.startsWith(q)?6:(' '+x.f).includes(' '+q)?4:x.f.includes(q)?2:x.fa.includes(q)?1.5:0;return[a&&a+x.w/3-x.f.length/200,x]}).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,7).map(x=>x[1])}
const badges=b=>`<span class="bds">${b.slice(0,6).map(l=>`<i style="--lc:${l.col}">${esc(l.num||l.c)}</i>`).join('')}</span>`;
const opt=(x,w,i)=>`<button role="option" class="op" data-pick="${w}" data-i="${INDEX().indexOf(x)}"><span><b>${esc(x.n)}</b><small>${esc(x.s)}${here&&km(here,x.l)<60?`, ${km(here,x.l)<1.6?walk(km(here,x.l))+' min walk':km(here,x.l).toFixed(1)+' km'}`:''}</small></span>${x.b?badges(x.b):''}</button>`;
const nearest=()=>here?STN.map(x=>[km(here,x.l),x]).sort((a,b)=>a[0]-b[0])[0]:null;
function rform(){const n=nearest(),f=find(R.from),t=find(R.to),fv=R.from==='here'?'Where I am now':f?f.n:'';
 return `<h3>Find trains</h3><p class="sm soft" style="margin-top:3px">${n&&n[0]<4?`You're near <b>${esc(n[1].n)}</b>, ${walk(n[0])} min walk ${badges(n[1].lines)}`:here?'You\'re not near a station in the guide yet.':`<button class="link" data-loc>Use my location</button> to start from where you are.`}</p>
 ${[['from','From',fv],['to','To',t?t.n:'']].map(([w,l,v])=>`<div class="cb"><label class="f" for="r${w}">${l}</label><input id="r${w}" data-cb="${w}" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="l${w}" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" placeholder="Type a station or place" value="${esc(v)}"><div class="ops" id="l${w}" role="listbox" hidden></div></div>`).join('')}
 <button class="btn" data-swap style="width:100%;margin-top:10px">Swap</button>
 <div id="rout" aria-live="polite">${routeOut()}</div>`}
/* offline route: cheapest path over the station graph, with a cost for changing trains */
function route(a,b){const ci=a.ci;if(ci!==b.ci||!CITYN[ci]||ci==='trips')return null;const direct=walk(km(a.l,b.l));const N=STN.filter(s=>s.ci===ci),acc=x=>x.st?[[x.st,0]]:N.map(s=>[s,walk(km(x.l,s.l))]).sort((p,q)=>p[1]-q[1]).slice(0,4),S0=acc(a),E0=new Map(acc(b));
 const D=new Map(),key=(s,l)=>N.indexOf(s)+'|'+l.L.n,Q=[];const push=(d,s,l,prev,w)=>{const k=key(s,l);if(!(D.has(k)&&D.get(k).d<=d)){const o={d,s,l,prev,w,k};D.set(k,o);Q.push(o)}};
 S0.forEach(([s,w])=>s.lines.forEach(l=>push(w+3,s,l,null,w)));let best=null;
 while(Q.length){let m=0;for(let i=1;i<Q.length;i++)if(Q[i].d<Q[m].d)m=i;const o=Q.splice(m,1)[0];if(D.get(o.k)!==o)continue;if(best&&o.d>=best.t)break;
  if(E0.has(o.s)){const t=o.d+E0.get(o.s);if(!best||t<best.t)best={t,o,w:E0.get(o.s)}}
  const st=o.l.L.st,n=st.length;[-1,1].forEach(k=>{let i=o.l.i+k;if(o.l.L.loop)i=(i+n)%n;if(i<0||i>=n)return;const s=N.find(s=>s.lines.some(l=>l.L===o.l.L&&l.i===i));if(s)push(o.d+km(o.s.l,s.l)/34*60+.9,s,s.lines.find(l=>l.L===o.l.L&&l.i===i),o)});
  o.s.lines.forEach(l=>l.L!==o.l.L&&push(o.d+6,o.s,l,o));
  N.forEach(s=>{if(s!==o.s){const k=km(o.s.l,s.l);if(k<.35)s.lines.forEach(l=>push(o.d+5+walk(k),s,l,o,walk(k)))}})}
 if(!best||direct<=Math.min(18,best.t))return{walk:direct};
 const P_=[];for(let o=best.o;o;o=o.prev)P_.unshift(o);const legs=[];P_.forEach(o=>{const g=legs[legs.length-1];if(g&&g.l.L===o.l.L){g.to=o.s;g.e=o.l;g.p.push(o.l.i)}else legs.push({l:o.l,from:o.s,to:o.s,e:o.l,p:[o.l.i],w:o.w})});
 return{t:Math.round(best.t),legs:legs.filter(g=>g.from!==g.to),w0:P_[0].w||0,w1:best.w}}
function toward(g){const L=g.l.L,st=L.st,n=st.length,up=g.p.length>1?((g.p[1]-g.p[0]+n)%n===1):1;if(L.loop){const q=st[(g.p[g.p.length-1]+(up?3:-3)+n)%n];return q[0]}return st[up?n-1:0][0]}
function routeOut(){const f=R.from==='here'?(here&&{n:'you',l:here,ci:here[1]>138?'tokyo':'kyoto'}):find(R.from),t=find(R.to);if(!t)return '';
 const g=store.get('maps','g')==='a'?`https://maps.apple.com/?${f&&R.from!=='here'?`saddr=${f.l.join(',')}&`:''}daddr=${t.l.join(',')}&dirflg=r`:`https://www.google.com/maps/dir/?api=1${f&&R.from!=='here'?`&origin=${encodeURIComponent(f.q)}`:''}&destination=${encodeURIComponent(t.q)}&travelmode=transit&hl=en`;
 const r=f&&route(f,t);let h='';
 if(r&&r.walk)h=`<p><b>Walk it.</b> About ${r.walk} minutes, quicker than the train.</p>`;
 else if(r)h=`<p class="sm soft">About ${r.t} minutes door to door${r.legs.length>1?`, ${r.legs.length-1} change${r.legs.length>2?'s':''}`:', no changes'}. Works offline.</p>${r.w0?`<p class="sm">Walk ${r.w0} min to <b>${esc(r.legs[0].from.n)}</b></p>`:''}${r.legs.map(g=>`<div class="leg" style="--lc:${g.l.col}"><span class="rd ${(g.l.num||g.l.c).length>3?'w':''}">${esc(g.l.num||g.l.c)}</span><div><b>${esc(g.from.n)}</b><p class="sm">${esc(g.l.n)}, toward ${esc(toward(g))}<br>${g.p.length-1} stop${g.p.length>2?'s':''}</p><b>${esc(g.to.n)}</b> <span class="soft sm">${esc(g.e.num||'')}</span></div></div>`).join('')}${r.w1?`<p class="sm">Walk ${r.w1} min to <b>${esc(t.n)}</b></p>`:''}`;
 else if(f&&f.ci!=='far'&&t.ci!=='far'&&f.ci!==t.ci)h=`<p><b>Bullet train.</b> Tokyo and Kyoto are about 2 hours 15 minutes apart on a Nozomi.</p><p style="margin-top:6px"><button class="link" ${go('setup',{id:'shinkansen'})}>How to book it</button></p>`;
 else if(!f)h='<p class="sm soft">Add where you\'re starting to see a route here.</p>';
 return `<div class="rres">${h}<a class="btn go" style="width:100%;margin-top:12px" href="${esc(g)}" target="_blank" rel="noopener">${ico.dir}Live times in ${store.get('maps','g')==='a'?'Apple':'Google'} Maps</a></div>`}
const redraw=()=>{const e=$('#rfind');if(e)e.innerHTML=rform()};
const locate=quiet=>new Promise(ok=>navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>{here=[p.coords.latitude,p.coords.longitude];store.set('geo',1);ok(true)},()=>{quiet||toast('Turn on location for this app in Settings, Privacy');ok(false)},{maximumAge:3e4,timeout:1e4}):ok(false));
V.after.trains=()=>{if(store.get('geo'))locate(1).then(k=>{if(k&&S.p==='trains'&&!document.activeElement?.dataset?.cb){if(!R.from&&nearest()[0]<4)R.from='here';redraw()}})};

/* ---------- guide hub ---------- */
const prog=s=>{const d=sets('done');return s.steps.filter(x=>d.has(s.id+':'+x[0])).length};
const li=(k,t,d,g,c)=>`<button class="li" ${g} ${c?`style="--c:var(--${c})"`:''}><span class="ic" lang="ja">${k}</span><span class="g"><b>${t}</b><span class="soft">${d}</span></span><span class="ch">›</span></button>`;
V('guide',()=>sign('帖','Guide',{l:'<span></span>',r:`<button ${go('about')}>Settings</button>`})
 +planeLine()+`<div class="card">${li('績','Our score','What we\'ve done, and the must-dos left',go('stats'),'brand')}${li('日','Design my day','A plan around what\'s left',go('day'),'do')}${li('賽','Roll the dice','Let chance pick',go('dice'),'do')}${li('近','What\'s near me','Open, undone and close',go('near'),'see')}${li('昔','The story here','The neighborhood you\'re standing in',go('around'),'night')}${li('写','Photos to get',SHOTS.length+' shots: where to stand, and when',go('photos'),'shop')}${li('雨','Rainy day','The best places with a roof',go('rain'),'see')}${li('旅','Our journal','Photos, notes and every check-in',go('journal'),'brand')}</div><div class="card" style="margin-top:12px">${trip?li('約','What to book, and when','The dates tickets go on sale',go('book'),'brand'):''}${trip?li('宿','Home bases','Where we sleep, with maps and photos',go('bases'),'brand'):''}${trip&&trip.flights?li('空','Our flights','Times, seats and bags',go('flights'),'night'):''}${li('穴','Local finds','Places regulars send their friends',go('gems'),'brand')}${li('奇','Weird and wonderful','Cursed heads, lucky cats, a well to hell',go('weird'),'night')}${li('食','Eat and drink','What not to miss, and how to eat it',go('food'),'eat')}${li('屋','Street food','What to try, and where',go('street'),'eat')}${li('飲','Drinks, decoded','Every brand and its closest US match',go('drinks'),'eat')}${li('便','Convenience stores','7-Eleven, Lawson and FamilyMart',go('konbini'),'shop')}${li('買','Shopping','Boutiques, stationery, watches, vintage, crafts',go('shop'),'shop')}${li('推','Pop culture','Anime, games, idols, monsters',go('pop'),'do')}${li('夜','Fun at 18','The rules, and the best of it',go('eighteen'),'do')}${li('券','Tours and classes','Worth booking on Viator and Airbnb',go('tours'),'do')}${li('礼','Being a good guest','Etiquette, in short cards',go('etiquette'),'do')}${li('史','Stories','The history under your feet',go('stories'),'night')}${li('桜','Cherry blossoms','Early trees, timing and manners',go('blossoms'),'brand')}${li('祭','Festivals and events','What\'s on during your dates',go('events'),'brand')}${li('円','Money','Converter, tax refund, what things cost',go('money'),'shop')}${li('薬','Medicine and ailments','What to buy, with photos of the box',go('ill'),'see')}${li('助','Emergency and health','Numbers, phrases, earthquakes',go('help'),'brand')}</div>
 <h2>Get set up</h2><p class="lead sm">Work through these before you fly. Your ticks stay on this phone.</p><div class="card">${SETUP.map(s=>{const n=prog(s);return `<button class="li" ${go('setup',{id:s.id})}><span class="g"><b>${s.n}</b><span class="soft">${s.when}</span></span><span class="${n===s.steps.length?'done':'soft sm'}">${n===s.steps.length?'Done':`${n}/${s.steps.length}`}</span></button>`}).join('')}</div>
 <h2>Videos worth your evening</h2><div class="card">${CREDITSRC.map(([t,c,u])=>`<a class="li" href="${u}" target="_blank" rel="noopener"><span class="g"><b>${esc(t)}</b><span class="soft">${esc(c)} on YouTube</span></span><span class="ch">›</span></a>`).join('')}</div>`);
V('setup',({id})=>{const s=SETUP.find(x=>x.id===id),d=sets('done');return sub(s.n,s.j,{c:'shop'})+`<p class="hook" style="margin:0 0 6px">${s.why}</p><p class="soft sm" style="margin-bottom:16px">${s.when}. ${s.mins}.</p>
 <div class="card pad"><ul class="steps">${s.steps.map(([k,a,b],i)=>{const on=d.has(id+':'+k);return `<li><button role="checkbox" aria-checked="${on}" data-tick="${id}:${k}"><span class="box">${on?'✓':i+1}</span><span><b>${a}</b><span class="sm">${b}</span></span></button></li>`}).join('')}</ul></div>
 ${s.links.length?`<div class="acts">${s.links.map(([n,u])=>ext(u,n,'btn go')).join('')}</div>`:''}${s.tips.length?`<h2>Good to know</h2><div class="card pad"><ul class="tips">${s.tips.map(t=>`<li>${t}</li>`).join('')}</ul></div>`:''}`});
V('food',()=>{return sub('Eat and drink','食',{c:'eat',l:`<span>${FOOD.flatMap(g=>g.items).filter(f=>BEEN[f.id]).length} tried so far</span>`})+`<p class="lead">Tick them off as you go. Five blossoms means don't fly home without it.</p>`
 +FOOD.map(g=>`<h2>${g.g}</h2><div class="stack">${g.items.map(f=>`<article class="card food" style="--c:var(--eat)">${CREDITS[f.id]?`<div class="fh">${slides(shots(f.id),'食')}</div>`:''}<div class="pad"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><h3>${f.n}</h3><span class="jp soft" lang="ja">${f.j}</span> <span class="soft sm">${f.r}</span></div>${rt(rateOf(f.id))}</div><p style="margin-top:7px">${f.d}</p><p class="sm soft" style="margin-top:6px"><b>How:</b> ${f.how}</p><div class="acts" style="margin:12px 0 0">${tickB(f.id)}${ext(near(f.q||f.n.split(/[,&]/)[0]+' restaurant'),'Find nearby')}</div></div></article>`).join('')}</div>`).join('')
 +`<h2>How restaurants work</h2><div class="card pad"><ul class="tips" style="--c:var(--eat)">${EATHOW.map(t=>`<li>${t}</li>`).join('')}</ul></div><h2>Our picks</h2><div class="stack">${PLACES.filter(p=>p.k==='eat'||p.k==='night').map(placeRow).join('')}</div>`});
const SH={g:'all',c:'all',near:false,todo:false};
const chip=(on,at,t)=>`<button class="chip" aria-pressed="${!!on}" ${at}>${t}</button>`;
V('shop',()=>{const ok=p=>p.g&&(SH.c==='all'||p.c===SH.c)&&!(SH.todo&&BEEN[p.id]),sort=a=>a.slice().sort((x,y)=>SH.near&&here?km(here,x.l)-km(here,y.l):rateOf(y.id)-rateOf(x.id)),T=SHOPTHEMES.filter(s=>SH.g==='all'||s.g===SH.g),
  flat=SH.near&&here,inT=s=>sort(PLACES.filter(p=>p.g===s.g&&ok(p))),all=sort(PLACES.filter(p=>ok(p)&&T.some(s=>s.g===p.g)));
 return sub('Only in Japan','買',{c:'shop',l:`<button ${go('setup',{id:'taxfree'})}>Tax-free rules</button>`,r:`<button ${go('money')}>Converter</button>`})
 +`<div class="stick"><div class="chips" role="group" aria-label="Kind of shop">${chip(SH.g==='all','data-sg="all"','All')}${SHOPTHEMES.map(s=>chip(SH.g===s.g,`data-sg="${s.g}"`,s.s||s.n)).join('')}</div><div class="chips" role="group" aria-label="Where">${[['all','Both cities'],['tokyo','Tokyo'],['kyoto','Kyoto']].map(([k,n])=>chip(SH.c===k,`data-sc="${k}"`,n)).join('')}${chip(SH.near,'data-snear','Nearest first')}${chip(SH.todo,'data-stodo','Not done yet')}</div></div>`
 +`<p class="sm soft" role="status" style="margin-bottom:12px">${all.length} ${all.length===1?'shop':'shops'}</p>`
 +(flat?`<div class="stack">${all.map(placeRow).join('')}</div>`:T.map(s=>{const L=inT(s);if(!L.length)return '';const list=`<div class="stack" style="margin-top:12px">${L.map(placeRow).join('')}</div>`,
   card=`<div class="card food" style="--c:var(--shop)">${hasPic(s.img)?img(s.img):''}<div class="pad"><p>${s.d}</p><ul class="tips" style="margin-top:8px">${s.buy.map(b=>`<li>${b}</li>`).join('')}</ul>${s.note?`<p class="sm soft" style="margin-top:8px">${s.note}</p>`:''}</div></div>`;
   // one kind picked: shops first, what to buy after
   return SH.g==='all'?`<h2>${s.n} <span class="jp soft" lang="ja" style="font-size:16px;font-weight:400">${s.j}</span></h2>${card}${list}`:`${list}<h2>What to buy</h2>${card}`}).join(''))
 +(all.length?'':`<div class="card pad"><b>Nothing matches</b><p class="sm soft">Try another city or kind of shop.</p></div>`)});
/* ---------- medicine ---------- */
let MF='all';
const medCls=c=>c?`<span class="cls c${c}">第${c}類</span>`:'';
const medRow=m=>`<article class="med"><button class="mp" data-med="${m.id}" aria-label="Show ${esc(m.n)} to the shop">${img(m.id,'薬')}</button><div><h3>${m.n}</h3><p class="jp" lang="ja">${m.j}</p><p class="sm"><b>${m.us}</b></p><p class="sm" style="margin-top:5px">${m.d}</p>${m.w?`<p class="sm warn">${m.w}</p>`:''}<p class="xs soft" style="margin-top:6px">${medCls(m.c)} ${m.c===1?'Ask the pharmacist, behind the counter':m.cm?'On the shelf. Staff will ask you questions':m.c?'On the shelf':'Not a medicine. Anyone can buy it'}</p></div></article>`;
V('ill',()=>sub('Medicine and ailments','薬',{c:'see',l:`<button ${go('help')}>Emergency numbers</button>`,r:`<button ${go('setup',{id:'meds'})}>Before you fly</button>`})
 +`<div class="card pad redbox"><b>Skip the drugstore and get help for</b><ul class="tips" style="--c:var(--see)">${MEDINFO.red.map(t=>`<li>${t}</li>`).join('')}</ul><div class="acts" style="margin-bottom:0"><a class="btn go" href="tel:119">${ico.tel}Call 119</a><a class="btn" href="tel:+815038162787">${ico.tel}Visitor hotline</a></div></div>
 <div class="stick" style="margin-top:14px"><div class="chips" role="group" aria-label="What's wrong">${chip(MF==='all','data-mf="all"','Everything')}${MEDS.map(a=>chip(MF===a.id,`data-mf="${a.id}"`,a.n)).join('')}</div></div>
 <p class="sm soft">Tap a picture to show it to the shop.</p>
 ${MEDS.filter(a=>MF==='all'||a.id===MF).map(a=>`<h2>${a.n} <span class="jp soft" lang="ja" style="font-size:16px;font-weight:400">${a.j}</span></h2>${a.lead?`<p style="margin-bottom:10px">${a.lead}</p>`:''}<div class="card">${a.i.map(medRow).join('')}${phr(a.say)}</div>`).join('')}
 <h2>At the counter</h2><div class="card">${MEDINFO.say.map(phr).join('')}</div>
 <h2>How drugstores work</h2><div class="card pad"><ul class="tips">${MEDINFO.how.map(t=>`<li>${t}</li>`).join('')}</ul></div>
 <h2>Keep it safe</h2><div class="card pad"><ul class="tips" style="--c:var(--see)">${MEDINFO.rules.map(t=>`<li>${t}</li>`).join('')}</ul></div>
 <h2>If it needs a doctor</h2><div class="card pad"><ul class="tips"><li>A clinic (クリニック) is right for most things. Go in the morning on a weekday, with your passport.</li><li>Call ahead, or have the Visitor Hotline find one that speaks English.</li><li>Small clinics often take cash only. Keep every receipt for the insurance.</li><li>The prescription is filled at a separate pharmacy, usually next door.</li></ul></div>
 <h2>Look things up</h2><div class="card">${MEDINFO.links.map(([n,u])=>`<a class="li" href="${u}" target="_blank" rel="noopener"><span class="g"><b>${n}</b></span><span class="ch">›</span></a>`).join('')}</div>
 <p class="xs soft" style="margin-top:14px">This helps you find the right box. It isn't medical advice. Follow the label, and ask the pharmacist if you take anything else, are pregnant, or aren't sure. Ingredients checked January 2027 and can change.</p>`);
V('etiquette',()=>sub('Being a good guest','礼',{c:'do'})+`<p class="lead">Nobody expects perfection. Trying is noticed, and warmly.</p><div class="stack">${ETIQUETTE.map(e=>`<article class="card storybox" style="--c:var(--do)"><h3>${e.n} <span class="jp soft" lang="ja" style="font-weight:400">${e.j}</span></h3><p style="margin-top:5px">${e.d}</p><div class="yn">${e.yes.map(x=>`<div class="y">${x}</div>`).join('')}${e.no.map(x=>`<div class="n">${x}</div>`).join('')}</div></article>`).join('')}</div>`);
const storyLi=s=>`<button class="li" ${go('story',{id:s.id})} style="--c:var(--night)"><span class="g"><b>${s.n}</b><span class="soft">${s.y}</span></span><span class="ch">›</span></button>`;
V('stories',()=>sub('Stories','史',{c:'night'})+`<p class="lead">Good for the train. Each one takes about a minute.</p><div class="stack">${STORIES.map(s=>`<button class="place" ${go('story',{id:s.id})} style="--c:var(--night)"><span class="im">${img(s.img,s.j.slice(0,1))}</span><span class="tx"><span class="tag">${s.y}</span><h3>${s.n}</h3><p>${s.p[0].split('. ')[0]}.</p></span></button>`).join('')}</div>`);
V('story',({id})=>{const s=STORIES.find(x=>x.id===id),i=STORIES.indexOf(s),n=STORIES[(i+1)%STORIES.length];return `<div class="hero">${img(s.img,s.j)}<button class="back" data-back aria-label="Back">‹</button></div><div class="title" style="--c:var(--night)"><span class="tag">${s.y}, <span class="jp" lang="ja">${s.j}</span></span><h1>${s.n}</h1></div><div class="story" style="margin-top:18px">${s.p.map(x=>`<p>${x}</p>`).join('')}</div>${s.see.length?`<h2>Where to stand</h2><div class="stack">${s.see.map(x=>placeRow(P[x])).join('')}</div>`:''}<h2>Next story</h2><div class="card">${storyLi(n)}</div>`});
V('help',()=>sub('Emergency and health','助')+`<div class="card">${EMERGENCY.map(([n,d,t,x])=>`<a class="li" href="tel:${t}"><span class="g"><b>${n}</b><span class="soft">${x}</span></span><b style="color:var(--brand);white-space:nowrap">${d}</b></a>`).join('')}</div>
 <h2>Show this to someone</h2><div class="card">${PHRASES[5].i.map(phr).join('')}</div>
 <h2>If you feel ill</h2><p style="margin-bottom:12px"><button class="btn go" style="width:100%" ${go('ill')}>What to buy at the drugstore</button></p><div class="card pad"><ul class="tips"><li>For anything urgent, call 119. The ambulance itself is free.</li><li>The Visitor Hotline will find an English-speaking clinic and can interpret by phone.</li><li>Hospitals may ask for payment on the day. Keep receipts for travel insurance.</li></ul>${ext('https://www.jnto.go.jp/emergency/eng/mi_guide.html','Find a clinic','btn go" style="width:100%;margin-top:8px')}</div>
 <h2>If the ground shakes</h2><div class="card pad"><ul class="tips">${QUAKE.map(t=>`<li>${t}</li>`).join('')}</ul></div><h2>Lost something?</h2><div class="card pad"><p>Go to the nearest police box (交番, kōban) or station office. In Japan, things really do come back.</p></div>`);

/* ---------- money ---------- */
const rate=()=>store.get('ratefix',null)||store.get('rate',RATE0);
let yv=3000;
const y2=n=>'¥'+Math.round(n).toLocaleString('en-US'), d2=n=>'$'+(n>=1000?Math.round(n).toLocaleString('en-US'):n.toFixed(2));
V('money',()=>{const r=rate();return sub('Money','円',{c:'shop'})+`<div class="card pad conv"><div><label class="f" for="jy">Japanese yen</label><input class="yen" id="jy" inputmode="numeric" value="${yv.toLocaleString('en-US')}" autocomplete="off"></div><div><label class="f" for="us">US dollars</label><input class="yen" id="us" inputmode="decimal" value="${(yv/r.r).toFixed(2)}" autocomplete="off"></div><div class="quick">${[500,1000,3000,5000,10000,30000,50000,100000].map(n=>`<button data-yen="${n}">${n>=10000?n/1000+'k':n.toLocaleString()}</button>`).join('')}</div>
 <p class="xs soft">$1 is ¥${r.r.toFixed(1)}, ${r.fix?'set by you':'updated '+new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'}).format(r.t)}. Your card's rate will differ slightly.</p></div>
 <h2>In your head</h2><p>Drop the last two zeros, then take off about 40 percent. ¥1,000 is roughly $6, ¥10,000 roughly $60.</p>
 <h2>Tax-free refund</h2><div class="card pad"><label class="f" for="tx">Price on the tag, tax included (¥)</label><input id="tx" inputmode="numeric" placeholder="55,000"><p id="txo" style="margin-top:10px" class="soft">Type a price to see the 10% tax you can claim back.</p></div>
 <h2>What things cost</h2><div class="card pad"><table>${[['Vending machine drink',150],['Onigiri',180],['Coffee',500],['Subway ride',200],['Bowl of ramen',1100],['Set lunch',1300],['Casual dinner, each',4000],['Taxi, short ride',1200],['Temple entry',500],['Tokyo to Kyoto, one way',13970],['Counter omakase, each',20000]].map(([n,y])=>`<tr><td>${n}</td><td>${y2(y)} <span class="soft">about ${d2(y/r.r)}</span></td></tr>`).join('')}</table></div>
 <p style="margin-top:14px"><button class="btn" style="width:100%" ${go('setup',{id:'taxfree'})}>How the airport refund works</button></p>
 <h2>Your own rate</h2><div class="card pad"><label class="f" for="rf2">Yen per dollar. Leave empty for the live rate.</label><input id="rf2" inputmode="decimal" value="${r.fix?r.r:''}" placeholder="${r.r.toFixed(1)}"></div>`});

/* ---------- unlock, settings ---------- */
/* ---------- quick start: sign in, then add to the Home Screen ---------- */
const UA=navigator.userAgent, iOS=/iP(hone|ad|od)/.test(UA)||(/Mac/.test(UA)&&navigator.maxTouchPoints>1), android=/Android/.test(UA);
let asked=false, prompt_=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt_=e});
/* in a browser: sign in, then the install steps. Opened from the icon: only make sure we're signed in. */
const gate=()=>!trip?!store.get('guest'):!standalone()&&(iOS||android)&&!store.get('noinstall');
const pinbox=()=>`<label class="f" for="code" style="text-align:center">Family code, four numbers</label><input id="code" class="pin" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" aria-describedby="cerr"><p id="cerr" class="sm" role="alert" style="color:var(--see);min-height:22px;margin-top:8px;text-align:center"></p><button class="btn go" style="width:100%" data-unlock>Sign in</button>`;
const shareI='<svg class="ii" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1"/></svg>',moreI='<svg class="ii" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',addI='<svg class="ii" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3.500" y="3.500" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
function installSteps(){const v=+(UA.match(/Version\/(\d+)/)||[])[1]||0;
 if(android)return[['Tap the browser menu',moreI+'at the top right'],['Tap <b>Add to Home screen</b> or <b>Install app</b>',addI],['Open <b>Tabi</b> from your Home Screen','']];
 if(/CriOS|FxiOS|EdgiOS/.test(UA))return[['Tap the Share button',shareI+'in or beside the address bar'],['Scroll down and tap <b>Add to Home Screen</b>',addI],['Tap <b>Add</b>','Leave "Open as Web App" on if you see it.'],['Open <b>Tabi</b> from your Home Screen','']];
 return[[v>=26?'Tap the three dots, then <b>Share</b>':'Tap the Share button',v>=26?moreI+'beside the address bar. If you see '+shareI+'already, tap that.':shareI+'at the bottom of Safari'],['Scroll down and tap <b>Add to Home Screen</b>',addI+'You may need to tap View More first.'],['Tap <b>Add</b>, top right','Leave "Open as Web App" switched on.'],['Open <b>Tabi</b> from your Home Screen','You\'ll stay signed in. If it asks, type the four numbers once more.']]}
V('start',()=>{const alone=standalone(),n=trip?2:1;
 return sign('旅',trip?'One more step':alone?'Welcome back':'Our Japan guide',{home:true})
 +(alone||!(iOS||android)?'':`<ol class="prog" aria-label="Step ${n} of 2"><li class="${n===1?'on':'ok'}"><i>${n>1?'✓':'1'}</i>Sign in</li><li class="${n===2?'on':''}"><i>2</i>Add to Home Screen</li></ol>`)
 +(!trip?`<div class="card pad"><h2 style="margin:2px 0 6px;text-align:center">${alone?'Sign in':'Start here'}</h2><p class="soft sm" style="text-align:center;margin-bottom:16px">${alone?'Just this once on this phone.':'The code adds our dates, flights, Airbnb and daily plan.'}</p>${pinbox()}</div><p style="text-align:center;margin-top:16px"><button class="link soft" style="padding:10px" data-guest>Look around without signing in</button></p>`
 :`<div class="card pad"><h2 style="margin:2px 0 6px">Put Tabi on your Home Screen</h2><p class="soft sm">It opens full screen, works with no signal, and keeps the whole guide, maps and photos on your phone.</p>${prompt_?'<button class="btn go" style="width:100%;margin-top:14px" data-install>Install Tabi</button>':''}<ul class="steps" style="margin-top:8px">${installSteps().map(([a,b],i)=>`<li><div class="ins"><span class="box">${i+1}</span><span><span>${a}</span>${b?`<span class="sm soft">${b}</span>`:''}</span></div></li>`).join('')}</ul></div>
 <p class="sm soft" style="text-align:center;margin-top:14px">${offline.ready?'Everything is saved on this phone.':'Do this on Wi-Fi the first time.'}</p><p style="text-align:center"><button class="link soft" style="padding:10px" data-noinstall>Not now, keep using the browser</button></p>`)});
V('unlock',()=>sub('Sign in','鍵')+`<div class="card pad">${pinbox()}</div>`);
async function pin(t){t.value=t.value.replace(/\D/g,'').slice(0,4);$('#cerr').textContent='';if(t.value.length===4)$('[data-unlock]').click()}
V('about',()=>{const m=store.get('maps','g'),s=store.get('saver',false);return sub('Offline and settings','設定',{l:`<span>Version ${esc(window.TABI_V||'')}</span>`})+`<div class="card pad"><h3>${offline.ready?'Everything is saved on this phone':'Saving the guide to this phone'}</h3><p class="sm soft">${offline.ready?'All pages, photos and phrases work in airplane mode. Only live directions, websites, weather and exchange rates need a signal.':'Stay on Wi-Fi for a minute. After this it uses almost no data.'}</p><div class="bar"><i style="width:${offline.of?Math.round(offline.n/offline.of*100):0}%"></i></div></div>
 <h2>Settings</h2><div class="card pad"><label class="f">Open directions in</label><div class="seg"><button aria-pressed="${m==='g'}" data-maps="g">Google Maps</button><button aria-pressed="${m==='a'}" data-maps="a">Apple Maps</button></div>
 <label class="f">Live weather and exchange rate</label><div class="seg" style="margin:0"><button aria-pressed="${!s}" data-saver="0">On</button><button aria-pressed="${s}" data-saver="1">Off, save data</button></div></div>
 ${trip?`<h2>Share with the family</h2><div class="card pad"><p class="sm soft">Sends a link that opens the guide with your trip already unlocked. Only send it to people who are coming.</p><button class="btn go" style="width:100%;margin-top:12px" data-share>Share family link</button><button class="btn" style="width:100%;margin-top:9px" data-lock>Remove our trip from this phone</button></div>`:`<p style="margin-top:14px"><button class="btn go" style="width:100%" ${go('unlock')}>Enter family code</button></p>`}
 <h2>Add to Home Screen</h2><div class="card pad"><ul class="tips"><li>Open this page in Safari on your iPhone.</li><li>Tap the Share button, then Add to Home Screen.</li><li>Open it from the new icon once while on Wi-Fi, so it can save itself. If it asks, enter the family code again.</li></ul></div>
 <h2>Photo credits</h2><details class="card pad"><summary class="link">Show ${Object.keys(CREDITS).length} photographers</summary><p class="xs soft" style="margin-top:10px">From Wikimedia Commons, resized. Some place details from OpenStreetMap contributors (ODbL).</p><ul class="tips xs">${Object.values(CREDITS).map(c=>`<li><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.artist)}</a>, ${esc(c.license)}</li>`).join('')}</ul></details>`});

/* ---------- router ---------- */
function V(n,f){(V.m??={})[n]=f}
const TABS=[['today','今','Today'],['map','地','Map'],['explore','歩','Explore'],['trains','駅','Trains'],['speak','話','Speak'],['guide','帖','Guide']];
const parent={plane:'guide',weird:'guide',rain:'guide',journal:'guide',photos:'guide',shot:'guide',dice:'today',near:'today',day:'today',around:'today',stats:'guide',gems:'guide',start:'today',flights:'guide',street:'guide',drinks:'guide',konbini:'guide',pop:'guide',eighteen:'guide',tours:'guide',blossoms:'guide',place:'explore',events:'guide',book:'guide',setup:'guide',food:'guide',shop:'guide',etiquette:'guide',stories:'guide',story:'guide',help:'guide',ill:'guide',money:'guide',unlock:'today',about:'guide'};
/* once a page's own header has scrolled away, a slim bar keeps Back in reach */
function topbar(){const b=$('#bar'),k=$('#app [data-back]'),on=!!k&&k.getBoundingClientRect().bottom<0;if(b.classList.contains('on')!==on){b.classList.toggle('on',on);b.inert=!on}}
addEventListener('scroll',topbar,{passive:true});
function render(keep){const y=scrollY;const cx=keep===undefined?[]:$$('#app .chips').map(e=>e.scrollLeft);let v=V.m[S.p]?S:{p:'today'};if(gate()&&v.p!=='unlock')v={p:'start'};document.body.classList.toggle('bare',v.p==='start');document.body.classList.toggle('mapon',v.p==='map');document.body.classList.toggle('reelon',v.p==='plane');$('#app').innerHTML=V.m[v.p](v);
 const cur=parent[v.p]||v.p;$('#tabs').innerHTML=TABS.map(([p,k,n])=>`<button data-tab="${p}" ${p===cur?'aria-current="page"':''}><span class="k" lang="ja" aria-hidden="true">${k}</span>${n}</button>`).join('');
 V.after[v.p]&&V.after[v.p](v);fillPics();lvAuto();
 const h=$('#app h1');$('#bar [data-top]').textContent=h?h.textContent:'';$$('#app .chips').forEach((e,i)=>{if(cx[i])e.scrollLeft=cx[i]});scrollTo(0,keep===true?y:(typeof keep==='number'?keep:0));topbar()}
function nav(s,replace){history.replaceState({...S,y:scrollY},'');S=s;history[replace?'replaceState':'pushState'](s,'');render()}
addEventListener('popstate',e=>{if(!$('#sheet').hidden){closeSheet()}S=e.state||{p:'today'};render(S.y||0)});
history.scrollRestoration='manual';

/* ---------- sheet, speech ---------- */
let back=null;
function sheet(h){back=document.activeElement;const s=$('#sheet');s.innerHTML=`<button class="btn x" data-close>Close</button><div class="mid">${h}</div>`;s.hidden=false;s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');$('[data-close]',s).focus()}
function closeSheet(){$('#sheet').hidden=true;$('#sheet').innerHTML='';back&&back.focus&&back.focus()}
function say(t){if(!('speechSynthesis'in window))return toast('Speech is not available here');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';u.rate=.85;const v=speechSynthesis.getVoices().find(v=>/^ja/.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}

/* ---------- events ---------- */
const flip=(k,id)=>{const s=sets(k);s.has(id)?s.delete(id):s.add(id);store.set(k,[...s]);return s.has(id)};
document.addEventListener('click',async e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.go)return nav(JSON.parse(d.go));
 if(d.tab){if(S.p===d.tab)return scrollTo({top:0,behavior:'smooth'});return nav({p:d.tab})}
 if('top'in d)return scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 if('back'in d)return history.state&&history.length>1?history.back():nav({p:'today'},true);
 if('close'in d)return closeSheet();
 if(d.city){F.city=d.city;F.q='';return render(true)} if(d.k){F.k=d.k;return render(true)}
 if('near'in d){if(F.near){F.near=false;return render(true)}return navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>{here=[p.coords.latitude,p.coords.longitude];F.near=true;render(true)},()=>toast('Turn on location for Safari in Settings to sort by distance'),{maximumAge:6e4,timeout:1e4}):toast('Location is not available')}
 if(d.save){toast(flip('saved',d.save)?'Saved. Find it under Explore, Saved.':'Removed from Saved');return render(true)}
 if(d.been)return checkIn(d.been);
 if(d.love){BEEN[d.love].l=BEEN[d.love].l?0:1;store.set('been',BEEN);toast(BEEN[d.love].l?'Noted. We\'ll suggest more like it.':'Removed');return render(true)}
 if('todo'in d){F.todo=!F.todo;return render(true)}
 const upTo=()=>{const e=$('.stick'),q=e&&e.previousElementSibling;return q?Math.min(scrollY,Math.max(0,q.getBoundingClientRect().bottom+scrollY-40)):0};
 if(d.sg){SH.g=d.sg;return render(upTo())} if(d.sc){SH.c=d.sc;return render(upTo())} if('stodo'in d){SH.todo=!SH.todo;return render(upTo())}
 if('snear'in d){if(!SH.near&&!await locate())return;SH.near=!SH.near;return render(upTo())}
 if(d.mf){MF=d.mf;return render(upTo())} if(d.wf){WF=d.wf;return render(upTo())}
 if(d.med){const m=MEDS.flatMap(a=>a.i).find(x=>x.id===d.med);return sheet(`<div class="medbig">${img(m.id,'薬')}</div><div class="huge" lang="ja" style="font-size:30px;margin-top:16px">${m.j}</div><p class="jp" lang="ja" style="font-size:20px;margin-top:8px">はありますか？</p><p class="soft" style="margin-top:8px">${m.n}. "Do you have this?"</p><button class="btn go" style="margin-top:20px" data-say="${esc(m.j)}はありますか？">${ico.play}Play aloud</button>`)}
 if('oddroll'in d){setD({k:['odd'],r:'city'});return nav({p:'dice'})}
 if(d.tick){flip('done',d.tick);return render(true)}
 if(d.pg){pg=+d.pg;return render(true)} if(d.tc){tc=d.tc;return render(true)}
 if(d.say)return say(d.say);
 if(d.show){const x=JSON.parse(d.show);return sheet(`<div class="huge" lang="ja">${esc(x.j)}</div><p style="margin-top:16px;font-size:20px">${esc(x.r)}</p><p class="soft" style="margin-top:4px">${esc(x.e)}</p><button class="btn go" style="margin-top:24px" data-say="${esc(x.j)}">${ico.play}Play aloud</button>`)}
 if(d.taxi){const x=JSON.parse(d.taxi);return sheet(`<p class="jp" lang="ja" style="font-size:20px">運転手さんへ<br>ここまでお願いします。</p><div class="huge" lang="ja" style="margin:20px 0 12px">${esc(x.j)}</div><div class="jp" lang="ja" style="font-size:24px;line-height:1.5">${esc(x.ad)}</div>${x.tel?`<p style="margin-top:12px;font-size:20px">${esc(x.tel.replace(/^\+81/,'0'))}</p>`:''}<p class="soft sm" style="margin-top:24px">${esc(x.n)}. The card says "Please take us here."</p>`)}
 if('loc'in d){b.textContent='Finding you…';if(await locate())R.from='here';return redraw()}
 if('swap'in d){[R.from,R.to]=[R.to,R.from==='here'?nearest()&&INDEX().find(x=>x.st===nearest()[1]).n:R.from];return redraw()}
 if(d.pick){R[d.pick]=INDEX()[+d.i].n;redraw();if(d.pick==='from'&&!R.to)$('#rto').focus();return}
 if('pad'in d)return;
 if(d.yen){yv=+d.yen;return render(true)}
 if(d.maps){store.set('maps',d.maps);return render(true)}
 if(d.saver){store.set('saver',d.saver==='1');live();return render(true)}
 if('unlock'in d){const c=$('#code');if(b.disabled||c.value.length<4)return void(c.focus());b.disabled=true;b.textContent='Checking…';await new Promise(r=>setTimeout(r,30));const ok=await unlock(c.value);if(ok){store.del('guest');store.del('relog');c.blur();S={p:'today'};history.replaceState(S,'','#k='+store.get('code'));toast('Signed in');render()}else{b.disabled=false;b.textContent='Sign in';c.value='';c.focus();$('#cerr').textContent=ok===null?'Can\'t reach the guide. Try again with a signal.':'That\'s not it. Try again.'}return}
 if('guest'in d){store.set('guest',1);return render()}
 if('noinstall'in d){store.set('noinstall',1);return render()}
 if('install'in d){prompt_.prompt();prompt_=null;return}
 if('share'in d){const u=location.origin+location.pathname+'#k='+store.get('code','');if(navigator.share){try{await navigator.share({title:'Our Japan guide',text:'Our Japan guide. Open in Safari, then Share, Add to Home Screen.',url:u})}catch{}}else{await navigator.clipboard.writeText(u);toast('Link copied')}return}
 if('lock'in d){['trip','code','tripct'].forEach(store.del);trip=null;history.replaceState(S,'',location.pathname);toast('Trip removed from this phone');return nav({p:'today'})}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sheet').hidden)closeSheet();if(e.key==='Enter'&&e.target.id==='code')$('[data-unlock]').click();if(e.key==='Enter'&&e.target.dataset.cb){const o=$('#l'+e.target.dataset.cb+' [data-pick]');o&&o.click()}});
const ops=t=>{const w=t.dataset.cb,l=$('#l'+w),r=suggest(t.value===(R[w]==='here'?'Where I am now':(find(R[w])||{}).n)?'':t.value);l.innerHTML=(w==='from'?`<button role="option" class="op" data-loc><span><b>Where I am now</b><small>Uses your location</small></span></button>`:'')+(r.length?r.map(x=>opt(x,w)).join(''):'<p class="sm soft" style="padding:12px 14px">Nothing by that name. Try fewer letters.</p>');l.hidden=false;t.setAttribute('aria-expanded','true')};
document.addEventListener('focusin',e=>{if(e.target.dataset.cb){ops(e.target);e.target.select()}});
document.addEventListener('focusout',e=>{const w=e.target.dataset&&e.target.dataset.cb;if(w)setTimeout(()=>{const l=$('#l'+w);if(l&&document.activeElement!==$('#r'+w)){l.hidden=true}},250)});
document.addEventListener('pointerdown',e=>{if(e.target.closest('.op'))e.preventDefault()});
document.addEventListener('scroll',e=>{const t=e.target;if(t.classList&&t.classList.contains('sl')){const i=Math.round(t.scrollLeft/t.clientWidth);$$('i',t.nextElementSibling).forEach((d,k)=>d.classList.toggle('on',k===i))}},true);
document.addEventListener('input',e=>{if(e.target.dataset.cb)return ops(e.target);if(e.target.id==='code')return pin(e.target);const t=e.target,n=()=>parseFloat(t.value.replace(/[^\d.]/g,''))||0,r=rate().r;
 if(t.id==='q'){F.q=t.value;$('#list').innerHTML=list()}
 if(t.id==='jy'){yv=n();$('#us').value=(yv/r).toFixed(2)}
 if(t.id==='us'){yv=Math.round(n()*r);$('#jy').value=yv.toLocaleString('en-US')}
 if(t.id==='tx'){const v=n(),pre=v/1.1,tax=v-pre;$('#txo').innerHTML=!v?'Type a price to see the 10% tax you can claim back.':pre<5000?'Below the ¥5,000 minimum (before tax) for one shop in one day.':`Up to <b>${y2(tax)}</b> back, about ${d2(tax/r)}. Net cost ${d2(pre/r)}. The refund company may keep a fee.`}
 if(t.id==='rf2'){const v=n();v>20?store.set('ratefix',{r:v,t:Date.now(),fix:1}):store.del('ratefix')}});
document.addEventListener('focusin',e=>{if(e.target.classList.contains('yen'))setTimeout(()=>e.target.select&&e.target.select(),0)});

/* ---------- private trip pack: AES-GCM, key stretched from the family code ---------- */
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const norm=c=>c.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
async function unlock(code,pack){try{code=norm(code);if(!code)return false;try{pack=pack||await(await fetch('data/trip.enc.json')).json()}catch{return null}
 const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveKey']);
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:b64(pack.salt),iterations:pack.n},km,{name:'AES-GCM',length:256},false,['decrypt']);
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(pack.iv)},key,b64(pack.ct));
 trip=JSON.parse(new TextDecoder().decode(pt));store.set('trip',trip);store.set('code',code);store.set('tripct',pack.iv);return true}catch{return false}}
/* the pack ships with each version, so check the saved copy on every start and the live one hourly */
async function syncTrip(){const c=store.get('code');if(!c||!trip)return;const take=async p=>{if(!p||p.iv===store.get('tripct'))return;const k=await unlock(c,p);if(k){store.del('relog');if(S.p!=='start')render(true)}else if(k===false&&!store.get('relog')){store.set('relog',1);if(S.p==='today')render(true)}};
 try{await take(await(await fetch('data/trip.enc.json')).json())}catch{}
 if(navigator.onLine&&Date.now()-store.get('synced',0)>36e5)try{const p=await(await fetch('data/trip.enc.json',{cache:'no-cache',headers:{'x-fresh':'1'}})).json();store.set('synced',Date.now());await take(p)}catch{}}

/* ---------- live extras: tiny, cached, optional ---------- */
const WX=c=>c===0?'clear':c<3?'partly cloudy':c===3?'cloudy':c<50?'fog':c<60?'drizzle':c<70?'rain':c<80?'snow':c<85?'showers':c<87?'snow showers':'storms';
async function live(){if(store.get('saver',false)||!navigator.onLine)return;let ch=false;
 if(Date.now()-store.get('rate',RATE0).t>12*36e5)try{const j=await(await fetch('https://open.er-api.com/v6/latest/USD')).json();if(j.rates&&j.rates.JPY>20){store.set('rate',{r:j.rates.JPY,t:Date.now()});ch=true}}catch{}
 if(Date.now()-(store.get('wx',{t:0}).t)>3*36e5)try{const j=await(await fetch('https://api.open-meteo.com/v1/forecast?latitude=35.68,35.01&longitude=139.77,135.77&current=temperature_2m,weather_code&daily=precipitation_probability_max&forecast_days=12&temperature_unit=fahrenheit&timezone=Asia%2FTokyo')).json();const f=x=>({now:Math.round(x.current.temperature_2m),txt:WX(x.current.weather_code),rain:x.daily?Object.fromEntries(x.daily.time.map((t,i)=>[t,x.daily.precipitation_probability_max[i]])):{}});store.set('wx',{t:Date.now(),tokyo:f(j[0]),kyoto:f(j[1])});ch=true}catch{}
 if(ch&&S.p==='today')render(true)}

/* ---------- start ---------- */
(async()=>{if(document.readyState==='loading')await new Promise(r=>addEventListener('DOMContentLoaded',r,{once:true}));S=history.state&&history.state.p?history.state:S;const m=location.hash.match(/k=([A-Za-z0-9-]+)/);if(!m&&trip&&store.get('code'))history.replaceState(S,'','#k='+store.get('code'));else history.replaceState(S,'');render(S.y||0);if(store.get('upd')){store.del('upd');toast('Updated to the latest guide')}
 if(m&&(!trip||norm(m[1])!==store.get('code')))if(await unlock(m[1])){store.del('relog');render()}else if(!trip)history.replaceState(S,'',location.pathname);
 live();syncTrip();
 addEventListener('online',()=>{live();syncTrip()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(S.p==='today')render(true);live();syncTrip()}});
 setInterval(()=>{if(S.p==='today'&&!document.hidden){const c=$$('.clock b');if(c.length){c[0].textContent=clock('Asia/Tokyo');c[1].textContent=clock(trip?trip.homeTz:'America/Chicago')}}},15e3);
 if('serviceWorker'in navigator){const had=!!navigator.serviceWorker.controller;let due=false;
  /* a new version is fully downloaded before it takes over, so this reload works with no signal too */
  const swap=()=>{if(!due)return;const a=document.activeElement;if(a&&/INPUT|SELECT/.test(a.tagName)||!$('#sheet').hidden)return void setTimeout(swap,3000);due=false;store.set('upd',1);history.replaceState({...S,y:scrollY},'');location.reload()};
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had){due=true;swap()}});
  let seen=Date.now();const check=()=>{if(navigator.onLine&&!document.hidden&&Date.now()-seen>3e5){seen=Date.now();navigator.serviceWorker.getRegistration().then(r=>{r&&r.update().catch(()=>{});r&&r.active&&r.active.postMessage('fill')})}};
  addEventListener('online',()=>{seen=0;check()});document.addEventListener('visibilitychange',check);setInterval(check,6e5);addEventListener('pageshow',e=>e.persisted&&check());
  navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.t==='cache'){const was=offline.ready;offline=e.data;if((offline.ready!==was||offline.n%10===0)&&(S.p==='today'||S.p==='about')&&document.activeElement===document.body)render(true)}});
  try{await navigator.serviceWorker.register('sw.js');const r=await navigator.serviceWorker.ready;r.active&&r.active.postMessage('fill')}catch{}
  navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}
})();
