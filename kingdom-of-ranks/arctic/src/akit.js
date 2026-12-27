// Arctic kit: parka crew, polar bear, huts, snow, aurora, ships, interior
import * as E from './wkit.js';
export * from './wkit.js';
const {T,mkSet,mat,box,cyl,skyCanvas,toTex,ss,INK,rng,dirt,ground,human,planks,SKL,textCard}=E;
const El=(x,a,b,r,s=r,rot=0)=>{x.beginPath();x.ellipse(a,b,r,s,rot,0,7)};
const fs=(x,f,lw=9)=>{x.fillStyle=f;x.fill();x.strokeStyle=INK;x.lineWidth=lw;x.stroke()};
const HAIR=['#2a1a14','#5b3524','#8a6a40','#c8a050','#3a2418','#6a4a30','#2a1a14','#8a5a30','#b08850','#4a3020','#2a1a14'];
// hats
function hood(x,cx,hy,R){// fur trapper hat: dome + ear flaps + fur brim
 for(const sd of[-1,1]){x.beginPath();x.moveTo(cx+sd*R*.86,hy-110);x.quadraticCurveTo(cx+sd*R*1.12,hy-20,cx+sd*R*1.0,hy+70);x.quadraticCurveTo(cx+sd*R*.8,hy+86,cx+sd*R*.72,hy+40);x.lineTo(cx+sd*R*.7,hy-110);x.closePath();fs(x,'#6a5a48',8)}
 x.beginPath();x.moveTo(cx-R*.95,hy-100);x.quadraticCurveTo(cx-R*.98,hy-320,cx,hy-322);x.quadraticCurveTo(cx+R*.98,hy-320,cx+R*.95,hy-100);x.closePath();fs(x,'#5a6470',10);
 x.beginPath();x.roundRect(cx-R*1.05,hy-160,R*2.1,72,34);fs(x,'#8a7258',8);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=5;for(let k=-7;k<=7;k++){x.beginPath();x.moveTo(cx+k*R*.13,hy-150);x.lineTo(cx+k*R*.13+6,hy-100);x.stroke()}}
function wool(x,cx,hy,R,col='#5a6470'){x.beginPath();x.moveTo(cx-R*.98,hy-96);x.quadraticCurveTo(cx-R,hy-310,cx,hy-312);x.quadraticCurveTo(cx+R,hy-310,cx+R*.98,hy-96);x.closePath();fs(x,col,10);x.beginPath();x.roundRect(cx-R*1.02,hy-150,R*2.04,60,20);fs(x,col,8);x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=6;for(let k=-4;k<=4;k++){x.beginPath();x.moveTo(cx+k*R*.2,hy-150);x.lineTo(cx+k*R*.2,hy-92);x.stroke()}El(x,cx,hy-320,30,26);fs(x,'#e8e4dc',7)}
function capN(x,cx,hy,R){x.beginPath();x.moveTo(cx-R*.95,hy-100);x.quadraticCurveTo(cx-R*.9,hy-260,cx+R*.2,hy-262);x.quadraticCurveTo(cx+R*1.1,hy-250,cx+R*.95,hy-100);x.closePath();fs(x,'#1d2a4a',10);x.beginPath();x.moveTo(cx-R*.9,hy-100);x.quadraticCurveTo(cx+R*.3,hy-40,cx+R*1.35,hy-80);x.lineTo(cx+R*.9,hy-118);x.closePath();fs(x,'#111',6)}
const HATS={hood,wool,capN};
// crew: grey parka, plain (no insignia)
export function AP(i,o={}){const skin=o.skin||SKL[[0,3,7,5,0,3,7,0,5,3,7][i%11]],hair=o.hair||HAIR[i%11];
 const col=o.col||['#7a828c','#6a7480','#8a8478','#74808a'][i%4];
 const v={skin,lid:skin,hair,s:i*1.37,blush:o.cold?1:0,boots:'#2a2226',uni:col,uni2:'#4a4e56',pants:'#4a4e56',shirt:col,tie:col,belt:'#3a3430',f:{},arms:o.arms||[],beard:o.beard!==undefined?o.beard:(i%3==1?hair:null)};
 const hat=o.nohat?null:(o.hat||(i%2?'wool':'hood'));
 v.headFx=(x,cx,hy,R,t)=>{if(hat)HATS[hat](x,cx,hy,R,o.hatc)};
 v.bodyFx=(x,cx,t)=>{x.fillStyle='rgba(255,255,255,.12)';x.fillRect(cx-130,505,40,360);
  if(o.sweater){x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=8;for(let k=0;k<4;k++){x.beginPath();for(let j=-6;j<=6;j++)x.lineTo(cx+j*22,560+k*40+(j%2?14:0));x.stroke()}}
  else{x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=7;x.beginPath();x.moveTo(cx,510);x.lineTo(cx,880);x.stroke();for(let k=0;k<4;k++){El(x,cx+14,570+k*80,10);fs(x,'#3a3430',4)}x.fillStyle='rgba(0,0,0,.18)';x.fillRect(cx-110,700,70,60);x.fillRect(cx+40,700,70,60)}
  if(o.glasses){}};
 if(o.f)v.f={...o.f};if(o.walk)v.walk=1;if(o.tilt)v.tilt=o.tilt;return v}
