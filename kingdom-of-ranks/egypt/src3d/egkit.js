// Shared Egypt kit: characters, props, set helpers
import * as T from 'three';
import {INK,rng,cv,toTex,dirt,stones,planks,cloth,skyCanvas,paint,clamp,ss} from './tex.js';
import {mkSet,mat,box,cyl,ground,rock} from './eng.js';
import {human} from './chars.js';
export {INK,rng,cv,toTex,dirt,stones,planks,cloth,skyCanvas,paint,clamp,ss,mkSet,mat,box,cyl,ground,rock,human,T};
const SK=['#b8784a','#a86a3e','#c98a5c','#94552f','#c48552','#a06238'];
export const eg=(i,o={})=>({skin:SK[i%6],lid:SK[i%6],uni:SK[i%6],bare:1,kilt:'#f4ecd6',pants:SK[i%6],boots:'#a0713e',hat:i%3==0?'bald':'wig',hair:'#1d1626',wigc:'#1d1626',blush:0,s:i*1.7,...o});
export const CROSS=[{s:-1,x:70,y:650,e:[-150,690]},{s:1,x:-70,y:630,e:[150,680]}];
export const DOWN=[{s:-1,x:-150,y:850},{s:1,x:150,y:850}];
export const HIPS=[{s:-1,x:-120,y:800,e:[-230,640]},{s:1,x:120,y:800,e:[230,640]}];
export const UP2=t=>[{s:-1,x:-190,y:170+Math.sin(t*6)*20,e:[-260,400]},{s:1,x:190,y:170-Math.sin(t*6)*20,e:[260,400]}];
export const POINT=[{s:-1,x:-150,y:850},{s:1,x:330,y:470,e:[240,520]}];
export const FIST=t=>[{s:-1,x:-170,y:820},{s:1,x:150+Math.sin(t*5)*20,y:170,e:[250,400]}];
export const PULL=[{s:-1,x:-260,y:560,e:[-200,640]},{s:1,x:-200,y:600,e:[60,660]}];
export const HOLD=(item)=>[{s:-1,x:-150,y:850},{s:1,x:150,y:600,e:[250,720],item}];
export const H=(S,o,p,oo={})=>S.card(800,1200,600,(x,t)=>human(x,typeof o=='function'?o(t):o,t),{p,...oo});
// --- textures
export function glyphTex(seed,base='#e2b878',w=1024,h=1024,o={}){return paint(w,h,(x)=>{const r=rng(seed);x.fillStyle=base;x.fillRect(0,0,w,h);
 for(let i=0;i<40;i++){x.globalAlpha=.12;x.fillStyle=r()<.5?'#b98a52':'#f2d29a';x.beginPath();x.ellipse(r()*w,r()*h,40+r()*120,20+r()*50,0,0,7);x.fill()}x.globalAlpha=1;
 const cols=o.cols||8,cw=w/cols;x.strokeStyle='rgba(27,20,48,.55)';x.lineWidth=4;for(let c=1;c<cols;c++){x.beginPath();x.moveTo(c*cw,0);x.lineTo(c*cw,h);x.stroke()}
 const pal=o.pal||['#2b4f9a','#b8402e','#2f7a5a','#1b1430'];
 for(let c=0;c<cols;c++)for(let y=30;y<h-40;y+=cw*.8){const X=c*cw+cw/2,Y=y+cw*.35,k=r()*7|0,s=cw*.28;x.strokeStyle=INK;x.lineWidth=5;x.fillStyle=pal[r()*pal.length|0];x.beginPath();
  if(k==0){x.ellipse(X,Y,s,s*.7,0,0,7);x.fill();x.stroke();x.beginPath();x.arc(X,Y,s*.25,0,7);x.fillStyle=INK;x.fill()}
  else if(k==1){x.arc(X,Y-s*.4,s*.35,0,7);x.moveTo(X,Y-s*.05);x.lineTo(X,Y+s);x.moveTo(X-s*.6,Y+s*.2);x.lineTo(X+s*.6,Y+s*.2);x.lineWidth=9;x.strokeStyle=pal[0];x.stroke()}
  else if(k==2){x.moveTo(X-s,Y+s*.6);x.quadraticCurveTo(X-s*.2,Y-s,X+s*.7,Y-s*.4);x.lineTo(X+s,Y-s*.55);x.lineTo(X+s*.6,Y-s*.1);x.quadraticCurveTo(X+s*.2,Y+s*.5,X-s,Y+s*.6);x.fill();x.stroke()}
  else if(k==3){for(let q=-1;q<=1;q++){x.moveTo(X-s,Y+q*s*.4);x.lineTo(X+s,Y+q*s*.4)}x.stroke()}
  else if(k==4){x.moveTo(X-s,Y+s*.5);x.lineTo(X,Y-s*.7);x.lineTo(X+s,Y+s*.5);x.closePath();x.fill();x.stroke()}
  else if(k==5){x.moveTo(X-s,Y);for(let q=0;q<5;q++)x.lineTo(X-s+q*s*.5+s*.25,Y+(q%2?-s*.4:s*.4));x.stroke()}
  else{x.rect(X-s*.6,Y-s*.6,s*1.2,s*1.2);x.fill();x.stroke()}}})}
