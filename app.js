'use strict';
/* Tabi: a small offline-first guide. No framework, no trackers, no dependencies. */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('tabi.'+k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem('tabi.'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem('tabi.'+k)}catch{}}};
const P=Object.fromEntries(PLACES.map(p=>[p.id,p]));
const CAT={see:['See','見'],do:['Do','遊'],eat:['Eat','食'],shop:['Shop','買'],night:['Night','夜']};
const FOOT=['','Easy on the feet','Some walking or steps','Hills, stairs or a long day'];
const RATE0={r:162,t:Date.parse('2026-12-30T12:00:00Z')};
let S={p:'today'}, trip=store.get('trip',null), here=null, offline={n:0,of:0,ready:false};
const F={city:'tokyo',k:'all',q:'',near:false}, sets=k=>new Set(store.get(k,[]));

/* ---------- small pieces ---------- */
const ico={
 dir:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M20.5 3.5 3.5 10.8l7 2.7 2.7 7z"/></svg>',
 tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M5 3.5h4l1.6 4.6-2.3 1.6a13 13 0 0 0 6 6l1.6-2.3 4.6 1.6v4A1.9 1.9 0 0 1 18.4 21 15.5 15.5 0 0 1 3 5.6 1.9 1.9 0 0 1 5 3.5z"/></svg>',
 web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
 taxi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M3 17v-5l2-1 2-4h10l2 4 2 1v5zM9 7V4h6v3M6 17v2M18 17v2"/></svg>',
 save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M6 3.5h12V21l-6-4.5L6 21z"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2"/></svg>'};
const img=(id,k='旅',cls='')=>window.CREDITS&&CREDITS[id]?`<img src="img/${id}.webp" alt="" loading="lazy" decoding="async">`:`<div class="noim ${cls}" style="height:100%;min-height:100%">${k}</div>`;
const go=(p,x={})=>`data-go='${esc(JSON.stringify({p,...x}))}'`;
const maps=(q,l)=>store.get('maps','g')==='a'
  ?`https://maps.apple.com/?${l?`daddr=${l.join(',')}`:`daddr=${encodeURIComponent(q)}`}&dirflg=r`
  :`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}&travelmode=transit`;
const near=q=>store.get('maps','g')==='a'?`https://maps.apple.com/?q=${encodeURIComponent(q)}`:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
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
function stayCard(s){if(!s)return '';
 if(!s.ad)return `<section><h2>${esc(s.city)}: ${fmtD(s.from,{month:'short',day:'numeric'})}–${fmtD(s.to,{month:'short',day:'numeric'})}</h2><div class="card pad"><b>Not booked yet</b><p class="soft sm">${esc(s.note||'')}</p></div></section>`;
 return `<section><h2>Home base</h2><div class="card pad"><h3>${esc(s.n)}</h3><p class="jp sm soft" lang="ja">${esc(s.ad)}</p><p class="sm" style="margin-top:6px">${esc(s.when||'')}</p>
 <div class="acts" style="margin-bottom:4px">${ext(maps(s.ad,s.l),'Take me home','btn go',ico.dir)}<button class="btn" data-taxi='${esc(JSON.stringify({j:s.jn||'',ad:s.ad,n:s.n,tel:s.tel}))}'>${ico.taxi}Show driver</button>${s.tel?`<a class="btn" href="tel:${s.tel}">${ico.tel}Call host</a>`:''}</div>
 ${(s.tips||[]).length?`<ul class="tips sm">${s.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}</div></section>`}
function planDay(d,t){return `<div class="day ${d.d===t?'today':d.d<t?'past':''}"><h3>${esc(d.n)}<small>${fmtD(d.d)}</small></h3><ul>${d.i.map(i=>`<li>${i.t?`<time>${esc(i.t)}</time> `:''}${i.id&&P[i.id]?`<button class="link" ${go('place',{id:i.id})}>${esc(i.x)}</button>`:esc(i.x)}${i.m?` <span class="soft sm">${esc(i.m)}</span>`:''}</li>`).join('')}</ul></div>`}
function nextBook(){if(!trip)return[];const d=sets('done');return trip.book.filter(b=>!d.has('b:'+b.id)&&Date.parse(b.until||b.at)>Date.now()).sort((a,b)=>Date.parse(a.at)-Date.parse(b.at))}
const home=at=>new Intl.DateTimeFormat('en-US',{timeZone:trip.homeTz,weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date(at));
V('today',()=>{const t=jst();let head;
 if(trip){const n=days(t,trip.start),e=days(t,trip.end);
  if(n>0){const b=nextBook()[0];head=`<button class="now" ${go(b?'book':'speak')}><div class="big">${n} ${n===1?'day':'days'} until Japan</div><p>${b?(b.now?`Book now: ${esc(b.n)}`:`Next to book: ${esc(b.n)}, ${home(b.at)}`):'Everything is booked. Learn a phrase.'}</p></button>`}
  else if(e>=0){const d=trip.plan.find(x=>x.d===t);head=`<div class="now"><div class="big">${d?esc(d.n):'In Japan'}</div><p>Day ${1-n}. ${fmtD(t)}</p></div>`}
  else head=`<div class="now"><div class="big">Okaerinasai. Welcome home.</div><p>Your saved places are still here for next time.</p></div>`}
 else head=`<button class="now" ${go('unlock')}><div class="big">Got the family code?</div><p>Enter it to add your dates, addresses, bookings and daily plan.</p></button>`;
 const d=trip&&trip.plan.find(x=>x.d===t), ev=trip?trip.events.filter(e=>e.to>=t).slice(0,3):[];
 const w=store.get('wx',null), wc=c=>w&&w[c]?`${w[c].now}°F, ${w[c].txt}`:'';
 return sign('旅','Tabi: our Japan guide',{home:true,l:`<button ${go('about')}>${offline.ready?'Ready offline':offline.of?`Saving ${offline.n}/${offline.of}`:'Offline & settings'}</button>`,r:`<button ${go('help')}>Emergency</button>`})
 +(!standalone()&&/iP(hone|ad|od)/.test(navigator.userAgent)?`<div class="card pad" style="margin-bottom:12px"><b>Put this on your Home Screen</b><p class="sm soft">In Safari, tap Share, then Add to Home Screen. It opens full screen and works with no signal.</p></div>`:'')
 +head
 +`<div class="clocks"><div class="card clock"><span class="sm soft">Japan</span><b>${clock('Asia/Tokyo')}</b><span class="xs soft">${wday('Asia/Tokyo')}</span></div><div class="card clock"><span class="sm soft">Home</span><b>${clock(trip?trip.homeTz:'America/Chicago')}</b><span class="xs soft">${wday(trip?trip.homeTz:'America/Chicago')}</span></div></div>`
 +(w?`<div class="card pad sm" style="margin-top:12px"><b>Weather</b><br>Tokyo ${wc('tokyo')}<br>Kyoto ${wc('kyoto')}</div>`:'')
 +(d?`<h2>Today's plan</h2>${planDay(d,t)}`:'')
 +`<h2>Quick help</h2><div class="tiles">
 <button class="tile" ${go('money')}><span class="k" lang="ja">円</span><b>Yen to dollars<span class="sub">¥1,000 is about $${(1000/rate().r).toFixed(2)}</span></b></button>
 <button class="tile" ${go('speak')}><span class="k" lang="ja">話</span><b>Say it in Japanese<span class="sub">Tap to hear or show</span></b></button>
 <button class="tile" ${go('trains')}><span class="k" lang="ja">駅</span><b>Ride the train<span class="sub">Route finder and rules</span></b></button>
 <button class="tile" ${go('food')}><span class="k" lang="ja">食</span><b>What to eat<span class="sub">And how to eat it</span></b></button></div>`
 +`<button class="card bloomcard" ${go('blossoms')}><span class="pad"><b>Cherry blossoms</b><span class="sub sm soft" style="display:block;margin-top:3px">Which trees flower first, and where to stand</span></span><span class="im">${img('ajisaidori','桜')}</span></button>`
 +(trip?stayCard(curStay(t)):'')
 +`<h2>Find the nearest</h2><div class="chips">${[['Restroom','トイレ'],['7-Eleven ATM','セブンイレブン'],['Pharmacy','薬局'],['Coffee','カフェ'],['Coin lockers','コインロッカー'],['Taxi stand','タクシー乗り場'],['Police box','交番']].map(([a,b])=>ext(near(b),a,'chip" style="text-decoration:none;display:flex;align-items:center')).join('')}</div>`
 +(ev.length?`<h2>While you're there</h2><div class="stack">${ev.map(evCard).join('')}</div><p style="margin-top:12px"><button class="btn" style="width:100%" ${go('events')}>All festivals and events</button></p>`:'')
 +(trip?`<h2>The whole trip</h2><p class="lead sm">A suggestion, not a schedule. Everything underlined opens its page.</p>${trip.plan.map(x=>planDay(x,t)).join('')}`:'')
});
const evCard=e=>`<article class="card storybox" style="--c:var(--${e.star?'brand':'night'})"><span class="tag">${e.d===e.to?fmtD(e.d):`${fmtD(e.d,{month:'short',day:'numeric'})}–${fmtD(e.to,{month:'short',day:'numeric'})}`}${e.time?`, ${esc(e.time)}`:''}</span><h3>${esc(e.n)}</h3><p class="sm" style="margin-top:4px">${esc(e.x)}</p><p class="xs soft" style="margin-top:6px">${esc(e.status)}</p>${e.id&&P[e.id]?`<p style="margin-top:8px"><button class="link" ${go('place',{id:e.id})}>About ${esc(P[e.id].n)}</button></p>`:''}${e.w?`<p style="margin-top:8px"><a class="link" href="${esc(e.w)}" target="_blank" rel="noopener">Official site</a></p>`:''}</article>`;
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
function placeRow(p){const d=here&&km(here,p.l);return `<button class="place c-${p.k}" ${go('place',{id:p.id})}><span class="im">${img(p.img||p.id,CAT[p.k][1])}</span><span class="tx"><span class="tag"><i class="dot"></i>${CAT[p.k][0]}, ${esc(p.a)}${d&&d<300?`, ${d<1?Math.round(d*10)*100+' m':d.toFixed(1)+' km'}`:''}</span><h3>${esc(p.n)}</h3><p>${esc(p.h)}</p></span></button>`}
function list(){const sv=sets('saved'),q=F.q.trim().toLowerCase();
 let r=PLACES.filter(p=>(q||(F.city==='saved'?sv.has(p.id):p.c===F.city))&&(F.k==='all'||(F.k==='easy'?p.f===1:p.k===F.k))&&(!q||[p.n,p.j,p.a,p.h,CAT[p.k][0],...p.t].join(' ').toLowerCase().includes(q)));
 if(F.near&&here)r=r.slice().sort((a,b)=>km(here,a.l)-km(here,b.l));
 return r.length?r.map(placeRow).join(''):`<div class="card pad"><b>${F.city==='saved'&&!q?'Nothing saved yet':'No match'}</b><p class="sm soft">${F.city==='saved'&&!q?'Open any place and tap Save to keep it here.':'Try another word, or clear the filters.'}</p></div>`}