export const CREW=(S,o,p,oo={})=>S.card(800,1200,600,(x,t)=>human(x,typeof o=='function'?o(t):o,t),{p,fps:30,...oo});
// polar bear
export function bearDraw(x,t,o={}){const w=o.walk?t*5:0;x.save();x.translate(400,0);if(o.flip)x.scale(-1,1);const bob=o.walk?Math.abs(Math.sin(w))*8:Math.sin(t*1.5)*3;
 for(const [lx,ph] of[[-170,0],[-90,1],[100,0],[180,1]]){const k=o.walk?Math.sin(w+ph*3)*26:0;x.beginPath();x.roundRect(lx-38+k,930,76,220,30);fs(x,'#ece8dc',8);x.beginPath();x.roundRect(lx-44+k,1120,88,40,14);fs(x,'#d8d0c0',6)}
 x.translate(0,-bob);El(x,-20,860,290,170);fs(x,'#f4f0e6',10);x.fillStyle='rgba(180,170,150,.25)';El(x,-20,950,250,60);x.fill();
 const hy=o.sniff?Math.sin(t*4)*10:0;x.beginPath();x.moveTo(170,760);x.quadraticCurveTo(250,700+hy,330,760+hy);x.lineTo(240,920);fs(x,'#f4f0e6',9);
 El(x,320,780+hy,96,78);fs(x,'#f4f0e6',9);El(x,400,800+hy,42,32);fs(x,'#ece6d6',7);El(x,436,794+hy,16,12);x.fillStyle=INK;x.fill();
 for(const s of[0,1]){El(x,270+s*40,712+hy,20,18);fs(x,'#ece6d6',6)}El(x,338,766+hy,9,10);x.fillStyle=INK;x.fill();
 if(o.growl){x.fillStyle='#7a2a2a';El(x,404,826+hy,26,12);x.fill()}x.restore()}
// hut 3D with lit window and snowy roof
export function hut(S,p,ry=0,s=1,lit=1){const g=new T.Group();const b=box(4.6*s,2.6*s,3.4*s,mat(toTex(planks(7,'#6a5444'))));b.position.y=1.3*s;g.add(b);
 const sh=new T.Shape();sh.moveTo(-2.6*s,0);sh.lineTo(0,1.3*s);sh.lineTo(2.6*s,0);sh.closePath();const rg=new T.ExtrudeGeometry(sh,{depth:3.8*s,bevelEnabled:false});rg.translate(0,2.6*s,-1.9*s);const r=new T.Mesh(rg,mat('#f4f6fa'));r.castShadow=true;g.add(r);
 const w=box(.9*s,.7*s,.06,new T.MeshBasicMaterial({color:lit?'#ffc870':'#2a3040'}));w.position.set(.9*s,1.5*s,1.72*s);g.add(w);const d=box(.9*s,1.8*s,.06,mat('#3a2a20'));d.position.set(-1.1*s,.9*s,1.72*s);g.add(d);
 const ch=box(.4*s,1.2*s,.4*s,mat('#4a4a50'));ch.position.set(1.4*s,3.4*s,-.6*s);g.add(ch);
 g.position.set(...p);g.rotation.y=ry;S.scene.add(g);g.traverse(m=>{if(m.isMesh&&m!==w){m.castShadow=m.receiveShadow=true}});
 if(lit){const wp=new T.Vector3(.9*s,1.5*s,1.9*s).applyAxisAngle(new T.Vector3(0,1,0),ry).add(new T.Vector3(...p));S.glow([wp.x,wp.y,wp.z],1.6*s,'rgba(255,190,100,.7)',.9)}return g}
