/* Ancient Egypt world */
const SAND='#e2c17a',SAND2='#d4ab5e',NILE='#3b8bb0',LIN='#f3ecd8',GOLD='url(#gold)',LAPIS='#2b4f9a';
function glyphs(g,x,y,w,h,col='#7a4a22',seed=3){const r=rnd(seed);const m=el('g',{},g);const cols=Math.floor(w/70),rows=Math.floor(h/80);
  for(let c=0;c<cols;c++){el('path',{d:`M${x+c*70} ${y} v${h}`,stroke:col,'stroke-width':3,opacity:0.5},m);for(let k=0;k<rows;k++){const cx=x+c*70+35,cy=y+k*80+40,t=Math.floor(r()*6);
    if(t===0)el('circle',{cx,cy,r:16,fill:'none',stroke:col,'stroke-width':5},m);else if(t===1)el('path',{d:`M${cx-20} ${cy+16} q20 -50 40 0`,fill:'none',stroke:col,'stroke-width':5},m);
    else if(t===2)el('path',{d:`M${cx-18} ${cy} h36 M${cx} ${cy-20} v40`,stroke:col,'stroke-width':5},m);else if(t===3)el('path',{d:`M${cx-20} ${cy+18} l14 -30 q10 -10 20 0 l6 30`,fill:'none',stroke:col,'stroke-width':5},m);
    else if(t===4)el('ellipse',{cx,cy,rx:20,ry:9,fill:'none',stroke:col,'stroke-width':5},m);else el('path',{d:`M${cx-20} ${cy} q10 -20 20 0 t20 0`,fill:'none',stroke:col,'stroke-width':5},m);}}return m;}
