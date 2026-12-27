{
const $=i=>document.getElementById(i),M=$('m'),D=document.documentElement,T=window.TOPICS,G=window.GAMES,SG=window.SONGS,K='mixtape-1';
let S={big:0,paper:'',done:{},quiz:{},heard:{},play:{},song:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const topicOf=n=>T.find(t=>t.songs.includes(n+1)),gameTopic=g=>T.find(t=>t.games.includes(g));

/* ---- cover pictures ---- */
const I='#17163b',W='#fffaf0',r=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`,p=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,c=(x,y,q,f,o='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`,ln=(d,s,w)=>p(d,'none',`stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
const ART={
1:['#ff8a1f',c(150,52,30,'#ffe14a')+p('M0 118Q60 96 200 122V200H0Z','#d4205f')+p('M0 146Q90 122 200 150V200H0Z','#2430d8')+p('M0 174Q100 156 200 176V200H0Z',I)+r(52,52,38,82,W)+r(76,52,14,82,'#e2d5bd')+p('M48 54V40h9v7h9v-7h10v7h9v-7h9v14Z',W)+p('M90 96L142 96 152 114V136H90Z',W)+p('M88 98L98 78H138L152 98Z',I)+p('M62 134v-16q9-12 18 0v16Z',I)+p('M66 82v-12q5-7 10 0v12Z',I)],
2:['#ffe14a',p('M0 200L84 96H116L200 200Z',I)+[186,164,146,132,121].map((y,i)=>r(100-(84-i*15),y,2*(84-i*15),7-i,'#ff8a1f')).join('')+ln('M44 200L92 100M156 200L108 100',W,5)+p('M58 134V58Q58 26 100 26T142 58V134Q100 146 58 134Z','#d4205f')+p('M70 78V60Q72 40 100 40T130 60V78Z','#bfe8ff')+r(97,40,6,38,'#d4205f')+c(74,112,9,W)+c(126,112,9,W)+r(88,104,24,16,I)],
3:['#19c2b2',p('M0 0H200L0 200Z','#0d5d8c')+p('M38 60L74 42 110 60 74 78Z',W)+p('M38 60V102L74 120V78Z','#bfe8ff')+p('M110 60V102L74 120V78Z','#7cc4ea')+p('M142 184Q86 164 110 112 120 132 132 130 124 84 160 66 154 98 178 116 192 160 142 184Z','#ff8a1f')+p('M144 184Q118 172 130 146 138 154 146 128 172 154 144 184Z','#ffe14a')],
4:['#8f9bb8',p('M0 200L200 0V200Z','#6d7896')+p('M100 24L160 44V100Q158 150 100 180 42 150 40 100V44Z',I)+p('M100 38L148 54V100Q146 140 100 165Z','#d4205f')+p('M100 38L52 54V100Q54 140 100 165Z','#ff4f8b')+p('M110 58L74 108H98L88 146 128 92H104Z','#ffe14a')],
5:['#d4205f',c(100,100,78,W)+p('M100 100V22A78 78 0 0 1 178 100Z','#ffe14a')+p('M100 100H178A78 78 0 0 1 22 100Z','#2430d8')+p('M100 100H22A78 78 0 0 1 100 22Z','#19c2b2')+c(100,100,34,I)+c(100,100,9,W)+ln('M100 100L142 42',I,8)],
6:['#2430d8',r(0,0,67,200,'#2430d8')+r(67,0,66,200,W)+r(133,0,67,200,'#d4205f')+c(100,108,56,'#ff9d5c')+p('M100 52A56 56 0 0 1 100 164Q126 108 100 52Z','#ff6a3d')+p('M100 56Q108 26 144 26 142 56 100 56Z','#1f8a4c')+ln('M100 56V36',I,6)],
7:['#b5e550',p('M0 200L200 70V200Z','#1f8a4c')+p('M40 88L132 44V150L40 112Z','#d4205f')+r(28,86,26,30,I,'rx="8"')+p('M60 118L74 160H94L82 126Z',I)+p('M132 40Q152 97 132 154Z',W)+ln('M160 74L182 60M166 98H192M160 122L182 136',I,9)],
8:['#ff6a3d',c(150,50,24,'#ffd9a8')+p('M0 150Q50 128 110 146T200 138V200H0Z','#a8321a')+r(50,98,92,26,W)+r(62,84,60,14,'#bfe8ff')+r(104,50,8,40,I)+r(92,40,34,18,I)+r(98,45,9,8,'#ffe14a')+[62,96,130].map(x=>c(x,142,16,I)+c(x,142,6,W)).join('')+ln('M50 104L30 90',I,6)+[20,34,48].map((x,i)=>r(x,18+i*14,14,14,['#ffe14a',W,'#d4205f'][i])).join('')],
9:['#8ec5ff',[2,4,6,8,2].map((n,i)=>Array.from({length:n},(_,j)=>r(100-n*11+j*22+2,28+i*30,18,22,i===4?'#d4205f':i%2?W:'#2430d8','rx="5"')).join('')).join('')],
art:['#ff9ecb',c(40,40,20,'#ffe14a')+p('M18 180V84Q42 66 70 84V180Z','#2430d8')+p('M70 180V52Q100 32 126 54V180Z','#ffe14a')+p('M126 180V92Q156 74 184 94V180Z','#19c2b2')+[[32,100],[48,136],[84,72],[100,104],[82,138],[140,108],[158,140]].map(a=>r(a[0],a[1],17,22,W,`rx="4" stroke="${I}" stroke-width="4"`)).join('')+c(98,38,16,'#1f8a4c')+c(154,78,13,'#1f8a4c')+r(0,178,200,22,I)],
music:['#4fd1ff',p('M46 46H154L122 118 134 178H66L78 118Z','#a8321a')+p('M46 46L78 118H122L154 46Z','#ff8a1f')+p('M100 34a54 15 0 1 0 .1 0Z',W,`stroke="${I}" stroke-width="6"`)+ln('M56 60L84 108 100 62 116 108 144 60',W,5)+r(76,112,48,12,I)+ln('M22 54L10 40M18 82H2M178 54L190 40M182 82H198',I,8)]};
const cover=k=>`<svg class="cv" viewBox="0 0 200 200" aria-hidden="true">${r(0,0,200,200,ART[k][0])}${ART[k][1]}</svg>`,tCover=t=>cover(t.songs.length?t.songs[t.songs.length>1&&t.id==='history'?0:0]:t.id);
const PLAY='<svg viewBox="0 0 24 24"><path d="M5 2v20l17-10z"/></svg>',PAUSE='<svg viewBox="0 0 24 24"><path d="M4 2h6v20H4zM14 2h6v20h-6z"/></svg>';

/* ---- player ---- */
const au=$('au');let cur=-1;
const playing=()=>cur>=0&&!au.paused;
function load(n){cur=(n+SG.length)%SG.length;S.song=cur;save();au.src=SG[cur].file;bar()}
function play(n){hush();if(n!=null&&n!==cur)load(n);if(cur<0)load(S.song);au.play().catch(()=>{});bar()}
const toggle=n=>cur===n&&playing()?au.pause():play(n);
function bar(){const n=cur<0?S.song:cur,s=SG[n];$('pc').innerHTML=cover(n+1);$('pt').innerHTML=`${esc(s.title)}<small>${topicOf(n).name}</small>`;$('pt').href='#song-'+(n+1);$('pp').innerHTML=playing()?PAUSE:PLAY;$('pp').setAttribute('aria-label',playing()?'Pause':'Play');
 M.querySelectorAll('[data-song]').forEach(b=>{const on=+b.dataset.song===cur&&playing();if(b.classList.contains('pp')){b.innerHTML=on?PAUSE:PLAY;b.setAttribute('aria-label',(on?'Pause ':'Play ')+SG[b.dataset.song].title);b.closest('li')?.classList.toggle('on',on)}else b.innerHTML=(on?PAUSE:PLAY).replace('<svg','<svg width="18" height="18" fill="currentColor" style="flex:none"')+`<span>${esc(on?'Pause':b.dataset.label)}</span>`})}
$('pp').onclick=()=>playing()?au.pause():play();$('next').onclick=()=>play((cur<0?S.song:cur)+1);$('prev').onclick=()=>play((cur<0?S.song:cur)-1+SG.length);
au.onplay=au.onpause=()=>{bar();if(playing())requestAnimationFrame(beat)};au.onended=()=>cur<SG.length-1?play(cur+1):bar();
let held=0;au.ontimeupdate=()=>{const d=au.duration||SG[cur].len;if(!held)$('seek').value=au.currentTime/d*1000;if(au.currentTime>d*.5&&!S.heard[cur+1]){S.heard[cur+1]=1;save()}};
$('seek').oninput=()=>held=1;$('seek').onchange=e=>{if(cur<0)load(S.song);const d=isFinite(au.duration)?au.duration:SG[cur].len;held=0;seekTo(e.target.value/1000*d)};
/* some servers can't jump inside a file, so then fetch the whole song and jump in that */
function seekTo(t){const n=cur;au.currentTime=t;setTimeout(async()=>{if(n!==cur||Math.abs(au.currentTime-t)<3)return;const on=playing();try{const u=URL.createObjectURL(await(await fetch(SG[n].file)).blob());if(n!==cur)return URL.revokeObjectURL(u);au.onloadedmetadata=()=>{au.onloadedmetadata=null;au.currentTime=t;if(on)au.play().catch(()=>{})};au.src=u}catch(x){}},400)}
const calm=matchMedia('(prefers-reduced-motion:reduce)'),eq=n=>`<div class="eq" aria-hidden="true">${Array.from({length:n},(_,i)=>`<i style="transform:scaleY(${(.25+.55*Math.abs(Math.sin(i*1.7)*Math.cos(i*.6))).toFixed(2)})"></i>`).join('')}</div>`;
function beat(){if(!playing()||calm.matches)return;const e=SG[cur].env,k=Math.floor(au.currentTime*10.005)*4;M.querySelectorAll('.eq').forEach(q=>{const b=q.children,n=b.length;for(let i=0;i<n;i++){const x=i/n*4,j=Math.min(3,x|0),v=+(e[k+j]||0)/9,h=.06+v*(.55+.4*Math.abs(Math.sin(i*2.3+k*.02)));const o=b[i]._h||.2;b[i]._h=o+(h-o)*.3;b[i].style.transform=`scaleY(${b[i]._h.toFixed(3)})`}});requestAnimationFrame(beat)}

/* only one sound at a time: a lesson video stops the song, reading aloud and any other video; a song stops the videos */
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO'){hush();au.pause()}document.querySelectorAll('video').forEach(v=>v!==e.target&&v.pause())},true);

/* ---- read aloud ---- */
let V=null,btn=null,frameSay=0,turn=0;const synth=window.speechSynthesis;
if(window.claude?.use)claude.use('tts').then(t=>V=t).catch(()=>{});
function hush(){turn++;try{V?.stop()}catch(e){}synth?.cancel();btn?.classList.remove('on');btn=null;if(frameSay){frameSay=0;tellFrame({t:'said'})}}
function speak(txt,lang,end){const me=++turn,fin=()=>{if(me===turn)end()};au.pause();document.querySelectorAll('video').forEach(v=>v.pause());txt=txt.replace(/Cæga/g,'Kagga').replace(/Domesday/g,'Doomsday');
 if(V)V.speak(txt,{rate:.88,language:lang}).then(fin,fin);else if(synth){const u=new SpeechSynthesisUtterance(txt);u.lang=lang==='fr'?'fr-FR':'en-GB';u.rate=.88;u.onend=u.onerror=fin;synth.speak(u)}else fin()}
const sayB=(t,l='en',n)=>`<button class="say" data-lang="${l}" data-say="${esc(t)}">${n||(l==='fr'?'Hear the French':'Read to me')}</button>`;

/* ---- music videos ---- */
const mvBox=n=>SG[n-1].mv?`<video controls playsinline preload="metadata" data-mv="${n}" aria-label="Music video: ${esc(SG[n-1].title)}" poster="${SG[n-1].mv.replace('.mp4','.jpg')}" src="${SG[n-1].mv}"></video>`:'';
M.addEventListener('timeupdate',e=>{const v=e.target,n=+v.dataset?.mv;if(n&&v.currentTime>v.duration*.5&&!S.heard[n]){S.heard[n]=1;save()}},true);
/* some servers can't jump inside a file, so then fetch the whole video and play that */
async function mvBlob(v,t,on){if(v._blob)return;v._blob=1;try{const u=URL.createObjectURL(await(await fetch(v.getAttribute('src'))).blob());if(!v.isConnected)return URL.revokeObjectURL(u);if(t==null){t=v.currentTime;on=!v.paused}v.onloadedmetadata=()=>{v.onloadedmetadata=null;v.currentTime=t;if(on)v.play().catch(()=>{})};v.src=u}catch(x){v._blob=0}}
M.addEventListener('error',e=>{if(e.target.tagName==='VIDEO')mvBlob(e.target,0,false)},true);
M.addEventListener('playing',e=>{const v=e.target;if(v.tagName==='VIDEO'&&!v._blob&&!(v.seekable.length&&v.seekable.end(0)>1))mvBlob(v,null,true)},true);

/* ---- pages ---- */
const parts=t=>[...t.songs.map(n=>!!S.heard[n]),...t.games.map(g=>!!S.done[g]),!!S.quiz[t.id]],pips=t=>{const a=parts(t),n=a.filter(Boolean).length;return `<div class="pips" role="img" aria-label="${n} of ${a.length} done">${a.map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>`};
const gameCard=g=>`<a class="game" href="#play-${g.replace(':','-')}" style="--g:${gameTopic(g).c}"><div><h3>${G[g][0]}</h3><span>${G[g][1]}</span></div><b>${S.done[g]?'Done ✓':'Play'}</b></a>`;
const songRow=n=>`<li>${cover(n)}<a href="#song-${n}"><b>${esc(SG[n-1].title)}</b><small>${topicOf(n-1).name}: ${topicOf(n-1).big.toLowerCase().replace('kingham','Kingham').replace('france','France').replace('mars','Mars')}</small></a><button class="pp" data-song="${n-1}"></button></li>`;
const nG=Object.keys(G).length;
const P={
home:()=>`<div class="hero"><div class="wrap"><div><h1>Term 3 mixtape</h1><p>Nine songs with music videos, ${T.reduce((n,t)=>n+(t.lessons?.length||0),0)} short lesson videos and ${nG} games about what you’ll learn from January.</p><div class="row"><button class="b ink" data-song="0" data-label="Play the songs"></button><button class="b" id="luck">Surprise me</button></div></div><div class="fan">${SG.map((_,i)=>cover(i+1)).join('')}</div></div>${eq(28)}</div>
<div class="wrap sec"><h2>Pick a subject</h2><div class="tiles">${T.map(t=>`<a class="tile" href="#${t.id}">${tCover(t)}<div><h3>${t.name}</h3><p>${t.big}</p>${pips(t)}</div></a>`).join('')}</div></div>
<div class="wrap" style="padding-bottom:32px"><details><summary>For grown-ups</summary><p>This covers nine subjects from the school’s Year 5 plan for Term 3, 5 January to 12 February. RE, PE and the fairy tale stories are not here. The plan names only unit numbers for maths and has no lesson link for citizenship, so angles and community are the most likely topics, not confirmed ones.</p><p>A cinquain here counts syllables. Some classes count words, so check which one the class uses.</p><p>Progress is saved in this browser only. The history facts come from the <a href="https://www.history.ac.uk/sites/default/files/1%20Kingham%20intro.pdf">Victoria County History</a> drafts. The science follows the <a href="https://www.gov.uk/government/publications/national-curriculum-in-england-science-programmes-of-study/national-curriculum-in-england-science-programmes-of-study">national curriculum</a>.</p></details></div>`,
songs:()=>`<div class="wrap sec"><h2>All nine songs</h2><p style="margin-bottom:14px">Tap a song’s name to watch its music video and see the words.</p><ol class="list">${SG.map((_,i)=>songRow(i+1)).join('')}</ol></div>`,
games:()=>`<div class="wrap sec"><h2>All the games</h2><div class="games">${T.flatMap(t=>t.games).map(gameCard).join('')}</div></div>`,
progress:()=>{const a=T.flatMap(parts),n=a.filter(Boolean).length;return `<div class="wrap sec"><h2>${n} of ${a.length} things done</h2><ol class="list">${T.map(t=>{const q=parts(t);return `<li>${tCover(t)}<a href="#${t.id}"><b>${t.name}</b>${pips(t)}</a><b>${q.filter(Boolean).length}/${q.length}</b></li>`}).join('')}</ol><p style="margin:16px 0">A song counts when you have heard half of it. A quiz counts when you finish it.</p><button class="b line" id="wipe">Start everything again</button></div>`},
song:n=>{const s=SG[n-1],t=topicOf(n-1);return `${s.mv?`<div class="wrap sec" style="padding-bottom:0"><h2>Music video</h2>${mvBox(n)}</div>`:''}<div class="wrap sec song"><div class="side">${cover(n)}<div class="vis">${eq(18)}</div><h1 style="font-size:1.7rem;margin:14px 0">${esc(s.title)}</h1><div class="row"><button class="b" data-song="${n-1}" data-label="Play"><span></span></button><a class="b line" href="#${t.id}">${t.name}</a></div></div><div class="paper ly">${s.lyrics.map(([h,l])=>`<h3>${esc(h)}</h3>${l.length?`<p>${l.map(esc).join('<br>')}</p>`:''}`).join('')}</div></div>`},
topic:t=>`<div class="top" style="background:${t.c}"><div class="wrap"><div><h1>${t.name}</h1><p>${t.big}</p><div class="row">${t.songs.map(n=>`<button class="b ink" data-song="${n-1}" data-label="Play ${esc(SG[n-1].title)}"><span></span></button>`).join('')||'<a class="b ink" href="#play-'+t.games[0].replace(':','-')+'">Play '+G[t.games[0]][0]+'</a>'}</div></div>${tCover(t)}</div></div>
<div class="paper">${t.lessons?.length?`<div class="wrap sec"><h2>Watch a short lesson</h2><div class="vids">${t.lessons.map(l=>`<figure><video controls playsinline preload="none" poster="videos/lessons/${l[0]}.jpg" src="videos/lessons/${l[0]}.mp4" aria-label="${esc(l[1])}"></video><figcaption><b>${esc(l[1])}</b> ${l[2]}</figcaption></figure>`).join('')}</div></div>`:''}${t.video?`<div class="wrap sec"><h2>Watch</h2><video controls preload="metadata" src="${t.video}"></video></div>`:''}${t.songs.some(n=>SG[n-1].mv)?`<div class="wrap sec"><h2>Music video${t.songs.length>1?'s':''}</h2><div class="mvs">${t.songs.map(n=>`<div>${mvBox(n)}<p><b>${esc(SG[n-1].title)}</b></p></div>`).join('')}</div></div>`:''}<div class="wrap sec"><h2>The big ideas</h2><div class="cards">${t.learn.map(l=>`<div class="card"><h3>${l[0]}</h3><p>${l[1]}</p><div class="row">${sayB(l[0]+'. '+l[1])}${l[2]?sayB(l[2],'fr'):''}</div></div>`).join('')}</div></div>
<div class="wrap sec" style="padding-top:0"><h2>Games</h2><div class="games">${t.games.map(gameCard).join('')}</div></div>
<div class="wrap sec" style="padding-top:0"><h2>Quick quiz</h2><div class="quiz" id="qz" aria-live="polite"></div></div></div>`,
game:g=>{const t=gameTopic(g),[a,b]=g.split(':');return `<div class="top" style="background:${t.c}"><div class="wrap" style="display:flex;flex-wrap:wrap;justify-content:space-between;padding-block:14px"><h2>${G[g][0]}</h2><a class="b ink" href="#${t.id}">Back to ${t.name}</a></div></div><div class="paper"><div class="wrap sec" style="padding-block:18px 36px">${a==='app'?'<div id="own"></div>':`<iframe id="fr" title="${G[g][0]}" allow="autoplay"></iframe>`}</div></div>`}};

/* ---- quiz ---- */
let q={};
function quiz(){const t=q.t,Z=t.quiz,n=q.n;if(n>=Z.length){S.quiz[t.id]=1;save();const m=`You got ${q.ok} of ${Z.length} first time.`;$('qz').innerHTML=`<h3>${m}</h3><p style="margin:.4rem 0 .9rem">${q.ok===Z.length?'Full marks!':'Look at the big ideas again, then try to beat it.'}</p><button class="b pink" data-q="again">Play again</button><a class="b ink" href="#home">Pick a subject</a>`;return}
 const z=Z[n],sh=(n*2+t.id.length)%3,o=[1,2,3].map(i=>z[(i-1+sh)%3+1]),ok=q.got;q.o=o;
 $('qz').innerHTML=`<p>Question ${n+1} of ${Z.length}</p><h3>${z[0]}</h3><div class="opts">${o.map((x,i)=>`<button data-o="${i}" class="${q.bad.includes(x)?'no':ok&&x===z[1]?'yes':''}" ${ok||q.bad.includes(x)?'disabled':''} style="color:${ok&&x===z[1]?'#fff':I}">${x}</button>`).join('')}</div>${ok?`<p style="margin-bottom:.8rem"><b>Yes!</b> ${z[4]}</p>${sayB('Yes! '+z[4])}<button class="b pink" data-q="next">Next</button>`:`${q.bad.length?'<p style="margin-bottom:.8rem"><b>Not that one.</b> Have another go.</p>':''}${sayB(z[0]+' '+o.join('. ')+'.')}`}`}
const startQuiz=t=>{q={t,n:0,ok:0,bad:[],got:0};quiz()};

/* ---- games made for this app ---- */
const win=g=>{S.done[g]=1;save()};
const own={
angles(el){const J=[['Make a right angle.',90,90,'A right angle is exactly 90°. It is a quarter turn.'],['Make any acute angle.',5,89,'Acute angles are less than 90°.'],['Make any obtuse angle.',91,179,'Obtuse angles are between 90° and 180°.'],['Make a straight line.',180,180,'A straight line is 180°. It is a half turn.'],['Make any reflex angle.',181,359,'Reflex angles are more than 180°.'],['Make 45°. It is half a right angle.',45,45,'45 + 45 = 90.'],['Make 270°. It is three quarter turns.',270,270,'90 + 90 + 90 = 270.'],['Make a full turn.',360,360,'All the way round is 360°.']];
 let n=0,a=30,msg='',ok=0;const kind=x=>x===0?'no turn':x<90?'acute':x===90?'right angle':x<180?'obtuse':x===180?'straight line':x<360?'reflex':'full turn';
 el.innerHTML=`<div class="g2"><svg viewBox="0 0 400 400" id="as" role="img" style="touch-action:none;cursor:grab"></svg><div class="box" id="am" aria-live="polite"></div></div>`;
 const pic=()=>{const t=-a*Math.PI/180,x=200+150*Math.cos(t),y=200+150*Math.sin(t),ax=200+60*Math.cos(t),ay=200+60*Math.sin(t);$('as').innerHTML=Array.from({length:36},(_,i)=>{const u=i*Math.PI/18,l=i%9?172:164;return ln(`M${200+180*Math.cos(u)} ${200+180*Math.sin(u)}L${200+l*Math.cos(u)} ${200+l*Math.sin(u)}`,i%9?'#9a98b8':I,i%9?3:6)}).join('')+(a===360?c(200,200,60,'#ffe14a'):p(`M200 200H260A60 60 0 ${a>180?1:0} 0 ${ax} ${ay}Z`,'#ffe14a'))+(a===90?ln('M200 164H236V200',I,4):'')+ln('M200 200H350',I,12)+ln(`M200 200L${x} ${y}`,'#d4205f',12)+c(x,y,20,'#d4205f',`stroke="${I}" stroke-width="5"`)+c(200,200,10,I);$('as').setAttribute('aria-label',`Angle of ${a} degrees`);if($('deg'))$('deg').textContent=`${a}° ${kind(a)}`;if($('ang'))$('ang').value=a};
 const box=()=>{if(n>=J.length){win('app:angles');$('am').innerHTML=`<h3>You hit all ${J.length} targets!</h3><p>Now find a right angle, an acute angle and an obtuse angle in the room you are in.</p><button class="b pink" id="ar">Play again</button>`;return}
  $('am').innerHTML=`<p>Target ${n+1} of ${J.length}</p><h3>${J[n][0]}</h3><p class="big" id="deg"></p><label for="ang">Drag the pink arm, or use this slider.</label><input type="range" id="ang" min="0" max="360" step="1"><div class="row" style="margin:6px 0 12px"><button class="b line" data-n="-1" aria-label="One degree less">− 1°</button><button class="b line" data-n="1" aria-label="One degree more">+ 1°</button></div>${msg?`<p><b>${msg}</b></p>`:''}${ok?'<button class="b pink" id="an">Next target</button>':'<button class="b pink" id="ac">Check</button>'}${sayB(msg||J[n][0])}`;pic()};
 const set=x=>{a=Math.max(0,Math.min(360,x));if(ok||msg){}pic()};
 el.oninput=e=>{if(e.target.id==='ang'&&!ok)set(+e.target.value)};
 const drag=e=>{const b=$('as').getBoundingClientRect(),d=Math.round(Math.atan2(b.top+b.height/2-e.clientY,e.clientX-b.left-b.width/2)*180/Math.PI);let v=(d+360)%360;[90,180,270].forEach(s=>{if(Math.abs(v-s)<3)v=s});if(v<4&&a>300)v=360;if(v>330&&a<30)v=0;if(a===360&&v<30&&v>=4)v=360;set(v)};
 $('as').onpointerdown=e=>{if(ok||n>=J.length)return;$('as').setPointerCapture(e.pointerId);drag(e);$('as').onpointermove=drag};$('as').onpointerup=$('as').onpointercancel=()=>$('as').onpointermove=null;
 el.onclick=e=>{const i=e.target.id,k=e.target.dataset.n;if(k&&!ok)set(a+ +k);else if(i==='ac'){hush();const[,lo,hi,w]=J[n];if(a>=lo&&a<=hi){ok=1;msg='Yes! '+w}else msg=lo===hi?`You made ${a}°. ${a<lo?'Turn it further.':'Turn it back a bit.'}`:`${a}° is ${/^[aeiou]/.test(kind(a))?'an':'a'} ${kind(a)}. Try again.`;box()}else if(i==='an'){hush();ok=0;msg='';n++;a=30;box();if(n>=J.length)pic()}else if(i==='ar'){n=0;a=30;box()}};box()},
missing(el){const J=[[180,[130]],[90,[60]],[180,[45]],[360,[180,90]],[90,[25]],[180,[70,40]],[360,[120,150]]];let n=0,bad=[],ok=0;const name={90:'right angle',180:'straight line',360:'full turn'};
 const draw=()=>{if(n>=J.length){win('app:missing');el.innerHTML=`<div class="box"><h3>You found every missing angle!</h3><p>Remember: right angle 90°, straight line 180°, full turn 360°.</p><button class="b pink" id="mr">Play again</button></div>`;return}
  const[t,k]=J[n],m=t-k.reduce((x,y)=>x+y,0),all=[...k,m],pt=(d,l)=>[200+l*Math.cos(-d*Math.PI/180),200+l*Math.sin(-d*Math.PI/180)];let at=0,s='';all.forEach((v,i)=>{const[x,y]=pt(at,110),[X,Y]=pt(at+v,110),[u,w]=pt(at+v/2,v<35?146:72);s+=p(`M200 200L${x} ${y}A110 110 0 ${v>180?1:0} 0 ${X} ${Y}Z`,['#19c2b2','#8ec5ff'][i]||'#ffe14a',`stroke="${I}" stroke-width="5" stroke-linejoin="round"`).replace(['#19c2b2','#8ec5ff'][i]||'#ffe14a',i===all.length-1?'#ffe14a':['#19c2b2','#8ec5ff'][i])+`<text x="${u}" y="${w+9}" text-anchor="middle" font-size="26" font-weight="800" fill="${I}">${i===all.length-1&&!ok?'?':v+'°'}</text>`;at+=v});
  const o=[m,m+10,Math.max(5,m-10),t===180?m+30:m+20].map((v,i,A)=>A.indexOf(v)===i?v:v+5);const os=o.map((v,i)=>o[(i+n)%4]);
  const Q=`The angles make a ${name[t]}. That is ${t} degrees. What is the missing angle?`,W2=`${k.join(' + ')} + ${m} = ${t}.`;
  el.innerHTML=`<div class="g2"><svg viewBox="${t===360?'60 60 280 280':'60 60 280 165'}" role="img" aria-label="Angles of ${k.join(' and ')} degrees and a missing one">${s}</svg><div class="box" aria-live="polite"><p>Puzzle ${n+1} of ${J.length}</p><h3>These make a ${name[t]}: ${t}°. What is the missing angle?</h3><div class="opts" style="grid-template-columns:1fr 1fr">${os.map(v=>`<button data-v="${v}" class="${bad.includes(v)?'no':ok&&v===m?'yes':''}" ${ok||bad.includes(v)?'disabled':''} style="color:${ok&&v===m?'#fff':I}">${v}°</button>`).join('')}</div>${ok?`<p><b>Yes!</b> ${W2}</p><button class="b pink" id="mn">Next</button>`:`${bad.length?`<p><b>Not quite.</b> Start with ${t} and take away ${k.join(' and ')}.</p>`:''}${sayB(Q)}`}</div></div>`};
 el.onclick=e=>{const v=e.target.dataset.v,i=e.target.id;if(v){hush();const[t,k]=J[n];if(+v===t-k.reduce((x,y)=>x+y,0))ok=1;else bad.push(+v);draw()}else if(i==='mn'){n++;ok=0;bad=[];draw()}else if(i==='mr'){n=0;draw()}};draw()},
rover(el){const C={'01':'Drive forward','10':'Turn left','11':'Turn right'},L=[['01','01','11','01'],['01','10','01','11','01'],['11','01','01','10','01','01']],ST=[[1,4,0],[2,4,0],[0,4,0]];
 let l=0,i=0,st=0,x,y,d,msg='',bad=0;const reset=()=>{[x,y,d]=ST[l];i=0;st=0;msg=''};reset();
 const goal=()=>{let[a,b,e]=ST[l];L[l].forEach(k=>{if(k==='01'){a+=[0,1,0,-1][e];b+=[-1,0,1,0][e]}else e=(e+(k==='10'?3:1))%4});return[a,b]};
 const draw=()=>{const[gx,gy]=goal(),end=i>=L[l].length,k=L[l][i],last=end&&l===L.length-1;if(last)win('app:rover');
  const t=end?(last?'The rover found every rock! That loop is how every computer works.':'You reached the rock! The computer went round the loop '+L[l].length+' times.'):msg||(st===0?'Get the next instruction from memory. Press Fetch.':st===1?`The code is ${k}. What does it mean?`:`It means ${C[k].toLowerCase()}. Press Execute to do it.`);
  el.innerHTML=`<div class="g2"><svg viewBox="0 0 500 500" role="img" aria-label="Mars seen from above. Rover at column ${x+1}, row ${y+1}.">${r(0,0,500,500,'#f0915f')}${Array.from({length:25},(_,n)=>r(n%5*100+3,(n/5|0)*100+3,94,94,n%2?'#e67f4c':'#f0a070','rx="10"')).join('')}${end?'':p(`M${gx*100+22} ${gy*100+78}L${gx*100+16} ${gy*100+48} ${gx*100+42} ${gy*100+22} ${gx*100+74} ${gy*100+30} ${gx*100+86} ${gy*100+66} ${gx*100+64} ${gy*100+82}Z`,'#8ec5ff',`stroke="${I}" stroke-width="5" stroke-linejoin="round"`)}<g transform="translate(${x*100+50} ${y*100+50}) rotate(${d*90})">${[-28,0,28].map(v=>r(-42,v-10,16,20,I,'rx="5"')+r(26,v-10,16,20,I,'rx="5"')).join('')}${r(-26,-34,52,68,W,`rx="8" stroke="${I}" stroke-width="5"`)}${p('M0-28L15-6H-15Z','#d4205f')}${r(-14,6,28,18,'#2430d8')}</g></svg>
  <div class="box" aria-live="polite"><p>Mission ${l+1} of ${L.length}</p><h3>Memory</h3><div class="mem">${L[l].map((v,n)=>`<span class="${n<i?'ok':n===i&&st?'at':''}">${n<i||(n===i&&st)?v:'??'}</span>`).join('')}</div>${end?'':`<div class="steps">${['Fetch','Decode','Execute'].map((v,n)=>`<button data-s="${n}" class="${n===st?'now':''}">${v}</button>`).join('')}</div>`}<p><b>${t}</b></p>${st===1&&!end?`<div class="opts">${Object.entries(C).map(([a,b])=>`<button data-m="${a}">${b}</button>`).join('')}</div><p>Code key: 01 forward, 10 left, 11 right.</p>`:''}${end?`<button class="b pink" id="rn">${last?'Play again':'Next mission'}</button>`:''}${sayB(t)}</div></div>`};
 el.onclick=e=>{const s=e.target.dataset.s,m=e.target.dataset.m,k=L[l][i];if(s!=null){hush();if(+s!==st)msg=`Not yet. First, ${['fetch','decode','execute'][st]}.`;else if(st===0){st=1;msg=''}else if(st===1)msg='Pick what the code means below.';else{if(k==='01'){x+=[0,1,0,-1][d];y+=[-1,0,1,0][d]}else d=(d+(k==='10'?3:1))%4;i++;st=0;msg=''}draw()}else if(m){hush();if(m===k){st=2;msg=''}else msg=`Look at the key. What does ${k} mean?`;draw()}else if(e.target.id==='rn'){hush();l=(l+1)%L.length;reset();draw()}};draw()},
ask(el){const A=['Local councillor','MP','Community group','Pressure group'],J=[['The swings in the park are broken.',0,'Councillors look after local places like parks.'],['You want to change a law for the whole country.',1,'MPs debate and vote on laws in Parliament.'],['Neighbours want to pick up litter together on Saturday.',2,'A community group is people helping their own area.'],['Thousands of people want cleaner rivers. They plan a big campaign.',3,'Pressure groups try to change what leaders do.'],['The bins on your street are never emptied on time.',0,'Bins are a job for the local council.'],['Older people in the village would love a lunch club.',2,'Community groups run clubs and look after people.'],['You want someone to ask a question for your area in Parliament.',1,'Your MP speaks for everyone in your area.']];let n=0,bad=[],ok=0;
 const draw=()=>{if(n>=J.length){win('app:ask');el.innerHTML=`<div class="box"><h3>You helped everyone!</h3><p>What is one thing you would change where you live? Who would you ask?</p><button class="b pink" id="kr">Play again</button></div>`;return}
  el.innerHTML=`<div class="box" style="max-width:760px" aria-live="polite"><p>Problem ${n+1} of ${J.length}. Who is the best one to ask?</p><h2 style="font-size:1.4rem">${J[n][0]}</h2><div class="opts" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))">${A.map((v,i)=>`<button data-a="${i}" class="${bad.includes(i)?'no':ok&&i===J[n][1]?'yes':''}" ${ok||bad.includes(i)?'disabled':''} style="color:${ok&&i===J[n][1]?'#fff':I}">${v}</button>`).join('')}</div>${ok?`<p><b>Yes!</b> ${J[n][2]}</p><button class="b pink" id="kn">Next</button>`:`${bad.length?'<p><b>There is a better one to ask.</b> Try again.</p>':''}${sayB(J[n][0]+' Who is the best one to ask? '+A.join(', or ')+'?')}`}</div>`};
 el.onclick=e=>{const a=e.target.dataset.a,i=e.target.id;if(a){hush();+a===J[n][1]?ok=1:bad.push(+a);draw()}else if(i==='kn'){n++;ok=0;bad=[];draw()}else if(i==='kr'){n=0;draw()}};draw()}};