V('explore',()=>sign('歩','Explore',{l:`<button ${go('events')}>Festivals</button>`,r:`<button ${go('shop')}>Only in Japan</button>`})
 +`<input id="q" type="search" placeholder="Search places, food, shops" value="${esc(F.q)}" aria-label="Search places" autocomplete="off" style="margin-bottom:12px">
 <div class="seg" role="group" aria-label="City">${[['tokyo','Tokyo'],['kyoto','Kyoto'],['trips','Day trips'],['saved','Saved']].map(([k,n])=>`<button aria-pressed="${F.city===k}" data-city="${k}">${n}</button>`).join('')}</div>
 <div class="chips"><button class="chip" aria-pressed="${F.near}" data-near>Nearest first</button>${[['all','All'],...Object.entries(CAT).map(([k,v])=>[k,v[0]]),['easy','Easy on feet']].map(([k,n])=>`<button class="chip" aria-pressed="${F.k===k}" data-k="${k}">${n}</button>`).join('')}</div>
 <div class="stack" id="list">${list()}</div>`);
V('place',({id})=>{const p=P[id],sv=sets('saved').has(id),st=STORIES.filter(s=>s.see.includes(id));
 return `<div class="c-${p.k}"><div class="hero">${img(p.img||p.id,p.j.slice(0,2))}<button class="back" data-back aria-label="Back">‹</button></div>
 <div class="title"><span class="tag"><i class="dot"></i>${CAT[p.k][0]}, ${esc(p.a)}</span><h1>${esc(p.n)}</h1><p class="jp" lang="ja">${esc(p.j)}</p><p class="hook">${esc(p.h)}</p></div>
 <div class="acts">${ext(maps(p.j+' '+p.ad,p.l),'Directions','btn go',ico.dir)}<button class="btn" data-taxi='${esc(JSON.stringify({j:p.j,ad:p.ad,n:p.n,tel:p.tel}))}'>${ico.taxi}Show driver</button>${p.tel?`<a class="btn" href="tel:${p.tel}">${ico.tel}Call</a>`:''}${p.w?ext(p.w,'Website','btn',ico.web):''}<button class="btn" data-save="${id}" aria-pressed="${sv}">${ico.save}${sv?'Saved':'Save'}</button></div>
 <div class="card pad"><dl class="facts">${p.hr?`<dt>Hours</dt><dd>${esc(p.hr)}</dd>`:''}${p.p?`<dt>Cost</dt><dd>${esc(p.p)}</dd>`:''}${p.book?`<dt>Book</dt><dd><b>${esc(p.book)}</b></dd>`:''}<dt>Effort</dt><dd>${FOOT[p.f]}</dd></dl></div>
 <h2>Good to know</h2><div class="card pad"><ul class="tips">${p.t.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>
 ${p.s?`<h2>The story</h2><div class="card storybox story"><p>${esc(p.s)}</p></div>`:''}
 ${st.length?`<h2>Read more</h2><div class="card">${st.map(storyLi).join('')}</div>`:''}
 <h2>Close by</h2><div class="stack">${PLACES.filter(x=>x.id!==id&&x.c===p.c).sort((a,b)=>km(p.l,a.l)-km(p.l,b.l)).slice(0,3).map(placeRow).join('')}</div>
 <p class="xs soft" style="margin-top:18px">Hours and prices were gathered in December 2026 and do change. Check the website before a special trip.</p></div>`});

