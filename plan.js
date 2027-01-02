'use strict';
/* Check-ins, scores, the dice, what's near, design my day, and the story of where you're standing. Loads after app.js and mapview.js. */

/* ---------- time and opening hours ---------- */
const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const nowJ=()=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()).split(':').map(Number);let d=jst(),h=p[0]+p[1]/60;if(h<4){d=new Date(Date.parse(d)-864e5).toISOString().slice(0,10);h+=24}return{d,h}};
const addD=(d,n)=>new Date(Date.parse(d)+n*864e5).toISOString().slice(0,10);
const hm=h=>{h=((h%24)+24)%24;let H=Math.floor(h),m=Math.round((h-H)*60);if(m===60){H=(H+1)%24;m=0}return `${H%12||12}:${String(m).padStart(2,'0')} ${H<12?'AM':'PM'}`};
/* {r:[[open,close]], q:hours vary, b:needs booking} or null when closed that day */
function hoursOn(id,d){const src=(window.HOURS||{})[id],t=(src||'10-17 ?').split(' '),w=WD[new Date(d+'T00:00:00Z').getUTCDay()],[,mo,da]=d.split('-').map(Number);let r=[],o=[],q=false,b=false,shut=false;
 for(const x of t){if(x==='?')q=true;else if(x==='B')b=true;else if(/^-m\d+$/.test(x)){if(+x.slice(2)===mo)shut=true}else if(/^d\d+$/.test(x)){if(+x.slice(1)!==da)shut=true}else if(x.startsWith('on:')){if(!x.slice(3).split(',').includes(d))shut=true}
  else if(/^-[A-Z]/.test(x)){if(x.slice(1)===w)shut=true}else if(/^[A-Z]/.test(x)){const[k,v]=x.split(':');if(k===w)o.push(v.split('-').map(Number))}else r.push(x.split('-').map(Number))}
 return shut?null:{r:o.length?o:r,q,b}}
/* can we be inside from h for m minutes? returns the hour we could start, or null */
function fits(id,d,h,m,wait=.35){const o=hoursOn(id,d);if(!o)return null;for(const[a,b]of o.r){const s=Math.max(h,a);if(s-h<=wait&&s+m/60<=b+.01)return s}return null}
function openNote(id,d,h){const o=hoursOn(id,d);if(!o)return 'closed today';const n=o.r.find(([a,b])=>h>=a&&h<b-.2);if(n)return n[1]-n[0]>=23?'always open':`${o.q?'usually ':''}open until ${hm(n[1])}`;const l=o.r.find(([a])=>a>h);return l?`opens ${hm(l[0])}`:'closed now'}
const isOpen=(id,d,h)=>{const o=hoursOn(id,d);return !!o&&o.r.some(([a,b])=>h>=a&&h<b-.3)};

/* ---------- places: what kind, how long, how far ---------- */
const GREEN=new Set('gyoen hamarikyu takao kurama kyotogyoen ajisaidori chotokuji yodo palace'.split(' '));
const KIND={temple:'temples and shrines',museum:'museums',garden:'gardens and hills',food:'food',shop:'shops',play:'games and hands-on fun',night:'nightlife',walk:'old streets and sights'};
const kindOf=p=>p.k==='eat'?'food':p.k==='night'?'night':p.k==='shop'?'shop':p.m?'museum':GREEN.has(p.id)?'garden':/寺|神宮|神社|天満|稲荷|大社|院$|堂$/.test(p.j)?'temple':p.k==='do'?'play':'walk';
const mins=p=>(window.MINS||{})[p.id]||{see:50,do:80,eat:60,shop:35,night:75}[p.k];
const ride=k=>Math.round(10+3.3*Math.min(k,8)+.75*Math.max(0,k-8));
const est=(a,b)=>{const k=km(a,b);return k<1.5?walk(k):Math.min(walk(k),ride(k))};
const TR=new Map();
/* real minutes between two points, from the offline train finder when it can, an estimate when it can't */
function trip2(a,b){const k=km(a,b);if(k<.05)return{t:0,walk:0};const key=a.join()+b.join();if(TR.has(key))return TR.get(key);let o;if(k<1.3)o={t:walk(k),walk:walk(k)};else{const ci=l=>km(l,[35.68,139.75])<25?'tokyo':km(l,[35.01,135.76])<16?'kyoto':'far',A=ci(a),B=ci(b);let r=null;if(A===B&&A!=='far')try{r=route({l:a,ci:A},{l:b,ci:B})}catch{}
  o=r&&r.walk?{t:r.walk,walk:r.walk}:r&&r.legs&&r.legs.length?{t:r.t,legs:r.legs.map(g=>({n:g.l.n,c:g.l.num||g.l.c,col:g.l.col,to:g.to.n}))}:{t:ride(k),guess:1}}TR.set(key,o);return o}
const far=m=>m<60?m+' min':`${Math.floor(m/60)} hr${m%60?' '+m%60+' min':''}`;
const distNote=(a,b)=>{const k=km(a,b);return k<.08?'right here':k<1.7?`${walk(k)} min walk`:`about ${far(est(a,b))} by train or taxi`};
const nearNote=(l,p)=>{const n=nowJ();return `${distNote(l,p.l)}, ${openNote(p.id,n.d,n.h)}`};
const pref=()=>({young:true,easy:false,...store.get('prefs',{})}), setPref=(k,v)=>store.set('prefs',{...pref(),[k]:v});
const okFor=(p,o)=>!(o.young&&(window.ADULT||new Set).has(p.id))&&!(o.easy&&p.f>2);

/* what they've loved and what they haven't tried */
function taste(){const c={},l={};for(const i in BEEN){const p=P[i];if(!p)continue;const k=kindOf(p);c[k]=(c[k]||0)+1;if(BEEN[i].l)l[k]=(l[k]||0)+1}return k=>(l[k]?Math.min(l[k],3)*.5:0)+(c[k]?-.12*Math.min(c[k],5):.6)}
function why(p){const r=[],k=kindOf(p),any=Object.keys(BEEN).some(i=>P[i]);if(any&&!Object.keys(BEEN).some(i=>P[i]&&kindOf(P[i])===k))r.push(`You haven't done any ${KIND[k]} yet.`);else if(Object.entries(BEEN).some(([i,b])=>b.l&&P[i]&&kindOf(P[i])===k))r.push(`You loved the last of the ${KIND[k]}.`);if(sets('saved').has(p.id))r.push('You saved this one.');if(p.hg)r.push('A local find.');return r.join(' ')}
const eventsOn=d=>new Set((trip?trip.events:[]).filter(e=>e.id&&e.d<=d&&e.to>=d&&days(e.d,e.to)<8).map(e=>e.id));

/* ---------- where are we? ---------- */
const KMID=[35.0109,135.7597], TST=[35.6812,139.7671];
const inJapan=()=>here&&PLACES.some(p=>km(here,p.l)<12);
function bases(d=jst()){const st=trip?trip.stays.filter(s=>s.l).map((s,i)=>({k:'s'+i,n:'Our '+s.city+' base',l:s.l,ci:s.city.toLowerCase()})):[];
 return[...(inJapan()?[{k:'here',n:'Where I am',l:here}]:[]),...st,...(st.some(s=>s.ci==='tokyo')?[]:[{k:'tst',n:'Tokyo Station',l:TST}]),...(st.some(s=>s.ci==='kyoto')?[]:[{k:'kyo',n:'Central Kyoto',l:KMID}])]}
function spot(sel,id){if(id&&P[id])return{k:id,n:P[id].n,l:P[id].l};const B=bases();const s=B.find(b=>b.k===sel);if(s)return s;if(inJapan())return B[0];const c=trip&&curStay(jst());return B.find(b=>c&&(b.ci===c.city.toLowerCase()||(c.city==='Kyoto'&&b.k==='kyo')))||B[0]}
const whereChips=(sel,x='')=>`<div class="chips" role="group" aria-label="Starting from">${!inJapan()?`<button class="chip" data-find>Use my location</button>`:''}${bases().map(b=>`<button class="chip" aria-pressed="${sel===b.k}" data-at="${b.k}">${esc(b.n)}</button>`).join('')}${x}</div>`;
function autoLoc(){if(store.get('geo')&&!autoLoc.t){autoLoc.t=Date.now();setTimeout(()=>autoLoc.t=0,45e3);locate(1).then(k=>k&&['near','dice','around'].includes(S.p)&&!document.querySelector('.die.go')&&render(true))}}

