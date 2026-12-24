import * as T from 'three';
import {INK,rng,cv,toTex,dirt,stones,planks,cloth,skyCanvas,paint,clamp,ss} from './tex.js';
import {mkSet,mat,box,cyl,ground,rock} from './eng.js';
import {human} from './chars.js';
const SK=['#b8784a','#a86a3e','#c98a5c','#94552f','#c48552','#a06238'];
const LID=c=>c;
export const eg=(i,o={})=>({skin:SK[i%6],lid:SK[i%6],uni:SK[i%6],bare:1,kilt:'#f4ecd6',pants:SK[i%6],boots:'#a0713e',hat:i%3==0?'bald':'wig',hair:'#1d1626',wigc:'#1d1626',blush:0,s:i*1.7,...o});
export const CROSS=[{s:-1,x:70,y:650,e:[-150,690]},{s:1,x:-70,y:630,e:[150,680]}];
export const DOWN=[{s:-1,x:-150,y:850},{s:1,x:150,y:850}];
const H=(S,o,p,oo={})=>S.card(800,1200,600,(x,t)=>human(x,typeof o=='function'?o(t):o,t),{p,...oo});
// painted hieroglyph wall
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
function column(S,p,h=5.2,r=.42,m,cap){const c=cyl(r*.92,r,h,m,20);S.add(c,[p[0],h/2,p[2]]);const k=cyl(r*1.45,r*.9,.55,cap,20);S.add(k,[p[0],h+.27,p[2]]);S.add(box(r*2.6,.22,r*2.6,cap),[p[0],h+.62,p[2]])}
function palm(S,p,s=1){return S.card(700,1100,170*1/s,(x,t)=>{x.lineCap='round';const sw=Math.sin(t*1.3+p[0])*10;x.strokeStyle=INK;x.lineWidth=40;x.beginPath();x.moveTo(350,1090);x.quadraticCurveTo(320,600,350+sw,300);x.stroke();x.strokeStyle='#a0713e';x.lineWidth=26;x.stroke();x.strokeStyle='rgba(27,20,48,.4)';x.lineWidth=4;for(let y=360;y<1080;y+=46){x.beginPath();x.moveTo(330,y);x.lineTo(362,y-12);x.stroke()}
 for(const[a,l]of[[-2.6,300],[-2.2,330],[-1.8,300],[-1.2,280],[-.8,320],[-.4,300],[3.1,260],[0,250]]){const ex=350+sw+Math.cos(a)*l,ey=300+Math.sin(a)*l*.7+90;for(const[w,c]of[[30,INK],[18,'#4f9a44']]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(350+sw,300);x.quadraticCurveTo((350+sw+ex)/2,Math.min(300,ey)-90,ex,ey);x.stroke()}}},{p,shadow:true,blob:0,face:.7,fps:10,foot:10})}