/* ---------- speak ---------- */
let pg=0;
const phr=([e,j,r,s])=>`<div class="ph"><button data-show='${esc(JSON.stringify({e,j,r}))}'><b>${esc(e)}</b><div class="j" lang="ja">${j}</div><div class="r">${esc(s)}</div></button><button class="play" data-say="${esc(j)}" aria-label="Hear: ${esc(e)}">${ico.play}</button></div>`;
V('speak',()=>sign('話','Speak',{l:'<span>Tap a phrase to show it</span>',r:'<span>Speaker to hear it</span>'})
 +`<div class="chips">${PHRASES.map((g,i)=>`<button class="chip" aria-pressed="${i===pg}" data-pg="${i}">${g.g}</button>`).join('')}<button class="chip" aria-pressed="${pg===-1}" data-pg="-1">Read signs</button></div>`
 +(pg<0?`<div class="card pad"><table>${SIGNS.map(([a,b])=>`<tr><th class="jp" lang="ja" style="font-size:22px">${a}</th><td>${b}</td></tr>`).join('')}</table></div>`
 :`<div class="card">${PHRASES[pg].i.map(phr).join('')}</div>`)
 +`<h2>Three that do most of the work</h2><div class="card pad"><ul class="tips"><li><b>Sumimasen</b> gets attention, says sorry, and says thanks.</li><li><b>Kore, kudasai</b>, while pointing, orders anything.</li><li><b>Daijōbu desu</b> with a small wave politely declines bags, receipts and refills.</li></ul></div>`);

