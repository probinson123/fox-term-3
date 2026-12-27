/* Answer pictures for the flash cards, 600 by 300, drawn in the app's colours.
   A string is one picture (animate tags move it). A list is [picture, caption] steps, shown in turn. */
window.PICS=(()=>{
const I='#17163b',W='#fffaf0',Y='#ffe14a',P='#d4205f',K='#ff4f8b',B='#2430d8',T='#19c2b2',O='#ff8a1f',G='#1f8a4c',L='#b5e550',S='#8ec5ff',GY='#8f9bb8',BR='#a8602a',SK='#ffc48a';
const r=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`,p=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,c=(x,y,q,f,o='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`,e=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
const OL=`stroke="${I}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`,ln=(d,s=I,w=6,o='')=>p(d,'none',`stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}`);
const g=(x,y,s,q,rot=0)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})">${q}</g>`,bg=f=>r(0,0,600,300,f);
const tx=(t,x,y,z,f=I,o='')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="800" fill="${f}" text-anchor="middle" font-family="Lexend,Verdana,sans-serif" ${o}>${t}</text>`;
const an=(a,v,d,o='')=>`<animate attributeName="${a}" values="${v}" dur="${d}s" repeatCount="indefinite" ${o}/>`,mv=(v,d,q,o='')=>`<g>${q}<animateTransform attributeName="transform" type="translate" values="${v}" dur="${d}s" repeatCount="indefinite" ${o}/></g>`,spin=(x,y,d,q)=>`<g>${q}<animateTransform attributeName="transform" type="rotate" values="0 ${x} ${y};360 ${x} ${y}" dur="${d}s" repeatCount="indefinite"/></g>`;
const land=(sky=S,gr=L)=>bg(sky)+p('M0 190Q150 150 320 185T600 170V300H0Z',gr);
/* things, drawn round 0,0 with their feet at y=0 */
const house=(f=W,rf=P)=>r(-45,-60,90,60,f,OL)+p('M-56-58L0-104 56-58Z',rf,OL)+r(-13,-36,26,36,I)+r(-36,-48,16,16,S)+r(20,-48,16,16,S);
const man=(f=P,h=SK)=>p('M-24 0V-46Q-24-66 0-66T24-46V0Z',f,OL)+c(0,-84,19,h,OL);
const tree=(f=G)=>r(-7,-40,14,40,BR)+c(0,-66,32,f,OL);
const churn=p('M-16 0V-40Q-16-50-9-54V-62H9V-54Q16-50 16-40V0Z','#dfe6f0',OL)+ln('M-16-14H16',I,4);
const loco=`<g transform="scale(-1 1)">`+r(-70,-64,90,38,P,OL)+r(16,-92,46,66,P,OL)+r(26,-82,26,22,S,OL)+r(-58,-90,16,28,I)+[-50,-14,36].map(x=>c(x,-14,14,I)+c(x,-14,5,W)).join('')+'</g>',wag=q=>r(-50,-38,100,14,BR,OL)+c(-28,-12,12,I)+c(28,-12,12,I)+q;
const rails=y=>Array.from({length:21},(_,i)=>r(i*30,y+4,16,8,BR)).join('')+r(0,y,600,6,I);
const flame=(s=1)=>g(0,0,s,p('M0 0C-40 0-46-34-22-58-18-44-10-42-6-46-12-76 4-92 16-100 14-76 44-56 40-26 38-8 22 0 0 0Z',O,OL)+p('M2-6C-16-8-16-26 0-42 8-34 22-24 18-12 15-6 10-5 2-6Z',Y));
const beaker=(w,q='')=>p('M-58-120V-10Q-58 0-48 0H48Q58 0 58-10V-120','#ffffff90')+p('M-54-84H54V-10Q54-3 47-3H-47Q-54-3-54-10Z',w)+q+ln('M-62-120H-58V-10Q-58 0-48 0H48Q58 0 58-10V-120H62',I,6);
const doc=(w,h,q='')=>r(-w/2,-h,w,h,W,OL)+q,wr=(x,y,w,n,s=I)=>Array.from({length:n},(_,i)=>ln(`M${x} ${y+i*16}H${x+w-(i%2)*14}`,s,4)).join('');
const sign=(t,z=40,w=440)=>r(-w/2+30,-60,14,140,I)+r(w/2-44,-60,14,140,I)+r(-w/2,-110,w,96,B,`rx="10" stroke="${W}" stroke-width="8"`)+tx(t,0,-47,z,W);
const cake=e(0,-6,62,12,W,OL)+p('M-46-8V-50H46V-8Z',K,OL)+p('M-48-50Q0-70 48-50V-36Q36-26 24-36 12-24 0-36-12-24-24-36-36-26-48-36Z',W,OL)+c(0,-66,9,P,OL);
const apple=p('M0-66C-20-84-56-72-52-34-50-6-26 4 0-4 26 4 50-6 52-34 56-72 20-84 0-66Z',P,OL)+ln('M0-66Q0-84 10-92',I,6)+p('M8-80Q26-98 42-84 28-68 8-80Z',G,OL);
const euro=(n,w=90)=>r(-w/2,-50,w,50,L,`rx="6" ${OL}`)+tx(n+' €',0,-14,28);
const planet=(q,f)=>c(0,0,q,f,OL)+c(-q*.35,-q*.25,q*.2,'#00000022')+c(q*.3,q*.3,q*.26,'#00000022');
const rover=r(-46,-52,84,28,W,OL)+r(-36,-68,56,14,S,OL)+r(18,-84,7,34,I)+r(8,-100,30,18,I)+c(30,-91,5,Y)+[-34,-2,30].map(x=>c(x,-12,13,I)+c(x,-12,5,W)).join('');
const drum=(hit='')=>p('M-62-150L-26-66-44 0H44L26-66 62-150Z',O,OL)+ln('M-54-132L-22-70-10-132 4-70 18-132 28-74 54-132',W,5)+e(0,-150,64,20,W,OL)+hit;
const hand=(f=SK)=>p('M-16 34V6L-30-10Q-34-22-22-20L-12-10V-40Q-7-48-2-40V-14-46Q4-54 9-46V-14L10-40Q16-48 21-40V-10L22-28Q28-34 32-26V10Q30 24 22 34Z',f,OL);
const box=(t,x,f,on,ic)=>`<g opacity="${on?1:.35}">${r(x-82,70,164,150,f,`rx="22" ${OL}`)}${ic}${tx(t,x,204,27)}</g>`;
const icF=x=>g(x,150,1,r(-26,-54,52,34,W,OL)+ln('M0-10V12M-12 0L0 12 12 0',I,7)),icD=x=>tx('?',x-22,142,54,W)+ln(`M${x+4} 124H${x+30}M${x+22} 114L${x+32} 124 ${x+22} 134`,I,6),icE=x=>g(x,152,.75,rover);
const cyc=n=>bg(B)+box('fetch',110,Y,n<0||n===0,icF(110))+box('decode',300,K,n<0||n===1,icD(300))+box('execute',490,T,n<0||n===2,icE(490))+ln('M196 145H212M204 137L213 145 204 153M386 145H402M394 137L403 145 394 153',W,6)+ln('M490 236Q300 292 112 238M130 230L110 237 124 254',W,6);
const ice=(x,y,z=1)=>g(x,y,z,p('M-60-40L0-70 60-40V36L0 68-60 36Z','#e8f6ff',OL)+ln('M-60-40L0-10 60-40M0-10V68',I,5)+ln('M-42-8V14M20 14V34',S,8));
/* angles */
const ang=(a,col=Y,extra='',b=S)=>{const t=-a*Math.PI/180,x=300,y=a>180?150:200,R=120,k=52,px=x+R*Math.cos(t),py=y+R*Math.sin(t),ax=x+k*Math.cos(t),ay=y+k*Math.sin(t);return bg(b)+(a===360?c(x,y,k,col,OL):a===90?p(`M${x} ${y}h44v-44h-44Z`,col,OL):p(`M${x} ${y}H${x+k}A${k} ${k} 0 ${a>180?1:0} 0 ${ax} ${ay}Z`,col,OL))+ln(`M${x} ${y}H${x+R}`,I,12)+(a===360?'':ln(`M${x} ${y}L${px} ${py}`,P,12))+c(x,y,10,I)+extra};
const sweep=(from,to,label)=>{const x=300,y=150;return bg(S)+c(x,y,120,'#ffffff70')+ln(`M${x} ${y}H${x+120}`,I,12)+`<g>${ln(`M${x} ${y}H${x+120}`,P,12)+c(x+120,y,13,P,OL)}<animateTransform attributeName="transform" type="rotate" values="${-from} ${x} ${y};${-to} ${x} ${y};${-to} ${x} ${y}" keyTimes="0;.7;1" dur="3.5s" repeatCount="indefinite"/></g>`+c(x,y,10,I)+(label||'')};
/* poems: one circle for each beat */
const beats=(hi=-1)=>bg('#c9e3ff')+[2,4,6,8,2].map((n,i)=>Array.from({length:n},(_,j)=>r(300-n*25+j*50+4,16+i*55,42,44,hi<0||hi===i?[P,B,P,B,P][i]:'#17163b30','rx="10"')).join('')).join('');
const claps=(a,col)=>bg(col)+a.map((t,i)=>{const w=t.length*30+50,X=300-(a.length-1)*95+i*190;return r(X-86,150,172,84,W,`rx="16" ${OL}`)+tx(t,X,206,38)+g(X,96,.9,hand()+`<animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 0;0 24;0 0;0 0" keyTimes="0;${(.15+i*.2).toFixed(2)};${(.22+i*.2).toFixed(2)};${(.32+i*.2).toFixed(2)};1" dur="2.4s" repeatCount="indefinite"/>`)}).join('');
/* French numbers: things to count, in tens */
const tens=(n,col,x=0)=>{const R=Math.ceil(n/10),h=Math.min(44,250/R),w=h;return bg(col)+Array.from({length:n},(_,i)=>c(300-w*4.5+(i%10)*w,150-(R-1)*h/2+(i/10|0)*h,w*.38,(i/10|0)%2?P:B)).join('')};
const pix=(cells,n,s,x,y)=>cells.map((f,i)=>r(x+(i%n)*s,y+(i/n|0)*s,s,s,f,`stroke="${W}" stroke-width="2"`)).join('');
const light=(cols)=>{const at={r:[256,112,'#ff0000'],g:[344,112,'#00ff00'],b:[300,186,'#0000ff']};return bg('#0b0a22')+`<g style="isolation:isolate">${cols.map(k=>c(at[k][0],at[k][1],84,at[k][2],'style="mix-blend-mode:screen"')).join('')}</g>`};
const crowd=(n,y=250,cols=[P,B,T,O,G,K])=>Array.from({length:n},(_,i)=>g(300-(n-1)*46+i*92,y+(i%2)*14,.95,man(cols[i%6],[SK,'#8a5a3a','#d99a6c','#5b3a26'][i%4]))).join('');
/* rhythm grids: filled squares are hits, and a line sweeps across */
const grid=(rows,cols,bgc)=>{const n=rows[0].length,s=480/n,h=Math.min(s-8,70);return bg(bgc)+rows.map((q,i)=>[...q].map((k,j)=>r(60+j*s+3,(rows.length>1?70:115)+i*90,s-6,h,k==='.'?'#ffffff80':cols[i],`rx="9" ${k==='.'?'':OL}`)).join('')).join('')+mv('0 0;480 0',n*(n===12?.16:.17),ln('M62 40V260',I,7))};
const tl=(yr,q)=>land()+g(300,158,1.05,q)+r(60,214,480,14,I,'rx="7"')+c(300,221,18,Y,OL)+tx(yr,300,284,46);
const field=(q)=>bg(S)+p('M40 270L130 90H470L560 270Z',L,OL)+q;
/* maths, Units 5 and 6 */
const pv=(h,d,hi=[],f=S)=>{const n=d.length,w=Math.min(90,560/n),x0=300-n*w/2;return bg(f)+d.map((k,i)=>k==='.'?tx('.',x0+i*w+w/2,195,64):r(x0+i*w+4,110,w-8,110,hi.includes(i)?Y:W,`rx="10" ${OL}`)+tx(k,x0+i*w+w/2,186,56)+tx(h[i],x0+i*w+w/2,90,24)).join('')};
const HT=['100k','10k','1k','100','10','1'],nline=(f,a,b,n,lab,pts)=>{const X=v=>50+500*(v-a)/(b-a);return bg(f)+ln('M50 190H550',I,8)+Array.from({length:n+1},(_,i)=>ln(`M${50+i*500/n} 176V204`,I,5)).join('')+lab.map(l=>tx(l[1],X(l[0]),246,28)).join('')+pts.map(q=>c(X(q[0]),190,13,P)+tx(q[1],X(q[0]),152,32,P)).join('')};
const fb=(y,k,n,f,l)=>Array.from({length:n},(_,i)=>r(130+i*420/n,y,420/n,56,i<k?f:W,OL)).join('')+frt(l||[k,n],70,y+28),frt=(q,x,y,z=30)=>tx(q[0],x,y-6,z)+ln(`M${x-z*.8} ${y+2}H${x+z*.8}`,I,4)+tx(q[1],x,y+z,z);
const col=(rows,f,note='')=>bg(f)+r(170,20,260,260,W,`rx="14" ${OL}`)+rows.map((q,i)=>[...q].map((k,j,A)=>tx(k,400-(A.length-1-j)*40,86+i*62,46,i===2?B:I)).join('')).join('')+ln('M190 164H410',I,5)+note;
const bus=(q,f=L)=>bg(f)+ln('M200 220V110H480',I,9)+tx('3',160,196,66,P)+['4','3','2'].map((k,i)=>tx(k,260+i*80,196,66)).join('')+q;
const rul=(q,f=S)=>bg(f)+r(20,150,560,110,Y,OL)+Array.from({length:14},(_,i)=>ln(`M${40+i*40} 152v22`,I,4)+(i%5?'':tx(i,40+i*40,204,26))).join('')+tx('cm',500,206,24)+q;
return{
'kingham-1':land()+g(300,240,1.8,house())+g(130,250,1.1,tree())+g(470,250,1.1,tree()),
'kingham-2':land()+g(150,235,1.1,house(BR,Y))+g(300,250,1.35,man(B))+g(400,256,1,man(P))+g(470,250,.9,man(G))+g(530,256,.8,man(O)),
'kingham-3':bg(O)+g(300,262,1.25,p('M0-150Q-60-176-150-160V-14Q-60-30 0-4 60-30 150-14V-160Q60-176 0-150Z',W,OL)+ln('M0-150V-4',I,5)+wr(-124,-126,90,6)+g(74,-62,.8,house(W,P))+wr(40,-42,80,1)),
'kingham-4':land()+Array.from({length:33},(_,i)=>g(48+(i%11)*50,128+(i/11|0)*62,.42,house(i%3?W:Y,i%2?P:B))).join(''),
'kingham-5':bg(S)+p('M0 190Q150 170 320 190T600 180V300H0Z',L)+p('M0 236H600V300H0Z',B)+g(230,236,1.9,house(W,O))+spin(400,204,6,c(400,204,62,'none',`stroke="${BR}" stroke-width="12"`)+[0,45,90,135].map(a=>`<g transform="rotate(${a} 400 204)">${r(394,134,12,140,BR)}</g>`).join('')+c(400,204,12,I)),
'kingham-6':[[field(ln('M220 90L190 270M300 90V270M380 90L410 270','#7fae2c',5)+[[170,230,P],[240,200,B],[330,240,O],[420,205,G],[300,170,K]].map(a=>g(a[0],a[1],.62,man(a[2]))).join('')),'Before: everyone shares one big field'],[field(ln('M250 90L225 270M370 90L395 270M82 186H518',G,16)+[[160,170,P],[310,170,B],[440,170,O],[150,256,G],[310,256,K],[470,256,T]].map(a=>g(a[0],a[1],.62,man(a[2]))).join('')),'After: each farmer has their own field']],
'kingham-7':tl('1850',p('M-120 30L-80-70H80L120 30Z',L,OL)+ln('M-28-70L-38 30M28-70L38 30M-100-20H100',G,11)),
'kingham-8':bg('#ffd9a8')+g(110,220,1,`<g transform="rotate(-6)">${doc(120,120,r(-48,-108,96,74,GY)+g(0,-36,.6,house()))}</g>`)+g(250,240,1,doc(110,150,ln('M-40-120Q0-90-20-60T36-20',B,6)+ln('M-44-40L40-100',P,5)+c(14,-82,8,P)))+g(390,220,1,`<g transform="rotate(5)">${doc(116,140,wr(-42,-116,84,6))}</g>`)+g(520,270,1.1,man(T)+p('M-40-150q0-24 40-24t40 24-40 24l-6 0-10 12-4-14Q-40-134-40-150Z',W,OL)+ln('M-20-150H20',I,4)),
'railway-1':[[land()+rails(236)+mv('-160 0;760 0',5,g(0,236,1.2,loco)),'1853: trains run past'],[land()+g(300,226,1.7,r(-84,-60,168,60,W,OL)+p('M-100-58L-80-90H80L100-58Z',P,OL)+r(-12,-40,24,40,I)+r(-62,-44,28,22,S)+r(36,-44,28,22,S))+rails(236),'1855: the station opens']],
'railway-2':land()+g(300,220,1.1,sign('Chipping Norton Junction',30,480)),
'railway-3':bg(L)+ln('M300 300V190Q300 120 160 0M300 190Q300 120 440 0M300 300V0',BR,34,'stroke-dasharray="8 12" style="stroke-linecap:butt"')+ln('M300 300V190Q300 120 160 0M300 190Q300 120 440 0M300 300V0',I,16)+ln('M300 300V190Q300 120 160 0M300 190Q300 120 440 0M300 300V0',W,7)+c(300,186,26,'none',`stroke="${P}" stroke-width="9"`),
'railway-4':land()+rails(236)+mv('-260 0;720 0',6,g(150,236,1.1,loco.replace(/^/,''))+g(10,236,1.1,wag(g(-30,-38,.9,churn)+g(2,-38,.9,churn)+g(34,-38,.9,churn)))),
'railway-5':bg(Y)+g(170,250,1.5,man(B))+g(430,250,1.5,man(P))+mv('0 0;90 0;90 0;0 0',4,g(250,150,.9,churn))+mv('0 0;-90 0;-90 0;0 0',4,g(350,196,.7,c(0,-20,24,O,OL)+tx('£',0,-8,32))),
'railway-6':land()+g(300,196,1,sign('Kingham',58,360))+tx('1909',300,284,44),
'railway-7':[[bg(L)+ln('M0 210H600',I,20)+ln('M250 210Q360 200 400 30M250 210Q340 220 380 290',I,14)+g(120,206,.7,loco)+g(385,96,.5,loco),'Before: main line and branch lines'],[bg(L)+ln('M0 210H600',I,20)+ln('M270 206Q360 194 400 30M270 214Q340 222 380 290','#17163b50',14,'stroke-dasharray="4 24"')+g(120,206,.7,loco),'After 1962: only the main line']],
'railway-8':bg(B)+[0,1,2].map(i=>`<ellipse cx="300" cy="200" rx="20" ry="7" fill="none" stroke="${W}" stroke-width="7">${an('rx','20;240',3,`begin="${-i}s"`)}${an('ry','7;80',3,`begin="${-i}s"`)}${an('opacity','1;0',3,`begin="${-i}s"`)}</ellipse>`).join('')+mv('0 -90;0 0;0 0',3,p('M300 190C270 190 268 158 300 120 332 158 330 190 300 190Z',Y,OL),'keyTimes="0;.3;1"'),
'materials-1':bg('#c9f3ee')+[['hard',90],['bendy',230],['see-through',375],['magnetic',520]].map(a=>tx(a[0],a[1],258,a[0].length>8?21:24)).join('')+p('M50 190L70 120 120 110 140 160 120 196Z',GY,OL)+ln('M180 180Q200 90 230 140T282 110',P,20)+r(330,96,90,100,'#8ec5ff90',OL)+ln('M345 160L385 112',W,7)+ln('M490 110V150Q490 188 520 188T550 150V110',P,24)+ln('M490 110V118M550 110V118',W,24,'style="stroke-linecap:butt"'),
'materials-2':bg(T)+c(250,130,50,Y,OL)+g(360,236,1.2,tree())+r(170,40,260,220,'#e8fbff70',`rx="8" ${OL}`)+ln('M192 110L240 60M400 236L416 218',W,8),
'materials-3':bg(T)+c(330,140,54,Y,OL)+g(440,240,1,tree())+r(150,40,230,220,BR,`rx="8" ${OL}`)+ln('M170 90H360M170 140H360M170 190H360','#7d431a',5),
'materials-4':bg('#ffd9a8')+g(230,262,1.4,p('M-80-70H80Q76 0 0 0T-80-70Z',B,OL)+e(0,-70,80,16,O,OL))+p('M250 160L440 60Q470 44 478 60T452 82L262 176Z',GY,OL)+`<circle r="12" cx="0" cy="0" fill="${P}"><animateMotion path="M262 162L460 66" dur="1.6s" repeatCount="indefinite"/></circle><circle r="12" fill="${P}"><animateMotion path="M262 162L460 66" dur="1.6s" begin="-.8s" repeatCount="indefinite"/></circle>`,
'materials-5':bg('#ffd9a8')+g(230,262,1.4,p('M-80-70H80Q76 0 0 0T-80-70Z',B,OL)+e(0,-70,80,16,O,OL))+p('M250 160L440 60Q470 44 478 60T452 82L262 176Z',BR,OL)+`<circle r="12" fill="${P}"><animateMotion path="M262 162L310 138" dur="5s" repeatCount="indefinite"/>${an('opacity','1;1;0',5)}</circle>`,
'materials-6':bg('#ffd9a8')+r(120,130,220,90,GY,`rx="12" ${OL}`)+r(338,146,190,30,BR,`rx="15" ${OL}`)+[170,230,290].map(x=>g(x,286,.55,flame())).join('')+ln('M180 110Q170 90 180 70M230 110Q220 90 230 70M280 110Q270 90 280 70',W,8),
'materials-7':bg(S)+`<g transform="rotate(-8 200 150)">${r(130,70,140,140,Y,OL)+wr(152,106,96,4)}</g><g transform="rotate(6 390 160)">${r(320,90,140,140,K,OL)+wr(342,126,96,4)}</g>`,
'materials-8':[[bg('#ffd1e3')+g(300,270,1.5,p('M-36-140L-90-110-70-70-50-80V0H50V-80L70-70 90-110 36-140Q0-116-36-140Z',W,OL)+ln('M-30-90L-10-70-34-50-8-30M12-96L34-76 10-56 36-36 14-16',GY,5)),'Before: creased cotton'],[bg('#ffd1e3')+g(300,270,1.5,p('M-36-140L-90-110-70-70-50-80V0H50V-80L70-70 90-110 36-140Q0-116-36-140Z',W,OL)+ln('M20-20L38-50M20-50L30-66',S,6)),'After: smooth cotton']],
'materials-9':bg(GY)+g(300,276,1.6,p('M-60-150H-26Q0-110 26-150H60V-100Q72-90 74-70V0H-74V-70Q-72-90-60-100Z',I,OL)+r(-50,-60,42,30,'#33326b')+r(8,-60,42,30,'#33326b')+p('M8-96L-14-64H2L-6-36 18-74H4Z',Y)),
'changes-1':[[bg(S)+ice(300,150,1.3),'Ice…'],[bg(S)+p('M130 210Q180 170 300 180T470 210Q420 246 300 240T130 210Z',B,OL),'melts to water…'],[bg(S)+ice(300,150,1.3),'and freezes to ice again']],
'changes-2':[[bg('#ffd9a8')+r(210,70,180,170,W,`rx="26" stroke="${BR}" stroke-width="16"`),'Bread'],[bg('#ffd9a8')+r(210,70,180,170,BR,`rx="26" stroke="#5e3110" stroke-width="16"`)+ln('M250 110V200M300 110V200M350 110V200','#5e3110',10),'Toast. You can’t un-toast it!']],
'changes-3':bg('#c9f3ee')+g(300,270,1.5,beaker('#8ec5ffb0'))+Array.from({length:12},(_,i)=>`<rect x="${238+(i*37)%116}" y="${30}" width="9" height="9" fill="${W}" stroke="${I}" stroke-width="2">${an('y','30;150;240',3,`begin="${-i*.25}s"`)}${an('opacity','1;1;0',3,`begin="${-i*.25}s"`)}</rect>`).join(''),
'changes-4':[[bg(Y)+c(500,60,34,O,OL)+g(270,260,1.4,p('M-110-50H110Q100 0 0 0T-110-50Z',W,OL)+p('M-102-40H102Q90-6 0-6T-102-40Z',B)),'Salty water in the warm'],[bg(Y)+c(500,60,34,O,OL)+g(270,260,1.4,p('M-110-50H110Q100 0 0 0T-110-50Z',W,OL)+p('M-80-22H80Q60-6 0-6T-80-22Z',B))+ln('M200 160Q186 130 200 100M270 150Q256 120 270 90M340 160Q326 130 340 100',B,8),'The water evaporates'],[bg(Y)+c(500,60,34,O,OL)+g(270,260,1.4,p('M-110-50H110Q100 0 0 0T-110-50Z',S,OL)+p('M-56-8L-30-28 0-40 34-26 60-8Q0 0-56-8Z',W,OL)),'The salt is left behind']],
'changes-5':bg(S)+ice(190,150,1.1)+p('M360 200Q400 170 470 178T550 200Q510 226 450 222T360 200Z',B,OL)+ln('M284 130H346M334 118L348 130 334 142M346 170H284M298 158L284 170 298 182',P,9),
'changes-6':bg(I)+`<g>${g(300,230,1.7,flame())}<animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0;0 -3;0 0" dur="1s" repeatCount="indefinite"/></g>`+`<g transform="rotate(10 300 240)">${r(190,226,220,30,BR,`rx="15" ${OL}`)}</g><g transform="rotate(-10 300 240)">${r(190,226,220,30,BR,`rx="15" ${OL}`)}</g>`+ln('M380 120Q400 96 386 70T400 24M214 130Q196 100 212 76T200 30',GY,8),
'changes-7':[[bg('#c9f3ee')+`<g transform="rotate(-20 300 150)">${r(140,138,290,24,GY,OL)+r(118,112,26,76,GY,OL)+p('M430 138L486 150 430 162Z',GY,OL)}</g>`,'A new iron nail'],[bg('#c9f3ee')+`<g transform="rotate(-20 300 150)">${r(140,138,290,24,'#b4531c',OL)+r(118,112,26,76,'#b4531c',OL)+p('M430 138L486 150 430 162Z','#b4531c',OL)+[170,220,290,350,400].map((x,i)=>c(x,146+(i%2)*9,7,'#7a3210')).join('')}</g>`,'Rain and air turn it to rust']],
'changes-8':bg(K)+g(300,270,1.4,beaker(Y,p('M-54-92Q-40-120-20-100-6-124 14-102 34-122 54-92V-70H-54Z',W)))+Array.from({length:9},(_,i)=>`<circle cx="${240+(i*47)%120}" cy="200" r="${7+i%3*4}" fill="${W}" stroke="${I}" stroke-width="3">${an('cy','250;30',2.2,`begin="${-i*.27}s"`)}${an('opacity','1;1;0',2.2,`begin="${-i*.27}s"`)}</circle>`).join(''),
'angles-1':sweep(0,130),
'angles-2':ang(90,Y,tx('90°',420,120,46)),
'angles-3':ang(45,Y,tx('45°',470,150,42)),
'angles-4':ang(130,K,tx('130°',420,110,42)),
'angles-5':ang(180,T,tx('180°',300,110,46)),
'angles-6':ang(270,O,tx('270°',130,120,42)),
'angles-7':sweep(0,360),
'angles-8':bg(S)+p('M300 210H360A60 60 0 0 0 338.6 164Z',Y,OL)+p('M300 210L338.6 164A60 60 0 0 0 240 210Z',T,OL)+ln('M120 210H480',I,12)+ln('M300 210L390 102.700',P,12)+c(300,210,10,I)+tx('130°',210,130,40)+tx('50°',430,180,40),
'cinquain-1':bg('#c9e3ff')+g(300,280,1,doc(330,256,[[110,-216],[170,-172],[220,-128],[270,-84],[110,-40]].map((a,i)=>ln(`M${-a[0]/2} ${a[1]}H${a[0]/2}`,[P,B,P,B,P][i],15)+tx(i+1,-200,a[1]+11,32)).join(''))),
'cinquain-2':claps(['syl','la','ble'],Y),
'cinquain-3':claps(['win','ter'],S),
'cinquain-4':beats(),
'cinquain-5':beats(3),
'cinquain-6':bg(Y)+[90,195,300,405,510].map((x,i)=>c(x,150,46,W,OL)+[p(`M${x-32} 150Q${x} 118 ${x+32} 150 ${x} 182 ${x-32} 150Z`,S,OL)+c(x,150,11,I),ln(`M${x-14} 172Q${x+4} 176 ${x+4} 158 ${x+24} 142 ${x+12} 124T${x-18} 136M${x-4} 140Q${x+8} 136 ${x+4} 152`,I,7),ln(`M${x+4} 120Q${x-2} 142 ${x-16} 160 ${x-14} 176 ${x+4} 170 ${x+14} 178 ${x+16} 166`,I,7),p(`M${x-28} 140Q${x} 156 ${x+28} 140 ${x+20} 160 ${x} 160T${x-28} 140Z`,P,OL)+e(x+4,166,12,14,K,OL),g(x,156,.72,hand())][i]).join(''),
'cinquain-7':bg(I)+c(440,90,44,Y)+c(462,78,40,I)+[[90,60],[170,110],[260,50],[340,130],[540,180],[60,170]].map(a=>c(a[0],a[1],4,W)).join('')+p('M0 230Q150 200 300 226T600 220V300H0Z','#33326b')+g(220,250,.9,house('#33326b',B)+r(-36,-48,16,16,Y)),
'cinquain-8':claps(['thun','der','storm'],GY),
'shopping-1':bg(S)+g(230,270,1.9,man(P)+ln('M22-46L54-84',P,16)+c(56,-88,10,SK,OL)+ln('M-7-80Q0-74 7-80',I,3))+p('M350 40H550V130H420L380 160 384 130H350Z',W,OL)+tx('Bonjour',450,97,38),
'shopping-2':bg(K)+g(190,276,1.9,man(T)+ln('M20-44L62-52',T,15)+c(66,-53,10,SK,OL)+ln('M-7-80Q0-74 7-80',I,3))+g(430,226,1.6,cake),
'shopping-3':bg(L)+g(200,270,1.8,man(B)+ln('M-7-80Q0-72 7-80',I,3))+g(400,190,1.6,p('M0 0C-50-34-44-74-18-74-6-74 0-62 0-58 0-62 6-74 18-74 44-74 50-34 0 0Z',P,OL)),
'shopping-4':bg(Y)+g(150,270,1.8,man(T))+p('M250 90a130 72 0 1 1 90 90l-60 30 14-44a130 72 0 0 1-44-76Z',W,OL)+g(380,162,1.05,cake),
'shopping-5':bg(S)+g(300,250,2.2,apple),
'shopping-6':bg('#ffd1e3')+g(300,250,2.2,cake),
'shopping-7':bg(L)+g(210,240,1.6,cake)+`<g transform="rotate(8 420 150)">${p('M340 150L376 104H500V196H376Z',W,OL)+c(376,150,8,I)+tx('? €',444,167,46)}</g>`,
'shopping-8':bg(O)+g(220,280,2,man(B)+c(0,-28,16,W,OL)+ln('M-7-26Q-4-34 0-28T8-30',I,3)+c(0,-76,5,I))+p('M330 80a110 60 0 1 1 60 76l-50 20 10-38a110 60 0 0 1-20-58Z',W,OL)+g(440,142,.95,cake),
'shopping-9':bg(Y)+r(40,40,250,220,S,`rx="24" ${OL}`)+r(310,40,250,220,K,`rx="24" ${OL}`)+g(165,186,1.1,cake)+g(435,190,1.2,apple)+tx('un',165,240,40)+tx('une',435,240,40),
'numbers-1':tens(10,Y),'numbers-2':tens(20,S),'numbers-3':tens(30,L),'numbers-4':tens(40,'#ffd9a8'),'numbers-5':tens(50,'#ffd1e3'),'numbers-6':tens(60,'#c9f3ee'),
'numbers-7':bg(S)+g(180,240,1.5,cake)+g(400,160,1.6,euro(20))+g(400,264,1.6,euro(5)),
'numbers-8':bg(L)+Array.from({length:30},(_,i)=>c(102+(i%10)*44,100+(i/10|0)*50,17,i<10?P:B)).join('')+ln('M60 125H540',I,4,'stroke-dasharray="4 12"'),
'mars-1':bg(O)+pix([0,0,1,1,1,1,0,0, 0,1,1,1,1,1,1,0, 1,1,2,1,1,2,1,1, 1,1,1,1,1,1,1,1, 1,2,1,1,1,1,2,1, 0,1,2,2,2,2,1,0, 0,0,1,1,1,1,0,0].map(v=>[O,Y,I][v]),8,34,70,31)+c(456,140,84,W,OL)+ln('M516 200L560 246',I,18)+r(416,100,80,80,Y,OL)+ln('M344 116L392 124',I,5),
'mars-2':bg('#0b0a22')+[['#ff2020',150],['#00d43a',300],['#2a48ff',450]].map(a=>c(a[1],150,62,a[0])).join(''),
'mars-3':light(['r','g']),'mars-4':light(['r','g','b']),
'mars-5':bg(I)+'0110100110010110101100101'.split('').map((d,i)=>tx(d,100+(i%9)*50,96+(i/9|0)*66,44,d==='1'?Y:S)).join(''),
'mars-6':bg(B)+[['4',150,1],['2',300,0],['1',450,1]].map(a=>r(a[1]-55,96,110,120,a[2]?Y:'#ffffff40',`rx="16" ${OL}`)+tx(a[2],a[1],182,74,a[2]?I:W)+tx(a[0],a[1],72,36,W)).join('')+tx('4 + 1 = 5',300,270,38,W),
'mars-7':[[bg(T)+pix([...'rrrryyyybbbb'].map(k=>({r:P,y:Y,b:B})[k]),12,42,48,110)+tx('12 squares to send',300,230,30),'Big: red, red, red, red…'],[bg(T)+[['4',P,W,150],['4',Y,I,300],['4',B,W,450]].map(a=>r(a[3]-50,90,100,100,a[1],OL)+tx('×'+a[0],a[3],158,48,a[2])).join('')+tx('3 notes to send',300,240,30),'Small: 4 reds, 4 yellows, 4 blues']],
'mars-8':bg(I)+[[200,60],[280,240],[340,70],[430,250],[250,130]].map(a=>c(a[0],a[1],3,W)).join('')+g(90,170,1,planet(64,O))+g(510,130,1,planet(58,B)+p('M-30-30Q0-44 20-20 6 4-20-2ZM6 20Q34 10 40 26 22 48 6 20Z',G))+ln('M166 164L444 136','#ffffff60',4,'stroke-dasharray="2 14"')+`<circle r="10" fill="${Y}"><animateMotion path="M160 164L446 136" dur="4s" repeatCount="indefinite"/></circle>`,
'computer-1':[[cyc(0),'Fetch: get the instruction'],[cyc(1),'Decode: work out what it means'],[cyc(2),'Execute: do it!']],
'computer-2':bg(Y)+r(60,60,170,180,B,`rx="16" ${OL}`)+[0,1,2].map(i=>r(82,82+i*50,126,36,W,OL)).join('')+tx('F2',145,110,26)+tx('R',145,160,26)+tx('F1',145,210,26)+r(390,80,150,140,I,'rx="16"')+[0,1,2].map(i=>ln(`M372 ${108+i*40}H390M540 ${108+i*40}H558`,I,8)).join('')+mv('0 0;230 52;230 52',3,r(172,82,126,36,W,OL)+tx('F2',235,110,26),'keyTimes="0;.6;1"').replace('172','82').replace('235','145'),
'computer-3':bg(K)+r(90,100,130,100,W,`rx="16" ${OL}`)+tx('F2',155,168,56)+ln('M250 150H330M314 134L332 150 314 166',I,10)+[0,1].map(i=>r(370+i*86,110,80,80,W,OL)).join('')+ln('M384 150H512M494 132L514 150 494 168',P,12),
'computer-4':bg(O)+p('M0 230Q200 214 600 232V300H0Z','#a8321a')+mv('0 0;300 0;300 0',3,g(150,236,1.3,rover),'keyTimes="0;.7;1"'),
'computer-5':bg(O)+[0,1,2].map(i=>r(75+i*150,90,150,150,i?'#ffd9a8':W,OL)).join('')+mv('0 0;150 0;150 0;300 0;300 0',4,g(150,206,1.1,rover),'keyTimes="0;.25;.4;.65;1"'),
'computer-6':bg(S)+r(170,50,260,170,I,'rx="14"')+r(186,66,228,138,W)+r(200,80,96,70,Y,OL)+r(306,80,96,110,K,OL)+ln('M214 172H290',I,6)+r(270,220,60,26,I)+r(220,244,160,14,I,'rx="7"'),
'computer-7':bg(I)+r(70,80,200,130,'#33326b',`rx="16" stroke="${GY}" stroke-width="5"`)+tx('RAM',170,126,34,GY)+tx('empty',170,180,28,GY)+r(330,80,200,130,Y,`rx="16" ${OL}`)+tx('ROM',430,126,34)+ln('M366 160H494M366 182H470',I,7),
'computer-8':cyc(0),
'citizenship-1':land()+g(90,220,.9,house())+g(510,220,.9,house(Y,B))+crowd(5,268),
'citizenship-2':land()+ln('M110 240L150 90H330L370 240',P,12)+ln('M200 92V200M196 200H250',I,6)+ln('M290 92V150',I,6)+r(270,226,56,12,BR,OL)+g(470,264,1.45,man(B)+r(-8,-44,16,12,Y)),
'citizenship-3':bg(L)+r(190,130,220,140,B,OL)+r(250,122,100,16,I)+mv('0 -40;0 20;0 20',2.4,r(262,40,76,80,W,OL)+ln('M282 60L318 96M318 60L282 96',P,8),'keyTimes="0;.6;1"')+r(190,130,220,140,B,OL)+tx('VOTE',300,216,46,W),
'citizenship-4':bg(S)+r(90,150,330,100,'#e8c27a',OL)+Array.from({length:7},(_,i)=>r(110+i*44,172,22,50,B)+p(`M${108+i*44} 150l13-26 13 26Z`,'#e8c27a',OL)).join('')+r(430,70,70,180,'#e8c27a',OL)+p('M424 70L465 14 506 70Z','#e8c27a',OL)+c(465,108,25,W,OL)+ln('M465 108V92M465 108H476',I,4)+r(0,250,600,50,B),
'citizenship-5':bg(G)+g(170,270,1.7,man(P,'#8a5a3a'))+p('M230 70H520V200H300L254 236 260 200H230Z',W,OL)+g(310,180,.8,house())+ln('M400 130L424 156 470 100',P,14),
'citizenship-6':bg(Y)+mv('0 0;0 60;0 60',2.4,[190,300,410].map(x=>c(x,60,28,O,OL)+tx('£',x,74,38)).join(''),'keyTimes="0;.7;1"')+p('M130 150H470L440 280H160Z',B,OL)+tx('everyone',300,232,40,W),
'citizenship-7':bg(S)+r(0,240,600,60,L)+g(110,250,1.5,house(W,O))+p('M250 290L280 130H330L360 290Z',I)+ln('M305 280V262M305 236V218M305 194V178M305 160V150',W,6)+r(410,110,150,140,W,OL)+p('M472 130h26v22h22v26h-22v22h-26v-22h-22v-26h22Z',P)+r(470,216,30,34,I),
'citizenship-8':bg(K)+crowd(5,286)+[116,300,484].map((x,i)=>ln(`M${x} 196V110`,I,7)+r(x-66,40,132,74,[Y,W,L][i],OL)+[tx('Save it',x,87,27),tx('Speak up',x,87,24),tx('Help us',x,87,27)][i]).join(''),
'citizenship-9':bg(L)+g(270,282,1,doc(230,256,ln('M-80-226H80',P,14)+[0,1,2,3,4].map(i=>ln(`M-84 ${-186+i*38}q10-18 20 0t20 0 20 0 24-2`,B,5)+ln(`M-84 ${-174+i*38}H84`,GY,3)).join('')))+`<g transform="rotate(35 440 190)">${r(428,60,26,150,Y,OL)+p('M428 210H454L441 240Z',I)}</g>`,
'architecture-1':bg('#ffd1e3')+r(70,40,320,220,B,OL)+ln('M120 220V140L230 80 340 140V220ZM200 220V170H260V220M150 160H176M290 160H314',W,6)+`<g transform="rotate(30 470 160)">${r(456,50,28,160,Y,OL)+p('M456 210H484L470 240Z',I)}</g>`,
'architecture-2':land()+r(180,70,240,170,W,OL)+[210,270,330,376].map(x=>r(x,92,26,40,S,OL)).join('')+r(262,160,76,80,I)+g(140,266,1,man(P))+g(300,250,.9,man(B))+g(480,266,1,man(O)),
'architecture-3':land()+g(300,256,2.1,house()),
'architecture-4':bg(L)+r(180,60,240,180,P,OL)+ln('M180 60L240 150H360L420 60M180 240L240 150M360 150L420 240',I,5)+c(100,90,40,G,OL)+c(500,220,46,G,OL)+c(90,220,32,G,OL)+mv('-40 0;40 -20;-40 0',4,p('M430 74Q456 48 480 70 504 48 530 74 504 66 480 84 456 66 430 74Z',W,OL)),
'architecture-5':bg(S)+r(0,240,600,60,B)+p('M40 220Q130 60 300 130T560 90Q600 150 540 214L470 240H110Z',W,OL)+ln('M90 200Q180 110 310 164T530 130',GY,6)+p('M130 236Q300 190 480 236Z',T,OL),
'architecture-6':bg(S)+p('M130 270V110Q180 84 230 108T340 100 470 112V270Z',Y,OL)+p('M130 190Q220 170 300 190T470 184V270H130Z',P,OL)+[[170,140,B],[250,136,W],[340,132,T],[410,144,B],[180,220,W],[260,226,Y],[350,216,W],[420,224,T]].map((a,i)=>r(a[0],a[1],30+i%3*5,32,a[2],`rx="7" ${OL}`)).join('')+[[180,106],[290,106],[410,108]].map(a=>g(a[0],a[1],.62,tree())).join('')+r(0,268,600,32,L),
'architecture-7':bg('#ffd1e3')+ln('M70 90Q105 50 140 90T210 90 280 90M70 150Q105 110 140 150T210 150 280 150M70 210Q105 170 140 210T210 210 280 210',G,14)+ln('M340 90H530M340 150H530M340 210H530',I,14)+ln('M350 50L520 250M520 50L350 250',P,12),
'architecture-8':land()+r(210,232,180,24,GY,OL)+r(234,206,132,28,GY,OL)+p('M272 206L284 70 300 44 316 70 328 206Z',W,OL)+g(170,274,.8,man(P))+g(440,274,.8,man(B)),
'drums-1':bg('#ffd9a8')+g(300,280,1.45,drum()),
'drums-2':bg('#4fd1ff')+g(300,296,1.3,drum())+[[-1,0],[1,-.35]].map(a=>`<g>${g(300+a[0]*42,62,.9,hand('#8a5a3a'),180)}<animateTransform attributeName="transform" type="translate" values="0 -20;0 14;0 -20" dur=".7s" begin="${a[1]}s" repeatCount="indefinite"/></g>`).join(''),
'drums-3':bg('#4fd1ff')+c(300,150,122,BR,OL)+c(300,150,108,W,OL)+c(300,150,44,P,OL)+`<circle cx="300" cy="150" r="44" fill="none" stroke="${P}" stroke-width="8">${an('r','44;104',1.4)}${an('opacity','1;0',1.4)}</circle>`,
'drums-4':bg('#4fd1ff')+c(300,150,122,BR,OL)+c(300,150,108,W,OL)+c(300,150,90,'none',`stroke="${P}" stroke-width="30"`),
'drums-5':[[bg(Y)+g(110,280,1.5,man(P)+p('M30-90L64-110M34-76H70',P,`stroke="${I}" stroke-width="7"`))+`<g opacity=".4">${g(340,280,1.2,man(B))+g(430,280,1.2,man(T))+g(520,280,1.2,man(G))}</g>`,'One person calls…'],[bg(Y)+`<g opacity=".4">${g(110,280,1.5,man(P))}</g>`+[[340,B],[430,T],[520,G]].map(a=>g(a[0],280,1.2,man(a[1])+ln('M-28-96L-42-112M0-112V-128M28-96L42-112',I,6))).join(''),'…everyone answers']],
'drums-6':grid(['b.s.ss..b.s.ss..'],[P],L),
'drums-7':grid(['b..b..b..b..','s...s...s...'],[P,B],Y),
'drums-8':grid(['..s...s...s...s.','b...b...b...b...'],[P,'#9aa3c4'],S),
'million-1':pv(HT,[...'352014'],[0]),
'million-2':pv(HT,[...'206050'],[0,2,4],L),
'million-3':bg(Y)+[['40,000',S],['8,000',L],['200',K],['5',W]].map((a,i)=>r(70+i*30,36+i*58,460-i*90,50,a[1],OL)+tx(a[0],300-i*15,74+i*58,34)).join(''),
'million-4':[[pv(HT.slice(1),[...'49300'],[1]),'49 thousand, 3 hundred'],[pv(HT.slice(1),[...'50300'],[0,1],L),'Add 1 thousand. The 9 rolls over!']],
'million-5':bg(S)+tx('412,300',300,120,72)+tx('409,999',300,230,72,'#5d5b7d')+r(196,134,50,9,P)+r(196,244,50,9,P),
'million-6':nline(L,36000,37000,10,[[36000,'36,000'],[36500,'halfway'],[37000,'37,000']],[[36712,'36,712']]),
'million-7':nline(S,-5,5,10,[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(v=>[v,String(v).replace('-','−')]),[])+r(50,120,240,14,B,'rx="7"')+tx('below zero',170,104,30,B),
'million-8':nline(S,-5,5,10,[-5,-3,0,4].map(v=>[v,String(v).replace('-','−')]),[])+c(500,190,13,P)+c(150,190,13,B)+ln('M500 170Q325 30 156 164',P,7)+p('M150 172L152 144 176 158Z',P)+tx('7 colder',325,70,32,P),
'sums-1':col(['3452','2184',''],L,r(380,30,42,240,'#ffe14a55','rx="8"')+ln('M560 60H450M476 40L450 60 476 80',P,9)),
'sums-2':col(['3426','2147','3'],Y,tx('1',360,46,28,P)+tx('6 + 7 = 13',86,150,26)+ln('M420 270Q500 200 470 60 440 34 384 38',P,5)),
'sums-3':[[bg(S)+r(150,60,50,200,B,OL)+tx('1 ten',175,44,28)+tx('?',420,180,80),'One ten…'],[bg(S)+`<g opacity=".25">${r(150,60,50,200,B)}</g>`+Array.from({length:10},(_,i)=>r(330+i%5*44,110+(i/5|0)*60,36,36,Y,OL)).join('')+tx('10 ones',435,80,28)+ln('M220 160H300M280 140L300 160 280 180',P,8),'…is worth ten ones.']],
'sums-4':bg(L)+r(276,40,44,220,Y,'rx="10"')+tx('3',240,130,72)+tx('.',298,130,72,P)+tx('4',356,130,72)+tx('0',420,130,72,P)+tx('2',240,230,72)+tx('.',298,230,72,P)+tx('7',356,230,72)+tx('5',420,230,72),
'sums-5':col(['3.40','2.75','6.15'],S,tx('1',280,46,26,P)),
'sums-6':bg(Y)+tx('48,900',180,130,44)+tx('≈',310,132,54,P)+tx('50,000',440,130,44)+ln('M210 160Q310 230 410 160',P,7)+tx('close enough to check',300,250,30),
'sums-7':bg(L)+r(60,150,336,70,B,OL)+r(396,150,144,70,P,OL)+tx('50,000',228,196,34,W)+tx('20,000',468,196,30,W)+tx('70,000',300,120,44)+ln('M62 138H538',I,5),
'sums-8':nline(S,0,10,1,[],[])+ln('M520 178Q320 40 110 170',P,7)+tx('− 2,000',320,86,34,P)+ln('M110 212Q140 262 170 212',G,7)+tx('+ 1',140,286,34,G)+c(520,190,12,I)+c(110,190,12,P)+c(170,190,12,G),
'division-1':bus(''),
'division-2':[[bus(tx('1',260,92,56,B)),'4 hundreds shared by 3: 1 each, 1 left over'],[bus(tx('1',260,92,56,B)+tx('1',310,150,32,P)+ln('M268 214Q300 260 318 216',P,6)),'The spare hundred makes 13 tens']],
'division-3':bg(L)+Array.from({length:12},(_,i)=>c(100+i%4*50+(i%4>1?0:0),80+(i/4|0)*60,18,B,OL)).join('')+r(66,48,218,184,'none',`rx="16" ${OL}`)+c(430,140,22,P,OL)+tx('left over',430,210,34,P)+tx('3 rows of 4',175,266,28),
'division-4':bg(S)+ln('M170 220V110H430',I,9)+tx('4',130,196,60,P)+['1','2','5'].map((k,i)=>tx(k,230+i*76,196,60)).join('')+tx('1',270,150,28,P)+tx('0',230,92,50,'#17163b88')+tx('3',306,92,50,B)+tx('1',382,92,50,B)+tx('r 1',470,92,44,B),
'division-5':bg(Y)+c(300,150,96,W,OL)+p('M300 150V54A96 96 0 0 1 396 150Z',P,OL)+ln('M300 54V246M204 150H396',I,5)+tx('1 shared between 4',300,284,28),
'division-6':bg(L)+Array.from({length:4},(_,i)=>r(100+i*100,110,100,80,i?W:P,OL)+tx('0.25',150+i*100,160,30,i?I:W)).join('')+tx('4 lots of 0.25 make 1',300,250,30),
'division-7':bg(S)+r(0,220,600,80,GY)+[110,290].map(x=>p(`M${x-70} 220v-34h26l18-32h48l20 32h28v34Z`,P,OL)+c(x-38,222,16,I)+c(x+40,222,16,I)).join('')+tx('31 full',200,120,32)+p('M400 220v-34h26l18-32h48l20 32h28v34Z',Y,OL)+c(432,222,16,I)+c(510,222,16,I)+tx('1 more for 1 person',430,120,26,P),
'division-8':bg(Y)+[90,210].map(x=>r(x,90,96,130,W,OL)+[0,1,2,3].map(i=>c(x+28+i%2*40,125+(i/2|0)*56,14,P)).join('')).join('')+tx('31 full packs',200,262,30)+r(400,90,96,130,W,`stroke="${I}" stroke-width="5" stroke-dasharray="10 8"`)+c(428,125,14,P)+tx('1 left over',448,262,30),
'fractions-1':bg(S)+Array.from({length:8},(_,i)=>r(60+i*60,70,60,90,W,OL)).join('')+tx('8 equal parts',300,216,36)+tx('so the bottom number is 8',300,260,28,P),
'fractions-2':bg(L)+Array.from({length:8},(_,i)=>r(60+i*60,70,60,90,i<3?P:W,OL)).join('')+tx('3 parts filled',300,216,36)+tx('so the top number is 3',300,260,28,P),
'fractions-3':bg(Y)+fb(30,1,2,T)+fb(120,2,4,T)+fb(210,4,8,T),
'fractions-4':bg(S)+fb(60,1,2,P)+fb(180,4,8,P),
'fractions-5':bg(L)+fb(30,3,4,T)+fb(120,6,8,T)+fb(210,5,8,Y),
'fractions-6':[[bg(S)+fb(60,1,2,T)+fb(180,3,8,Y),'Different-size pieces'],[bg(S)+fb(60,4,8,T)+fb(180,3,8,Y),'Cut the half into eighths'],[bg(L)+Array.from({length:8},(_,i)=>r(130+i*52.5,120,52.5,70,i<4?T:i<7?Y:W,OL)).join('')+frt([7,8],70,155),'4 eighths and 3 eighths make 7 eighths']],
'fractions-7':[[bg(S)+fb(60,2,3,T)+fb(180,1,6,Y),'Different-size pieces'],[bg(S)+fb(60,4,6,T)+fb(180,1,6,Y),'Cut the thirds into sixths'],[bg(L)+fb(120,3,6,T),'4 sixths take away 1 sixth is 3 sixths']],
'fractions-8':pv(['ones','','tenths','hundredths','thousandths'].map((x,i)=>['1s','','10ths','100ths','1,000ths'][i]),[...'0.001'],[4],Y),
'fractions-9':pv(['1s','','10ths','100ths','1,000ths'],[...'0.375'],[2,3,4],L),
'length-1':bg(S)+r(100,90,400,130,Y,OL)+Array.from({length:11},(_,i)=>ln(`M${100+i*40} 92v${i%10?36:64}`,I,5)).join('')+tx('1 cm = 10 mm',300,268,36),
'length-2':bg(L)+r(40,120,520,60,Y,OL)+Array.from({length:21},(_,i)=>ln(`M${40+i*26} 122v${i%10?16:34}`,I,3)).join('')+tx('1 m = 100 cm',300,240,38)+tx('about as long as a guitar',300,84,28),
'length-3':bg(S)+p('M0 220H600V300H0Z',L)+ln('M40 236H560',I,14)+ln('M40 236H560',W,3,'stroke-dasharray="18 16"')+tx('1 km = 1,000 m',300,120,44)+tx('a walk of about 12 minutes',300,176,28),
'length-4':[[pv(['1,000s','100s','10s','1s','','10ths'],['','','','2','.','5'],[3,5]),'2.5 km'],[pv(['1,000s','100s','10s','1s'],[...'2500'],[0,1],L),'× 1,000: the digits move 3 places left']],
'length-5':[[pv(['100s','10s','1s','','10ths'],['3','4','0','',''].slice(0,3),[0,1]),'340 cm'],[pv(['1s','','10ths'],['3','.','4'],[0,2],L),'÷ 100: the digits move 2 places right']],
'length-6':rul(ln('M40 100H141.6M40 84V116M141.6 84V116',P,8)+tx('1 inch',92,72,32,P)),
'length-7':rul([0,1,2,3].map(i=>r(40+i*101.6,84,101.6,44,i%2?K:P,OL)+tx(i+1,90+i*101.6,116,28,W)).join('')+tx('4 inches',246,62,32,P),L),
'length-8':bg(S)+r(50,110,413,70,K,OL)+r(463,110,87,70,W,`stroke="${I}" stroke-width="5" stroke-dasharray="9 8"`)+tx('165 cm left',256,156,34)+tx('35 cm',506,216,26)+tx('200 cm',300,70,32)+ln('M52 88H548',I,5),
'angles-9':bg(S)+p('M140 240A160 160 0 0 1 460 240Z',W,OL)+Array.from({length:19},(_,i)=>{const u=i*Math.PI/18;return ln(`M${300+156*Math.cos(u)} ${240-156*Math.sin(u)}L${300+(i%9?138:122)*Math.cos(u)} ${240-(i%9?138:122)*Math.sin(u)}`,I,4)}).join('')+ln('M300 240H520M300 240L420 32',P,9)+c(300,240,9,I)+tx('60°',366,212,32,P),
'angles-10':bg(L)+c(300,150,104,W,OL)+[['N',300,82],['E',378,162],['S',300,240],['W',222,162]].map(a=>tx(a[0],a[1],a[2],34,a[0]==='E'?P:I)).join('')+ln('M300 150V96',GY,10)+ln('M300 150H352',P,10)+ln('M322 24A128 128 0 0 1 424 118',P,7)+p('M430 136L406 112 442 106Z',P),
'angles-11':bg(Y)+p('M300 150H410A110 110 0 0 0 245 54.7Z',T,OL)+p('M300 150L245 54.7A110 110 0 0 0 245 245.3Z',K,OL)+p('M300 150L245 245.3A110 110 0 0 0 410 150Z',S,OL)+tx('120°',345,104,28)+tx('120°',240,160,28)+tx('120°',345,214,28)+tx('= 360°',500,160,36)
}})();
