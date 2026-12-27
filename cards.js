/* Flash cards: turn them over, two right in a row and a card is done. Text is in carddata.js, pictures in cardpics.js.
   app.js calls CARDS.use(a function that gives the saved progress) once at the start, then CARDS.open(page element, view, tools) and CARDS.quiet() when another sound starts. */
window.CARDS=(()=>{
const NEED=2,DK=window.DECKS,PICS=window.PICS,WORDS=window.WORDS,ALL={id:'all',name:'All the cards',cards:DK.flatMap(d=>d.cards)};
document.head.insertAdjacentHTML('beforeend',`<style>
.fc h2 small,.fcq small,.fca small{display:block;font:400 1.05rem/1.45 Lexend,Verdana,sans-serif}
.stops{list-style:none;padding:0;margin:0}.stop{display:grid;grid-template-columns:64px minmax(0,1fr)}.stop>svg{width:64px;height:100%;display:block}
.stop a{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:6px 14px;align-items:center;text-decoration:none;background:var(--paper);color:var(--ink);border-radius:18px;margin:7px 0;padding:12px 16px 12px 12px}.stop a:hover{background:var(--sun)}
.stop .cv{border-radius:10px;grid-row:1/3}.stop b{font-size:1.1rem;line-height:1.25}.stop i{font-style:normal;font-size:.88rem;white-space:nowrap}.stop span{grid-column:2/-1;height:10px;border-radius:9px;background:#17163b26;overflow:hidden}.stop u{display:block;height:100%;background:var(--blue)}
.fcs{max-width:760px;display:flex;flex-direction:column;gap:12px;padding-block:8px 20px;min-height:calc(100dvh - 70px)}
.fct{display:flex;align-items:center;justify-content:space-between;gap:12px}.fct h1{font-size:1.05rem;text-align:right;line-height:1.2}.fct a{min-height:48px;display:flex;align-items:center;font-weight:600;white-space:nowrap}
#fc{cursor:pointer;flex:1;min-height:250px;max-height:430px;background:#fff;color:var(--ink);border-radius:22px;padding:20px 18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;box-shadow:0 8px 0 var(--ink)}
:root[data-paper] #fc{background:var(--paper)}
#fc.pic{max-height:none;justify-content:flex-start;padding:14px 12px}
.fcq{font-size:clamp(1.35rem,5vw,1.8rem);font-weight:600;line-height:1.35}.back .fcq{font-size:1rem;font-weight:400;line-height:1.4}
.fca{font-size:clamp(1.3rem,5vw,1.75rem);font-weight:800;line-height:1.3;border-top:4px solid var(--sun);padding-top:10px;width:100%}.fca.long{font-size:clamp(1.15rem,4.2vw,1.45rem)}
.fcf{margin:0;width:100%;max-width:520px}.fcf svg{display:block;width:100%;border-radius:14px}.fcf figcaption{padding-top:6px;min-height:1.9em}
.fcc{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}.fcc button{background:#17163b17;font-weight:600;padding:.4rem 1.1rem;border-radius:99px;font-size:.95rem}
.fcw{width:100%;max-width:520px;border:3px solid var(--ink);border-radius:18px;padding:8px 12px 10px;display:grid;justify-items:center;text-align:center}
.fcw .pt{display:flex;flex-wrap:wrap;justify-content:center;gap:0 .55em;font-size:clamp(1.35rem,6vw,1.9rem);font-weight:600;line-height:1.5;letter-spacing:.03em;transition:gap .3s}.fcw .pt.whole{gap:0}.fcw .pt.whole.sp{gap:0 .28em}
.fcw .pt span{padding:0 .1em;border-radius:8px;transition:transform .15s}.fcw .pt span.lit{background:var(--sun);transform:scale(1.16)}
.fcw small{font-size:.95rem}.fcw em{font-style:normal;font-weight:600;font-size:.95rem;display:flex;gap:.5em;align-items:center}.fcw em::before,#fcr::before{content:"";border-left:.7em solid;border-block:.45em solid transparent}.fcw.on em::before,#fcr.on::before{border:0;width:.75em;height:.75em;background:currentColor}
.turn{animation:fct .22s ease-out}@keyframes fct{from{transform:scaleX(.1)}}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}.fcs .go{min-height:62px;font-weight:800;font-size:1.1rem;text-align:center;border-radius:18px;background:var(--sun);color:var(--ink);text-decoration:none;display:grid;place-items:center;border:0;padding:.3rem}.fcs .go.no{background:#fff}
.fcm{display:flex;align-items:center;justify-content:center;gap:14px;min-height:48px}.fcm p{line-height:1.35}.fcm p:empty{display:none}#fcr{flex:none;display:inline-flex;gap:.6em;align-items:center;background:#fff;color:var(--ink);font-weight:600;padding:.4rem 1.1rem;border-radius:99px}#fcr.on{background:var(--sun)}
.fcs .two>.stk{color:#fff;text-decoration:none;text-align:center;font-weight:600;padding:4px}.stk div{height:40px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;margin-bottom:4px}.stk em{display:block;width:92px;height:5px;margin-top:1px;background:#fff;border-radius:1px}a.stk em{background:var(--sun)}a.stk span{text-decoration:underline;text-underline-offset:4px}
.mini{display:flex;flex-wrap:wrap;justify-content:center;gap:0 18px}.mini button{text-decoration:underline;text-underline-offset:4px;padding:8px}.mini button:disabled{opacity:.45}
.fcp li{grid-template-columns:minmax(0,1fr) auto;padding-left:16px}.fcp button{font-weight:600;background:#fff;color:var(--ink);padding:.4rem 1rem;white-space:nowrap}
:root[data-quietbar] #pl{display:none}:root[data-quietbar] body{padding-bottom:0}
.act{position:sticky;bottom:calc(112px + env(safe-area-inset-bottom,0px));z-index:2}:root[data-quietbar] .act{bottom:calc(10px + env(safe-area-inset-bottom,0px))}
@media(max-width:560px){.stop a{grid-template-columns:52px minmax(0,1fr)}.stop .cv{grid-row:1/4}.stop i,.stop span{grid-column:2}}
@media(min-width:900px){.fcs{max-width:1040px}#fc.pic{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);column-gap:26px;align-content:center;align-items:center;justify-items:center;padding:20px 24px}#fc.pic #fcqa{grid-column:1}#fc.pic .fcw{grid-column:1}#fc.pic .fcf{grid-column:2;grid-row:1/4;max-width:none}#fc.pic .fcc{grid-column:1}}
@media(prefers-reduced-motion:reduce){.turn{animation:none}}
</style>`);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const $=i=>document.getElementById(i);
let A,el,state,deck=null,queue=[],flip=false,last=null,shown=0,back='';
const C=()=>{const s=state();return s.cards||(s.cards={})},isDone=c=>(C()[c.id]||0)>=NEED,nDone=d=>d.cards.filter(isDone).length;
const lines=t=>t.split('\n').map(l=>/^\(/.test(l)?`<small>${A.esc(l.slice(1,-1))}</small>`:`<div>${A.esc(l)}</div>`).join('');

/* sound: reading aloud, words in parts, drums */
let run=0,ac=null;
function quiet(){run++;try{ac?.close()}catch(e){}ac=null;const r=$('fcr');if(r){r.classList.remove('on');r.textContent='Read to me'}const w=$('fcw');if(w){w.classList.remove('on');parts(-1)}const b=$('fcb');if(b)b.textContent='Hear the drums'}
const wait=ms=>new Promise(r=>setTimeout(r,ms)),tell=(t,l)=>new Promise(r=>A.speak(t,l,r));
const parts=(n,whole)=>{const p=$('fcw')?.querySelector('.pt');if(!p)return;p.classList.toggle('whole',!!whole);[...p.children].forEach((s,i)=>s.classList.toggle('lit',whole||i===n))};
async function read(){const c=queue[0];if(!c)return;if($('fcr').classList.contains('on')){A.hush();return}A.hush();const me=run;$('fcr').classList.add('on');$('fcr').textContent='Stop';
 for(const[l,t]of(flip?c.sa:c.sq)||[['en',(flip?c.a:c.q).replace(/[()]/g,'')]]){await tell(t,l);if(me!==run)return}quiet()}
async function word(){const w=WORDS[queue[0]?.w];if(!w)return;if($('fcw').classList.contains('on')){A.hush();return}A.hush();const me=run;$('fcw').classList.add('on');
 const all=async()=>{parts(-1,true);await tell(w.w,w.l)};await all();if(me!==run)return;parts(-1);await wait(350);
 for(let i=0;i<w.parts.length;i++){if(me!==run)return;parts(i);await tell(w.parts[i][1],w.l);if(me!==run)return;await wait(220)}
 if(me!==run)return;await wait(250);if(me!==run)return;await all();if(me===run)quiet()}
/* b = deep sound from the middle, s = higher sound from the edge, . = rest. Two rows play together. */
function drums(){const b=queue[0]?.beat;if(!b)return;const was=ac;A.hush();if(was)return;ac=new (window.AudioContext||webkitAudioContext)();const me=run,t0=ac.currentTime+.12,n=b[0].length,step=n===12?.16:.17,times=n===8?4:3;$('fcb').textContent='Stop';if(typeof pic==='string'&&/<animate/.test(pic)){go(true);setTimeout(()=>me===run&&$('fcs')?.firstChild.setCurrentTime(0),120)}
 for(let r=0;r<times;r++)b.forEach((row,ri)=>[...row].forEach((k,i)=>{if(k==='.')return;const t=t0+(r*n+i)*step,o=ac.createOscillator(),g=ac.createGain(),lo=k==='b';o.type=lo?'sine':'triangle';o.frequency.setValueAtTime(lo?150:430,t);o.frequency.exponentialRampToValueAtTime(lo?62:300,t+.09);g.gain.setValueAtTime(lo?.9:.45,t);g.gain.exponentialRampToValueAtTime(.001,t+(lo?.34:.13));o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.4)}));
 setTimeout(()=>{if(me===run)quiet()},(times*n*step+.5)*1000)}

/* pictures: a string, or a list of [picture, caption] shown in turn */
let tm=0,pic=null,at=0,on=false;
function frame(){$('fcs').innerHTML=`<svg viewBox="0 0 600 300">${Array.isArray(pic)?pic[at][0]:pic}</svg>`;$('fcap').textContent=Array.isArray(pic)?pic[at][1]:''}
function go(x){on=x;clearInterval(tm);const g=$('fcs').firstChild;if(Array.isArray(pic)){if(x)tm=setInterval(()=>{at=(at+1)%pic.length;frame()},3000)}else x?g.unpauseAnimations():g.pauseAnimations();$('fcplay').textContent=x?'Pause':'Play';$('fcstep').hidden=x||!Array.isArray(pic)}

function home(){document.documentElement.removeAttribute('data-quietbar');const n=nDone(ALL);
 el.innerHTML=`<div class="wrap sec fc" style="max-width:800px"><h1>Flash cards</h1><p style="margin:.7rem 0 1.2rem">Read the question and say your answer. Then turn the card over. Get a card right twice in a row and it moves to your done pile.</p><ol class="stops">${[ALL,...DK].map((d,i)=>{const k=d.cards.length,m=nDone(d),x=i%2?50:14,D=`M32 ${i?-2:25}C32 25 ${x} 28 ${x} 50S32 75 32 ${i===DK.length?60:102}`,v='fill="none" vector-effect="non-scaling-stroke"';
  return `<li class="stop"><svg viewBox="0 0 64 100" preserveAspectRatio="none" aria-hidden="true"><path d="${D}" ${v} stroke="#17163b" stroke-width="22" stroke-dasharray="5 9"/><path d="${D}" ${v} stroke="#fffaf0" stroke-width="13"/><path d="${D}" ${v} stroke="#2430d8" stroke-width="7"/></svg><a href="#cards-${d.id}">${A.cover(d.id==='railway'?'':d.t)}<b>${d.name}</b><i>${m===k?'All done ✓':`${m} of ${k} done`}</i><span><u style="width:${100*m/k}%"></u></span></a></li>`}).join('')}</ol>
 <div class="row" style="margin-top:20px"><a class="btn b line" href="#cards-done">See my done pile</a>${n?'<button class="b line" id="fcwipe">Put every card back</button>':''}</div></div>`}

function start(d){deck=d;last=null;flip=false;queue=shuffle(d.cards.filter(c=>!isDone(c)));document.documentElement.toggleAttribute('data-quietbar',!A.playing());draw('')}
function draw(msg){A.hush();quiet();clearInterval(tm);
 const c=queue[0],k=deck.cards.length,m=nDone(deck),w=flip&&c?WORDS[c.w]:null,p=flip&&c?PICS[c.id]:null,moves=p&&(Array.isArray(p)||/<animate/.test(p)),st=n=>'<em></em>'.repeat(Math.min(7,Math.ceil(n/(k>16?16:2))));
 el.innerHTML=`<div class="wrap fcs"><div class="fct"><a href="#cards">‹ All decks</a><h1>${deck.name}</h1></div>
 <div id="fc" class="turn ${flip?'back':''} ${p?'pic':''}"><div id="fcqa" aria-live="polite" style="width:100%;display:grid;gap:10px">${c?`<div class="fcq">${lines(c.q)}</div>${flip?`<div class="fca ${c.a.split('\n')[0].length>42?'long':''}">${lines(c.a)}</div>`:''}`:`<div class="fcq">All ${k} cards are in your done pile. Well done!</div>`}</div>
 ${w?`<button class="fcw" id="fcw" aria-label="Hear the word ${A.esc(w.w)} in parts"><span class="pt ${/ /.test(w.w)?'sp':''}" lang="${w.l}">${w.parts.map(x=>`<span>${x[0]}</span>`).join('')}</span>${w.hook?`<small>${w.hook}</small>`:''}<em>Hear it in parts, then say it</em></button>`:''}
 ${p?`<figure class="fcf"><div id="fcs" aria-hidden="true"></div><figcaption id="fcap" ${Array.isArray(p)?'':'hidden'}></figcaption></figure>`:''}
 ${moves||flip&&c?.beat?`<div class="fcc">${c.beat?'<button id="fcb">Hear the drums</button>':''}${moves?'<button id="fcplay">Pause</button><button id="fcstep" hidden>Next step</button>':''}</div>`:''}</div>
 ${c?`<div class="fcm"><p role="status">${msg}</p><button id="fcr">Read to me</button></div>`:''}
 ${!c?`<div class="two"><button class="go no" id="fcagain">Do these again</button><a class="go" href="#cards">Pick a deck</a></div>`:flip?`<div class="two act"><button class="go no" id="fcno">Try again</button><button class="go" id="fcyes">Got it</button></div>`:`<button class="go act" id="fcshow">Show answer</button>`}
 <div class="two"><div class="stk"><div>${st(k-m)}</div><span>Still learning: ${k-m}</span></div><a class="stk" href="#cards-done"><div>${st(m)}</div><span>Done pile: ${m}</span></a></div>
 <div class="mini">${c?'<button id="fcnow">Move to done now</button>':''}<button id="fcundo" ${last?'':'disabled'}>Undo</button></div></div>`;
 pic=p;at=0;if(p){frame();if(moves)go(!matchMedia('(prefers-reduced-motion:reduce)').matches)}}
function turn(){if(!queue[0])return;flip=!flip;shown=Date.now();draw(flip?'Did you get it right?':'');focusOn(flip?'fcyes':'fcshow')}
const focusOn=i=>$(i)?.focus({preventScroll:true});
function mark(k){const c=queue[0],s=C();if(!c||(k!=='now'&&(!flip||Date.now()-shown<300)))return;/* ignores an accidental double tap */
 last={q:[...queue],id:c.id,was:s[c.id]};queue.shift();flip=false;let m;
 if(k==='no'){s[c.id]=0;queue.splice(Math.min(3,queue.length),0,c);m='No problem. You will see that card again soon.'}
 else{s[c.id]=k==='now'?NEED:(s[c.id]||0)+1;if(isDone(c))m='Moved to your done pile.';else{queue.push(c);m='Good! One more time and it is done.'}}
 A.save();draw(m);focusOn(queue[0]?'fcshow':'fcagain');scrollTo(0,0)}
function pile(){document.documentElement.removeAttribute('data-quietbar');const ds=(back&&back!==ALL?[back]:DK).filter(nDone);
 el.innerHTML=`<div class="wrap sec fcp" style="max-width:800px"><p><a href="#cards${back?'-'+back.id:''}">‹ Back</a></p><h1 style="margin:.6rem 0">Done pile</h1><p>${ds.length?'Put a card back if you want to practise it again.':'There are no cards here yet. Get a card right twice in a row to move it here.'}</p>${ds.map(d=>`<h2 style="font-size:1.1rem;margin:24px 0 10px">${d.name}</h2><ol class="list">${d.cards.filter(isDone).map(c=>`<li><span>${A.esc(c.q)}</span><button data-put="${c.id}" aria-label="Put back: ${A.esc(c.q)}">Put back</button></li>`).join('')}</ol>`).join('')}</div>`}
const act={fcshow:turn,fcyes:()=>mark('yes'),fcno:()=>mark('no'),fcnow:()=>mark('now'),fcr:read,fcw:word,fcb:drums,fcplay:()=>go(!on),fcstep:()=>{at=(at+1)%pic.length;frame()},
 fcundo(){if(!last)return;queue=last.q;const s=C();last.was===undefined?delete s[last.id]:s[last.id]=last.was;last=null;flip=false;A.save();draw('Undone. Here is that card again.')},
 fcagain(){const s=C();deck.cards.forEach(c=>delete s[c.id]);A.save();start(deck)},
 fcwipe(){const b=$('fcwipe');if(b.dataset.sure){state().cards={};A.save();home()}else{b.dataset.sure=1;b.textContent='Tap again to put them all back'}}};
let view='';
function click(e){if(!view)return;const b=e.target.closest('button');if(b?.dataset.put){delete C()[b.dataset.put];A.save();return pile()}if(b)return act[b.id]?.();if(e.target.closest('#fc'))turn()}
addEventListener('keydown',e=>{if(view!=='deck'||e.repeat||!e.target.closest)return;const btn=e.target.closest('button,a,input');if(e.key===' '&&!btn){e.preventDefault();turn()}else if(e.target.type!=='range'&&e.key==='ArrowLeft')mark('no');else if(e.target.type!=='range'&&e.key==='ArrowRight')mark('yes')});
return{quiet,use:f=>{state=f},n:ALL.cards.length,of:t=>DK.filter(d=>d.t===t),nDone,
 close(){view='';clearInterval(tm);document.documentElement.removeAttribute('data-quietbar')},
 open(e,v,tools){if(!el)e.addEventListener('click',click);el=e;A=tools;const d=v==='all'?ALL:DK.find(x=>x.id===v);view=d?'deck':v==='done'?'pile':'list';if(d){back=d;start(d)}else if(v==='done')pile();else{back='';home()}}}})();