/* ---------- trains ---------- */
let tc='tokyo';
const loop=()=>{const st=[['Ueno',52,'JY05',1],['Akihabara',78,'JY03'],['Tokyo',104,'JY01',1],['Shimbashi',130,'JY29'],['Shinagawa',165,'JY25'],['Shibuya',222,'JY20',1],['Harajuku',248,'JY19'],['Shinjuku',276,'JY17',1],['Ikebukuro',316,'JY13']];
 const X=a=>180+118*Math.sin(a*Math.PI/180),Y=a=>150-108*Math.cos(a*Math.PI/180);
 return `<svg class="loop" viewBox="-34 14 428 272" role="img" aria-label="Simplified map: the green Yamanote loop with the orange Chuo Line crossing from Shinjuku to Tokyo"><ellipse cx="180" cy="150" rx="118" ry="108" fill="none" stroke="#80c241" stroke-width="11"/><path d="M${X(276)} ${Y(276)}C130 120 220 190 ${X(104)} ${Y(104)}" fill="none" stroke="#f15a22" stroke-width="7"/>${st.map(([n,a,c,h])=>{const x=X(a),y=Y(a),r=a<180;return `<circle cx="${x}" cy="${y}" r="${h?8:6}" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><text class="${h?'hub':''}" x="${x+(r?14:-14)}" y="${y+4}" text-anchor="${r?'start':'end'}">${n}</text>`}).join('')}<text x="180" y="112" text-anchor="middle" style="fill:var(--soft)">Yamanote loop, about 1 hour round</text></svg>`};
V('trains',()=>sign('駅','Trains & taxis',{c:'shop',l:`<button ${go('setup',{id:'suica'})}>Suica setup</button>`,r:`<button ${go('setup',{id:'shinkansen'})}>Bullet train</button>`})
 +`<div class="card pad"><h3>Find a route</h3><div class="stack" style="margin-top:10px"><div><label class="f" for="rf">From</label><select id="rf"><option value="">Where I am now</option>${opts()}</select></div><div><label class="f" for="rt">To</label><select id="rt">${opts()}</select></div><button class="btn go" style="width:100%" data-route>${ico.dir}Show trains</button></div><p class="xs soft" style="margin-top:9px">Opens ${store.get('maps','g')==='a'?'Apple':'Google'} Maps with live times. Needs a signal.</p></div>
 <h2>How to ride, start to finish</h2><div class="card pad">${TRAINS.how.map(([a,b],i)=>`<div class="num"><i>${i+1}</i><div><b>${a}</b><p class="sm soft">${b}</p></div></div>`).join('')}</div>
 <h2>The lines you'll use</h2><div class="seg"><button aria-pressed="${tc==='tokyo'}" data-tc="tokyo">Tokyo</button><button aria-pressed="${tc==='kyoto'}" data-tc="kyoto">Kyoto</button></div>
 ${tc==='tokyo'?`<div class="card" style="margin-bottom:12px">${loop()}</div>`:''}<div class="card">${TRAINS.lines[tc].map(([c,n,col,d])=>`<div class="line"><span class="rd ${c.length>2?'w':''}" style="--lc:${col}">${c}</span><div><b>${n}</b><p class="sm soft">${d}</p></div></div>`).join('')}</div>
 ${tc==='kyoto'?'<p class="sm soft" style="margin-top:10px">Kyoto\'s sights sit around the edges with trains between them. Pick one side of town per day, and take a taxi for the awkward gaps.</p>':''}
 <h2>Which kind of train?</h2><div class="card pad"><table>${TRAINS.types.map(([a,b,c])=>`<tr><th>${a}<br><span class="jp soft" lang="ja">${b}</span></th><td>${c}</td></tr>`).join('')}</table></div>
 <h2>On board</h2><div class="card pad"><ul class="tips">${TRAINS.rules.map(t=>`<li>${t}</li>`).join('')}</ul></div>
 <h2>Taxis</h2><div class="card pad"><ul class="tips">${TRAINS.taxi.map(t=>`<li>${t}</li>`).join('')}</ul></div>
 <h2>Narita to Tokyo</h2><div class="card pad"><ul class="tips">${TRAINS.airport.map(([a,b])=>`<li><b>${a}.</b> ${b}</li>`).join('')}</ul></div>`);
const opts=()=>(trip?trip.stays.filter(s=>s.ad).map(s=>`<option value="${esc(s.ad)}">Home base, ${esc(s.city)}</option>`).join(''):'')+[['Stations & airports',[['東京駅','Tokyo Station'],['新宿駅','Shinjuku Station'],['渋谷駅','Shibuya Station'],['上野駅','Ueno Station'],['京都駅','Kyoto Station'],['大阪駅','Osaka Station'],['成田空港','Narita Airport'],['羽田空港','Haneda Airport']]],...[['tokyo','Tokyo'],['kyoto','Kyoto'],['trips','Day trips']].map(([c,n])=>[n,PLACES.filter(p=>p.c===c).map(p=>[p.j+' '+p.ad,p.n])])].map(([g,o])=>`<optgroup label="${g}">${o.map(([v,n])=>`<option value="${esc(v)}">${esc(n)}</option>`).join('')}</optgroup>`).join('');