export function snowMounds(S,seed=3,n=18,R0=8,R1=40){const r=rng(seed);for(let i=0;i<n;i++){const a=r()*6.28,d=R0+r()*(R1-R0),m=new T.Mesh(new T.SphereGeometry(1,10,6),mat('#e8eef6'));m.scale.set(1.5+r()*3,.4+r()*.8,1.5+r()*3);m.position.set(Math.cos(a)*d,-.1,Math.sin(a)*d-8);m.receiveShadow=true;S.scene.add(m)}}
export function snowPeaks(S,z=-70,col='#c8d0dc'){const r=rng(8);for(let i=0;i<10;i++){const h=12+r()*16,m=new T.Mesh(new T.ConeGeometry(10+r()*7,h,6),mat(col));m.position.set(-75+i*16+r()*5,h/2-1,z-r()*12);S.scene.add(m);const c=new T.Mesh(new T.ConeGeometry(4.5,h*.36,6),mat('#ffffff'));c.position.set(m.position.x,h-1-h*.18,m.position.z);S.scene.add(c)}}
export function iceSea(S,z,col='#3a5a7a'){const g=new T.Mesh(new T.PlaneGeometry(260,120),new T.MeshLambertMaterial({color:col}));g.rotation.x=-Math.PI/2;g.position.set(0,-.05,z-60);S.scene.add(g);const r=rng(4);for(let i=0;i<26;i++){const f=new T.Mesh(new T.CylinderGeometry(1,1.1,.3,6),mat('#f0f4fa'));f.scale.set(.6+r()*2.4,1,.5+r()*1.6);f.position.set(-70+r()*140,0,z-4-r()*50);S.scene.add(f)}}
export function ship(S,p,ry=0,s=1,col='#4a4e56'){const g=new T.Group();const sh=new T.Shape();sh.moveTo(-5,1);sh.lineTo(-4.4,-.4);sh.lineTo(4.4,-.4);sh.lineTo(5.6,1.3);sh.closePath();const geo=new T.ExtrudeGeometry(sh,{depth:1.8,bevelEnabled:false});geo.translate(0,0,-.9);g.add(new T.Mesh(geo,mat(col)));const d=box(2.4,1.4,1.4,mat('#d8d4c8'));d.position.set(-2.2,1.8,0);g.add(d);const f=cyl(.3,.34,1.8,mat('#2a2a30'),10);f.position.set(-2.2,3.2,0);g.add(f);for(const x of[0,2.6]){const m=cyl(.07,.07,4.4,mat('#3a2a1a'),6);m.position.set(x,3.2,0);g.add(m)}g.position.set(...p);g.rotation.y=ry;g.scale.setScalar(s);S.scene.add(g);g.traverse(q=>{if(q.isMesh)q.castShadow=true});return g}
export function sub(S,p,ry=0,s=1){const g=new T.Group();const h=new T.Mesh(new T.CapsuleGeometry(.7,7,4,10),mat('#3a3e46'));h.rotation.z=Math.PI/2;g.add(h);const t=box(1.4,1.2,.8,mat('#3a3e46'));t.position.set(.6,.9,0);g.add(t);g.position.set(...p);g.rotation.y=ry;g.scale.setScalar(s);S.scene.add(g);return g}
export function sealBoat(S,p,ry=0,s=1){const g=new T.Group();const sh=new T.Shape();sh.moveTo(-3,.9);sh.lineTo(-2.4,-.3);sh.lineTo(2.4,-.3);sh.lineTo(3.4,1.1);sh.closePath();const geo=new T.ExtrudeGeometry(sh,{depth:1.6,bevelEnabled:false});geo.translate(0,0,-.8);g.add(new T.Mesh(geo,mat('#c8283c')));const w=box(1.6,1.2,1.2,mat('#f4f1e6'));w.position.set(-1.2,1.5,0);g.add(w);const win=box(.5,.4,.02,new T.MeshBasicMaterial({color:'#ffc870'}));win.position.set(-1.2,1.6,.62);g.add(win);const m=cyl(.06,.06,3.6,mat('#3a2a1a'),6);m.position.set(.9,2.6,0);g.add(m);g.position.set(...p);g.rotation.y=ry;g.scale.setScalar(s);S.scene.add(g);g.traverse(q=>{if(q.isMesh)q.castShadow=true});return g}
export function rowboat(S,p,ry=0){const m=new T.Mesh(new T.CylinderGeometry(.6,.6,3,10,1,false,0,Math.PI),mat('#8a5a34',{side:T.DoubleSide}));m.rotation.z=Math.PI/2;m.rotation.y=ry;m.rotation.x=Math.PI;m.position.set(p[0],.55,p[2]);S.scene.add(m);return m}
export function crates(S,p,n=6,seed=2){const r=rng(seed);for(let i=0;i<n;i++){const s=.6+r()*.5;S.add(box(s,s,s,mat(toTex(planks(i+3,'#a8804c')))),[p[0]+(i%3)*1.1+r()*.2,s/2+(i>=3?.0:0),p[2]+Math.floor(i/3)*1.1])}}
// aurora + stars card (night)
export function aurora(S,p=[0,22,-80]){S.card(6000,1600,60,(x,t)=>{for(let b=0;b<3;b++){x.beginPath();for(let k=0;k<=60;k++){const a=k*100,y=500+b*180+Math.sin(k*.22+t*.25+b)*120+Math.sin(k*.07-t*.1)*160;k?x.lineTo(a,y):x.moveTo(a,y)}for(let k=60;k>=0;k--){const a=k*100,y=500+b*180+Math.sin(k*.22+t*.25+b)*120+Math.sin(k*.07-t*.1)*160;x.lineTo(a,y-300-b*60)}x.closePath();const g=x.createLinearGradient(0,0,0,1600);g.addColorStop(0,'rgba(120,90,220,0)');g.addColorStop(.35,b==1?'rgba(110,255,180,.35)':'rgba(80,230,170,.28)');g.addColorStop(.7,'rgba(60,140,200,0)');x.fillStyle=g;x.fill()}},{p,shadow:false,foot:0,face:1,fps:15})}
// snowfall overlay near camera (card)
export function snow(S,p,w=40,h=20,dens=180){S.card(2000,1000,50,(x,t)=>{const r=rng(9);x.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<dens;i++){const a=(r()*2000+Math.sin(t*.6+i)*40+t*30)%2000,b=(r()*1000+t*(60+r()*60))%1000,s=2+r()*5;x.beginPath();x.arc(a,b,s,0,7);x.fill()}},{p,shadow:false,foot:0,face:1,fps:15})}
// interior
export function hutInterior(sets,name){const S=sets[name]=mkSet({sky:skyCanvas([[0,'#1a1410'],[1,'#2a2018']],{clouds:0,seed:3}),fog:['#2a2018',14,40],hemi:['#ffd8a8','#3a2a20',.55],sun:['#ffc890',.55,[3,8,6]],sz:10});
 const fl=new T.Mesh(new T.PlaneGeometry(30,30),mat(toTex(planks(4,'#7a5a3a'),4,4)));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
 const wt=toTex(planks(9,'#8a6a48'),4,1);for(const [x,z,ry] of[[0,-4,0],[-6,0,Math.PI/2],[6,0,-Math.PI/2]]){const w=new T.Mesh(new T.PlaneGeometry(14,6),mat(wt));w.position.set(x,3,z);w.rotation.y=ry;w.receiveShadow=true;S.scene.add(w)}
 // stove
 const st=cyl(.6,.7,1.4,mat('#2a2a30'),12);S.add(st,[-4,.7,-2.6]);S.add(cyl(.12,.12,5,mat('#2a2a30'),8),[-4,3.5,-2.6]);S.glow([-4,.6,-2.0],1.4,'rgba(255,140,50,.9)',1);
 // table
 S.add(box(3.6,.12,1.6,mat('#8a6440')),[0,1.05,0]);for(const a of[-1.6,1.6])for(const b of[-.7,.7])S.add(box(.12,1,.12,mat('#6a4a30')),[a,.5,b]);
 // lamp
 S.add(cyl(.12,.16,.4,mat('#c8a050'),8),[.4,1.3,0]);S.glow([.4,1.6,0],1.8,'rgba(255,210,130,.9)',1);
 // shelves with cans
 S.add(box(4,.1,.5,mat('#6a4a30')),[3,2.2,-3.7]);for(let i=0;i<8;i++)S.add(cyl(.14,.14,.34,mat(['#c8283c','#d8c890','#5a7a8a'][i%3]),8),[1.4+i*.45,2.45,-3.6]);
 // radio
 S.add(box(1.1,.7,.6,mat('#3a3a34')),[4.2,1.45,-.2]);S.add(box(.9,.1,1.4,mat('#6a4a30')),[4.2,1.05,-.2]);S.glow([4.0,1.55,.12],.35,'rgba(120,255,140,.9)',1);
 // window (night blue)
 const w=box(1.2,.9,.05,new T.MeshBasicMaterial({color:'#2a3a6a'}));w.position.set(2,2.8,-3.95);S.scene.add(w);
 return S}