export const mudTex=(seed,base='#c08a58')=>paint(512,512,(x,w,h)=>{const r=rng(seed);x.fillStyle=base;x.fillRect(0,0,w,h);for(let j=0;j<12;j++)for(let i=0;i<6;i++){x.globalAlpha=.25;x.fillStyle=r()<.5?'#a87444':'#d8a46c';x.fillRect(i*86+(j%2)*43-20,j*43,80,38)}x.globalAlpha=.5;x.strokeStyle=INK;x.lineWidth=2;for(let j=0;j<12;j++){x.beginPath();x.moveTo(0,j*43);x.lineTo(w,j*43);x.stroke()}x.globalAlpha=1});
// --- set helpers
export function desertGround(S,seed=7,c=['#eec48a','#d4995c','#fde0aa']){S.add(ground(dirt(seed,c[0],c[1],c[2],{peb:60,pebc:'#d8a870'}),22))}
export function cliffs(S,col='#d98c5a',L=[[-34,-60,24,16,12,1],[0,-72,30,22,14,2],[34,-58,26,15,12,3],[60,-40,20,12,10,4],[-60,-38,20,12,10,5]]){L.forEach(([x,z,a,b,c,s])=>S.add(rock(s,a,b,c,mat(col),3,.14),[x,-b*.15,z]))}
export function column(S,p,h=5.2,r=.42,m,cap){const c=cyl(r*.92,r,h,m,20);S.add(c,[p[0],h/2,p[2]]);const k=cyl(r*1.45,r*.9,.55,cap,20);S.add(k,[p[0],h+.27,p[2]]);S.add(box(r*2.6,.22,r*2.6,cap),[p[0],h+.62,p[2]])}
export function palm(S,p,s=1){return S.card(700,1100,170/s,(x,t)=>{x.lineCap='round';const sw=Math.sin(t*1.3+p[0])*10;x.strokeStyle=INK;x.lineWidth=40;x.beginPath();x.moveTo(350,1090);x.quadraticCurveTo(320,600,350+sw,300);x.stroke();x.strokeStyle='#a0713e';x.lineWidth=26;x.stroke();x.strokeStyle='rgba(27,20,48,.4)';x.lineWidth=4;for(let y=360;y<1080;y+=46){x.beginPath();x.moveTo(330,y);x.lineTo(362,y-12);x.stroke()}
 for(const[a,l]of[[-2.6,300],[-2.2,330],[-1.8,300],[-1.2,280],[-.8,320],[-.4,300],[3.1,260],[0,250]]){const ex=350+sw+Math.cos(a)*l,ey=300+Math.sin(a)*l*.7+90;for(const[w,c]of[[30,INK],[18,'#4f9a44']]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(350+sw,300);x.quadraticCurveTo((350+sw+ex)/2,Math.min(300,ey)-90,ex,ey);x.stroke()}}},{p,shadow:true,blob:0,face:.7,fps:10,foot:10})}