/* ---------- check-ins ---------- */
const must=()=>PLACES.filter(p=>rateOf(p.id)===5);
function checkIn(id){const p=P[id];if(BEEN[id]){delete BEEN[id];toast('Unmarked')}else{BEEN[id]={t:jst()};const m=must();toast(/^ph_/.test(id)?'Got it. '+PH().filter(x=>BEEN[x.id]).length+' of '+SHOTS.length+' photos':p?(rateOf(id)===5?`Done. ${m.filter(x=>BEEN[x.id]).length} of ${m.length} must-dos`:'Done. Nice one.'):/^d_|^sake|^high/.test(id)?'Kanpai!':'Gochisōsama!');if(p&&S.p==='place')setTimeout(()=>{const h=$('.donebox');h&&h.scrollIntoView({block:'center',behavior:'smooth'})},60)}
 store.set('been',BEEN);render(true)}
const closeBy=p=>PLACES.filter(x=>x.id!==p.id&&x.c===p.c&&!BEEN[x.id]&&okFor(x,pref())).map(x=>[est(p.l,x.l)-rateOf(x.id)*2.2,x]).sort((a,b)=>a[0]-b[0]).slice(0,4).map(x=>x[1]);
function nudge(){if(!inJapan())return '';const p=PLACES.filter(p=>!BEEN[p.id]&&km(here,p.l)<.15).sort((a,b)=>km(here,a.l)-km(here,b.l))[0];return p?`<div class="card pad" style="margin-top:12px"><b>You're at ${esc(p.n)}</b><div class="acts" style="margin:10px 0 0"><button class="btn go" data-been="${p.id}">✓ We did this</button><button class="btn" ${go('place',{id:p.id})}>Tell me about it</button></div></div>`:''}
V.after.today=()=>{if(store.get('geo')&&trip&&jst()>=trip.start&&jst()<=trip.end&&!autoLoc.d){autoLoc.d=1;setTimeout(()=>autoLoc.d=0,12e4);const was=nudge();locate(1).then(k=>k&&S.p==='today'&&nudge()!==was&&render(true))}};

/* ---------- stats ---------- */
const PH=()=>SHOTS.map(s=>({id:'ph_'+s.id,n:s.n,shot:s.id}));
const TASTES=()=>[...FOOD.flatMap(g=>g.items),...STREET.items,...DRINKS.flatMap(g=>g.i),...KONBINI.shops];
const barOf=(n,a,b,x='')=>`<div class="st"><div class="row" style="justify-content:space-between"><span>${n}</span><b>${a}<span class="soft"> of ${b}</span></b></div><div class="bar"><i style="width:${b?a/b*100:0}%"></i></div>${x}</div>`;
function statLine(){const m=must(),a=m.filter(p=>BEEN[p.id]).length,n=PLACES.filter(p=>BEEN[p.id]).length;return `<span class="pad"><b>${n?`${n} ${n===1?'place':'places'} done`:'Nothing checked off yet'}</b><span class="sub sm soft" style="display:block;margin:3px 0 8px">${a} of ${m.length} must-dos</span><span class="bar" style="display:block"><i style="width:${a/m.length*100}%"></i></span></span>`}
let ST='places';
V('stats',()=>{const T=TASTES(),ph=PH(),src=ST==='places'?PLACES:ST==='photos'?ph:T,d=src.filter(x=>BEEN[x.id]),all=[...PLACES,...T,...ph].filter(x=>BEEN[x.id]),pts=all.reduce((s,x)=>s+rateOf(x.id),0),left=src.filter(x=>!BEEN[x.id]&&rateOf(x.id)===5),log={};all.forEach(x=>(log[BEEN[x.id].t||'']??=[]).push(x));
 const tp=taste(),sug=PLACES.filter(p=>!BEEN[p.id]&&rateOf(p.id)>=3&&okFor(p,pref())).map(p=>[rateOf(p.id)+tp(kindOf(p))*1.4,p]).sort((a,b)=>b[0]-a[0]).filter((x,i,a)=>a.slice(0,i).filter(y=>kindOf(y[1])===kindOf(x[1])).length<2).slice(0,4).map(x=>x[1]);
 const row=x=>P[x.id]?placeRow(P[x.id]):x.shot?shotRow(SHOTS.find(s=>s.id===x.shot)):`<div class="card pad row" style="justify-content:space-between"><span><b>${esc(x.n)}</b><br>${rt(rateOf(x.id))}</span><button class="btn" data-been="${x.id}">✓ Done</button></div>`;
 return sub('Our score','績',{c:'brand'})+`<div class="tiles"><div class="tile"><span class="big">${all.length}</span><b>checked off<span class="sub">places, tastes and photos</span></b></div><div class="tile"><span class="big">${pts}</span><b>blossoms collected<span class="sub">each one is worth its score</span></b></div></div>
 <div class="seg" style="margin-top:14px"><button aria-pressed="${ST==='places'}" data-st="places">Places</button><button aria-pressed="${ST==='tastes'}" data-st="tastes">Food, drink</button><button aria-pressed="${ST==='photos'}" data-st="photos">Photos</button></div>
 <h2 style="margin-top:20px">By score</h2><div class="card pad">${[5,4,3,2,1].map(n=>{const g=src.filter(x=>rateOf(x.id)===n);return g.length?barOf(`${rt(n)} <span class="sm soft">${RATEWORD[n]}</span>`,g.filter(x=>BEEN[x.id]).length,g.length):''}).join('')}</div>
 ${ST==='places'?`<h2>By kind</h2><div class="card pad">${Object.entries(KIND).map(([k,n])=>{const g=PLACES.filter(p=>kindOf(p)===k);return barOf(n[0].toUpperCase()+n.slice(1),g.filter(p=>BEEN[p.id]).length,g.length)}).join('')}</div>
 <h2>By city</h2><div class="card pad">${[['tokyo','Tokyo'],['kyoto','Kyoto'],['trips','Day trips']].map(([k,n])=>{const g=PLACES.filter(p=>p.c===k);return barOf(n,g.filter(p=>BEEN[p.id]).length,g.length)}).join('')}</div>`:ST==='photos'?`<h2>By place</h2><div class="card pad">${SHC.map(([k,n])=>{const g=ph.filter(x=>SHOTS.find(s=>s.id===x.shot).c===k);return barOf(n,g.filter(p=>BEEN[p.id]).length,g.length)}).join('')}</div>`:`<h2>By kind</h2><div class="card pad">${[['Dishes and sweets',FOOD.flatMap(g=>g.items)],['Street food',STREET.items],['Drinks',DRINKS.flatMap(g=>g.i)],['Convenience stores',KONBINI.shops]].map(([n,g])=>barOf(n,g.filter(p=>BEEN[p.id]).length,g.length)).join('')}</div>`}
 <h2>Must-dos still waiting</h2>${left.length?`<div class="stack">${left.slice(0,ST==='all'?99:left.length).map(row).join('')}</div>`:'<div class="card pad"><b>All done.</b><p class="soft sm">There isn\'t a five left. Take the afternoon off.</p></div>'}
 ${ST==='places'&&d.length?`<h2>You might like next</h2><div class="stack">${sug.map(p=>placeRow(p,why(p))).join('')}</div>`:''}
 <h2>What we've done</h2>${all.length?Object.keys(log).sort().reverse().map(k=>`<div class="day"><h3>${k?fmtD(k):'Earlier'}</h3><ul>${log[k].map(x=>`<li>${P[x.id]?`<button class="link" ${go('place',{id:x.id})}>${esc(x.n)}</button>`:x.shot?`<button class="link" ${go('shot',{id:x.shot})}>Photo: ${esc(x.n)}</button>`:esc(x.n)}${BEEN[x.id].l?' <span class="dn">♥</span>':''} ${rt(rateOf(x.id))}</li>`).join('')}</ul></div>`).join(''):'<div class="card pad"><p>Open any place and tap <b>We did this</b>. Foods and drinks have their own button.</p></div>'}
 <h2>How we score</h2><div class="card pad"><table>${[5,4,3,2,1].map(n=>`<tr><th>${rt(n)}</th><td style="text-align:left;padding-left:12px">${RATEWORD[n]}</td></tr>`).join('')}</table><p class="sm soft" style="margin-top:10px">These are our own opinion, not stars from a website. Check-ins stay on this phone.</p></div>`});