// date card set
export function dateCardSet(sets,cards){const S=sets.card=mkSet({sky:skyCanvas([[0,'#04081a'],[.4,'#0a1838'],[.5,'#12244a'],[1,'#0a1838']],{stars:1,seed:5}),fog:['#0a1838',14,60],hemi:['#d8e8ff','#102030',.6],sun:['#e0f0ff',.8,[4,10,8]],sz:10});
 const g=new T.Mesh(new T.PlaneGeometry(80,80),mat('#dfe8f2'));g.rotation.x=-Math.PI/2;g.receiveShadow=true;S.add(g);
 S.glow([0,2.2,-1.5],9,'rgba(120,200,255,.35)',.9);aurora(S,[0,8,-20]);
 S.card(1400,1000,420,(x,t)=>{const c=cards.find(c=>t>=c[3]-.05&&t<c[4]+.05);if(!c)return;const k=ss(c[3],c[3]+.3,t),b=1+Math.max(0,.1*(1-(t-c[3]-.3)*4))*(t>c[3]+.3);x.translate(700,470);x.scale(k*b,k*b);
  x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
  x.save();x.translate(0,-250);x.rotate(Math.sin(t*2)*.03);x.beginPath();x.roundRect(-300,-80,600,160,30);fs(x,'#f4f6fa',12);x.fillStyle='#1a3a6a';x.font='900 96px Inter';x.fillText(c[0],0,8);x.restore();
  let f=150;x.font=`900 ${f}px Inter`;while(x.measureText(c[1]).width>1320){f-=8;x.font=`900 ${f}px Inter`}x.strokeStyle=INK;x.lineWidth=22;x.strokeText(c[1],0,0);x.fillStyle='#fff';x.fillText(c[1],0,0);
  const n=parseInt(c[2].replace(/\D/g,''))||0,kk=ss(c[3]+.4,c[3]+1.6,t);x.font='900 90px Inter';x.strokeStyle=INK;x.lineWidth=14;const s='DAY '+Math.round(n*kk);x.strokeText(s,0,150);x.fillStyle='#9fe0ff';x.fillText(s,0,150)},{p:[0,.6,0],shadow:false,foot:0,face:1,fps:30});
 snow(S,[0,3,3],20,10,140);return S}