function dunes(g,y,col,seed,amp=60){let d=`M-900 ${y}`;const r=rnd(seed);for(let x=-900;x<=2900;x+=300)d+=` Q${x+150} ${y-amp-r()*amp} ${x+300} ${y-r()*amp*0.3}`;d+=` V${y+900} H-900z`;el('path',{d,fill:col},g);}
Object.assign(Props,{
  pyramid(g,x,y,s=1,o={}){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);el('path',{d:'M-400 0 L0 -380 L400 0z',fill:o.col||'#e0be78',stroke:OL,'stroke-width':6},m);el('path',{d:'M0 -380 L400 0 L60 0z',fill:'#000',opacity:0.16},m);
    if(o.cap)el('path',{d:'M-40 -342 L0 -380 L40 -342z',fill:GOLD},m);if(o.lines)for(let i=1;i<10;i++){const yy=-i*38;el('path',{d:`M${-400+i*40} ${yy} H${400-i*40}`,stroke:'#b89656','stroke-width':3},m);}return m;},
  palm(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);el('path',{d:'M0 0 q20 -200 -10 -420',fill:'none',stroke:'#8a6a3a','stroke-width':30,'stroke-linecap':'round'},m);
    for(let i=0;i<7;i++){const a=-160+i*40;el('path',{d:`M-10 -420 q${Math.cos(a*Math.PI/180)*120} ${-60+Math.abs(i-3)*25} ${Math.cos(a*Math.PI/180)*230} ${Math.abs(i-3)*45+20}`,fill:'none',stroke:'#4f8a3a','stroke-width':26,'stroke-linecap':'round'},m);}return m;},
  boat(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);shape(m,'M-320 -40 q320 90 640 0 q-30 60 -320 70 q-290 -10 -320 -70z','#b07a3a','B',6);
    el('path',{d:'M0 -20 v-300',stroke:'#6b4a2a','stroke-width':12},m);shape(m,'M8 -310 q130 120 0 260z','#f3ecd8','R',4);return m;},
  block(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-110,-120,220,120,'#d9b46a',{r:6});el('path',{d:'M-110 -60 h220',stroke:'#b8934c','stroke-width':4},m);return m;},
  sled(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);el('path',{d:'M-150 0 h300 q30 0 40 -24',fill:'none',stroke:'#7a5232','stroke-width':16,'stroke-linecap':'round'},m);Props.block(m,0,-14,1);
    el('path',{d:'M180 -60 L520 -60',stroke:'#c9b07a','stroke-width':8},m);return m;},
  jar(g,x,y,s=1,col='#c8833a'){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);shape(m,'M-40 0 q-50 -60 -20 -130 h120 q30 70 -20 130z',col,'R',5);box(m,-30,-160,60,30,col,{r:6});return m;},
  canopic(g,x,y,s=1,head='#2a7a8a'){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);shape(m,'M-40 0 q-40 -70 -10 -140 h100 q30 70 -10 140z','#efe2bf','R',5);el('circle',{cx:0,cy:-170,r:40,fill:head,stroke:OL,'stroke-width':5},m);return m;},
  sack(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);shape(m,'M-60 0 q-20 -90 20 -120 l-10 -20 h100 l-10 20 q40 30 20 120z','#c9b07a','R',5);return m;},
  ostracon(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);shape(m,'M-90 -60 l120 -20 l70 60 l-30 80 l-140 10 l-40 -60z','#c8833a','R',5);for(let i=0;i<4;i++)el('path',{d:`M-70 ${-40+i*24} h${110-i*10}`,stroke:'#2a1a10','stroke-width':5,'stroke-dasharray':'12 6'},m);return m;},
  papyrus(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-160,-100,320,200,'#efe0b0',{r:4});el('rect',{x:-176,y:-110,width:24,height:220,rx:10,fill:'#c9a86a',stroke:OL,'stroke-width':4},m);glyphs(m,-130,-80,260,160,'#3a2a1a',7);return m;},
  mask(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);shape(m,'M-130 -40 q-10 -150 130 -150 q140 0 130 150 l40 180 h-340z',GOLD,'R',6);for(let i=0;i<6;i++)el('path',{d:`M${-150+i*4} ${10+i*24} h${300-i*8}`,stroke:LAPIS,'stroke-width':10},m);
    el('ellipse',{cx:0,cy:-30,rx:80,ry:100,fill:GOLD,stroke:OL,'stroke-width':5},m);for(const ex of[-34,34]){el('path',{d:`M${ex-22} -50 q22 -16 44 0 q-22 14 -44 0z`,fill:'#fff',stroke:'#111','stroke-width':6},m);el('circle',{cx:ex,cy:-50,r:7,fill:'#111'},m);}
    el('path',{d:'M-14 60 h28 v60 h-28z',fill:LAPIS},m);return m;},
  coffin(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);shape(m,'M-90 0 q-40 -200 0 -420 q90 -50 180 0 q40 220 0 420z',GOLD,'R',6);for(let i=0;i<6;i++)el('path',{d:`M-70 ${-260+i*40} h140`,stroke:LAPIS,'stroke-width':10},m);
    el('ellipse',{cx:0,cy:-360,rx:50,ry:56,fill:'#e8c24a',stroke:OL,'stroke-width':4},m);return m;},
  mummy(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);shape(m,'M-260 -60 q-40 60 0 120 h500 q60 -60 0 -120z','#ede3c6','R',6);for(let i=0;i<10;i++)el('path',{d:`M${-240+i*50} -60 l30 120`,stroke:'#cfc2a0','stroke-width':6},m);
    el('circle',{cx:-250,cy:0,r:66,fill:'#ede3c6',stroke:OL,'stroke-width':6},m);return m;},
  table(g,x,y,w=600,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-w/2,-200,w,30,'#8a5a32',{r:4});for(const lx of[-w/2+20,w/2-50])box(m,lx,-170,30,170,'#6b4424',{r:3});return m;},
  scale(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-14,-420,28,420,GOLD,{r:6});box(m,-90,-20,180,30,GOLD,{r:6});
    const beam=el('g',{transform:'translate(0 -420)'},m);el('rect',{x:-260,y:-10,width:520,height:20,rx:8,fill:GOLD,stroke:OL,'stroke-width':4},beam);
    const pans=[-1,1].map(sx=>{const p=el('g',{},beam);el('path',{d:`M${sx*250} 0 L${sx*250-70} 160 M${sx*250} 0 L${sx*250+70} 160`,stroke:'#8a6a2a','stroke-width':4},p);el('path',{d:`M${sx*250-90} 160 q90 50 180 0z`,fill:GOLD,stroke:OL,'stroke-width':4},p);return p;});
    const heart=el('path',{d:'M0 0 q-30 -30 -30 -50 q0 -24 30 -12 q30 -12 30 12 q0 20 -30 50z',fill:'#c8333a',stroke:OL,'stroke-width':4},pans[0]);tr(heart,'translate(-250 150)');
    const feather=el('path',{d:'M0 0 q20 -60 0 -130 q-20 70 0 130z',fill:'#fff',stroke:OL,'stroke-width':3},pans[1]);tr(feather,'translate(250 150)');
    return {m,beam,pans};},
  chariot(g,x,y,s=1,o={}){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);const wh=el('g',{transform:'translate(0 -110)'},m);el('circle',{r:110,fill:'none',stroke:'#7a4a22','stroke-width':16},wh);for(let i=0;i<6;i++)el('path',{d:'M0 0 L110 0',stroke:'#7a4a22','stroke-width':10,transform:`rotate(${i*60})`},wh);
    shape(m,'M-140 -120 q-10 -150 80 -160 h120 v160z',o.col||'#c8833a','R',6);el('path',{d:'M100 -150 L520 -200',stroke:'#7a4a22','stroke-width':14},m);
    const horse=el('g',{transform:'translate(560 -10)'},m);shape(horse,'M-120 -200 q60 -50 160 -30 l60 -80 q40 -20 60 20 l-40 40 q-10 60 -60 70 l20 160 h-30 l-30 -120 l-90 0 l-20 120 h-30 l0 -140 q-30 -20 -10 -40z','#f1ece0','R',6);el('path',{d:'M100 -290 q20 -40 50 -40',stroke:'#c8333a','stroke-width':12,fill:'none'},horse);
    return {m,wh,horse};},
  colossus(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-200,-160,400,160,'#d9b46a',{r:6});shape(m,'M-130 -160 v-330 h260 v330z','#e0be78','R',6);
    shape(m,'M-110 -490 q-10 -200 110 -200 q120 0 110 200z','#e0be78','R',6);shape(m,'M-130 -560 q-10 -170 130 -175 q140 5 130 175 l30 150 h-80 l-10 -120 h-140 l-10 120 h-80z','#e8c24a','R',6);
    for(let i=0;i<6;i++)el('path',{d:`M${-120+i*4} ${-690+i*24} q${120-i*4} -14 ${240-i*8} 0`,fill:'none',stroke:LAPIS,'stroke-width':8},m);
    el('path',{d:'M-40 -600 q40 30 80 0 M-10 -560 h20',stroke:'#7a4a22','stroke-width':8,fill:'none'},m);el('path',{d:'M-20 -520 h40 v70 h-40z',fill:'#b8934c'},m);return m;},
  sun(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);el('circle',{r:110,fill:'url(#lampglow)',opacity:0.8},m);el('circle',{r:60,fill:'#ffd35a'},m);return m;},
  croc(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);shape(m,'M-200 0 q40 -40 200 -40 l180 10 l20 30 l-180 10 q-120 20 -220 -10z','#5a7a3a','R',5);el('circle',{cx:60,cy:-36,r:8,fill:'#ffe08a',stroke:OL,'stroke-width':3},m);return m;},
});
Object.assign(BG,{
  desert(S,o={}){const L=S.L;el('rect',{x:-900,y:-700,width:3800,height:1500,fill:o.dusk?'url(#skyDusk)':'url(#skyDay)'},L.sky);
    const sn=Props.sun(L.sky,o.sunX||1500,o.dusk?420:140,o.dusk?1.6:1);const cl=clouds(L.sky,3,17,['#fff8ea','#fff1d6'],[60,220]);
    if(o.pyr!==false){Props.pyramid(L.far,o.px||1300,620,0.9,{cap:true,lines:true});Props.pyramid(L.far,(o.px||1300)+520,620,0.6,{lines:true});Props.pyramid(L.far,(o.px||1300)-420,620,0.45);}
    dunes(L.far,640,SAND2,11,40);dunes(L.mid,720,SAND,23,50);el('rect',{x:-900,y:760,width:3800,height:900,fill:SAND},L.near);
    for(let i=0;i<20;i++)el('ellipse',{cx:-600+i*190,cy:820+((i*71)%200),rx:60,ry:8,fill:'#c99c50',opacity:0.4},L.near);
    const dust=particles(L.fx,30,'#f6e2b0',6,[-200,500,2300,500],-12);return t=>{cl(t);dust(t);};},
  nile(S,o={}){const L=S.L;el('rect',{x:-900,y:-700,width:3800,height:1500,fill:o.dusk?'url(#skyDusk)':'url(#skyDay)'},L.sky);Props.sun(L.sky,300,o.dusk?430:150,o.dusk?1.6:1);const cl=clouds(L.sky,4,29,['#fff8ea','#fff1d6'],[60,220]);
    dunes(L.far,560,SAND2,4,30);Props.pyramid(L.far,1700,560,0.35);el('rect',{x:-900,y:560,width:3800,height:130,fill:o.flood?'#5d8fb0':NILE},L.far);
    const wv=waves(L.far,580,110,o.flood?['#6a9cbc','#5d8fb0']:['#4a9ac0','#3b8bb0'],1,3);const bt=Props.boat(L.far,600,640,0.35);
    for(let i=0;i<7;i++)Props.palm(L.mid,-500+i*460+((i*37)%120),700,0.5+((i*13)%5)/20);
    el('rect',{x:-900,y:700,width:3800,height:1000,fill:o.flood?'#5d8fb0':'#5a4a30'},L.mid);if(!o.flood){el('rect',{x:-900,y:700,width:3800,height:60,fill:'#6f8a3a'},L.mid);Props.wheat(L.mid,-700,2700,780,90);}
    el('rect',{x:-900,y:900,width:3800,height:800,fill:o.flood?'#4f84a8':'#4a3a24'},L.near);
    return t=>{cl(t);wv(t);tr(bt,`translate(${600+t*20} ${640+Math.sin(t)*4}) scale(0.35)`);};},
  mudhouse(S,o={}){const L=S.L;el('rect',{x:-900,y:-700,width:3800,height:1500,fill:'url(#skyDusk)'},L.sky);Props.sun(L.sky,1500,420,1.4);
    for(let i=0;i<6;i++){const hx=-500+i*520;box(L.far,hx,300,420,460,['#b8865a','#a8784e','#c49468'][i%3],{r:6});el('rect',{x:hx+170,y:560,width:90,height:200,fill:'#3a2414'},L.far);el('rect',{x:hx+40,y:380,width:70,height:60,fill:'#3a2414'},L.far);el('rect',{x:hx-10,y:288,width:440,height:24,fill:'#8a5a32'},L.far);}
    el('rect',{x:-900,y:760,width:3800,height:900,fill:'#b9915a'},L.near);for(let i=0;i<14;i++)el('ellipse',{cx:-600+i*260,cy:860+((i*53)%150),rx:80,ry:10,fill:'#9a7442',opacity:0.4},L.near);
    const dust=particles(L.fx,24,'#f6e2b0',7,[-200,400,2300,600],-8);return t=>dust(t);},
  temple(S,o={}){const L=S.L;el('rect',{x:-900,y:-700,width:3800,height:1600,fill:o.dark?'#3a2414':'#c9a46a'},L.far);glyphs(L.far,-600,-200,3400,560,o.dark?'#a8784e':'#7a4a22',5);
    for(let i=0;i<7;i++){const cx=-450+i*480;const c=el('g',{},L.mid);box(c,cx-80,-300,160,1060,o.dark?'#8a6a44':'#e0c890',{r:6});for(let k=0;k<5;k++)el('rect',{x:cx-80,y:-200+k*170,width:160,height:16,fill:o.dark?'#6b4a2a':'#b8934c'},c);
      shape(c,`M${cx-120} -300 q120 -110 240 0z`,o.dark?'#8a6a44':'#6f9a6a','R',5);}
    el('rect',{x:-900,y:760,width:3800,height:900,fill:o.dark?'#2a1a10':'#a8845a'},L.near);for(let i=0;i<16;i++)el('path',{d:`M${-700+i*230} 760 L${-900+i*270} 1600`,stroke:'#000',opacity:0.08,'stroke-width':5},L.near);
    const glow=el('rect',{x:-900,y:-700,width:3800,height:2400,fill:'#ff9a3a',opacity:o.dark?0.12:0.05},L.fx);return t=>op(glow,(o.dark?0.12:0.05)+0.03*Math.sin(t*5));},
  tomb(S,o={}){const L=S.L;el('rect',{x:-900,y:-700,width:3800,height:1600,fill:'#2a1a10'},L.far);box(L.far,-700,-120,3200,880,'#d9b46a',{r:0});glyphs(L.far,-650,-80,3100,760,'#7a3a1a',12);
    for(let i=0;i<5;i++){const fx=-300+i*600;el('path',{d:`M${fx} 200 q30 -80 60 0 v260 h-60z`,fill:'#2a5a8a',opacity:0.6},L.far);el('circle',{cx:fx+30,cy:140,r:40,fill:'#c8833a',opacity:0.6},L.far);}
    el('rect',{x:-900,y:760,width:3800,height:900,fill:'#3a2414'},L.near);const tor=[];for(const tx of[100,1820]){box(L.mid,tx-10,300,20,140,'#6b4424',{r:3});tor.push(el('path',{d:'',fill:'#ffb347'},L.mid));}
    const glow=el('rect',{x:-900,y:-700,width:3800,height:2400,fill:'#ff8a2a',opacity:0.14},L.fx);
    return t=>{tor.forEach((f,i)=>{const x=i?1820:100;f.setAttribute('d',`M${x-26} 300 q26 ${-80-12*Math.sin(t*12+i)} 52 0z`);});op(glow,0.12+0.04*Math.sin(t*7));};},
  palace(S,o={}){const u=BG.temple(S,{});const L=S.L;const th=el('g',{},L.back);box(th,1180,520,360,240,GOLD,{r:10});box(th,1220,340,280,200,'#c8333a',{r:10});
    for(let i=0;i<3;i++)el('rect',{x:-300+i*900,y:-200,width:160,height:700,fill:i%2?'#c8333a':LAPIS,opacity:0.85},L.far);return u;},
  duat(S){const L=S.L;el('rect',{x:-900,y:-700,width:3800,height:1600,fill:'#120c1e'},L.sky);el('rect',{x:-500,y:-400,width:2900,height:1900,fill:'url(#spot)'},L.sky);
    const st=particles(L.sky,60,'#ffd35a',41,[-400,-200,2700,900],-6);glyphs(L.far,-600,-100,3400,500,'#5a4a2a',17);el('rect',{x:-900,y:760,width:3800,height:900,fill:'#2a2034'},L.near);return t=>st(t);},
  reeds(S){const L=S.L;el('rect',{x:-900,y:-700,width:3800,height:1500,fill:'url(#skyDawn)'},L.sky);Props.sun(L.sky,960,380,1.8);el('rect',{x:-900,y:600,width:3800,height:200,fill:NILE},L.far);
    for(let i=0;i<9;i++)Props.palm(L.mid,-600+i*400,720,0.6);el('rect',{x:-900,y:720,width:3800,height:900,fill:'#7aa04a'},L.mid);Props.wheat(L.mid,-700,2700,790,110);el('rect',{x:-900,y:880,width:3800,height:800,fill:'#6a8a3a'},L.near);
    const p=particles(L.fx,40,'#fff6c0',8,[-200,0,2300,900],-20);return t=>p(t);},
});