/* ---------- near ---------- */
const NR={at:'',k:'all',open:true};
const kchips=(cur,a='data-nk')=>`<div class="chips">${[['all','Anything'],...Object.entries(CAT).map(([k,v])=>[k,v[0]])].map(([k,n])=>`<button class="chip" aria-pressed="${cur===k}" ${a}="${k}">${n}</button>`).join('')}</div>`;
V('near',({id})=>{const s=spot(NR.at,id),n=nowJ(),live_=inJapan(),o=pref(),L=PLACES.filter(p=>p.id!==id&&!BEEN[p.id]&&(NR.k==='all'||p.k===NR.k)&&okFor(p,o)&&(!NR.open||!live_||isOpen(p.id,n.d,n.h))).map(p=>({p,m:est(s.l,p.l),k:km(s.l,p.l)})).filter(x=>x.k<60),
 by=(a,b)=>(a.m-rateOf(a.p.id)*2)-(b.m-rateOf(b.p.id)*2),A=L.filter(x=>x.k<1).sort(by).slice(0,12),B=L.filter(x=>x.k>=1&&x.k<1.9).sort(by).slice(0,8),C=L.filter(x=>x.k>=1.9&&x.m<=40&&rateOf(x.p.id)>=4).sort(by).slice(0,6),done=PLACES.filter(p=>BEEN[p.id]&&km(s.l,p.l)<1.5).length;
 const sec=(t,a)=>a.length?`<h2>${t}</h2><div class="stack">${a.map(x=>placeRow(x.p,nearNote(s.l,x.p))).join('')}</div>`:'';
 return sub(id?'Near '+esc(P[id].n):"What's near me",'近',{c:'see'})+(id?'':whereChips(s.k))+`<div class="acts" style="margin-top:0"><button class="btn go" ${go('day',{q:1,at:s.k})}>Fill our next 3 hours</button><button class="btn" ${go('dice',{at:s.k})}>Roll the dice here</button></div><button class="card pad storyl" ${go('around',id?{id}:{at:s.k})}><span class="sm soft">You're in</span><b>${esc(areaAt(s.l).n)}</b><span class="sm">${esc(areaAt(s.l).h)}</span><span class="link sm">Read the story here</span></button>`
 +kchips(NR.k)+(live_?`<div class="seg"><button aria-pressed="${NR.open}" data-no="1">Open now</button><button aria-pressed="${!NR.open}" data-no="0">Any time</button></div>`:'')
 +shotsNear(s.l)+(sec('A short walk',A)+sec('A longer walk',B)+sec('Worth a short ride',C)||`<div class="card pad"><b>Nothing left here that fits</b><p class="sm soft">Try Any time, another kind, or the map.</p></div>`)
 +(done?`<p class="sm soft" style="margin-top:16px">${done} nearby ${done===1?'place is':'places are'} already done, so ${done===1?'it\'s':'they\'re'} left out.</p>`:'')});
V.after.near=autoLoc;

/* ---------- dice ---------- */
const DC={at:'',k:'all',r:'walk',any:null,last:[],hit:null}, FACE={see:'見',do:'遊',eat:'食',shop:'買',night:'夜',taste:'味'};
const diceAny=()=>DC.any??!inJapan();
function roll(){const s=spot(DC.at),n=nowJ(),o=pref(),tp=taste(),sv=sets('saved');
 if(DC.k==='taste'){const t=TASTES().filter(f=>!BEEN[f.id]&&!DC.last.includes(f.id)&&!(o.young&&ADULT.has(f.id)));return t.length?{f:pickW(t,f=>rateOf(f.id)**2)}:null}
 const max=DC.r==='walk'?1.7:9;let L=PLACES.filter(p=>!BEEN[p.id]&&!DC.last.includes(p.id)&&(DC.k==='all'||p.k===DC.k)&&okFor(p,o)&&km(s.l,p.l)<=max&&(diceAny()||(isOpen(p.id,n.d,n.h)&&!(hoursOn(p.id,n.d)||{}).b)));
 return L.length?{p:pickW(L,p=>[0,.4,1,2.2,4.5,8][rateOf(p.id)]*(sv.has(p.id)?1.7:1)*Math.max(.3,1+tp(kindOf(p))*.6)/(1+est(s.l,p.l)/25)),s}:null}
function pickW(a,w){const W=a.map(w),T=W.reduce((x,y)=>x+y,0);let r=Math.random()*T;for(let i=0;i<a.length;i++)if((r-=W[i])<=0)return a[i];return a[a.length-1]}
const die=(k,c='')=>`<div class="die ${c}" aria-hidden="true"><span class="jp" lang="ja">${k}</span></div>`;
V('dice',x=>{if(x.at){DC.at=x.at;delete S.at}const s=spot(DC.at),h=DC.hit,o=pref();
 return sub('Roll the dice','賽',{c:'do'})+`<div class="card pad dicebox">${die(h?(h.f?'味':FACE[h.p.k]):'？')}<button class="btn go" data-roll>${h?'Roll again':'Roll'}</button></div><div id="hit" aria-live="polite">${h===0?`<div class="card pad"><b>Nothing fits</b><p class="sm soft">You've done it all, or it's closed. Widen the distance or switch to Any time.</p></div>`:h&&h.f?`<article class="card food">${shots(h.f.id).length?`<div class="fh">${slides(shots(h.f.id),'味')}</div>`:''}<div class="pad"><h3>Go and try: ${esc(h.f.n)}</h3>${rt(rateOf(h.f.id),1)}<p style="margin-top:6px">${h.f.d||'<b>Get:</b> '+h.f.best}</p>${h.f.w?`<p class="sm soft" style="margin-top:5px"><b>Where:</b> ${h.f.w}</p>`:''}<div class="acts" style="margin:12px 0 0">${tickB(h.f.id)}${ext(near(/^d_/.test(h.f.id)?'convenience store':h.f.q||h.f.n),'Find nearby','btn go',ico.dir)}</div></div></article>`:h?`<article class="card food c-${h.p.k}"><div class="fh">${slides(shots(h.p.id).length?shots(h.p.id):[pic(h.p)],FACE[h.p.k])}</div><div class="pad"><span class="tag"><i class="dot"></i>${CAT[h.p.k][0]}, ${esc(h.p.a)}</span><h3 style="font-size:21px">${esc(h.p.n)}</h3>${rt(rateOf(h.p.id),1)}<p style="margin-top:6px">${esc(h.p.h)}</p><p class="sm soft" style="margin-top:6px">${nearNote(h.s.l,h.p)}. ${esc(why(h.p))}</p><div class="acts" style="margin:12px 0 0">${ext(gmap(h.p),'Let\'s go','btn go',ico.dir)}<button class="btn" ${go('place',{id:h.p.id})}>Details</button><button class="btn" data-been="${h.p.id}">${BEEN[h.p.id]?'✓ Done':'✓ Did it already'}</button></div></div></article>`:''}</div>
 <h2>From</h2>${whereChips(s.k)}<h2 style="margin-top:20px">Looking for</h2>${kchips(DC.k,'data-dk').replace('</div>',`<button class="chip" aria-pressed="${DC.k==='taste'}" data-dk="taste">A taste of something</button></div>`)}
 <div class="seg"><button aria-pressed="${DC.r==='walk'}" data-dr="walk">Walking distance</button><button aria-pressed="${DC.r!=='walk'}" data-dr="ride">A short ride too</button></div>
 <div class="seg"><button aria-pressed="${!diceAny()}" data-da="0">Open now</button><button aria-pressed="${diceAny()}" data-da="1">Any time</button></div>${who(o)}`});
V.after.dice=autoLoc;
const who=o=>`<div class="card">${sw('young','Someone under 20 is with us','Leaves out bars and clubs that are 20 and over',o.young)}${sw('easy','Easy on the feet','Leaves out long hills and stairs',o.easy)}</div>`;
const sw=(k,t,d,on,a='data-pf')=>`<button class="li" role="switch" aria-checked="${!!on}" ${a}="${k}"><span class="g"><b>${t}</b><span class="soft">${d}</span></span><span class="sw" aria-hidden="true"></span></button>`;