// outdoor arctic base
export const ASKY={day:[[0,'#3a6ab0'],[.3,'#8ab4e0'],[.5,'#e8f0f8'],[1,'#e8f0f8']],twi:[[0,'#0a1430'],[.3,'#3a4a80'],[.5,'#e8a080'],[1,'#e8a080']],night:[[0,'#02040c'],[.3,'#081030'],[.5,'#10204a'],[1,'#10204a']]};
export function arcticSet(sets,name,o={}){const sky=o.sky||'day';const S=sets[name]=mkSet({sky:skyCanvas(ASKY[sky],{clouds:sky=='day'?4:0,stars:sky=='night'?1:0,seed:o.seed||21}),fog:o.fog||(sky=='night'?['#10204a',25,110]:sky=='twi'?['#c8a0a0',30,120]:['#e8f0f8',30,130]),hemi:o.hemi||(sky=='night'?['#6a80c0','#202838',.45]:['#e0ecff','#a0a8b8',.8]),sun:o.sun||(sky=='night'?['#a0b8ff',.35,[-8,14,6]]:sky=='twi'?['#ffb080',.6,[-14,6,4]]:['#fff8f0',.75,[-10,13,9]]),sz:18});
 const gtx=dirt(o.seed||5,'#eef3f8','#e2e9f2','#f8fbff',{peb:12,pebc:'#c8d2de'});if(o.shore!=null){const g=new T.Mesh(new T.PlaneGeometry(140,60),new T.MeshLambertMaterial({map:toTex(gtx,8,4)}));g.rotation.x=-Math.PI/2;g.position.set(0,0,o.shore+30);g.receiveShadow=true;S.scene.add(g);iceSea(S,o.shore,sky=='night'?'#1a2a40':'#3a5a7a')}else S.add(ground(gtx,22));
 snowPeaks(S,o.pz||-70,sky=='night'?'#5a6888':'#c8d0dc');snowMounds(S,o.seed||3);if(sky=='night')aurora(S);return S}