/* ---- activities that live in their own files ---- */
const KEY={time:'kingham-tm-1',lab:'materials-lab-1',workshop:'term-3-workshop-1'};let file='';
function tellFrame(m){$('fr')?.contentWindow?.postMessage(m,'*')}
function openFrame(g){const[a,b]=g.split(':'),f=$('fr');file=a;f.name=JSON.stringify({...(S.play[a]||{}),big:S.big,tint:S.paper,view:b});f.src=`play/${a}.html#${b}`}
addEventListener('message',e=>{const d=e.data,f=$('fr');if(!f||e.source!==f.contentWindow||d?.app!=='mix')return;
 if(d.t==='size')f.style.height=Math.max(480,d.h+8)+'px';
 else if(d.t==='state'&&d.k===KEY[file]){S.play[file]=d.s;save()}
 else if(d.t==='done'&&d.k===KEY[file]){for(const k in d.d)if(d.d[k]&&G[file+':'+k])S.done[file+':'+k]=1;save()}
 else if(d.t==='go'){const g=file+':'+d.v;location.hash=G[g]?'play-'+g.replace(':','-'):gameTopic(file+':'+location.hash.split('-')[2])?.id||'home'}
 else if(d.t==='hush')au.pause();
 else if(d.t==='quiet'){frameSay=0;hush()}
 else if(d.t==='say'){hush();frameSay=1;speak(String(d.text).slice(0,2000),d.lang==='fr'?'fr':'en',()=>{frameSay=0;tellFrame({t:'said'})})}});