/* ---------- design my day ---------- */
const PACE={easy:[35,5],normal:[15,8],packed:[5,12]};
const INTEREST=[['temple','Temples'],['museum','Museums'],['garden','Gardens'],['shop','Shopping'],['play','Games and fun'],['walk','Old streets'],['night','Evening out'],['gem','Local finds']];
const D={d:'',city:'',at:'',t0:0,t1:0,pace:'normal',like:[],rain:null,keep:true,photo:true,dawn:false,ban:[],seed:1,out:null};
const limitsOn=d=>(trip&&trip.limits&&trip.limits[d])||null;
const cityOn=d=>{const s=trip&&trip.stays.find(s=>d>=s.from&&d<s.to)||trip&&d===trip.end&&trip.stays[trip.stays.length-1];return s?s.city.toLowerCase():''};
const rainOn=(d,c)=>{const w=store.get('wx',null);return w&&w[c]&&w[c].rain?w[c].rain[d]:null};
function dayInit(x={}){const n=nowJ(),inT=trip&&n.d>=trip.start&&n.d<=trip.end;D.d=x.d||(trip?(inT?(n.h>20&&!x.q&&n.d<trip.end?addD(n.d,1):n.d):n.d<trip.start?trip.start:n.d):n.d);D.out=null;D.ban=[];setDate(D.d);
 if(x.q){D.d=n.d;setDate(n.d);D.at=x.at||'';const s=spot(D.at);D.city=near2city(s.l);D.t0=Math.ceil(n.h*4)/4;D.t1=Math.min(D.t0+3,26);D.keep=false;D.out=build()}}
const near2city=l=>km(l,[35.68,139.75])<45?'tokyo':km(l,KMID)<60?'kyoto':'tokyo';
function setDate(d){const L=limitsOn(d),c=cityOn(d),n=nowJ();D.d=d;D.dawn=false;D.t00=0;D.city=L&&L.city||c||D.city||'tokyo';D.t0=L&&L.from||9;D.t1=L&&L.to||21;if(!L&&D.keep&&trip){const f=(trip.plan.find(x=>x.d===d)||{i:[]}).i.filter(i=>P[i.id]&&!BEEN[i.id]).map(i=>clockT(i.t)).find(x=>x!=null);if(f&&f<D.t0)D.t0=Math.max(6,Math.floor(f*2-1)/2)}if(d===n.d&&n.h>D.t0&&n.h<D.t1-1)D.t0=Math.ceil(n.h*2)/2;D.rain=(rainOn(d,D.city)??0)>=60;D.at=''}
function startL(){if(D.at&&P[D.at])return P[D.at].l;const s=D.at&&bases().find(b=>b.k===D.at);if(s)return s.l;const st=trip&&trip.stays.find(s=>s.l&&s.city.toLowerCase()===D.city);const L=limitsOn(D.d);return L&&L.l||(st&&st.l)||(D.city==='kyoto'?KMID:TST)}
const clockT=t=>{const m=/(\d+):(\d+)\s*(AM|PM)?/i.exec(t||'');if(!m)return null;let h=+m[1]+m[2]/60;if(/pm/i.test(m[3]||'')&&h<12)h+=12;if(!m[3]&&h<7)h+=12;return h};
const rnd=(i,seed)=>{let h=seed*7919;for(const c of i)h=(h*31+c.charCodeAt(0))%99991;return h/99991};
/* stops already promised: from the family plan, or kept from the last version when one stop is swapped */
function fixed(keepStops){if(keepStops)return keepStops.slice().sort((a,b)=>a.t-b.t);if(!D.keep||!trip)return[];const pl=trip.plan.find(x=>x.d===D.d);if(!pl)return[];const out=[];
 for(const i of pl.i){const p=P[i.id],t=clockT(i.t);if(!p||t==null||BEEN[i.id]||D.ban.includes(i.id)||!okFor(p,pref())||t<D.t0-.01||t+mins(p)/60>D.t1+.5)continue;const last=out[out.length-1];let m=mins(p);if(last&&t<last.t+.25)continue;if(last&&t<last.t+last.m/60)last.m=Math.max(25,Math.round((t-last.t)*60-trip2(P[last.id].l,p.l).t));out.push({id:i.id,t,m,plan:1})}return out}
function build(keepStops){const o=pref(),tp=taste(),sv=sets('saved'),ev=eventsOn(D.d),[gap,cap]=PACE[D.pace],F0=keepStops?fixed(keepStops):withShots(fixed()),used=new Set(F0.map(f=>f.id).filter(Boolean)),cnt={},out=[];let t=D.t0,l=startL(),lastK='',snack=F0.some(f=>SNACK.has(f.id)),guard=0;
 const other=new Set(Object.entries(store.get('myday',{})).filter(([d])=>d!==D.d&&d>=jst()).flatMap(([,x])=>x.st.map(s=>s.id))),later=new Set((trip&&D.keep?trip.plan:[]).filter(x=>x.d!==D.d&&x.d>=jst()).flatMap(x=>x.i.map(i=>i.id))),isMeal=f=>f.meal||MEAL.has(f.id)||(P[f.id]&&P[f.id].k==='eat'&&!SNACK.has(f.id)),lunchF=F0.some(f=>isMeal(f)&&f.t>=10.5&&f.t<15),dinF=F0.some(f=>isMeal(f)&&f.t>=17);
 let lunch=lunchF||D.t0>=13.75||D.t1<=12.5||D.t1-D.t0<2.6,dinner=dinF||D.t1<19||D.t0>=20.5;const L=F0.slice();const locOf=f=>f.id?P[f.id].l:f.l;
 const put=s=>{out.push(s);t=s.t+s.m/60+gap/60;l=locOf(s);if(s.id){const k=kindOf(P[s.id]);cnt[k]=(cnt[k]||0)+1;lastK=k;used.add(s.id)}};
 while(t<D.t1-.3&&guard++<60){const nx=L[0];if(nx){const go_=trip2(l,locOf(nx)).t/60;if(t+go_>=nx.t-.6){L.shift();put({...nx,t:Math.max(nx.t,Math.round((t-gap/60+go_)*12)/12)});continue}}
  const end=nx?nx.t:D.t1,tail=p=>nx?trip2(p,locOf(nx)).t/60:0;
  const meal=!lunch&&t>=11.4?'Lunch':!dinner&&t>=17.6?'Dinner':'';
  if(meal){const C=PLACES.filter(p=>MEAL.has(p.id)&&!used.has(p.id)&&!BEEN[p.id]&&!D.ban.includes(p.id)&&okFor(p,o)&&est(l,p.l)<=22&&!(hoursOn(p.id,D.d)||{b:1}).b).map(p=>[rateOf(p.id)*1.2+(sv.has(p.id)?1.2:0)-(other.has(p.id)?3:later.has(p.id)?1.5:0)-est(l,p.l)/9+rnd(p.id,D.seed)*1.4,p]).sort((a,b)=>b[0]-a[0]);let hit=null;for(const[,p]of C){const g=trip2(l,p.l).t/60,s=fits(p.id,D.d,t-gap/60+g,mins(p),.5);if(s!=null&&s+mins(p)/60+tail(p.l)<=end+.02&&g<.45){hit={id:p.id,t:s,m:mins(p),meal};break}}
   if(meal==='Lunch')lunch=true;else dinner=true;if(hit)put(hit);else{const m=meal==='Lunch'?55:80;if(t+m/60+tail(l)<=end+.02)put({meal,l,t,m,a:out.length?nameAt(out[out.length-1]):areaAt(l).n})}continue}
  if(out.filter(s=>s.id).length>=cap&&!nx)break;
  const lim=!lunch&&t<11.4?Math.min(end,13.6):!dinner&&t<17.6?Math.min(end,20):end;
  const C=[];for(const p of PLACES){if(used.has(p.id)||BEEN[p.id]||D.ban.includes(p.id)||!okFor(p,o))continue;const k=kindOf(p);if(MEAL.has(p.id))continue;if(k==='food'){if(!SNACK.has(p.id)||snack||t<10||t>18)continue}if(k==='night'&&t<17.2)continue;if(p.c==='trips'&&km(l,p.l)>20)continue;const h=hoursOn(p.id,D.d);if(!h||h.b)continue;const e=est(l,p.l);if(e>75)continue;const r=rateOf(p.id),like=D.like.includes(k)||(D.like.includes('gem')&&p.hg);
   if(D.rain&&WET.has(p.id)&&!ev.has(p.id))continue;
   C.push([r*1.45+(r===5?.7:0)+(sv.has(p.id)?1.3:0)+tp(k)+(D.like.length?like?1.9:-.9:0)+(ev.has(p.id)?2.4:0)+(p.hg?.25:0)-(other.has(p.id)?4:later.has(p.id)?2:0)-e/(D.pace==='easy'?7:10)-(nx?est(p.l,locOf(nx))/22:0)-(cnt[k]||0)*.75-(k===lastK?1:0)-(o.easy?(p.f-1)*.8:0)-(mins(p)>150?1.2:0)+rnd(p.id,D.seed)*1.7,p])}
  C.sort((a,b)=>b[0]-a[0]);let hit=null;for(const[,p]of C.slice(0,45)){const g=trip2(l,p.l).t/60,s=fits(p.id,D.d,t-gap/60+g+(out.length?gap/60:gap/60),mins(p));if(s==null||s+mins(p)/60+tail(p.l)>lim+.02)continue;hit={id:p.id,t:s,m:mins(p),ev:ev.has(p.id)?1:0};break}
  if(hit){if(SNACK.has(hit.id))snack=true;put(hit);continue}
  if(!lunch&&t>=10.6){t=11.4;continue}if(!dinner&&t>=16.8&&t<17.6){t=17.6;continue}if(nx){t=Math.max(t,nx.t-trip2(l,locOf(nx)).t/60-.5);continue}t+=.5}
 /* leave on time: round starts to 5 minutes, never earlier than you can get there */
 let pe=D.t0,pl=startL();for(const s of out){const q=trip2(pl,locOf(s));s.go=q;s.t=Math.max(s.t,Math.ceil((pe+q.t/60)*12-.02)/12);pe=s.t+s.m/60;pl=locOf(s)}
 return out.filter(s=>s.t+s.m/60<=D.t1+.8)}