/* ---------- guide hub ---------- */
const prog=s=>{const d=sets('done');return s.steps.filter(x=>d.has(s.id+':'+x[0])).length};
const li=(k,t,d,g,c)=>`<button class="li" ${g} ${c?`style="--c:var(--${c})"`:''}><span class="ic" lang="ja">${k}</span><span class="g"><b>${t}</b><span class="soft">${d}</span></span><span class="ch">›</span></button>`;
V('guide',()=>sign('帖','Guide',{l:'<span></span>',r:`<button ${go('about')}>Settings</button>`})
 +`<div class="card">${trip?li('約','What to book, and when','The dates tickets go on sale',go('book'),'brand'):''}${li('食','Eat and drink','What not to miss, and how to eat it',go('food'),'eat')}${li('買','Only in Japan','Stationery, watches, crafts, fun',go('shop'),'shop')}${li('礼','Being a good guest','Etiquette, in short cards',go('etiquette'),'do')}${li('史','Stories','The history under your feet',go('stories'),'night')}${li('桜','Cherry blossoms','Early trees, timing and manners',go('blossoms'),'brand')}${li('祭','Festivals and events','What\'s on during your dates',go('events'),'brand')}${li('円','Money','Converter, tax refund, what things cost',go('money'),'shop')}${li('助','Emergency and health','Numbers, phrases, earthquakes',go('help'),'brand')}</div>
 <h2>Get set up</h2><p class="lead sm">Work through these before you fly. Your ticks stay on this phone.</p><div class="card">${SETUP.map(s=>{const n=prog(s);return `<button class="li" ${go('setup',{id:s.id})}><span class="g"><b>${s.n}</b><span class="soft">${s.when}</span></span><span class="${n===s.steps.length?'done':'soft sm'}">${n===s.steps.length?'Done':`${n}/${s.steps.length}`}</span></button>`}).join('')}</div>
 <h2>Videos worth your evening</h2><div class="card">${CREDITSRC.map(([t,c,u])=>`<a class="li" href="${u}" target="_blank" rel="noopener"><span class="g"><b>${esc(t)}</b><span class="soft">${esc(c)} on YouTube</span></span><span class="ch">›</span></a>`).join('')}</div>`);
V('setup',({id})=>{const s=SETUP.find(x=>x.id===id),d=sets('done');return sub(s.n,s.j,{c:'shop'})+`<p class="hook" style="margin:0 0 6px">${s.why}</p><p class="soft sm" style="margin-bottom:16px">${s.when}. ${s.mins}.</p>
 <div class="card pad"><ul class="steps">${s.steps.map(([k,a,b],i)=>{const on=d.has(id+':'+k);return `<li><button role="checkbox" aria-checked="${on}" data-tick="${id}:${k}"><span class="box">${on?'✓':i+1}</span><span><b>${a}</b><span class="sm">${b}</span></span></button></li>`}).join('')}</ul></div>
 ${s.links.length?`<div class="acts">${s.links.map(([n,u])=>ext(u,n,'btn go')).join('')}</div>`:''}${s.tips.length?`<h2>Good to know</h2><div class="card pad"><ul class="tips">${s.tips.map(t=>`<li>${t}</li>`).join('')}</ul></div>`:''}`});
V('food',()=>{const eaten=sets('eaten');return sub('Eat and drink','食',{c:'eat',l:`<span>${eaten.size} tried so far</span>`})+`<p class="lead">Tick them off as you go. Three stars means don't fly home without it.</p>`
 +FOOD.map(g=>`<h2>${g.g}</h2><div class="stack">${g.items.map(f=>`<article class="card food" style="--c:var(--eat)">${CREDITS[f.id]?img(f.id):''}<div class="pad"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><h3>${f.n}</h3><span class="jp soft" lang="ja">${f.j}</span> <span class="soft sm">${f.r}</span></div><span class="star" aria-label="${f.must} of 3 stars">${'★'.repeat(f.must)}</span></div><p style="margin-top:7px">${f.d}</p><p class="sm soft" style="margin-top:6px"><b>How:</b> ${f.how}</p><div class="acts" style="margin:12px 0 0"><button class="btn" data-eat="${f.id}" aria-pressed="${eaten.has(f.id)}">${eaten.has(f.id)?'Tried it ✓':'Mark as tried'}</button>${ext(near(f.j.split('・')[0]+' おすすめ'),'Find nearby')}</div></div></article>`).join('')}</div>`).join('')
 +`<h2>How restaurants work</h2><div class="card pad"><ul class="tips" style="--c:var(--eat)">${EATHOW.map(t=>`<li>${t}</li>`).join('')}</ul></div><h2>Our picks</h2><div class="stack">${PLACES.filter(p=>p.k==='eat'||p.k==='night').map(placeRow).join('')}</div>`});
