import {K,cardShot} from './grkit.js';import {tl} from './amain.js';
export const A=tl(0);export {cardShot};
export const sh=(t0,t1,set,keys,fc=[2.4,8,.85],wd=[1,0])=>[t0,t1,set,keys.map(k=>K(...k)),fc,wd];
export const bt=(t0,t1,set,tg,d0,d1,y0,y1,dh=.3,fov=44,wd=[1,0],tg2)=>{const m=(t0+t1)/2,T2=tg2||tg,M=[(tg[0]+T2[0])/2,(tg[1]+T2[1])/2,(tg[2]+T2[2])/2];return sh(t0,t1,set,[[t0,tg,d0,y0,dh,fov],[m,M,(d0+d1)/2,(y0+y1)/2,dh,fov],[t1,T2,d1,y1,dh,fov]],[Math.max(2,(d0+d1)/2*.5),10,.82],wd)};
export const CARDS=[[1,'SEP 1944','THE DROP-OFF','Day 1'],[3,'OCT 1944','THE SUN LEAVES','Day 38'],[5,'NOV–JAN','STAYING SANE','Day 60'],[7,'MAR 1945','THE LIGHT RETURNS','Day 172'],[9,'MAY 1945','THE WAR ENDS','Day 239'],[11,'MAY–AUG','NOBODY COMES','Day 300'],[13,'SEP 1945','THE SURRENDER','Day 355']].map(c=>[c[1],c[2],c[3],A(c[0]),A(c[0],null,1)]);