const nameAt=s=>s.id?P[s.id].n:s.shot?areaAt(s.l).n:s.a;
const leg=(q,a,b)=>{if(!q||!q.t)return '';const u=store.get('maps','g')==='a'?`https://maps.apple.com/?saddr=${a.join(',')}&daddr=${b.l.join(',')}&dirflg=${q.walk?'w':'r'}`:`https://www.google.com/maps/dir/?api=1&origin=${a.join(',')}&destination=${encodeURIComponent(b.q)}&travelmode=${q.walk?'walking':'transit'}&hl=en`;return `<a class="lg" href="${esc(u)}" target="_blank" rel="noopener">${q.legs?q.legs.map(g=>`<i style="--lc:${g.col}">${esc(g.c)}</i>`).join(''):''}<span>${q.walk?`Walk ${q.walk} min`:q.legs?`${esc(q.legs.map(g=>g.n).join(', then '))}, ${far(q.t)}`:`Train or taxi, about ${far(q.t)}`}</span></a>`};
function timeline(st,from,d,edit){let l=from;return `<ol class="tl">${st.map((s,i)=>{const p=P[s.id],b={l:p?p.l:s.l,q:p?ename(p):s.a},g=leg(s.go,l,b);l=b.l;const dn=p&&BEEN[s.id];
 return `<li class="${p?'c-'+p.k:'c-eat'}${dn?' isdone':''}">${g}<div class="tb"><span class="nb">${i+1}</span><div><time>${hm(s.t)}</time> <span class="soft sm">${far(s.m)}</span>${p?`<button class="tn" ${go('place',{id:s.id})}>${esc(p.n)}</button>${rt(rateOf(s.id))}${dn?'<span class="dn">✓ Done</span>':''}<p class="sm soft">${esc(s.meal?s.meal+'. '+p.h:p.h)}</p>${s.ev?'<p class="sm"><b>Special today.</b></p>':''}${SHOTS.filter(x=>x.p===s.id&&!BEEN['ph_'+x.id]).map(x=>`<button class="link sm" ${go('shot',{id:x.id})}>Photo to get: ${esc(x.n)}</button>`).join('')}${(hoursOn(s.id,d)||{}).b?`<p class="sm"><b>Needs a booking.</b></p>`:(hoursOn(s.id,d)||{q:1}).q?'<p class="xs soft">Hours vary. Check before you go.</p>':''}`:s.shot?`<button class="tn" ${go('shot',{id:s.shot})}>Photo: ${esc(s.a)}</button>${rt(rateOf('ph_'+s.shot))}${BEEN['ph_'+s.shot]?'<span class="dn">✓ Got it</span>':''}<p class="sm soft">${esc(SHOTS.find(x=>x.id===s.shot).stand)}</p>`:`<b class="tn">${s.meal} near ${esc(s.a)}</b><p class="sm soft">Nothing of ours is close, so see what looks good.</p>`}
 <div class="ta">${p&&!dn?`<button class="link sm" data-been="${s.id}">✓ Done</button>`:''}${s.shot&&!p?`<button class="link sm" data-been="ph_${s.shot}">${BEEN['ph_'+s.shot]?'Undo':'✓ Got it'}</button>`:''}${p||s.shot?'':ext(near((s.meal==='Lunch'?'lunch':'dinner')+' near '+s.a),'Find a table','link sm')}${edit&&!dn?`<button class="link sm" data-swapd="${i}">Swap</button><button class="link sm" data-drop="${i}">Remove</button>`:''}</div></div></div></li>`}).join('')}</ol>`}
const myDay=(d,x)=>`${timeline(x.st,x.from,d,false)}<div class="acts"><button class="btn go" data-replan>Re-plan from here and now</button><button class="btn" ${go('day',{d})}>Change it</button></div>`;
const tOpts=(v,a,b)=>{let h='';for(let x=a;x<=b;x+=.5)h+=`<option value="${x}" ${Math.abs(x-v)<.26&&x<=v+.01?'selected':''}>${hm(x)}${x>=24?' (late)':''}</option>`;return h};
V('day',x=>{if(x.q||x.d||!D.d){dayInit(x);['q','d','at'].forEach(k=>delete S[k]);history.replaceState(S,'');const m=store.get('myday',{})[D.d];if(x.d&&m){D.out=m.st;D.city=m.city;D.t0=m.t0;D.t1=m.t1}}
 const o=pref(),r=rainOn(D.d,D.city),dates=trip&&jst()<=trip.end?Array.from({length:days(trip.start,trip.end)+1},(_,i)=>addD(trip.start,i)).filter(d=>d>=jst()):Array.from({length:10},(_,i)=>addD(jst(),i));if(!dates.includes(D.d))dates.unshift(D.d);const L=limitsOn(D.d),saved=store.get('myday',{})[D.d],st=D.out;
 return sub('Design my day','日',{c:'do'})+(st?`<div id="plan"><div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="margin-top:8px">${fmtD(D.d)}</h2><span class="sm soft">${st.filter(s=>s.id||s.shot).length} stops</span></div>${st.length?`${D.rain?'<p class="sm soft" style="margin-bottom:8px">Planned for rain: mostly indoors.</p>':''}${st.some(s=>s.id&&km(P[s.id].l,startL())<45)?'<div class="minib"><div class="mini dm"></div></div>':''}${timeline(st,startL(),D.d,true)}<div class="acts"><button class="btn go" data-use>${saved&&JSON.stringify(saved.st)===JSON.stringify(st)?'✓ This is our day':'Use this as our day'}</button><button class="btn" data-shuf>Shuffle</button></div><p class="sm soft">New picks leave out everything you've marked done and lean toward things you haven't tried. Times are estimates.</p>`:`<div class="card pad"><b>Nothing fits in that window</b><p class="sm soft">Give it more hours or switch off a filter.</p></div>`}</div><h2>Change the plan</h2>`:'<p class="lead">Pick a day. It plans around opening hours, travel time, meals and what you\'ve already done.</p>')
 +`<div class="card pad"><label class="f" for="dd">Day</label><select id="dd" data-ds="d">${dates.map(d=>`<option value="${d}" ${d===D.d?'selected':''}>${fmtD(d,{weekday:'short',month:'short',day:'numeric'})}${trip&&cityOn(d)?', '+(cityOn(d)==='kyoto'?'Kyoto':'Tokyo'):''}</option>`).join('')}</select>${L&&L.note?`<p class="sm soft" style="margin-top:6px">${esc(L.note)}</p>`:''}
 <div class="two"><div><label class="f" for="d0">From</label><select id="d0" data-ds="t0">${tOpts(D.t0,5,24)}</select></div><div><label class="f" for="d1">Until</label><select id="d1" data-ds="t1">${tOpts(D.t1,8,26)}</select></div></div>
 <label class="f">City</label><div class="seg">${[['tokyo','Tokyo'],['kyoto','Kyoto']].map(([k,n])=>`<button aria-pressed="${D.city===k}" data-dc="${k}">${n}</button>`).join('')}</div>
 <label class="f">Pace</label><div class="seg" style="margin:0">${[['easy','Easy'],['normal','Steady'],['packed','Packed']].map(([k,n])=>`<button aria-pressed="${D.pace===k}" data-dp="${k}">${n}</button>`).join('')}</div>
 <label class="f">In the mood for</label><div class="wrapc">${INTEREST.map(([k,n])=>`<button class="chip" aria-pressed="${D.like.includes(k)}" data-dl="${k}">${n}</button>`).join('')}</div></div>
 <div class="card" style="margin-top:12px">${sw('rain','Rainy day',r!=null?`Forecast: ${r}% chance of rain`:'Keeps it indoors',D.rain,'data-dt')}${sw('photo','One photo at the best light',`Sunset is ${hm(sun(D.d,D.city==='kyoto'?KMID:TST).set)}`,D.photo,'data-dt')}${sw('dawn','Up early for a sunrise photo',dawns()>=2&&!D.dawn?'You already have two early starts':`Sunrise is ${hm(sun(D.d,D.city==='kyoto'?KMID:TST).rise)}. Two at most, so nobody revolts.`,D.dawn,'data-dt')}${trip&&trip.plan.some(x=>x.d===D.d)?sw('keep','Keep our timed plans','Fills the gaps around the family plan',D.keep,'data-dt'):''}${sw('young','Someone under 20 is with us','Leaves out 20-and-over bars',o.young)}${sw('easy','Easy on the feet','Leaves out long hills and stairs',o.easy)}</div>
 <button class="btn go" style="width:100%;margin-top:14px" data-design>${st?'Design it again':'Design my day'}</button>`});