V('shop',()=>sub('Only in Japan','買',{c:'shop',l:`<button ${go('setup',{id:'taxfree'})}>Tax-free rules</button>`,r:`<button ${go('money')}>Converter</button>`})
 +SHOPTHEMES.map(s=>`<h2>${s.n} <span class="jp soft" lang="ja" style="font-size:16px;font-weight:400">${s.j}</span></h2><div class="card food" style="--c:var(--shop)">${CREDITS[s.img]?img(s.img):''}<div class="pad"><p>${s.d}</p><ul class="tips" style="margin-top:8px">${s.buy.map(b=>`<li>${b}</li>`).join('')}</ul>${s.note?`<p class="sm soft" style="margin-top:8px">${s.note}</p>`:''}</div></div><div class="stack" style="margin-top:12px">${PLACES.filter(p=>p.g===s.g).map(placeRow).join('')}</div>`).join(''));
V('etiquette',()=>sub('Being a good guest','礼',{c:'do'})+`<p class="lead">Nobody expects perfection. Trying is noticed, and warmly.</p><div class="stack">${ETIQUETTE.map(e=>`<article class="card storybox" style="--c:var(--do)"><h3>${e.n} <span class="jp soft" lang="ja" style="font-weight:400">${e.j}</span></h3><p style="margin-top:5px">${e.d}</p><div class="yn">${e.yes.map(x=>`<div class="y">${x}</div>`).join('')}${e.no.map(x=>`<div class="n">${x}</div>`).join('')}</div></article>`).join('')}</div>`);
const storyLi=s=>`<button class="li" ${go('story',{id:s.id})} style="--c:var(--night)"><span class="g"><b>${s.n}</b><span class="soft">${s.y}</span></span><span class="ch">›</span></button>`;
V('stories',()=>sub('Stories','史',{c:'night'})+`<p class="lead">Good for the train. Each one takes about a minute.</p><div class="stack">${STORIES.map(s=>`<button class="place" ${go('story',{id:s.id})} style="--c:var(--night)"><span class="im">${img(s.img,s.j.slice(0,1))}</span><span class="tx"><span class="tag">${s.y}</span><h3>${s.n}</h3><p>${s.p[0].split('. ')[0]}.</p></span></button>`).join('')}</div>`);
V('story',({id})=>{const s=STORIES.find(x=>x.id===id),i=STORIES.indexOf(s),n=STORIES[(i+1)%STORIES.length];return `<div class="hero">${img(s.img,s.j)}<button class="back" data-back aria-label="Back">‹</button></div><div class="title" style="--c:var(--night)"><span class="tag">${s.y}, <span class="jp" lang="ja">${s.j}</span></span><h1>${s.n}</h1></div><div class="story" style="margin-top:18px">${s.p.map(x=>`<p>${x}</p>`).join('')}</div>${s.see.length?`<h2>Where to stand</h2><div class="stack">${s.see.map(x=>placeRow(P[x])).join('')}</div>`:''}<h2>Next story</h2><div class="card">${storyLi(n)}</div>`});
V('help',()=>sub('Emergency and health','助')+`<div class="card">${EMERGENCY.map(([n,d,t,x])=>`<a class="li" href="tel:${t}"><span class="g"><b>${n}</b><span class="soft">${x}</span></span><b style="color:var(--brand);white-space:nowrap">${d}</b></a>`).join('')}</div>
 <h2>Show this to someone</h2><div class="card">${PHRASES[5].i.map(phr).join('')}</div>
 <h2>If you feel ill</h2><div class="card pad"><ul class="tips"><li>For anything urgent, call 119. The ambulance itself is free.</li><li>The Visitor Hotline will find an English-speaking clinic and can interpret by phone.</li><li>Pharmacies (薬局) sell fever and stomach medicine. The pharmacist will help if you show what hurts.</li><li>Hospitals may ask for payment on the day. Keep receipts for travel insurance.</li></ul>${ext('https://www.jnto.go.jp/emergency/eng/mi_guide.html','Find a clinic','btn go" style="width:100%;margin-top:8px')}</div>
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
V('unlock',()=>sub('Family code','鍵')+`<div class="card pad"><label class="f" for="code">Six words, in any case, with spaces or dashes</label><input id="code" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off" placeholder="word word word word word word"><button class="btn go" style="width:100%;margin-top:12px" data-unlock>Unlock our trip</button><p id="cerr" class="sm" role="alert" style="color:var(--brand);margin-top:8px"></p></div><p class="sm soft" style="margin-top:12px">Your dates and addresses are scrambled on the website and only open with this code. You enter it once per phone.</p>`);
V('about',()=>{const m=store.get('maps','g'),s=store.get('saver',false);return sub('Offline and settings','設定',{l:`<span>Version ${esc(window.TABI_V||'')}</span>`})+`<div class="card pad"><h3>${offline.ready?'Everything is saved on this phone':'Saving the guide to this phone'}</h3><p class="sm soft">${offline.ready?'All pages, photos and phrases work in airplane mode. Only live directions, websites, weather and exchange rates need a signal.':'Stay on Wi-Fi for a minute. After this it uses almost no data.'}</p><div class="bar"><i style="width:${offline.of?Math.round(offline.n/offline.of*100):0}%"></i></div></div>
 <h2>Settings</h2><div class="card pad"><label class="f">Open directions in</label><div class="seg"><button aria-pressed="${m==='g'}" data-maps="g">Google Maps</button><button aria-pressed="${m==='a'}" data-maps="a">Apple Maps</button></div>
 <label class="f">Live weather and exchange rate</label><div class="seg" style="margin:0"><button aria-pressed="${!s}" data-saver="0">On</button><button aria-pressed="${s}" data-saver="1">Off, save data</button></div></div>
 ${trip?`<h2>Share with the family</h2><div class="card pad"><p class="sm soft">Sends a link that opens the guide with your trip already unlocked. Only send it to people who are coming.</p><button class="btn go" style="width:100%;margin-top:12px" data-share>Share family link</button><button class="btn" style="width:100%;margin-top:9px" data-lock>Remove our trip from this phone</button></div>`:`<p style="margin-top:14px"><button class="btn go" style="width:100%" ${go('unlock')}>Enter family code</button></p>`}
 <h2>Add to Home Screen</h2><div class="card pad"><ul class="tips"><li>Open this page in Safari on your iPhone.</li><li>Tap the Share button, then Add to Home Screen.</li><li>Open it from the new icon once while on Wi-Fi, so it can save itself. If it asks, enter the family code again.</li></ul></div>
 <h2>Photo credits</h2><details class="card pad"><summary class="link">Show ${Object.keys(CREDITS).length} photographers</summary><p class="xs soft" style="margin-top:10px">From Wikimedia Commons, resized. Some place details from OpenStreetMap contributors (ODbL).</p><ul class="tips xs">${Object.values(CREDITS).map(c=>`<li><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.artist)}</a>, ${esc(c.license)}</li>`).join('')}</ul></details>`});

