/* Ancient Egypt: Your Life at Every Rank */
function person(S,o){return makePerson(S.L[o.layer||'chars'],o);}
const SAL=[150,50], HIPF=[30,-80], HIPB=[-30,80], PNT=[100,12], UP=[175,0], HOLD=[40,-60], CROSSF=[-25,-105], CROSSB=[25,105];
const FACE=(x,y,k,z=2.3)=>[z,x-960,y-560*k-540+40,10,0];
const MID=(x,y,k,z=1.5)=>[z,x-960,y-330*k-540,20,0];
const WIDE=(z=1.02)=>[z,0,0,40,0];
function crowd(S,n,x0,dx,y,sc,o={}){const R=[];for(let i=0;i<n;i++){R.push({P:person(S,{scale:sc,skinIdx:(i*3+(o.seed||0))%7,hat:o.hat||'ball',capText:o.capText,uniform:o.uniform||'nwu',rank:o.rank,seed:i*1.3+(o.seed||0),hair:o.hair||'buzz'}),x:x0+i*dx,y});}return R;}
function poseRow(R,t,f){R.forEach((r,i)=>posePerson(r.P,Object.assign({x:r.x,y:r.y},f?f(r,i):{}),t));}
const NS_={};
function CARD(S,D,title,pay,rank){
  const g=S.L.sky;el('rect',{x:-500,y:-400,width:2900,height:1900,fill:"#3a2414"},g);
  const rays=el('g',{transform:'translate(960 540)',opacity:0.07},g);for(let i=0;i<24;i++)el('path',{d:'M0 0 L1500 -70 L1500 70z',fill:'#f2c14e',transform:`rotate(${i*15})`},rays);
  const pt=particles(g,40,'#f2c14e',9,[0,0,1920,1080],-50);
  const badge=el('g',{},g);el('circle',{r:130,fill:"#121a33",stroke:"url(#gold)",'stroke-width':14},badge);cardBadge(badge,rank);
  const fs=Math.min(150,Math.floor(1250/(title.length*0.8)));
  const tt=txt(g,960,650,title,fs,'#fff',{weight:900,attrs:{'letter-spacing':4}});
  const bar=el('rect',{x:960,y:690,width:0,height:8,fill:'url(#gold)'},g);
  const pp=txt(g,960,770,'',52,'#f2c14e',{weight:600});
  const nums=(pay.match(/\$[\d,]+/g)||[]).map(s=>+s.replace(/[$,]/g,''));
  const wipe=el('rect',{x:0,y:0,width:0,height:1080,fill:'url(#gold)'},S.hud);
  return t=>{tr(rays,`translate(960 540) rotate(${t*8})`);pt(t);
    const bS=easeOutBack(t/0.6);tr(badge,`translate(960 330) scale(${Math.max(0.001,bS)}) rotate(${(1-ease(t/0.6))*-90})`);
    const tS=easeOutBack((t-0.25)/0.5);tr(tt,`translate(960 650) scale(${Math.max(0.001,tS)}) translate(-960 -650)`);op(tt,clamp((t-0.25)/0.2,0,1));
    const bw=ease((t-0.6)/0.5)*Math.min(1500,title.length*fs*0.72);bar.setAttribute('x',960-bw/2);bar.setAttribute('width',bw);
    let k=0;const f=ease((t-0.7)/1.0);pp.textContent=pay.replace(/\$[\d,]+/g,()=>{const v=Math.round(nums[k++]*f/50)*50;return '$'+v.toLocaleString('en-US');});op(pp,clamp((t-0.7)/0.3,0,1));
    const wp=(t-(D-0.35))/0.35;wipe.setAttribute('width',clamp(wp,0,1)*1920);};}
