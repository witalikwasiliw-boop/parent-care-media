import * as T from 'three';
import {W,H,R,post,renderSet,spl} from './eng.js';import {clamp} from './tex.js';import {SEG} from './tl.js';
export const tl=G0=>(seg,line=null,k=0)=>SEG[seg].o-G0+(line==null?(k?SEG[seg].d:0):SEG[seg].L[line][k]);
export function run(sets,SHOTS,DUR,FX={}){
const cam=new T.PerspectiveCamera(46,W/H,.1,300);const WD=.17;
const out=document.createElement('canvas');out.width=W;out.height=H;const X=out.getContext('2d');let CAP=[];window.setCaps=c=>CAP=c;
function caps(t){const c=CAP.find(c=>t>=c[1]&&t<c[2]);if(!c)return;const k=clamp((t-c[1])/.09),s=.86+.14*(1-(1-k)**2)+.05*Math.sin(k*3.14);X.save();X.translate(W/2,930);X.scale(s,s);let fs=72;X.font=`900 ${fs}px Inter`;while(X.measureText(c[0]).width>1200){fs-=4;X.font=`900 ${fs}px Inter`}X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.fillStyle='rgba(20,8,40,.45)';X.shadowColor='rgba(20,8,40,.75)';X.shadowBlur=18;X.shadowOffsetY=7;X.strokeStyle='#120a22';X.lineWidth=17;X.strokeText(c[0],0,0);X.shadowColor='transparent';X.fillStyle=c[3]||'#fff';X.fillText(c[0],0,0);X.restore()}
window.frame=(t,raw)=>{t=Math.min(t,DUR);const i=Math.max(0,SHOTS.findIndex(s=>t<s[1])),s=SHOTS[i<0?SHOTS.length-1:i],[t0,t1,n,K,fc,wd]=s,S=sets[n];
 (S.tick||[]).forEach(f=>f(t));const v=spl(t,K);const sw=.012;cam.position.set(v[0]+Math.sin(t*1.9)*sw*2,v[1]+Math.sin(t*2.7+1)*sw,v[2]);let lx=v[3],ly=v[4],lz=v[5];
 const sk=FX.shake?FX.shake(t):0;cam.position.x+=Math.sin(t*91)*sk;cam.position.y+=Math.cos(t*77)*sk;
 const nx=SHOTS[i+1],o=nx?nx[5]:null;let q=[0,0],a=0;const inn=clamp(1-(t-t0)/WD),ou=o?clamp(1-(t1-t)/WD):0;if(i>0&&inn>0){a=inn*inn;q=[wd[0]*a,wd[1]*a];a=-a}else if(ou>0){a=ou*ou;q=[o[0]*a,o[1]*a]}
 cam.fov=v[6];cam.updateProjectionMatrix();cam.lookAt(lx,ly,lz);const D=a<0?(i>0?wd:[0,0]):(o||[0,0]);cam.rotateY(-D[0]*a*.95);cam.rotateX(D[1]*a*.6);post.whip.set(q[0]*.32,q[1]*.2);
 const dist=Math.hypot(lx-v[0],ly-v[1],lz-v[2]);post.fc.set(dist,fc[0],fc[1],fc[2]);post.U.fl.value=FX.flash?FX.flash(t):0;
 cam.updateMatrixWorld();renderSet(S,cam,t);X.drawImage(R.domElement,0,0);if(!raw)caps(t);return 1};
window.grab=(t,q=.95)=>{frame(t);return out.toDataURL('image/jpeg',q)};window.ready=1}