/* ---- moving about ---- */
let view='';
function route(){let h=location.hash.slice(1)||'home',t=T.find(x=>x.id===h),m;hush();M.querySelectorAll('video').forEach(v=>v.pause());view=h;
 if(t){M.innerHTML=P.topic(t);startQuiz(t)}
 else if((m=h.match(/^song-([1-9])$/)))M.innerHTML=P.song(+m[1]);
 else if((m=h.match(/^play-(\w+)-(\w+)$/))&&G[m[1]+':'+m[2]]){const g=m[1]+':'+m[2];M.innerHTML=P.game(g);m[1]==='app'?own[m[2]]($('own')):openFrame(g)}
 else{view=['home','songs','games','progress'].includes(h)?h:'home';M.innerHTML=P[view]()}
 document.querySelectorAll('.bar nav a').forEach(a=>{const k=a.hash.slice(1);a.setAttribute('aria-current',k===view||(k==='songs'&&/^song-/.test(view))||(k==='games'&&/^play-/.test(view)))});
 bar();scrollTo(0,0);if(playing())requestAnimationFrame(beat)}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const s=e.target.closest('.say');if(s){const was=btn===s;hush();if(!was){btn=s;s.classList.add('on');speak(s.dataset.say,s.dataset.lang,()=>{btn?.classList.remove('on');btn=null})}return}
 const a=e.target.closest('[data-song]');if(a)return toggle(+a.dataset.song);
 const o=e.target.closest('[data-o]');if(o&&$('qz')){hush();const z=q.t.quiz[q.n],x=q.o[o.dataset.o];if(x===z[1]){q.got=1;if(!q.bad.length)q.ok++}else q.bad.push(x);return quiz()}
 const k=e.target.dataset.q;if(k==='next'){hush();q.n++;q.bad=[];q.got=0;quiz()}else if(k==='again')startQuiz(q.t);
 if(e.target.id==='luck'){const g=Object.keys(G).filter(x=>!S.done[x]),l=g.length?g:Object.keys(G);location.hash='play-'+l[Math.random()*l.length|0].replace(':','-')}
 if(e.target.id==='wipe'){if(e.target.dataset.sure){S={...S,done:{},quiz:{},heard:{},play:{}};save();route()}else{e.target.dataset.sure=1;e.target.textContent='Tap again to clear all progress'}}});
function look(){D.toggleAttribute('data-big',!!S.big);$('big').setAttribute('aria-pressed',!!S.big);S.paper?D.dataset.paper=S.paper:delete D.dataset.paper}
const again=()=>{save();look();if($('fr'))route()};
$('big').onclick=()=>{S.big=S.big?0:1;again()};$('paper').onclick=()=>{const a=['','blue','pink','straw'];S.paper=a[(a.indexOf(S.paper)+1)%4];again()};
look();route();
}