export function textCard(S,txt,p,t0,col='#d8283c',w=900,fs=150,sub,t1=1e9,sc=1){return S.card(w,sub?420:300,600/sc,(x,t)=>{const k=ss(t0,t0+.22,t),b=1+Math.max(0,.18*(1-(t-t0-.2)*5))*(t>t0+.2);x.translate(w/2,sub?190:150);x.rotate(-.04);x.scale(k*b*.9,k*b*.9);x.fillStyle='#fff6da';x.strokeStyle=INK;x.lineWidth=14;x.beginPath();x.roundRect(-w/2+30,-110,w-60,sub?320:220,26);x.fill();x.stroke();x.fillStyle=col;let f=fs;x.font=`900 ${f}px Inter`;while(x.measureText(txt).width>w-110){f-=6;x.font=`900 ${f}px Inter`}x.textAlign='center';x.textBaseline='middle';x.fillText(txt,0,6);if(sub){x.fillStyle=INK;let g=64;x.font=`900 ${g}px Inter`;while(x.measureText(sub).width>w-110){g-=4;x.font=`900 ${g}px Inter`}x.fillText(sub,0,140)}},{p,show:t=>t>t0&&t<t1,shadow:false,foot:0,face:1})}
// generic painted prop card (drawn once unless fps given)
export function prop(S,w,h,ppu,draw,p,o={}){return S.card(w,h,ppu,draw,{p,face:.6,fps:o.fps||4,blob:o.blob??.8,...o})}
export const water=(S,y=0,size=[60,30],pos=[0,0,-8],col='#3f8fc0')=>{const tx=toTex(paint(512,512,(x,w,h)=>{x.fillStyle=col;x.fillRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=6;const r=rng(3);for(let i=0;i<40;i++){const a=r()*w,b=r()*h,l=30+r()*60;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+l/2,b-8,a+l,b);x.stroke()}}),6,3);const m=new T.Mesh(new T.PlaneGeometry(...size),new T.MeshLambertMaterial({map:tx}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;S.add(m,[pos[0],y,pos[2]]);(S.tick=S.tick||[]).push(t=>{tx.offset.set(t*.02,t*.006)});return m};
export function mudhouse(S,p,ry=0,s=1,seed=1){const g=new T.Group(),m=mat(toTex(mudTex(seed),1,1));const b=box(3*s,2.3*s,2.6*s,m);b.position.y=1.15*s;g.add(b);const d=box(.8*s,1.5*s,.06,mat('#3a2440'));d.position.set(-.6*s,.75*s,1.3*s+.02);g.add(d);const w=box(.5*s,.4*s,.06,mat('#3a2440'));w.position.set(.8*s,1.5*s,1.3*s+.02);g.add(w);const rf=box(3.2*s,.15*s,2.8*s,mat('#9a6a3c'));rf.position.y=2.35*s;g.add(rf);g.position.set(...p);g.rotation.y=ry;S.scene.add(g);return g}
export function pyramid(S,p,s=10,col='#e6be82',seed=2){const t=toTex(stones(seed,[col,'#dcb072','#efcc94'],{rows:10,n:8,rad:4}),3,3);const g=new T.ConeGeometry(s*.72,s,4,1);const m=new T.Mesh(g,mat(t));m.rotation.y=Math.PI/4;m.castShadow=m.receiveShadow=true;S.add(m,[p[0],s/2,p[2]]);return m}
export function jar(S,p,s=1,col='#c0703e'){const pts=[[0,0],[.14,0],[.22,.12],[.25,.3],[.2,.48],[.1,.56],[.12,.62],[0,.62]].map(([a,b])=>new T.Vector2(a*s,b*s));const m=new T.Mesh(new T.LatheGeometry(pts,14),mat(col));m.castShadow=m.receiveShadow=true;S.add(m,p);return m}
export function sack(S,p,s=1){const pts=[[0,0],[.26,.02],[.32,.2],[.3,.42],[.18,.56],[.08,.6],[.13,.7],[0,.7]].map(([a,b])=>new T.Vector2(a*s,b*s));const m=new T.Mesh(new T.LatheGeometry(pts,12),mat(toTex(cloth(5,'#d8c08a',{seams:3}))));m.castShadow=m.receiveShadow=true;S.add(m,p);return m}
export function table(S,p,w=2.4,d=1,h=.8,col='#8a5a32'){const m=mat(col);S.add(box(w,.08,d,m),[p[0],h,p[2]]);for(const a of[-1,1])for(const b of[-1,1])S.add(box(.08,h,.08,m),[p[0]+a*(w/2-.1),h/2,p[2]+b*(d/2-.1)])}
export function reeds(S,L,c='#5f9a3e'){const tx=toTex(paint(256,256,x=>{x.lineCap='round';for(const[w,k]of[[13,INK],[7,c]]){x.strokeStyle=k;x.lineWidth=w;for(let i=-4;i<5;i++){x.beginPath();x.moveTo(128+i*6,252);x.quadraticCurveTo(128+i*10,140,128+i*20,30+Math.abs(i)*14);x.stroke()}}x.fillStyle='#8a5a32';for(let i=-2;i<3;i+=2){x.beginPath();x.ellipse(128+i*20,36+Math.abs(i)*14,8,20,0,0,7);x.fill()}}));L.forEach(([a,b,s])=>{const m=new T.Mesh(new T.PlaneGeometry(1.2,1.2),new T.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.3,side:T.DoubleSide}));m.position.set(a,.55*s,b);m.scale.setScalar(s);m.layers.set(1);S.scene.add(m)})}
export function boat(S,p,ry=0,s=1){const g=new T.Group(),sh=new T.Shape();sh.moveTo(-2,.5);sh.quadraticCurveTo(0,-.4,2,.5);sh.lineTo(1.6,.25);sh.quadraticCurveTo(0,-.05,-1.6,.25);sh.closePath();const geo=new T.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:false});geo.translate(0,0,-.35);const m=new T.Mesh(geo,mat('#a8743e'));m.castShadow=true;g.add(m);const ms=cyl(.04,.04,2.4,mat('#7a4a30'),6);ms.position.y=1.3;g.add(ms);const sl=new T.Mesh(new T.PlaneGeometry(1.3,1.6),mat('#f4ecd6',{side:T.DoubleSide}));sl.position.set(0,1.5,0);g.add(sl);g.position.set(...p);g.rotation.y=ry;g.scale.setScalar(s);S.scene.add(g);(S.tick=S.tick||[]).push(t=>{g.position.y=p[1]+Math.sin(t*1.4+p[0])*.04;g.rotation.z=Math.sin(t*1.1)*.03});return g}
// painted items for hands
export const papyrus=(open=1)=>(x,a,b)=>{x.save();x.translate(a,b-20);x.rotate(-.15);x.fillStyle='#f2e2b0';x.strokeStyle=INK;x.lineWidth=7;x.beginPath();x.roundRect(-20,-120*open-20,150,140*open+20,8);x.fill();x.stroke();x.strokeStyle='rgba(27,20,48,.6)';x.lineWidth=4;for(let i=0;i<4*open;i++){x.beginPath();x.moveTo(5,-110*open+i*28);x.lineTo(110,-110*open+i*28);x.stroke()}x.restore()};
export const brush=(x,a,b)=>{x.strokeStyle=INK;x.lineWidth=12;x.beginPath();x.moveTo(a-10,b+20);x.lineTo(a+40,b-90);x.stroke();x.strokeStyle='#c8a060';x.lineWidth=6;x.stroke()};
export const stick=(x,a,b)=>{x.strokeStyle=INK;x.lineWidth=22;x.beginPath();x.moveTo(a,b+80);x.lineTo(a+20,b-260);x.stroke();x.strokeStyle='#8a5a32';x.lineWidth=12;x.stroke()};
export const cup=(x,a,b)=>{x.beginPath();x.moveTo(a-34,b-70);x.lineTo(a+34,b-70);x.lineTo(a+24,b+10);x.lineTo(a-24,b+10);x.closePath();x.fillStyle='#b5683a';x.fill();x.strokeStyle=INK;x.lineWidth=7;x.stroke();x.fillStyle='#e8d090';x.beginPath();x.ellipse(a,b-70,34,10,0,0,7);x.fill();x.stroke()};
export const shard=(x,a,b)=>{x.beginPath();x.moveTo(a-60,b-90);x.lineTo(a+70,b-110);x.lineTo(a+90,b);x.lineTo(a-40,b+20);x.closePath();x.fillStyle='#d88a5a';x.fill();x.strokeStyle=INK;x.lineWidth=7;x.stroke();x.strokeStyle='rgba(27,20,48,.7)';x.lineWidth=4;for(let i=0;i<3;i++){x.beginPath();x.moveTo(a-40,b-70+i*28);x.lineTo(a+60,b-80+i*28);x.stroke()}};
export const hook=(x,a,b)=>{x.strokeStyle=INK;x.lineWidth=12;x.beginPath();x.moveTo(a,b);x.lineTo(a+150,b-170);x.quadraticCurveTo(a+175,b-200,a+150,b-215);x.stroke();x.strokeStyle='#c0c6cc';x.lineWidth=6;x.stroke()};
export const sickle=(x,a,b)=>{x.strokeStyle=INK;x.lineWidth=16;x.beginPath();x.moveTo(a,b+40);x.lineTo(a,b-30);x.stroke();x.beginPath();x.arc(a+50,b-30,55,3.3,6.0);x.stroke();x.strokeStyle='#c0c6cc';x.lineWidth=8;x.stroke()};
export const bow=(x,a,b)=>{x.strokeStyle=INK;x.lineWidth=14;x.beginPath();x.arc(a-40,b,170,-1.1,1.1);x.stroke();x.strokeStyle='#8a5a32';x.lineWidth=8;x.stroke();x.strokeStyle='#eee';x.lineWidth=3;x.beginPath();x.moveTo(a-40+170*Math.cos(-1.1),b+170*Math.sin(-1.1));x.lineTo(a-40+170*Math.cos(1.1),b+170*Math.sin(1.1));x.stroke()};
export const crook=(x,a,b)=>{x.lineCap='round';x.strokeStyle=INK;x.lineWidth=20;x.beginPath();x.moveTo(a,b+90);x.lineTo(a+10,b-180);x.quadraticCurveTo(a+20,b-250,a+80,b-230);x.stroke();x.strokeStyle='#f0c64a';x.lineWidth=11;x.stroke();x.strokeStyle='#2b4f9a';x.lineWidth=11;x.setLineDash([16,16]);x.beginPath();x.moveTo(a,b+90);x.lineTo(a+10,b-180);x.stroke();x.setLineDash([])};
// camera key around a target: [t, target, dist, yaw(deg), height above target, fov]
export const K=(t,tg,d,yaw,dh=0,fov=46)=>{const a=yaw*Math.PI/180;return[t,tg[0]+Math.sin(a)*d,tg[1]+dh,tg[2]+Math.cos(a)*d,tg[0],tg[1],tg[2],fov]};
// --- rank card set (shared). cards: [[title,sub,badge,t0,t1],...]
export function badge(x,b){const G='#f0c64a';x.lineCap=x.lineJoin='round';x.strokeStyle=G;x.fillStyle=G;
 if(b=='FARM'){x.lineWidth=16;x.beginPath();x.moveTo(-10,90);x.quadraticCurveTo(-20,-20,10,-90);x.stroke();for(let i=0;i<5;i++){x.beginPath();x.ellipse(i%2?18:-18,-70+i*28,14,24,i%2?.5:-.5,0,7);x.fill()}}
 if(b=='BUILD'){x.beginPath();x.moveTo(-100,80);x.lineTo(0,-90);x.lineTo(100,80);x.closePath();x.fill();x.strokeStyle='#3a2414';x.lineWidth=6;for(let i=1;i<4;i++){x.beginPath();x.moveTo(-100+i*25,80-i*42);x.lineTo(100-i*25,80-i*42);x.stroke()}}
 if(b=='SCRIBE'){x.beginPath();x.roundRect(-70,-80,110,160,10);x.fill();x.fillStyle='#3a2414';x.beginPath();x.arc(-40,-50,12,0,7);x.arc(-2,-50,12,0,7);x.fill();x.lineWidth=12;x.beginPath();x.moveTo(50,90);x.lineTo(95,-80);x.stroke()}
 if(b=='SOLD'){x.lineWidth=20;x.beginPath();x.moveTo(-60,90);x.lineTo(-20,20);x.quadraticCurveTo(10,-60,80,-80);x.quadraticCurveTo(40,-20,20,30);x.stroke();x.fillRect(-90,40,70,18)}
 if(b=='PRIEST'){x.lineWidth=18;x.beginPath();x.ellipse(0,-50,34,44,0,0,7);x.stroke();x.beginPath();x.moveTo(0,-6);x.lineTo(0,95);x.moveTo(-60,15);x.lineTo(60,15);x.stroke()}
 if(b=='VIZ'){x.fillStyle='#f2e2b0';x.beginPath();x.roundRect(-90,-70,180,140,12);x.fill();x.strokeStyle='#3a2414';x.lineWidth=6;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-65,-40+i*28);x.lineTo(65,-40+i*28);x.stroke()}x.strokeStyle=G;x.lineWidth=14;x.beginPath();x.moveTo(-100,-80);x.lineTo(-100,80);x.moveTo(100,-80);x.lineTo(100,80);x.stroke()}
 if(b=='PH'){x.lineWidth=16;x.beginPath();x.moveTo(-50,90);x.lineTo(20,-60);x.quadraticCurveTo(45,-95,70,-60);x.stroke();x.strokeStyle='#4f7fd0';x.beginPath();x.moveTo(50,90);x.lineTo(-30,-60);x.moveTo(-30,-60);x.lineTo(-70,-20);x.moveTo(-30,-60);x.lineTo(-45,-10);x.moveTo(-30,-60);x.lineTo(-15,-12);x.stroke()}}