/* ---------- router ---------- */
function V(n,f){(V.m??={})[n]=f}
const TABS=[['today','今','Today'],['explore','歩','Explore'],['speak','話','Speak'],['trains','駅','Trains'],['guide','帖','Guide']];
const parent={place:'explore',events:'guide',book:'guide',setup:'guide',food:'guide',shop:'guide',etiquette:'guide',stories:'guide',story:'guide',help:'guide',money:'guide',unlock:'today',about:'guide'};
function render(keep){const y=scrollY;const v=V.m[S.p]?S:{p:'today'};$('#app').innerHTML=V.m[v.p](v);
 const cur=parent[v.p]||v.p;$('#tabs').innerHTML=TABS.map(([p,k,n])=>`<button data-tab="${p}" ${p===cur?'aria-current="page"':''}><span class="k" lang="ja" aria-hidden="true">${k}</span>${n}</button>`).join('');
 scrollTo(0,keep===true?y:(typeof keep==='number'?keep:0))}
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
 if('back'in d)return history.state&&history.length>1?history.back():nav({p:'today'},true);
 if('close'in d)return closeSheet();
 if(d.city){F.city=d.city;F.q='';return render(true)} if(d.k){F.k=d.k;return render(true)}
 if('near'in d){if(F.near){F.near=false;return render(true)}return navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>{here=[p.coords.latitude,p.coords.longitude];F.near=true;render(true)},()=>toast('Turn on location for Safari in Settings to sort by distance'),{maximumAge:6e4,timeout:1e4}):toast('Location is not available')}
 if(d.save){toast(flip('saved',d.save)?'Saved. Find it under Explore, Saved.':'Removed from Saved');return render(true)}
 if(d.eat){flip('eaten',d.eat)&&toast('Gochisōsama!');return render(true)}
 if(d.tick){flip('done',d.tick);return render(true)}
 if(d.pg){pg=+d.pg;return render(true)} if(d.tc){tc=d.tc;return render(true)}
 if(d.say)return say(d.say);
 if(d.show){const x=JSON.parse(d.show);return sheet(`<div class="huge" lang="ja">${esc(x.j)}</div><p style="margin-top:16px;font-size:20px">${esc(x.r)}</p><p class="soft" style="margin-top:4px">${esc(x.e)}</p><button class="btn go" style="margin-top:24px" data-say="${esc(x.j)}">${ico.play}Play aloud</button>`)}
 if(d.taxi){const x=JSON.parse(d.taxi);return sheet(`<p class="jp" lang="ja" style="font-size:20px">運転手さんへ<br>ここまでお願いします。</p><div class="huge" lang="ja" style="margin:20px 0 12px">${esc(x.j)}</div><div class="jp" lang="ja" style="font-size:24px;line-height:1.5">${esc(x.ad)}</div>${x.tel?`<p style="margin-top:12px;font-size:20px">${esc(x.tel.replace(/^\+81/,'0'))}</p>`:''}<p class="soft sm" style="margin-top:24px">${esc(x.n)}. The card says "Please take us here."</p>`)}
 if('route'in d){const f=$('#rf').value,t=$('#rt').value;const u=store.get('maps','g')==='a'?`https://maps.apple.com/?${f?`saddr=${encodeURIComponent(f)}&`:''}daddr=${encodeURIComponent(t)}&dirflg=r`:`https://www.google.com/maps/dir/?api=1${f?`&origin=${encodeURIComponent(f)}`:''}&destination=${encodeURIComponent(t)}&travelmode=transit`;return void open(u,'_blank','noopener')}
 if(d.yen){yv=+d.yen;return render(true)}
 if(d.maps){store.set('maps',d.maps);return render(true)}
 if(d.saver){store.set('saver',d.saver==='1');live();return render(true)}
 if('unlock'in d){b.disabled=true;const ok=await unlock($('#code').value);if(ok){history.replaceState(S,'','#k='+store.get('code'));toast('Trip unlocked');nav({p:'today'},true)}else{b.disabled=false;$('#cerr').textContent='That code didn\'t open it. Check the spelling, and that you have a signal the first time.'}return}
 if('share'in d){const u=location.origin+location.pathname+'#k='+store.get('code','');if(navigator.share){try{await navigator.share({title:'Our Japan guide',text:'Our Japan guide. Open in Safari, then Share, Add to Home Screen.',url:u})}catch{}}else{await navigator.clipboard.writeText(u);toast('Link copied')}return}
 if('lock'in d){['trip','code','tripct'].forEach(store.del);trip=null;history.replaceState(S,'',location.pathname);toast('Trip removed from this phone');return nav({p:'today'})}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sheet').hidden)closeSheet();if(e.key==='Enter'&&e.target.id==='code')$('[data-unlock]').click()});