V.after.day=()=>{const e=$('.mini.dm');if(e&&D.out)dayMap(e,D.out)};
async function dayMap(el,st){minis.forEach(m=>m.remove());minis=[];try{await engine();const pts=st.filter(s=>s.id||s.shot).map(s=>({n:st.indexOf(s)+1,l:s.id?P[s.id].l:s.l,k:s.id?P[s.id].k:'shop'})).filter(p=>km(p.l,CITY[D.city].c.slice().reverse())<40);if(!pts.length)return el.parentNode.remove();await cityFile(D.city);if(!el.isConnected)return;
 const style=mapStyle(D.city,matchMedia('(prefers-color-scheme:dark)').matches),{_c,...s0}=style,s=startL(),m=new maplibregl.Map({container:el,style:s0,center:[pts[0].l[1],pts[0].l[0]],zoom:12,interactive:false,attributionControl:{compact:false}});minis.push(m);
 const bb=pts.reduce((b,p)=>b.extend([p.l[1],p.l[0]]),new maplibregl.LngLatBounds());m.fitBounds(bb,{padding:34,maxZoom:15,animate:false});
 m.once('load',()=>{m.addSource('day',{type:'geojson',data:{type:'Feature',properties:{},geometry:{type:'LineString',coordinates:pts.map(p=>[p.l[1],p.l[0]])}}});m.addLayer({id:'day',type:'line',source:'day',paint:{'line-color':css('--brand'),'line-width':3,'line-dasharray':[1.5,1.5]}});pts.forEach(p=>{const e=document.createElement('div');e.className='nb c-'+p.k;e.textContent=p.n;new maplibregl.Marker({element:e}).setLngLat([p.l[1],p.l[0]]).addTo(m)})})}catch(e){console.error(e);el.parentNode&&el.parentNode.remove()}}

/* ---------- the story here ---------- */
const areaAt=l=>AREAS.map(a=>[km(l,a.l)/a.r,a]).sort((x,y)=>x[0]-y[0])[0][1];
const dirTo=(a,b)=>['north','northeast','east','southeast','south','southwest','west','northwest'][Math.round((Math.atan2((b[1]-a[1])*Math.cos(a[0]*Math.PI/180),b[0]-a[0])*180/Math.PI+360)/45)%8];
const AR={at:'',wiki:null};
V('around',({id,a,at})=>{if(at){AR.at=at;delete S.at}const s=a?{k:'a',n:'',l:AREAS.find(x=>x.id===a).l}:spot(AR.at,id),A=a?AREAS.find(x=>x.id===a):areaAt(s.l),inside=km(s.l,A.l)<A.r*1.6,
 near_=[...SPOTS.map(x=>({n:x.n,j:x.j,l:x.l,y:x.y,s:x.s,q:x.q||x.n+', '+(x.l[1]>138?'Tokyo':'Kyoto')})),...PLACES.filter(p=>p.s).map(p=>({n:p.n,j:p.j,l:p.l,s:p.s,id:p.id,q:ename(p)}))].map(x=>({...x,k:km(s.l,x.l)})).sort((x,y)=>x.k-y.k),
 R_=near_.filter((x,i)=>x.k<Math.max(1.3,A.c==='trips'?2:0)).slice(0,9),ids=new Set(PLACES.filter(p=>km(s.l,p.l)<1.3).map(p=>p.id)),ST_=STORIES.filter(x=>x.see.some(i=>ids.has(i))).slice(0,3);
 const txt=`${A.n}. ${A.h} ${A.s.join(' ')}`;
 return sub('The story here','昔',{c:'night'})+(a||id?'':whereChips(s.k))+(inside?'':`<p class="sm soft" style="margin-bottom:10px">You're outside the neighborhoods we've written about. This is the closest one.</p>`)
 +`<article class="card pad areac"><span class="sm soft">${a?'Neighborhood':'You\'re in'}</span><h2>${esc(A.n)}</h2><p class="jp soft" lang="ja">${A.j}</p><p class="hook">${esc(A.h)}</p><div class="story">${A.s.map(x=>`<p>${esc(x)}</p>`).join('')}</div><button class="btn" data-read="${esc(txt)}">${ico.play}Read it to me</button></article>
 <h2>Look for</h2><div class="card pad"><ul class="tips" style="--c:var(--night)">${A.look.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
 ${R_.length?`<h2>Steps from ${a?'here':id?'there':'you'}</h2><div class="card">${R_.map((x,i)=>`<details class="sp"${i?'':' open'}><summary><span><b>${esc(x.n)}</b><span class="sm soft">${x.k<.06?'Right here':`${x.k<1?Math.max(1,Math.round(x.k*20))*50+' m':x.k.toFixed(1)+' km'} ${dirTo(s.l,x.l)}`}${x.y?', '+esc(x.y):''}</span></span></summary><div class="story"><p>${esc(x.s)}</p></div><div class="ta"><button class="link sm" data-read="${esc(x.n+'. '+x.s)}">Read aloud</button>${ext(gto(x.q,x.l,'walking'),'Walk there','link sm')}${x.id?`<button class="link sm" ${go('place',{id:x.id})}>About this place</button>`:''}</div></details>`).join('')}</div>`:''}
 ${ST_.length?`<h2>Longer stories</h2><div class="card">${ST_.map(storyLi).join('')}</div>`:''}
 <h2>More around here</h2><div id="wiki">${wiki(s.l)}</div>
 <h2>All neighborhoods</h2>${[['tokyo','Tokyo'],['kyoto','Kyoto'],['trips','Day trips']].map(([c,n])=>`<h3 style="margin:14px 0 8px">${n}</h3><div class="wrapc">${AREAS.filter(x=>x.c===c).map(x=>`<button class="chip" aria-pressed="${x===A}" ${go('around',{a:x.id})}>${esc(x.n)}</button>`).join('')}</div>`).join('')}`});
V.after.around=s=>{if(!s.id&&!s.a)autoLoc()};
const wiki=l=>{const w=AR.wiki;if(w&&km(w.l,l)<.25)return w.r.length?`<div class="card">${w.r.map(x=>`<details class="sp"><summary><span><b>${esc(x.t)}</b><span class="sm soft">${x.k<1?Math.round(x.k*100)*10+' m':x.k.toFixed(1)+' km'} ${dirTo(l,x.l)}</span></span></summary><div class="story"><p>${esc(x.x)}</p></div><div class="ta">${ext('https://en.wikipedia.org/?curid='+x.i,'Read on Wikipedia','link sm')}</div></details>`).join('')}</div><p class="xs soft" style="margin-top:8px">Text from Wikipedia, CC BY-SA 4.0.</p>`:'<p class="soft">Wikipedia has nothing in English right here.</p>';
 return `<button class="btn" style="width:100%" data-wiki="${l.map(x=>x.toFixed(3)).join()}">See what Wikipedia knows nearby</button><p class="xs soft" style="margin-top:8px">Needs a signal. Sends this spot, to about 100 meters, to Wikipedia.</p>`};