export function cardSet(sets,cards){const S=sets.card=mkSet({sky:skyCanvas([[0,'#1a0c08'],[.4,'#3a2414'],[.5,'#5a3418'],[1,'#3a2414']],{stars:1,seed:5}),fog:['#2a160c',14,60],hemi:['#ffd8a0','#3a2414',.6],sun:['#ffe0a0',.8,[4,10,8]],sz:10});
 const fl=mat(toTex(stones(11,['#4a2c18','#3e2414','#553420'],{rows:8,n:8,rad:6}),6,6));const g=new T.Mesh(new T.PlaneGeometry(80,80),fl);g.rotation.x=-Math.PI/2;g.receiveShadow=true;S.add(g);
 [-5,5].forEach(x=>{const c=cyl(.6,.7,9,mat(toTex(glyphTex(70+x,'#c8964e',512,1024,{cols:3}),2,1)),20);S.add(c,[x,4.5,-4])});
 const gl=S.glow([0,2.2,-1.5],9,'rgba(255,200,110,.55)',.9);
 S.card(1400,900,420,(x,t)=>{const c=cards.find(c=>t>=c[3]-.05&&t<c[4]+.05);if(!c)return;const k=ss(c[3],c[3]+.3,t),b=1+Math.max(0,.12*(1-(t-c[3]-.3)*4))*(t>c[3]+.3);x.translate(700,450);x.scale(k*b,k*b);
  x.fillStyle='#24140c';x.strokeStyle='#f0c64a';x.lineWidth=14;x.beginPath();x.arc(0,-190,140,0,7);x.fill();x.stroke();x.save();x.translate(0,-190);badge(x,c[2]);x.restore();
  x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';let f=170;x.font=`900 ${f}px Inter`;while(x.measureText(c[0]).width>1300){f-=8;x.font=`900 ${f}px Inter`}x.strokeStyle=INK;x.lineWidth=22;x.strokeText(c[0],0,80);x.fillStyle='#fff';x.fillText(c[0],0,80);
  x.fillStyle='#f0c64a';x.fillRect(-260,175,520,8);let g2=80;x.font=`900 ${g2}px Inter`;while(x.measureText(c[1]).width>1300){g2-=4;x.font=`700 ${g2}px Inter`}x.fillStyle='#ffe6a8';x.fillText(c[1],0,240)},{p:[0,.6,0],shadow:false,foot:0,face:1,fps:30});
 for(let i=0;i<14;i++){const a=i/14*6.28;S.glow([Math.cos(a)*6,1+Math.sin(i*3)*2.5,-3+Math.sin(a)*3],.35,'rgba(255,220,150,.9)',.8)}
 return S}