document.addEventListener('input',e=>{const t=e.target,n=()=>parseFloat(t.value.replace(/[^\d.]/g,''))||0,r=rate().r;
 if(t.id==='q'){F.q=t.value;$('#list').innerHTML=list()}
 if(t.id==='jy'){yv=n();$('#us').value=(yv/r).toFixed(2)}
 if(t.id==='us'){yv=Math.round(n()*r);$('#jy').value=yv.toLocaleString('en-US')}
 if(t.id==='tx'){const v=n(),pre=v/1.1,tax=v-pre;$('#txo').innerHTML=!v?'Type a price to see the 10% tax you can claim back.':pre<5000?'Below the ¥5,000 minimum (before tax) for one shop in one day.':`Up to <b>${y2(tax)}</b> back, about ${d2(tax/r)}. Net cost ${d2(pre/r)}. The refund company may keep a fee.`}
 if(t.id==='rf2'){const v=n();v>20?store.set('ratefix',{r:v,t:Date.now(),fix:1}):store.del('ratefix')}});
document.addEventListener('focusin',e=>{if(e.target.classList.contains('yen'))setTimeout(()=>e.target.select&&e.target.select(),0)});

/* ---------- private trip pack: AES-GCM, key stretched from the family code ---------- */
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const norm=c=>c.trim().toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
async function unlock(code,pack){try{code=norm(code);if(!code)return false;pack=pack||await(await fetch('data/trip.enc.json')).json();
 const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveKey']);
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:b64(pack.salt),iterations:pack.n},km,{name:'AES-GCM',length:256},false,['decrypt']);
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(pack.iv)},key,b64(pack.ct));
 trip=JSON.parse(new TextDecoder().decode(pt));store.set('trip',trip);store.set('code',code);store.set('tripct',pack.iv);return true}catch{return false}}
async function syncTrip(){const c=store.get('code');if(!c||!navigator.onLine||Date.now()-store.get('synced',0)<6*36e5)return;try{const p=await(await fetch('data/trip.enc.json',{cache:'no-cache',headers:{'x-fresh':'1'}})).json();store.set('synced',Date.now());if(p.iv!==store.get('tripct')&&await unlock(c,p)&&S.p==='today')render(true)}catch{}}

/* ---------- live extras: tiny, cached, optional ---------- */
const WX=c=>c===0?'clear':c<3?'partly cloudy':c===3?'cloudy':c<50?'fog':c<60?'drizzle':c<70?'rain':c<80?'snow':c<85?'showers':c<87?'snow showers':'storms';
async function live(){if(store.get('saver',false)||!navigator.onLine)return;let ch=false;
 if(Date.now()-store.get('rate',RATE0).t>12*36e5)try{const j=await(await fetch('https://open.er-api.com/v6/latest/USD')).json();if(j.rates&&j.rates.JPY>20){store.set('rate',{r:j.rates.JPY,t:Date.now()});ch=true}}catch{}
 if(Date.now()-(store.get('wx',{t:0}).t)>3*36e5)try{const j=await(await fetch('https://api.open-meteo.com/v1/forecast?latitude=35.68,35.01&longitude=139.77,135.77&current=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=Asia%2FTokyo')).json();const f=x=>({now:Math.round(x.current.temperature_2m),txt:WX(x.current.weather_code)});store.set('wx',{t:Date.now(),tokyo:f(j[0]),kyoto:f(j[1])});ch=true}catch{}
 if(ch&&S.p==='today')render(true)}

/* ---------- start ---------- */
(async()=>{const m=location.hash.match(/k=([A-Za-z-]+)/);if(!m&&trip&&store.get('code'))history.replaceState(S,'','#k='+store.get('code'));else history.replaceState(S,'');render();
 if(m&&(!trip||norm(m[1])!==store.get('code')))if(await unlock(m[1]))render();
 live();syncTrip();
 addEventListener('online',()=>{live();syncTrip()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(S.p==='today')render(true);live();syncTrip()}});
 setInterval(()=>{if(S.p==='today'&&!document.hidden){const c=$$('.clock b');if(c.length){c[0].textContent=clock('Asia/Tokyo');c[1].textContent=clock(trip?trip.homeTz:'America/Chicago')}}},15e3);
 if('serviceWorker'in navigator){navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.t==='cache'){const was=offline.ready;offline=e.data;if((offline.ready!==was||offline.n%10===0)&&(S.p==='today'||S.p==='about')&&document.activeElement===document.body)render(true)}});
  try{await navigator.serviceWorker.register('sw.js');const r=await navigator.serviceWorker.ready;r.active&&r.active.postMessage('fill')}catch{}
  navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}
})();