export function textCard(S,txt,p,t0,col='#d8283c',w=900,fs=150,sub,t1=1e9){return S.card(w,sub?420:300,600,(x,t)=>{const k=ss(t0,t0+.22,t),b=1+Math.max(0,.18*(1-(t-t0-.2)*5))*(t>t0+.2);x.translate(w/2,sub?190:150);x.rotate(-.04);x.scale(k*b*.9,k*b*.9);x.fillStyle='#fff6da';x.strokeStyle=INK;x.lineWidth=14;x.beginPath();x.roundRect(-w/2+30,-110,w-60,sub?320:220,26);x.fill();x.stroke();x.fillStyle=col;x.font=`900 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,0,6);if(sub){x.fillStyle=INK;x.font='900 64px Inter';x.fillText(sub,0,140)}},{p,show:t=>t>t0&&t<t1,shadow:false,foot:0,face:1})}
export const sets={};
// A: temple courtyard at sunset, strikers seated behind a stone ledge
{const S=sets.court=mkSet({sky:skyCanvas([[0,'#3a4fb8'],[.28,'#8a7ad0'],[.42,'#ffb07a'],[.5,'#ffcf8a'],[1,'#ffcf8a']],{clouds:6,cc:'#ffe6c8',ck:'rgba(255,150,110,.5)',seed:12}),fog:['#ffc08a',26,120],hemi:['#c8b8ff','#d8946a',.72],sun:['#ffd8a0',.72,[11,8,7]],sz:14});
 S.add(ground(dirt(7,'#eec48a','#d4995c','#fde0aa',{peb:60,pebc:'#d8a870'}),22));
 const wall=mat(toTex(glyphTex(3),3,1)),wall2=mat(toTex(glyphTex(5,'#d9ac6c'),1,1)),sand=mat('#e8bf82'),cap=mat(toTex(glyphTex(9,'#e9c48c',512,512,{cols:4,pal:['#2f7a5a','#2b4f9a']}),3,1));
 // pylon gateway behind
 for(const s of[-1,1]){const g=new T.Mesh(new T.CylinderGeometry(3.4,4.6,9,4,1),wall2);g.rotation.y=Math.PI/4;g.scale.set(1,1,.42);g.castShadow=g.receiveShadow=true;S.add(g,[s*5.2,4.5,-11])}
 S.add(box(4,5.6,1.4,wall),[0,2.8,-11]);S.add(box(2.2,3.8,.2,mat('#2a1d3c')),[0,1.9,-10.25]);
 S.add(box(26,3.2,.8,wall),[0,1.6,-14]);
 [-7,-3.6,3.6,7].forEach(x=>column(S,[x,0,-6.2],5.4,.48,mat(toTex(glyphTex(20+x|0,'#e4bb7e',512,1024,{cols:3}),2,1)),cap));
 S.add(box(18,.5,1.4,sand),[0,.25,-6.2]);
 // cliffs far
 [[-34,-60,24,16,12,1],[0,-72,30,22,14,2],[34,-58,26,15,12,3],[60,-40,20,12,10,4],[-60,-38,20,12,10,5]].forEach(([x,z,a,b,c,s])=>S.add(rock(s,a,b,c,mat('#d98c5a'),3,.14),[x,-b*.15,z]));
 [[-11,-4],[10.5,-3.5],[-14,-9],[13,-9.5]].forEach(([x,z],i)=>palm(S,[x,0,z],1+i*.1));
 // ledge (workers sit behind it)
 const st=mat(toTex(stones(4,['#e0b67a','#d6a86a','#ebc58e'],{rows:2,n:6,rad:8}),3,1));S.add(box(7.4,.62,.7,st),[-1.4,.31,-1.05]);
 const xs=[-4.6,-3.5,-2.45,-1.35,-.3,.75,1.7];xs.forEach((x,i)=>H(S,t=>eg(i+2,{arms:i%2?CROSS:[{s:-1,x:-150,y:850},{s:1,x:150,y:850}],f:{eye:t>12&&i%3==1?'squint':'open',lx:i<3?2:-2,mouth:t>11.3&&t<18&&i%2==0?'talk':'frown',brow:-.6,turn:i<3?.4:-.4}}),[x,-.28,-1.55-(i%2)*.25],{res:.75,fps:15}));
 // tools dropped on ground
 const wood=mat('#9a6a3c'),cu=mat('#c98a4a');[[1.0,1.2,.4],[-1.6,1.6,-.6],[2.6,.6,1.2],[-3.2,.9,.2]].forEach(([x,z,r])=>{S.add(box(.06,.06,.7,wood),[x,.04,z],[0,r,0]);S.add(box(.16,.1,.12,cu),[x+Math.sin(r)*.36,.06,z+Math.cos(r)*.36],[0,r,0])});
 [[3.4,-.4],[-5.6,.4]].forEach(([x,z])=>{S.add(cyl(.32,.24,.36,mat(toTex(cloth(3,'#c9a060',{seams:4}))),14),[x,.18,z])});
 // friend (shouts) and YOU
 H(S,t=>{const sh=t>11.3&&t<18.1;return eg(1,{hat:'wig',arms:sh?[{s:-1,x:-170,y:820},{s:1,x:150+Math.sin(t*5)*20,y:170,e:[250,400]}]:CROSS,tilt:sh?Math.sin(t*3)*.03:0,f:{eye:sh?'wide':'open',lx:sh?-2:-1,mouth:sh?'talk':'frown',brow:-.95,turn:-.5,sweat:sh}})},[1.75,0,.25],{res:1,fps:30});
 H(S,t=>{const look=t>26.9;return eg(4,{hat:'bald',arms:look?[{s:-1,x:-150,y:850},{s:1,x:120,y:540,e:[260,700]}]:CROSS,f:{eye:look?'happy':t>18.3?'side':'open',lx:look?0:2.5,mouth:look?'grin':t>18.3?'smirk':'flat',brow:look?.4:-.5,turn:look?0:.45,up:look?.5:0}})},[-.75,0,.55],{res:1,fps:30});
 textCard(S,'1157 BC',[-.9,3.3,5.2],.4,'#d8283c',1000,190,'EGYPT',4.4);
 S.glow([9,5,-30],26,'rgba(255,200,120,.55)',.8)}
// B: the Valley of the Kings: cliff with tomb doors
{const S=sets.valley=mkSet({sky:skyCanvas([[0,'#1c66d0'],[.3,'#4aa6f0'],[.5,'#ffe9c2'],[1,'#ffe0b0']],{clouds:5,seed:31}),fog:['#ffd9a8',30,130],hemi:['#cfd8ff','#d8946a',.72],sun:['#fff0cc',.7,[-9,12,8]],sz:16});
 S.add(ground(dirt(17,'#efc68c','#d49a5c','#fde2ae',{peb:90,pebc:'#c88e5c'}),22));const rk=mat('#d99a62'),rk2=mat('#c98652');
 [[-10,-9,7,9,4,1],[-2,-11,8,11,4,2],[7,-10,7,10,4,3],[15,-8,6,8,4,4],[-18,-6,6,7,4,5],[3,-22,14,16,6,6],[-14,-24,12,14,6,7]].forEach(([x,z,a,b,c,s],i)=>S.add(rock(s+40,a,b,c,i%2?rk:rk2,3,.12),[x,-b*.2,z]));
 const door=(x,z,ry,s=1)=>{const g=new T.Group();g.add(box(2.2*s,3.2*s,.3,mat(toTex(glyphTex(60+x|0,'#e8c08a',512,512,{cols:3})))));const d=box(1.4*s,2.5*s,.32,mat('#24182e'));d.position.y=-.3*s;g.add(d);const lt=box(2.6*s,.35*s,.5,mat('#e8c08a'));lt.position.y=1.7*s;g.add(lt);g.position.set(x,1.6*s,z);g.rotation.y=ry;S.scene.add(g)};
 door(-4.2,-5.3,.25);door(3.2,-5.6,-.15,1.1);door(10,-4.6,-.4,.9);
 // sled with block and ramp
 const blk=mat(toTex(stones(8,['#e9c48c','#e0b87c'],{rows:1,n:1,rad:4})));S.add(box(1.6,1.1,1.1,blk),[-.6,.75,-1.2],[0,.2,0]);S.add(box(2.2,.18,.5,mat('#9a6a3c')),[-.6,.09,-1.2],[0,.2,0]);
 for(let i=0;i<6;i++)S.add(cyl(.05,.05,.9,mat('#c8a060'),6),[1.6+i*.35,.05,-.6+Math.sin(i)*.3],[Math.PI/2,0,.4]);
 [[-6.5,1.4],[6.4,.8],[1.9,2.4]].forEach(([x,z],i)=>S.add(rock(70+i,.5,.32,.45,rk2,1,.2),[x,.12,z]));
 textCard(S,'FIRST STRIKE',[-1.0,2.5,2.8],18.9,'#d8283c',1100,150,'IN RECORDED HISTORY');
 [-2.6,1.8].forEach((x,i)=>H(S,t=>eg(i+6,{arms:CROSS,f:{eye:'open',mouth:'frown',brow:-.7,turn:i?-.4:.4}}),[x,0,.4],{res:.8}))}