export const cardShot=(t0,t1)=>[t0,t1,'card',[[t0,0,1.75,5.6,0,1.7,0,42],[t1,0,1.7,4.5,0,1.65,0,42]],[3,10,.7],[0,1]];
export function horseCard(S,p,o={}){return S.card(1300,1000,520,(x,t)=>{const g=t*(o.gal??9);x.lineCap=x.lineJoin='round';const c=o.col||'#f2ece0',c2=o.col2||'#d8cfc0';const legs=[[430,1],[520,-1],[850,1],[940,-1]];
 for(const[lx,s]of legs){const a=Math.sin(g+s*1.6+lx*.01)*.5;x.save();x.translate(lx,560);x.rotate(a);for(const[w,k]of[[44,INK],[30,s>0?c:c2]]){x.strokeStyle=k;x.lineWidth=w;x.beginPath();x.moveTo(0,0);x.lineTo(0,300);x.stroke()}x.fillStyle=INK;x.fillRect(-20,290,40,30);x.restore()}
 x.beginPath();x.ellipse(680,500,330,150,0,0,7);x.fillStyle=c;x.fill();x.strokeStyle=INK;x.lineWidth=12;x.stroke();
 x.beginPath();x.moveTo(930,430);x.quadraticCurveTo(1030,250,1100,180);x.lineTo(1200,240);x.quadraticCurveTo(1150,330,1060,470);x.closePath();x.fill();x.stroke();
 x.beginPath();x.ellipse(1170,220,90,52,.5,0,7);x.fill();x.stroke();x.fillStyle=INK;x.beginPath();x.arc(1160,195,12,0,7);x.fill();
 x.strokeStyle=o.mane||'#5a3a2a';x.lineWidth=26;x.beginPath();x.moveTo(960,410);x.quadraticCurveTo(1040,260,1090,190);x.stroke();x.beginPath();x.moveTo(355,470);x.quadraticCurveTo(280,560+Math.sin(g)*30,300,700);x.stroke();
 if(o.plume){x.fillStyle=o.plume;x.beginPath();x.ellipse(1130,110,30,70,.3,0,7);x.fill();x.strokeStyle=INK;x.lineWidth=6;x.stroke()}},{p,fps:30,face:.0,shadow:true,blob:2.5,...o.card})}
export function chariot(S,p,ry=0,o={}){const g=new T.Group(),m=mat(o.col||'#c8903e'),dk=mat('#6a3a24');const pl=box(1.2,.08,.9,m);pl.position.set(0,.62,0);g.add(pl);const fr=box(.08,.55,.9,m);fr.position.set(.6,.9,0);g.add(fr);for(const z of[-.45,.45]){const s=box(1.2,.4,.05,m);s.position.set(0,.85,z);g.add(s)}
 const W=[];for(const z of[-.55,.55]){const w=new T.Group();const r=new T.Mesh(new T.TorusGeometry(.5,.05,6,20),dk);w.add(r);for(let i=0;i<6;i++){const sp=box(.03,1,.03,dk);sp.rotation.z=i*Math.PI/6;w.add(sp)}w.position.set(0,.52,z);g.add(w);W.push(w)}
 const pole=box(2.4,.06,.06,dk);pole.position.set(1.6,.6,0);g.add(pole);g.position.set(...p);g.rotation.y=ry;S.scene.add(g);g.userData.W=W;return g}