async function wikiLoad(b){const l=b.dataset.wiki.split(',').map(Number);b.disabled=true;b.textContent='Looking…';try{const u='https://en.wikipedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',origin:'*',generator:'geosearch',ggscoord:l.join('|'),ggsradius:900,ggslimit:14,prop:'extracts|coordinates',exintro:1,explaintext:1,exsentences:3,exlimit:14,colimit:14});
  const j=await(await fetch(u)).json();AR.wiki={l,r:Object.values(j.query?j.query.pages:{}).filter(p=>p.extract&&p.coordinates&&!/ Station$/.test(p.title)).map(p=>({i:p.pageid,t:p.title,x:p.extract,l:[p.coordinates[0].lat,p.coordinates[0].lon]})).map(x=>({...x,k:km(l,x.l)})).sort((a,b)=>a.k-b.k)};if(S.p==='around')render(true)}catch{b.disabled=false;b.textContent='Try again when you have a signal'}}
function read(t,b){if(!('speechSynthesis'in window))return toast('Speech is not available here');const s=speechSynthesis;if(s.speaking){s.cancel();if(read.b===t)return void(read.b='')}read.b=t;const q=t.match(/[^.!?]+[.!?]+\s*/g)||[t];q.forEach(x=>{const u=new SpeechSynthesisUtterance(x);u.lang='en-US';u.rate=.97;s.speak(u)});toast('Reading. Tap again to stop.')}

/* ---------- photos to get ---------- */
const SHC=[['tokyo','Tokyo'],['kyoto','Kyoto'],['trips','Day trips'],['any','Anywhere']];
/* sunrise and sunset in Japan time, worked out on the phone. Good to a minute or two. */
function sun(d,l){const R=Math.PI/180,n=Math.round((Date.parse(d)-Date.UTC(2000,0,1))/864e5),M=(357.5291+.98560028*(n-l[1]/360))%360,C=1.9148*Math.sin(M*R)+.02*Math.sin(2*M*R),L=(M+C+180+102.9372)%360,tr=n-l[1]/360+.0053*Math.sin(M*R)-.0069*Math.sin(2*L*R),dec=Math.asin(Math.sin(L*R)*Math.sin(23.44*R)),w=Math.acos((Math.sin(-.833*R)-Math.sin(l[0]*R)*Math.sin(dec))/(Math.cos(l[0]*R)*Math.cos(dec)))/R/360,h=x=>((x-n)*24+12+9+48)%24;return{rise:h(tr-w),set:h(tr+w)}}
const LIGHT={dawn:'Sunrise',morning:'Morning',day:'Daylight',late:'Last light',dusk:'Around sunset',night:'After dark',any:'Any time'};
function shotWin(s,d){const u=sun(d,s.l||TST);return{dawn:[u.rise-.3,u.rise+1.3],morning:[u.rise+.8,10],day:[8,u.set],late:[u.set-1.6,u.set-.15],dusk:[u.set-.35,u.set+.7],night:[u.set+.6,22.9]}[s.w]||null}
function lightNote(s){const n=nowJ(),w=shotWin(s,n.d);if(!w)return 'Any time';if(inJapan()&&n.h>=w[0]&&n.h<w[1])return `The light is right now, until ${hm(w[1])}`;return `${LIGHT[s.w]}, from about ${hm(w[0])}`}
const shotPics=s=>s.img.filter(i=>CREDITS[i]);
const shotRow=(s,x)=>`<button class="place c-shop${BEEN['ph_'+s.id]?' isdone':''}" ${go('shot',{id:s.id})}><span class="im">${img(shotPics(s)[0]||'-','写')}</span><span class="tx"><span class="tag"><i class="dot"></i>${SHC.find(c=>c[0]===s.c)[1]}</span><h3>${esc(s.n)}</h3>${rt(s.r)}${BEEN['ph_'+s.id]?'<span class="dn">✓ Got it</span>':''}<p>${x?x+'. ':''}${lightNote(s)}</p></span></button>`;
function shotsNear(l){const a=SHOTS.filter(s=>s.l&&!BEEN['ph_'+s.id]&&km(l,s.l)<1.6).sort((a,b)=>km(l,a.l)-km(l,b.l)).slice(0,4);return a.length?`<h2>Photos to get here</h2><div class="stack">${a.map(s=>shotRow(s,distNote(l,s.l).replace(/^./,c=>c.toUpperCase()))).join('')}</div>`:''}
function lightLine(){const n=nowJ(),inT=trip&&n.d>=trip.start&&n.d<=trip.end,u=sun(n.d,cityOn(n.d)==='kyoto'?KMID:TST),got=PH().filter(x=>BEEN[x.id]).length;return `<button class="card statl" ${go('photos')}><span class="pad"><b>Photos to get</b><span class="sub sm soft" style="display:block;margin-top:3px">${inT?(n.h<u.rise+1?`Sunrise ${hm(u.rise)}. `:n.h<u.set?`Sunset ${hm(u.set)}. Best light after ${hm(u.set-1)}. `:''):''}${got?`${got} of ${SHOTS.length} taken`:`${SHOTS.length} shots worth planning for`}</span></span></button>`}
let SF='all';
V('photos',()=>{const n=nowJ(),d=trip&&n.d<trip.start?trip.start:n.d,c=trip&&cityOn(d)==='kyoto'?KMID:TST,u=sun(d,c),now=inJapan()?SHOTS.filter(s=>{const w=shotWin(s,n.d);return s.l&&!BEEN['ph_'+s.id]&&w&&n.h>=w[0]-.5&&n.h<w[1]&&km(here,s.l)<9}).sort((a,b)=>km(here,a.l)-km(here,b.l)).slice(0,3):[],L=SHOTS.filter(s=>SF==='all'||s.c===SF);
 return sub('Photos to get','写',{c:'shop'})+`<p class="lead">${SHOTS.length} pictures worth planning for: where to stand, when to be there, and how to get all of you in it.</p>
 <div class="card pad sunc"><span class="sm soft">${fmtD(d)}, ${c===KMID?'Kyoto':'Tokyo'}</span><div class="sunr"><span><b>${hm(u.rise)}</b><span class="sm soft">Sunrise</span></span><span><b>${hm(u.set-1)}</b><span class="sm soft">Gold light starts</span></span><span><b>${hm(u.set)}</b><span class="sm soft">Sunset</span></span><span><b>${hm(u.set+.4)}</b><span class="sm soft">Blue light ends</span></span></div></div>
 ${now.length?`<h2>Good light now, or soon</h2><div class="stack">${now.map(s=>shotRow(s,distNote(here,s.l).replace(/^./,x=>x.toUpperCase()))).join('')}</div>`:''}
 <h2>The shots</h2><div class="chips">${[['all','All'],...SHC].map(([k,t])=>`<button class="chip" aria-pressed="${SF===k}" data-sf="${k}">${t}</button>`).join('')}</div><div class="stack">${L.map(s=>shotRow(s)).join('')}</div>
 <h2>Take better ones</h2><div class="card pad"><ul class="tips" style="--c:var(--shop)">${PHOTOTIPS.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>
 <h2>Ask for a photo</h2><div class="card">${PHOTOASK.map(phr).join('')}</div>
 <h2>Put it away here</h2><div class="card pad"><dl class="noph">${NOSHOOT.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl><p class="xs soft" style="margin-top:10px">Rules change. A sign on the spot beats anything written here.</p></div>`});
V('shot',({id})=>{const s=SHOTS.find(x=>x.id===id),pid='ph_'+id,pics=shotPics(s),f=(t,x)=>`<dt>${t}</dt><dd>${esc(x)}</dd>`;
 return `<div class="c-shop"><div class="hero">${slides(pics,'写')}<button class="back" data-back aria-label="Back">‹</button></div><p class="xs soft like">Photos show the scene. Yours will be better.</p>
 <div class="title"><span class="tag"><i class="dot"></i>${LIGHT[s.w]}, ${SHC.find(c=>c[0]===s.c)[1]}</span><h1>${esc(s.n)}</h1><p class="jp" lang="ja">${esc(s.j)}</p><p class="rate">${rt(s.r,1)}</p><p class="hook">${lightNote(s)}</p></div>
 <div class="acts"><button class="btn go${BEEN[pid]?' on':''}" data-been="${pid}" aria-pressed="${!!BEEN[pid]}">${BEEN[pid]?'✓ Got it':'We got this photo'}</button>${s.l?ext(gto(s.g||ename(P[s.p]),s.l),'Directions','btn go',ico.dir)+ext(`https://www.google.com/maps/search/?api=1&query=${s.l.join()}&hl=en`,'Exact spot','btn',ico.pin):''}${s.p?`<button class="btn" ${go('place',{id:s.p})}>About this place</button>`:''}</div>
 ${s.l&&CITY[s.c]?'<div class="minib"><div class="mini pm"></div></div>':''}
 <h2>How to get it</h2><div class="card pad"><dl class="noph">${f('Stand',s.stand)}${f('Frame',s.frame)}${f('iPhone',s.phone)}${f('Camera',s.cam)}${f('All of you',s.us)}</dl></div>
 <h2>Know the rules</h2><div class="card pad"><p>${esc(s.rule)}</p></div>
 ${s.wet?'<p class="sm soft" style="margin-top:14px">Still good in the rain. Maybe better.</p>':''}<h2>Ask for a photo</h2><div class="card">${phr(PHOTOASK[0])}</div></div>`});
V.after.shot=async({id})=>{const e=$('.mini.pm'),s=SHOTS.find(x=>x.id===id);minis.forEach(m=>m.remove());minis=[];if(!e)return;try{await engine();await cityFile(s.c);if(!e.isConnected)return;const{_c,...st}=mapStyle(s.c,matchMedia('(prefers-color-scheme:dark)').matches),m=new maplibregl.Map({container:e,style:st,center:[s.l[1],s.l[0]],zoom:15,interactive:false,attributionControl:{compact:false}});minis.push(m);const p=document.createElement('div');p.className='nb c-shop';p.textContent='★';new maplibregl.Marker({element:p}).setLngLat([s.l[1],s.l[0]]).addTo(m)}catch(x){console.error(x);e.parentNode.remove()}};
/* early starts already promised on other days */
const dawns=()=>Object.entries(store.get('myday',{})).filter(([d,x])=>d!==D.d&&x.st.some(s=>s.dawn)).length;
/* put one sunset or night shot, and a sunrise one if they're game, into the day's fixed stops */
function withShots(F){F=F.slice();const o=pref(),others=new Set(Object.entries(store.get('myday',{})).filter(([d])=>d!==D.d).flatMap(([,x])=>x.st.map(s=>s.shot)));
 const loc=f=>f.id?P[f.id].l:f.l,pick=ws=>{let best=null;for(const s of SHOTS){if(!s.l||s.c!==D.city||!ws.includes(s.w)||BEEN['ph_'+s.id]||D.ban.includes('ph_'+s.id)||(D.rain&&!s.wet))continue;const p=P[s.p]&&!BEEN[s.p]?P[s.p]:null;if(p&&(D.ban.includes(p.id)||!okFor(p,o)||F.some(f=>f.id===p.id)))continue;
   const w=shotWin(s,D.d),m=p?mins(p):25,t=s.w==='late'?w[1]-m/60:s.w==='dawn'?w[0]:Math.max(w[0],s.w==='night'?w[0]+.3:0);if(s.w!=='dawn'&&t<D.t0+.3||t+m/60>D.t1)continue;if(p){const h=hoursOn(p.id,D.d);if(!h||h.b||fits(p.id,D.d,t,m,0)==null)continue}
   if(!F.every(f=>f.t+f.m/60+trip2(loc(f),s.l).t/60<=t+.01||t+m/60+trip2(s.l,loc(f)).t/60<=f.t+.01))continue;
   const e=F.length?Math.min(...F.map(f=>est(loc(f),s.l))):est(startL(),s.l)/2,v=s.r*1.4+rnd('ph'+s.id,D.seed)*2.4-e/14-(others.has(s.id)?6:0);if(!best||v>best.v)best={v,f:{...(p?{id:p.id}:{l:s.l,a:s.n}),shot:s.id,t,m,...(s.w==='dawn'?{dawn:1}:{})}}}if(best){F.push(best.f);F.sort((a,b)=>a.t-b.t)}return best};
 if(D.dawn){const b=pick(['dawn']);if(b){D.t00=D.t00||D.t0;D.t0=Math.min(D.t0,Math.floor((b.f.t-trip2(startL(),loc(b.f)).t/60)*4)/4)}else toast('No sunrise photo fits that morning')}
 if(D.photo)pick(['late','dusk','night']);return F}

/* ---------- taps ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.at){const k=d.at;if(S.p==='near')NR.at=k;if(S.p==='dice')DC.at=k;if(S.p==='around')AR.at=k;return render(true)}
 if('find'in d){b.textContent='Finding you…';return locate().then(k=>{if(k&&!inJapan())toast('You\'re not in Japan yet, so pick a starting point');NR.at=DC.at=AR.at='';render(true)})}
 if(d.nk){NR.k=d.nk;return render(true)} if(d.no){NR.open=d.no==='1';return render(true)}
 if(d.dk){DC.k=d.dk;DC.last=[];DC.hit=null;return render(true)} if(d.dr){DC.r=d.dr;DC.hit=null;return render(true)} if(d.da){DC.any=d.da==='1';DC.hit=null;return render(true)}
 if(d.pf){setPref(d.pf,!pref()[d.pf]);DC.hit=null;return render(true)}
 if(d.sf){SF=d.sf;return render(true)}
 if(d.st){ST=d.st;return render(true)}
 if('roll'in d){const r=roll()||0;if(r){DC.last.push(r.f?r.f.id:r.p.id);if(DC.last.length>12)DC.last.shift()}DC.hit=r;const v=$('.die'),fin=()=>{render(0);b.isConnected};if(matchMedia('(prefers-reduced-motion:reduce)').matches||!v)return fin();b.disabled=true;v.classList.add('go');const f=Object.values(FACE);let n=0;const t=setInterval(()=>{$('span',v).textContent=f[n++%6];if(n>9){clearInterval(t);if(S.p==='dice')fin()}},80);return}
 if('design'in d){D.ban=[];D.seed=Math.floor(Math.random()*9999)+1;D.out=build();return render()}
 if('shuf'in d){D.seed=Math.floor(Math.random()*9999)+1;D.out=build();return render(true)}
 if(d.swapd||d.drop){const i=+(d.swapd||d.drop),s=D.out[i];if(s.id)D.ban.push(s.id);if(s.shot)D.ban.push('ph_'+s.shot);const rest=D.out.filter((_,j)=>j!==i);if(d.drop){let pl=startL();rest.forEach(r=>{const l=r.id?P[r.id].l:r.l;r.go=trip2(pl,l);pl=l});D.out=rest}else{D.seed++;const was=new Set(rest.map(r=>r.id)),n=build(rest.map(({go,...r})=>r));if(!n.some(r=>r.id&&!was.has(r.id)))toast('Nothing else fits in that gap');D.out=n}return render(true)}
 if('use'in d){const m=store.get('myday',{});m[D.d]={st:D.out,from:startL(),city:D.city,t0:D.t0,t1:D.t1};store.set('myday',m);toast(D.d===jst()?'Saved. It\'s on your Today page.':'Saved. It shows on Today when the day comes.');return render(true)}
 if('replan'in d){b.textContent='Planning…';return(async()=>{await locate(1);nav({p:'day'});const n=nowJ(),m=store.get('myday',{})[n.d];dayInit({d:n.d});if(m){D.city=m.city;D.t1=Math.max(m.t1,Math.min(n.h+2,26))}D.t0=Math.ceil(n.h*4)/4;if(inJapan())D.at='here';D.seed++;D.out=build();render()})()}
 if(d.dc){D.city=d.dc;D.at='';D.out=null;D.rain=(rainOn(D.d,D.city)??0)>=60;return render(true)} if(d.dp){D.pace=d.dp;return render(true)}
 if(d.dl){D.like=D.like.includes(d.dl)?D.like.filter(x=>x!==d.dl):[...D.like,d.dl];return render(true)} if(d.dt){if(d.dt==='dawn'){if(!D.dawn&&dawns()>=2)return toast('Two early starts is plenty');if(D.dawn&&D.t00)D.t0=D.t00}D[d.dt]=!D[d.dt];return render(true)}
 if(d.read)return read(d.read,b); if('wiki'in d)return wikiLoad(b)});
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.ds;if(!k)return;if(k==='d'){setDate(e.target.value);D.ban=[];D.out=null}else{D[k]=+e.target.value;if(D.t1<=D.t0)D.t1=Math.min(D.t0+2,26)}render(true)});
