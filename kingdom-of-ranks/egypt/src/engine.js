/* Kingdom of Ranks animation engine v3 — SVG rig, backgrounds, props, fx */
const NS='http://www.w3.org/2000/svg';
const OL='#1f1726';
function el(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e;}
function txt(parent,x,y,s,size,fill,opt={}){const e=el('text',{x,y,'text-anchor':opt.anchor||'middle','font-size':size,'font-weight':opt.weight||800,fill,...(opt.attrs||{})},parent);e.textContent=s;return e;}
function rnd(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};}
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
const easeOut=x=>{x=Math.min(1,Math.max(0,x));return 1-Math.pow(1-x,3);};
const easeOutBack=x=>{x=Math.min(1,Math.max(0,x));const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2);};
const lerp=(a,b,x)=>a+(b-a)*x;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const tr=(e,s)=>e.setAttribute('transform',s);
const op=(e,v)=>e.setAttribute('opacity',v);
/* keyframe track: [[t,v],...] numeric or arrays, eased */
function track(keys,t,fn=ease){
  if(t<=keys[0][0])return keys[0][1];
  for(let i=1;i<keys.length;i++){if(t<=keys[i][0]){const a=keys[i-1],b=keys[i];const x=fn((t-a[0])/(b[0]-a[0]));
    if(Array.isArray(a[1]))return a[1].map((v,j)=>lerp(v,b[1][j],x));return lerp(a[1],b[1],x);}}
  return keys[keys.length-1][1];
}
function stepTrack(keys,t){let v=keys[0][1];for(const k of keys){if(t>=k[0])v=k[1];}return v;}
function blinkAt(t,seed){const p=3.1+(seed*1.37)%1.3;const ph=(t+seed*0.77)%p;return ph<0.14?Math.sin(ph/0.14*Math.PI):0;}

/* ---------- DEFS ---------- */
function defs(svg){
  const d=el('defs',{},svg);
  d.innerHTML=`
  <pattern id="camo" patternUnits="userSpaceOnUse" width="140" height="140">
    <rect width="140" height="140" fill="#b9a97f"/>
    <path d="M10 20 q20-18 40 0 t30 10 q-10 22-35 18 t-35-28z" fill="#8f7e57"/>
    <path d="M80 70 q25-15 45 5 t-5 35 q-25 10-40-10 t0-30z" fill="#6f6d48"/>
    <path d="M20 90 q15-10 30 0 t10 25 q-20 15-35 0z" fill="#d3c6a0"/>
    <path d="M95 5 q20 0 25 15 t-20 15 q-15-5-5-30z" fill="#57523a"/>
    <path d="M40 55 q12-8 22 2 t-5 18 q-15 2-17-20z" fill="#57523a"/>
    <path d="M0 125 q20-10 35 5 l-35 10z" fill="#8f7e57"/>
    <path d="M60 115 q20-8 30 5 t-12 20 q-18-5-18-25z" fill="#8f7e57"/>
  </pattern>
  <pattern id="marpat" patternUnits="userSpaceOnUse" width="96" height="96"><rect width="96" height="96" fill="#6e7a4e"/><rect x="0" y="0" width="6" height="6" fill="#8a8458"/><rect x="0" y="6" width="6" height="6" fill="#4f5a38"/><rect x="0" y="12" width="6" height="6" fill="#4f5a38"/><rect x="0" y="18" width="6" height="6" fill="#4f5a38"/><rect x="0" y="30" width="6" height="6" fill="#4f5a38"/><rect x="0" y="36" width="6" height="6" fill="#4f5a38"/><rect x="0" y="42" width="6" height="6" fill="#5d4a34"/><rect x="0" y="48" width="6" height="6" fill="#4f5a38"/><rect x="0" y="72" width="6" height="6" fill="#5d4a34"/><rect x="0" y="78" width="6" height="6" fill="#8a8458"/><rect x="0" y="84" width="6" height="6" fill="#8a8458"/><rect x="0" y="90" width="6" height="6" fill="#8a8458"/><rect x="6" y="0" width="6" height="6" fill="#3b3a2a"/><rect x="6" y="18" width="6" height="6" fill="#8a8458"/><rect x="6" y="24" width="6" height="6" fill="#4f5a38"/><rect x="6" y="42" width="6" height="6" fill="#5d4a34"/><rect x="6" y="54" width="6" height="6" fill="#5d4a34"/><rect x="6" y="60" width="6" height="6" fill="#8a8458"/><rect x="6" y="78" width="6" height="6" fill="#3b3a2a"/><rect x="6" y="84" width="6" height="6" fill="#3b3a2a"/><rect x="12" y="0" width="6" height="6" fill="#4f5a38"/><rect x="12" y="6" width="6" height="6" fill="#5d4a34"/><rect x="12" y="12" width="6" height="6" fill="#3b3a2a"/><rect x="12" y="18" width="6" height="6" fill="#5d4a34"/><rect x="12" y="24" width="6" height="6" fill="#4f5a38"/><rect x="12" y="48" width="6" height="6" fill="#3b3a2a"/><rect x="12" y="66" width="6" height="6" fill="#4f5a38"/><rect x="12" y="78" width="6" height="6" fill="#4f5a38"/><rect x="12" y="84" width="6" height="6" fill="#3b3a2a"/><rect x="18" y="12" width="6" height="6" fill="#5d4a34"/><rect x="18" y="24" width="6" height="6" fill="#5d4a34"/><rect x="18" y="30" width="6" height="6" fill="#4f5a38"/><rect x="18" y="36" width="6" height="6" fill="#8a8458"/><rect x="18" y="48" width="6" height="6" fill="#8a8458"/><rect x="18" y="54" width="6" height="6" fill="#5d4a34"/><rect x="18" y="60" width="6" height="6" fill="#5d4a34"/><rect x="18" y="66" width="6" height="6" fill="#3b3a2a"/><rect x="18" y="90" width="6" height="6" fill="#5d4a34"/><rect x="24" y="12" width="6" height="6" fill="#8a8458"/><rect x="24" y="18" width="6" height="6" fill="#8a8458"/><rect x="24" y="24" width="6" height="6" fill="#8a8458"/><rect x="24" y="30" width="6" height="6" fill="#8a8458"/><rect x="24" y="36" width="6" height="6" fill="#4f5a38"/><rect x="24" y="42" width="6" height="6" fill="#3b3a2a"/><rect x="24" y="54" width="6" height="6" fill="#8a8458"/><rect x="24" y="66" width="6" height="6" fill="#4f5a38"/><rect x="24" y="72" width="6" height="6" fill="#5d4a34"/><rect x="24" y="78" width="6" height="6" fill="#5d4a34"/><rect x="24" y="84" width="6" height="6" fill="#5d4a34"/><rect x="24" y="90" width="6" height="6" fill="#4f5a38"/><rect x="30" y="6" width="6" height="6" fill="#4f5a38"/><rect x="30" y="12" width="6" height="6" fill="#4f5a38"/><rect x="30" y="18" width="6" height="6" fill="#8a8458"/><rect x="30" y="24" width="6" height="6" fill="#3b3a2a"/><rect x="30" y="36" width="6" height="6" fill="#8a8458"/><rect x="30" y="48" width="6" height="6" fill="#3b3a2a"/><rect x="30" y="66" width="6" height="6" fill="#4f5a38"/><rect x="30" y="84" width="6" height="6" fill="#5d4a34"/><rect x="30" y="90" width="6" height="6" fill="#8a8458"/><rect x="36" y="0" width="6" height="6" fill="#3b3a2a"/><rect x="36" y="12" width="6" height="6" fill="#8a8458"/><rect x="36" y="18" width="6" height="6" fill="#8a8458"/><rect x="36" y="30" width="6" height="6" fill="#8a8458"/><rect x="36" y="54" width="6" height="6" fill="#4f5a38"/><rect x="36" y="66" width="6" height="6" fill="#3b3a2a"/><rect x="36" y="78" width="6" height="6" fill="#8a8458"/><rect x="36" y="84" width="6" height="6" fill="#3b3a2a"/><rect x="42" y="18" width="6" height="6" fill="#8a8458"/><rect x="42" y="36" width="6" height="6" fill="#5d4a34"/><rect x="42" y="42" width="6" height="6" fill="#4f5a38"/><rect x="42" y="60" width="6" height="6" fill="#8a8458"/><rect x="42" y="78" width="6" height="6" fill="#3b3a2a"/><rect x="42" y="90" width="6" height="6" fill="#8a8458"/><rect x="48" y="0" width="6" height="6" fill="#5d4a34"/><rect x="48" y="6" width="6" height="6" fill="#8a8458"/><rect x="48" y="12" width="6" height="6" fill="#4f5a38"/><rect x="48" y="18" width="6" height="6" fill="#3b3a2a"/><rect x="48" y="30" width="6" height="6" fill="#4f5a38"/><rect x="48" y="54" width="6" height="6" fill="#8a8458"/><rect x="48" y="60" width="6" height="6" fill="#3b3a2a"/><rect x="48" y="66" width="6" height="6" fill="#5d4a34"/><rect x="48" y="72" width="6" height="6" fill="#4f5a38"/><rect x="48" y="84" width="6" height="6" fill="#8a8458"/><rect x="48" y="90" width="6" height="6" fill="#5d4a34"/><rect x="54" y="6" width="6" height="6" fill="#5d4a34"/><rect x="54" y="18" width="6" height="6" fill="#8a8458"/><rect x="54" y="24" width="6" height="6" fill="#4f5a38"/><rect x="54" y="30" width="6" height="6" fill="#8a8458"/><rect x="54" y="36" width="6" height="6" fill="#8a8458"/><rect x="54" y="48" width="6" height="6" fill="#3b3a2a"/><rect x="54" y="54" width="6" height="6" fill="#8a8458"/><rect x="54" y="66" width="6" height="6" fill="#5d4a34"/><rect x="54" y="78" width="6" height="6" fill="#3b3a2a"/><rect x="60" y="6" width="6" height="6" fill="#8a8458"/><rect x="60" y="12" width="6" height="6" fill="#4f5a38"/><rect x="60" y="42" width="6" height="6" fill="#8a8458"/><rect x="60" y="48" width="6" height="6" fill="#4f5a38"/><rect x="60" y="60" width="6" height="6" fill="#5d4a34"/><rect x="60" y="72" width="6" height="6" fill="#4f5a38"/><rect x="60" y="78" width="6" height="6" fill="#3b3a2a"/><rect x="60" y="84" width="6" height="6" fill="#4f5a38"/><rect x="60" y="90" width="6" height="6" fill="#4f5a38"/><rect x="66" y="12" width="6" height="6" fill="#8a8458"/><rect x="66" y="24" width="6" height="6" fill="#5d4a34"/><rect x="66" y="30" width="6" height="6" fill="#8a8458"/><rect x="66" y="54" width="6" height="6" fill="#8a8458"/><rect x="66" y="66" width="6" height="6" fill="#4f5a38"/><rect x="66" y="72" width="6" height="6" fill="#3b3a2a"/><rect x="66" y="78" width="6" height="6" fill="#8a8458"/><rect x="66" y="84" width="6" height="6" fill="#8a8458"/><rect x="72" y="12" width="6" height="6" fill="#3b3a2a"/><rect x="72" y="18" width="6" height="6" fill="#8a8458"/><rect x="72" y="30" width="6" height="6" fill="#4f5a38"/><rect x="72" y="36" width="6" height="6" fill="#5d4a34"/><rect x="72" y="42" width="6" height="6" fill="#8a8458"/><rect x="72" y="48" width="6" height="6" fill="#5d4a34"/><rect x="72" y="60" width="6" height="6" fill="#5d4a34"/><rect x="72" y="66" width="6" height="6" fill="#3b3a2a"/><rect x="72" y="72" width="6" height="6" fill="#3b3a2a"/><rect x="72" y="78" width="6" height="6" fill="#5d4a34"/><rect x="72" y="84" width="6" height="6" fill="#4f5a38"/><rect x="72" y="90" width="6" height="6" fill="#3b3a2a"/><rect x="78" y="0" width="6" height="6" fill="#4f5a38"/><rect x="78" y="6" width="6" height="6" fill="#8a8458"/><rect x="78" y="18" width="6" height="6" fill="#3b3a2a"/><rect x="78" y="24" width="6" height="6" fill="#8a8458"/><rect x="78" y="30" width="6" height="6" fill="#8a8458"/><rect x="78" y="60" width="6" height="6" fill="#5d4a34"/><rect x="78" y="72" width="6" height="6" fill="#4f5a38"/><rect x="78" y="84" width="6" height="6" fill="#4f5a38"/><rect x="78" y="90" width="6" height="6" fill="#4f5a38"/><rect x="84" y="12" width="6" height="6" fill="#8a8458"/><rect x="84" y="18" width="6" height="6" fill="#4f5a38"/><rect x="84" y="24" width="6" height="6" fill="#3b3a2a"/><rect x="84" y="36" width="6" height="6" fill="#3b3a2a"/><rect x="84" y="48" width="6" height="6" fill="#8a8458"/><rect x="84" y="66" width="6" height="6" fill="#8a8458"/><rect x="84" y="72" width="6" height="6" fill="#3b3a2a"/><rect x="84" y="84" width="6" height="6" fill="#8a8458"/><rect x="84" y="90" width="6" height="6" fill="#8a8458"/><rect x="90" y="0" width="6" height="6" fill="#4f5a38"/><rect x="90" y="12" width="6" height="6" fill="#4f5a38"/><rect x="90" y="30" width="6" height="6" fill="#5d4a34"/><rect x="90" y="36" width="6" height="6" fill="#5d4a34"/><rect x="90" y="42" width="6" height="6" fill="#5d4a34"/><rect x="90" y="54" width="6" height="6" fill="#5d4a34"/><rect x="90" y="66" width="6" height="6" fill="#8a8458"/><rect x="90" y="78" width="6" height="6" fill="#8a8458"/><rect x="90" y="84" width="6" height="6" fill="#3b3a2a"/></pattern>
  <pattern id="camoG" patternUnits="userSpaceOnUse" width="140" height="140">
    <rect width="140" height="140" fill="#7c8a5e"/>
    <path d="M10 20 q20-18 40 0 t30 10 q-10 22-35 18 t-35-28z" fill="#5d6b45"/>
    <path d="M80 70 q25-15 45 5 t-5 35 q-25 10-40-10 t0-30z" fill="#46533a"/>
    <path d="M20 90 q15-10 30 0 t10 25 q-20 15-35 0z" fill="#9aa577"/>
    <path d="M95 5 q20 0 25 15 t-20 15 q-15-5-5-30z" fill="#3a3a2c"/>
    <path d="M40 55 q12-8 22 2 t-5 18 q-15 2-17-20z" fill="#6e5a3e"/>
    <path d="M60 115 q20-8 30 5 t-12 20 q-18-5-18-25z" fill="#5d6b45"/>
  </pattern>
  <linearGradient id="sea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2f6fa8"/><stop offset="1" stop-color="#123a66"/></linearGradient>
  <linearGradient id="seaNight" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1c2f5a"/><stop offset="1" stop-color="#0a1530"/></linearGradient>
  <linearGradient id="hull" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9aa3ad"/><stop offset="1" stop-color="#6e7782"/></linearGradient>
  <linearGradient id="steel" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c2c8cf"/><stop offset="1" stop-color="#959ca5"/></linearGradient>
  <linearGradient id="steelDark" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5d6670"/><stop offset="1" stop-color="#3b424b"/></linearGradient>
  <linearGradient id="deck" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7d848c"/><stop offset="1" stop-color="#555b62"/></linearGradient>
  <linearGradient id="redlight" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5a1820"/><stop offset="1" stop-color="#2a0c12"/></linearGradient>
  <linearGradient id="shadeR" x1="0" x2="1"><stop offset="0.62" stop-color="#000" stop-opacity="0"/><stop offset="0.62" stop-color="#2a1830" stop-opacity="0.26"/></linearGradient>
  <linearGradient id="shadeL" x1="0" x2="1"><stop offset="0.38" stop-color="#2a1830" stop-opacity="0.26"/><stop offset="0.38" stop-color="#000" stop-opacity="0"/></linearGradient>
  <linearGradient id="shadeB" x1="0" x2="0" y1="0" y2="1"><stop offset="0.7" stop-color="#000" stop-opacity="0"/><stop offset="0.7" stop-color="#2a1830" stop-opacity="0.22"/></linearGradient>
  <linearGradient id="skyDusk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2d3b78"/><stop offset="0.35" stop-color="#7a5a9c"/><stop offset="0.62" stop-color="#f08a5d"/><stop offset="0.8" stop-color="#ffc56b"/></linearGradient>
  <linearGradient id="skyDay" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4f9be0"/><stop offset="0.7" stop-color="#a8d8f5"/><stop offset="1" stop-color="#dff2fb"/></linearGradient>
  <linearGradient id="skyNight" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset="0.7" stop-color="#232a5c"/><stop offset="1" stop-color="#3d3f70"/></linearGradient>
  <linearGradient id="skyRain" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4a5566"/><stop offset="1" stop-color="#8a96a6"/></linearGradient>
  <linearGradient id="skyDawn" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3b4a8a"/><stop offset="0.5" stop-color="#c58bb0"/><stop offset="0.85" stop-color="#ffd1a0"/></linearGradient>
  <radialGradient id="sunglow"><stop offset="0" stop-color="#fff6c8"/><stop offset="0.25" stop-color="#ffe08a" stop-opacity="0.9"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
  <radialGradient id="lampglow"><stop offset="0" stop-color="#ffe9a8" stop-opacity="0.75"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
  <linearGradient id="ground" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#b49a7c"/><stop offset="1" stop-color="#7d6956"/></linearGradient>
  <linearGradient id="grass" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7fa65a"/><stop offset="1" stop-color="#4f7a3a"/></linearGradient>
  <linearGradient id="mud" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7a6a52"/><stop offset="1" stop-color="#4e4233"/></linearGradient>
  <linearGradient id="concrete" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#a7a39b"/><stop offset="1" stop-color="#7c776f"/></linearGradient>
  <linearGradient id="bldg" x1="0" x2="1"><stop offset="0" stop-color="#e8cfa6"/><stop offset="0.7" stop-color="#d9b88f"/><stop offset="0.7" stop-color="#b8946f"/></linearGradient>
  <linearGradient id="wallWarm" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e9d8b8"/><stop offset="1" stop-color="#d4bf98"/></linearGradient>
  <linearGradient id="wallGreen" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#b9c4a4"/><stop offset="1" stop-color="#97a383"/></linearGradient>
  <linearGradient id="wallNight" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2b3150"/><stop offset="1" stop-color="#1c2038"/></linearGradient>
  <linearGradient id="wallBlue" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c9d3e3"/><stop offset="1" stop-color="#a9b6cc"/></linearGradient>
  <linearGradient id="wood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#a8754a"/><stop offset="1" stop-color="#7d5233"/></linearGradient>
  <linearGradient id="floorWood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9c7752"/><stop offset="1" stop-color="#6e5136"/></linearGradient>
  <linearGradient id="floorTile" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#b8b2a5"/><stop offset="1" stop-color="#8f897d"/></linearGradient>
  <linearGradient id="navy" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#16203f"/><stop offset="1" stop-color="#0b1022"/></linearGradient>
  <linearGradient id="gold" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffe7a1"/><stop offset="0.5" stop-color="#f2c14e"/><stop offset="1" stop-color="#c58f1e"/></linearGradient>
  <radialGradient id="earth" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="#5fb4ff"/><stop offset="0.7" stop-color="#2463b8"/><stop offset="1" stop-color="#0d2a5c"/></radialGradient>
  <radialGradient id="atmo" cx="0.5" cy="0.5" r="0.5"><stop offset="0.86" stop-color="#7fd0ff" stop-opacity="0"/><stop offset="0.93" stop-color="#9fe0ff" stop-opacity="0.55"/><stop offset="1" stop-color="#9fe0ff" stop-opacity="0"/></radialGradient>
  <linearGradient id="skySpace" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#03040d"/><stop offset="1" stop-color="#0b1236"/></linearGradient>
  <linearGradient id="glowScr" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0d2a4a"/><stop offset="1" stop-color="#061526"/></linearGradient>
  <linearGradient id="canopy" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#cfefff"/><stop offset="0.6" stop-color="#5ab0d8"/><stop offset="1" stop-color="#2a5a8a"/></linearGradient>
  <linearGradient id="silver" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.5" stop-color="#cfd5dc"/><stop offset="1" stop-color="#8d96a1"/></linearGradient>
  <linearGradient id="screen" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#5ad1ff"/><stop offset="1" stop-color="#3a6cff"/></linearGradient>
  <radialGradient id="vign" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0f2a" stop-opacity="0.5"/></radialGradient>
  <radialGradient id="spot" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="#2c3d7a"/><stop offset="1" stop-color="#0b1022"/></radialGradient>
  `;
}

/* ---------- drawing helpers ---------- */
function shape(g,d,fill,shade='R',sw=6){
  const f=el('path',{d,fill},g);
  if(shade) el('path',{d,fill:`url(#shade${shade})`},g);
  el('path',{d,fill:'none',stroke:OL,'stroke-width':sw,'stroke-linejoin':'round'},g);
  return f;
}
function box(g,x,y,w,h,fill,opt={}){
  const r=opt.r||8;
  const d=`M${x+r} ${y} h${w-2*r} q${r} 0 ${r} ${r} v${h-2*r} q0 ${r} ${-r} ${r} h${-(w-2*r)} q${-r} 0 ${-r} ${-r} v${-(h-2*r)} q0 ${-r} ${r} ${-r}z`;
  return shape(g,d,fill,opt.shade===undefined?'R':opt.shade,opt.sw||6);
}
function limb(g,pts,w,fill){
  const d='M'+pts.map(p=>p.join(' ')).join(' L');
  const o=el('path',{d,fill:'none',stroke:OL,'stroke-width':w+12,'stroke-linecap':'round','stroke-linejoin':'round'},g);
  const i=el('path',{d,fill:'none',stroke:fill,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'},g);
  return [o,i];
}
function setLimb(l,pts){const d='M'+pts.map(p=>p.join(' ')).join(' L');l[0].setAttribute('d',d);l[1].setAttribute('d',d);}

/* ---------- INSIGNIA ---------- */
function chevrons(g,n,rockers=0,center=null,col='#1d1a14',w=4){
  for(let i=0;i<n;i++) el('path',{d:`M-15 ${8+i*8} l15 -9 l15 9`,fill:'none',stroke:col,'stroke-width':w,'stroke-linejoin':'round'},g);
  for(let i=0;i<rockers;i++) el('path',{d:`M-15 ${8+n*8+i*7} q15 9 30 0`,fill:'none',stroke:col,'stroke-width':w},g);
  if(center==='diamond') el('path',{d:`M0 ${10+n*8} l5 6 l-5 6 l-5 -6z`,fill:col},g);
  if(center==='star') el('path',{d:starD(0,14+n*8,7)},g).setAttribute('fill',col);
}
function starD(cx,cy,r){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5;const rr=i%2?r*0.45:r;d+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+' '+(cy+Math.sin(a)*rr).toFixed(1);}return d+'z';}
function afRank(parent,rank,o={}){
  const g=el('g',{transform:o.tf||'translate(0 -395)'},parent);
  if(!rank||rank==='E1')return g;
  if(/^[OG]/.test(rank))return insignia(parent,rank);
  const m={E2:[1,0],E3:[2,0],E4:[3,0],E5:[4,0],E6:[5,0],E7:[5,1],E8:[5,2],E9:[5,3],FS:[5,1,'d']}[rank];if(!m)return g;
  const col=o.col||'#1d1a14';
  el('rect',{x:-30,y:-22,width:60,height:76,rx:4,fill:o.bg||'#6f6d48',stroke:OL,'stroke-width':4},g);
  const cy=m[1]?4+m[1]*6:-2;
  for(let i=0;i<m[1];i++)el('path',{d:`M-22 ${cy-10-i*6} l22 -8 l22 8`,fill:'none',stroke:col,'stroke-width':3.5,'stroke-linejoin':'round'},g);
  el('circle',{cx:0,cy,r:9,fill:'none',stroke:col,'stroke-width':3},g);
  if(m[2]==='d')el('path',{d:`M0 ${cy-7} l6 7 l-6 7 l-6 -7z`,fill:col},g);else if(o.sf)el('path',{d:`M0 ${cy-8} l7 13 l-7 -4 l-7 4z`,fill:col},g);else el('path',{d:starD(0,cy,6),fill:col},g);
  if(rank==='E9')el('path',{d:starD(0,cy-34,5),fill:col},g);
  for(let i=0;i<m[0];i++){const y=cy+6+i*7;el('path',{d:`M-26 ${y-6} q8 4 17 ${6} h18 q9 -2 17 -6`,fill:'none',stroke:col,'stroke-width':3.5,'stroke-linecap':'round'},g);}
  return g;}
function marineRank(parent,rank){
  const g=el('g',{transform:'translate(0 -395)'},parent);
  if(!rank||rank==='E1')return g;
  if(/^[OG]/.test(rank))return insignia(parent,rank);
  const m={E2:[1,0,0],E3:[1,0,1],E4:[2,0,1],E5:[3,0,1],E6:[3,1,1],E7:[3,2,1],E8:[3,3,'d'],E9:[3,4,'s']}[rank];if(!m)return g;
  el('rect',{x:-24,y:-10,width:48,height:62,rx:4,fill:'#5a6440',stroke:OL,'stroke-width':4},g);
  for(let i=0;i<m[0];i++)el('path',{d:`M-17 ${6+i*8} l17 -10 l17 10`,fill:'none',stroke:'#1d1a14','stroke-width':4,'stroke-linejoin':'round'},g);
  for(let i=0;i<m[1];i++)el('path',{d:`M-17 ${10+m[0]*8+i*6} q17 9 34 0`,fill:'none',stroke:'#1d1a14','stroke-width':3.5},g);
  const cy=6+m[0]*8+ (m[1]?0:4);
  if(m[2]===1){el('path',{d:`M-9 ${cy} l18 14 M9 ${cy} l-18 14`,stroke:'#1d1a14','stroke-width':3},g);}
  if(m[2]==='d')el('path',{d:`M0 ${cy-2} l5 6 l-5 6 l-5 -6z`,fill:'#1d1a14'},g);
  if(m[2]==='s')el('path',{d:starD(0,cy+4,7),fill:'#1d1a14'},g);
  return g;}
function insignia(parent,rank){
  const g=el('g',{transform:'translate(0 -395)'},parent);
  if(!rank||rank==='E1')return g;
  const patch=()=>el('rect',{x:-22,y:-8,width:44,height:54,rx:4,fill:'#6f6d48',stroke:OL,'stroke-width':4},g);
  const map={E2:[1,0],E3:[1,1],E5:[3,0],E6:[3,1],E7:[3,2],E8:[3,3],'1SG':[3,3,'diamond'],E9:[3,3,'star'],SMA:[3,3,'eagle']};
  if(rank==='E4'){patch();el('path',{d:'M-14 2 h28 v18 q0 14 -14 22 q-14 -8 -14 -22z',fill:'#1d1a14'},g);return g;}
  if(map[rank]){patch();const m=map[rank];chevrons(g,m[0],m[1],m[2]==='eagle'?'star':m[2]);return g;}
  if(rank==='O1'||rank==='O2'){patch();el('rect',{x:-7,y:4,width:14,height:34,rx:2,fill:rank==='O1'?'#3b3420':'#1d1a14'},g);return g;}
  if(rank==='O3'){patch();el('rect',{x:-15,y:4,width:10,height:34,rx:2,fill:'#1d1a14'},g);el('rect',{x:5,y:4,width:10,height:34,rx:2,fill:'#1d1a14'},g);return g;}
  if(rank==='O4'||rank==='O5'){patch();el('path',{d:'M0 4 q14 8 10 18 q-4 12 -10 18 q-6 -6 -10 -18 q-4 -10 10 -18z',fill:'#1d1a14'},g);return g;}
  if(rank==='O6'){patch();el('path',{d:'M0 6 l14 -6 l-4 14 l10 4 l-14 8 l-6 14 l-6 -14 l-14 -8 l10 -4 l-4 -14z',fill:'#1d1a14'},g);return g;}
  const gm=rank.match(/^G(\d)$/);
  if(gm){patch();const n=+gm[1];for(let i=0;i<n;i++)el('path',{d:starD(0,2+i*12+(4-n)*6,7),fill:'#1d1a14'},g);return g;}
  return g;
}

function anchorD(){return 'M0 -20 v52 M-14 -12 h28 M-22 18 q22 26 44 0 M-22 18 l-6 -8 M22 18 l6 -8';}
function navyRank(parent,rank,uni){
  if(!rank||rank==='E1')return;
  const dark=uni==='whites'||uni==='crack'?false:true;
  const g=el('g',{transform:'translate(-62 -432)'},parent);
  const col=uni==='crack'?'#c8333a':uni==='khaki'||uni==='whites'?'url(#gold)':'#1d1a14';
  const po={PO3:1,PO2:2,PO1:3}[rank];
  const sw={E2:2,E3:3}[rank];
  if(sw){for(let i=0;i<sw;i++)el('path',{d:`M-18 ${-6+i*12} l36 -10`,stroke:uni==='crack'?'#fff':'#1d1a14','stroke-width':6},g);return;}
  if(po){el('path',{d:'M-14 -16 q14 -12 28 0 q-6 8 -14 6 q-8 2 -14 -6z',fill:col},g);for(let i=0;i<po;i++)el('path',{d:`M-18 ${0+i*10} l18 10 l18 -10`,fill:'none',stroke:col,'stroke-width':6},g);return;}
  if(['CPO','SCPO','MCPO'].includes(rank)){el('path',{d:anchorD(),fill:'none',stroke:col,'stroke-width':6,'stroke-linecap':'round',transform:'translate(0 -6) scale(0.8)'},g);
    const ns={CPO:0,SCPO:1,MCPO:2}[rank];for(let i=0;i<ns;i++)el('path',{d:starD(-12+i*24-(ns-1)*0+ (ns===1?12:0),-30,8),fill:col},g);return;}
  insignia(parent,rank);
}
/* ---------- CHARACTER RIG ---------- */
const SKINS=[['#f2c9a0','#d9a77c'],['#8d5a3b','#6e432a'],['#e8b88f','#c99569'],['#c58c5f','#a46e44'],['#f5d2b0','#dcae86'],['#6b4029','#53301d'],['#d9a074','#b97f54']];
function makePerson(parent,opt={}){
  const P={opt};
  const k=opt.scale||0.7;
  const sk=opt.skinIdx!==undefined?SKINS[opt.skinIdx%SKINS.length]:SKINS[0];
  const skin=opt.skin||sk[0], skinD=opt.skinD||sk[1];
  const uni=opt.uniform||'ocp';
  const CL={ocp:['url(#camo)','url(#camo)'],marpat:['url(#marpat)','url(#marpat)'],blues:['#141b36','#2f4f8f'],afblues:['#3b4f7d','#2f4066'],sfblues:['#1c2540','#1c2540'],flight:['#7d8160','#7d8160'],asu:['#22304f','#1a2440'],pt:['#2a2a2e','#2a2a2e'],nwu:['url(#camoG)','url(#camoG)'],coverall:['#2d4373','#2d4373'],khaki:['#cdb27c','#bfa16a'],crack:['#1b2240','#1b2240'],whites:['#f3f3ee','#f3f3ee'],pirate:['#e9e2d0','#5a3a2a'],tunic:[opt.shirt||'#a8845a',skin],hoplite:['#a3242c',skin],robe:[opt.shirt||'#e8e0cc',opt.shirt||'#e8e0cc'],royal:['#7a1f4a',skin]};
  const cloth=CL[uni]?CL[uni][0]:(opt.shirt||'#d9534f');
  const pants=CL[uni]?CL[uni][1]:(opt.pants||'#3d5a8a');
  const root=el('g',{},parent); P.root=root;
  P.shadow=el('ellipse',{cx:0,cy:0,rx:120,ry:22,fill:'#2a1a10',opacity:0.3},root);
  const body=el('g',{},root); P.body=body;
  P.legL=limb(body,[[-38,-250],[-42,-130],[-44,-30]],62,pants);
  P.legR=limb(body,[[38,-250],[42,-130],[44,-30]],62,pants);
  const bootCol=['tunic','hoplite','royal','robe'].includes(uni)?(opt.barefoot?skin:'#7a5232'):['asu','crack','khaki','whites','afblues','sfblues'].includes(uni)?'#111':uni==='civ'?(opt.shoes||'#e9e9e9'):uni==='nwu'||uni==='coverall'?'#2a2420':'#5a4632';
  P.bootL=el('g',{},body); shape(P.bootL,'M-30 -30 h62 q30 0 34 26 v10 h-100 v-14 q0-22 4-22z',bootCol,'R',6);
  P.bootR=el('g',{},body); shape(P.bootR,'M-30 -30 h62 q30 0 34 26 v10 h-100 v-14 q0-22 4-22z',bootCol,'R',6);
  P.upper=el('g',{},body);
  P.armB=el('g',{},P.upper);
  P.armBL=limb(P.armB,[[0,0],[0,110],[0,210]],50,cloth);
  P.handB=el('g',{},P.armB);
  P.itemB=el('g',{},P.handB);
  el('circle',{cx:0,cy:0,r:30,fill:skin,stroke:OL,'stroke-width':6},P.handB);
  P.torso=el('g',{},P.upper);
  shape(P.torso,'M-95 -500 q95 -38 190 0 q18 120 0 260 q-95 22 -190 0 q-18 -140 0 -260z',cloth,'R',7);
  if(uni==='blues'){
    el('rect',{x:-70,y:-512,width:140,height:26,rx:6,fill:'#141b36',stroke:OL,'stroke-width':5},P.torso);
    el('path',{d:'M-70 -490 h140',stroke:'#c8333a','stroke-width':4},P.torso);
    el('path',{d:'M0 -486 v222',fill:'none',stroke:'#c8333a','stroke-width':4,opacity:0.9},P.torso);
    for(let i=0;i<5;i++)el('circle',{cx:0,cy:-462+i*44,r:8,fill:'url(#gold)',stroke:OL,'stroke-width':3},P.torso);
    el('rect',{x:-98,y:-266,width:196,height:30,rx:6,fill:'#f7f7f2',stroke:OL,'stroke-width':5},P.torso);
    el('rect',{x:-20,y:-270,width:40,height:38,rx:5,fill:'url(#gold)',stroke:OL,'stroke-width':4},P.torso);
    if(opt.medals){el('rect',{x:-86,y:-420,width:58,height:30,rx:3,fill:'#c8333a',stroke:OL,'stroke-width':3},P.torso);el('rect',{x:-66,y:-420,width:18,height:30,fill:'#f2c14e'},P.torso);}
    if(opt.rank&&/^O|^G/.test(opt.rank)){for(const sx of[-1,1]){const g=el('g',{transform:`translate(${sx*72} -486)`},P.torso);if(/^G/.test(opt.rank)){const n=+opt.rank[1];for(let i=0;i<n;i++)el('path',{d:starD(-((n-1)*14)/2+i*14,0,8),fill:'#e6e6e6',stroke:OL,'stroke-width':2},g);}else el('rect',{x:-8,y:-6,width:16,height:12,rx:2,fill:'url(#gold)',stroke:OL,'stroke-width':2},g);}}
  } else if(uni==='ocp'||uni==='marpat'){
    el('rect',{x:-98,y:-262,width:196,height:28,rx:6,fill:'#5a4a33',stroke:OL,'stroke-width':6},P.torso);
    el('rect',{x:-18,y:-266,width:36,height:36,rx:4,fill:'#c9b27a',stroke:OL,'stroke-width':5},P.torso);
    el('path',{d:'M-40 -505 l40 55 l40 -55',fill:'none',stroke:OL,'stroke-width':6,'stroke-linejoin':'round'},P.torso);
    el('path',{d:'M0 -450 v185',fill:'none',stroke:OL,'stroke-width':4,opacity:0.6},P.torso);
    el('rect',{x:20,y:-440,width:62,height:18,rx:3,fill:'#c9b98f',stroke:OL,'stroke-width':4},P.torso);
    el('rect',{x:-82,y:-440,width:62,height:18,rx:3,fill:'#c9b98f',stroke:OL,'stroke-width':4},P.torso);
    if(uni==='marpat')marineRank(P.torso,opt.rank);else if(opt.af)afRank(P.torso,opt.rank,{sf:opt.sf});else insignia(P.torso,opt.rank);
  } else if(uni==='sfblues'){
    el('path',{d:'M-30 -505 q30 16 60 0 v18 q-30 12 -60 0z',fill:'#1c2540',stroke:OL,'stroke-width':5},P.torso);
    el('path',{d:'M-70 -490 Q-20 -380 -40 -250',fill:'none',stroke:OL,'stroke-width':5},P.torso);
    for(let i=0;i<6;i++){const k=i/5;el('circle',{cx:-62+k*12+Math.sin(k*3)*14,cy:-470+k*200,r:7,fill:'#d8dde4',stroke:OL,'stroke-width':3},P.torso);}
    el('rect',{x:30,y:-420,width:52,height:20,rx:3,fill:'#5aa0e0',stroke:OL,'stroke-width':3},P.torso);el('rect',{x:46,y:-420,width:16,height:20,fill:'#f2f2f2'},P.torso);
    if(opt.rank&&/^[OG]/.test(opt.rank)){for(const sx of[-1,1]){const g=el('g',{transform:`translate(${sx*72} -490)`},P.torso);if(/^G/.test(opt.rank)){const n=+opt.rank[1];for(let i=0;i<n;i++)el('path',{d:starD(-((n-1)*14)/2+i*14,0,8),fill:'#e6e6e6',stroke:OL,'stroke-width':2},g);}else el('rect',{x:-6,y:-10,width:12,height:20,rx:2,fill:opt.rank==='O1'?'url(#gold)':'#e6e6e6',stroke:OL,'stroke-width':2},g);}}
  } else if(uni==='afblues'){
    el('path',{d:'M-40 -505 l40 70 l40 -70',fill:'#eef2f6',stroke:OL,'stroke-width':5},P.torso);
    el('path',{d:'M-9 -470 l9 70 l9 -70z',fill:'#1b2338'},P.torso);
    el('path',{d:'M-70 -505 l62 140 M70 -505 l-62 140',fill:'none',stroke:OL,'stroke-width':6},P.torso);
    for(let i=0;i<3;i++)el('circle',{cx:0,cy:-350+i*44,r:7,fill:'#d8dde4',stroke:OL,'stroke-width':3},P.torso);
    el('rect',{x:-84,y:-420,width:52,height:22,rx:3,fill:'#2b6ac8',stroke:OL,'stroke-width':3},P.torso);el('rect',{x:-66,y:-420,width:16,height:22,fill:'#f2c14e'},P.torso);
    el('rect',{x:30,y:-418,width:56,height:16,rx:3,fill:'#d8dde4',stroke:OL,'stroke-width':3},P.torso);
    if(opt.rank&&/^[OG]/.test(opt.rank)){for(const sx of[-1,1]){const g=el('g',{transform:`translate(${sx*72} -490)`},P.torso);if(/^G/.test(opt.rank)){const n=+opt.rank[1];for(let i=0;i<n;i++)el('path',{d:starD(-((n-1)*14)/2+i*14,0,8),fill:'#e6e6e6',stroke:OL,'stroke-width':2},g);}else if(/^O[45]/.test(opt.rank))el('path',{d:'M0 -10 q10 6 7 12 q-3 8 -7 10 q-4 -2 -7 -10 q-3 -6 7 -12z',fill:'#e6e6e6',stroke:OL,'stroke-width':2},g);else el('rect',{x:-6,y:-10,width:12,height:20,rx:2,fill:opt.rank==='O1'?'url(#gold)':'#e6e6e6',stroke:OL,'stroke-width':2},g);}}
    else if(opt.rank) afRank(P.torso,opt.rank,{bg:'#2f4066',col:'#d8dde4'});
  } else if(uni==='flight'){
    el('path',{d:'M-40 -505 l40 40 l40 -40',fill:'none',stroke:OL,'stroke-width':6,'stroke-linejoin':'round'},P.torso);
    el('path',{d:'M0 -465 v230',fill:'none',stroke:'#c9c9b0','stroke-width':5},P.torso);
    el('rect',{x:20,y:-445,width:66,height:30,rx:4,fill:'#5a3a22',stroke:OL,'stroke-width':4},P.torso);
    el('path',{d:'M30 -432 q23 -8 46 0',stroke:'#d8c070','stroke-width':4,fill:'none'},P.torso);
    el('circle',{cx:-52,cy:-430,r:22,fill:'#2b3f6b',stroke:OL,'stroke-width':4},P.torso);txt(P.torso,-52,-424,'USAF',11,'#fff',{weight:900});
    if(opt.rank&&/^[OG]/.test(opt.rank)){for(const sx of[-1,1]){const g=el('g',{transform:`translate(${sx*72} -490)`},P.torso);if(/^G/.test(opt.rank)){const n=+opt.rank[1];for(let i=0;i<n;i++)el('path',{d:starD(-((n-1)*14)/2+i*14,0,8),fill:'#e6e6e6',stroke:OL,'stroke-width':2},g);}else if(/^O[45]/.test(opt.rank))el('path',{d:'M0 -10 q10 6 7 12 q-3 8 -7 10 q-4 -2 -7 -10 q-3 -6 7 -12z',fill:'#e6e6e6',stroke:OL,'stroke-width':2},g);else el('rect',{x:-6,y:-10,width:12,height:20,rx:2,fill:opt.rank==='O1'?'url(#gold)':'#e6e6e6',stroke:OL,'stroke-width':2},g);}}
  } else if(uni==='asu'){
    el('path',{d:'M-50 -505 l50 90 l50 -90',fill:'#f4f4f4',stroke:OL,'stroke-width':5},P.torso);
    el('path',{d:'M-10 -470 l10 60 l10 -60z',fill:'#111'},P.torso);
    el('path',{d:'M-60 -505 l60 120 l60 -120',fill:'none',stroke:OL,'stroke-width':6},P.torso);
    for(let i=0;i<3;i++)el('circle',{cx:0,cy:-360+i*40,r:7,fill:'url(#gold)',stroke:OL,'stroke-width':3},P.torso);
    el('rect',{x:-80,y:-410,width:50,height:22,rx:3,fill:'#c8333a',stroke:OL,'stroke-width':3},P.torso);
    el('rect',{x:-80,y:-410,width:16,height:22,fill:'#2b6ac8'},P.torso);el('rect',{x:-64,y:-410,width:16,height:22,fill:'#f2c14e'},P.torso);
    if(opt.rank){const g=el('g',{transform:'translate(0 0)'},P.torso);P.shoulderRank=g;}
  } else if(uni==='nwu'||uni==='coverall'){
    if(uni==='nwu'){el('rect',{x:-98,y:-262,width:196,height:28,rx:6,fill:'#2b2b26',stroke:OL,'stroke-width':6},P.torso);el('rect',{x:-18,y:-266,width:36,height:36,rx:4,fill:'#777',stroke:OL,'stroke-width':5},P.torso);}
    el('path',{d:'M-40 -505 l40 55 l40 -55',fill:'none',stroke:OL,'stroke-width':6,'stroke-linejoin':'round'},P.torso);
    el('path',{d:'M0 -450 v'+(uni==='coverall'?230:185),fill:'none',stroke:OL,'stroke-width':4,opacity:0.6},P.torso);
    el('rect',{x:20,y:-440,width:62,height:18,rx:3,fill:uni==='coverall'?'#e8e2c8':'#b8c09a',stroke:OL,'stroke-width':4},P.torso);
    if(uni==='coverall'){el('rect',{x:-82,y:-440,width:62,height:18,rx:3,fill:'#e8e2c8',stroke:OL,'stroke-width':4},P.torso);txt(P.torso,-51,-425,opt.tape||'USN',15,'#2d4373',{weight:900,attrs:{class:'nflip'}});}
    navyRank(P.torso,opt.rank,uni);
  } else if(uni==='khaki'){
    el('path',{d:'M-55 -505 l55 50 l55 -50 l-10 40 l-45 20 l-45 -20z',fill:'#d9c28e',stroke:OL,'stroke-width':5,'stroke-linejoin':'round'},P.torso);
    el('path',{d:'M0 -455 v200',fill:'none',stroke:OL,'stroke-width':4,opacity:0.6},P.torso);
    for(let i=0;i<4;i++)el('circle',{cx:0,cy:-430+i*48,r:5,fill:'#6b5a3a'},P.torso);
    for(const px of[-62,62]){el('rect',{x:px-26,y:-420,width:52,height:44,rx:4,fill:'#c4a86f',stroke:OL,'stroke-width':4},P.torso);}
    el('rect',{x:-98,y:-262,width:196,height:22,rx:6,fill:'#5a4630',stroke:OL,'stroke-width':5},P.torso);
    el('rect',{x:-14,y:-264,width:28,height:26,rx:3,fill:'url(#gold)',stroke:OL,'stroke-width':4},P.torso);
    navyRank(P.torso,opt.rank,uni);
  } else if(uni==='crack'){
    el('path',{d:'M-90 -500 h180 l-20 110 h-140z',fill:'#1b2240',stroke:'#f4f4f4','stroke-width':0},P.torso);
    el('path',{d:'M-78 -500 L0 -380 L78 -500',fill:'none',stroke:'#f4f4f4','stroke-width':6},P.torso);
    el('path',{d:'M-64 -500 L0 -400 L64 -500',fill:'none',stroke:'#f4f4f4','stroke-width':5},P.torso);
    el('path',{d:'M-22 -400 l22 14 l22 -14 l-12 50 h-20z',fill:'#111',stroke:OL,'stroke-width':4},P.torso);
    navyRank(P.torso,opt.rank,uni);
  } else if(uni==='whites'){
    el('path',{d:'M-40 -505 q40 18 80 0 v20 q-40 14 -80 0z',fill:'#f8f8f3',stroke:OL,'stroke-width':5},P.torso);
    for(let i=0;i<5;i++)el('circle',{cx:0,cy:-450+i*44,r:7,fill:'url(#gold)',stroke:OL,'stroke-width':3},P.torso);
    for(const px of[-70,70])el('rect',{x:px-26,y:-512,width:52,height:20,rx:5,fill:'#111',stroke:'url(#gold)','stroke-width':4},P.torso);
    el('rect',{x:-80,y:-420,width:50,height:20,rx:3,fill:'#c8333a',stroke:OL,'stroke-width':3},P.torso);el('rect',{x:-64,y:-420,width:16,height:20,fill:'#2b6ac8'},P.torso);
    navyRank(P.torso,opt.rank,uni);
  } else if(uni==='tunic'){
    el('path',{d:'M-30 -505 q30 26 60 0',fill:'none',stroke:OL,'stroke-width':6},P.torso);el('rect',{x:-98,y:-300,width:196,height:16,fill:'#5a3a22',stroke:OL,'stroke-width':4},P.torso);
    shape(P.torso,'M-100 -250 h200 l14 90 h-228z',opt.shirt||'#a8845a','R',6);
  } else if(uni==='hoplite'){
    shape(P.torso,'M-100 -250 h200 l14 90 h-228z','#a3242c','R',6);
    shape(P.torso,'M-90 -498 q90 -30 180 0 q14 110 4 230 q-94 20 -188 0 q-10 -120 4 -230z','url(#gold)','R',6);
    el('path',{d:'M-50 -440 q50 30 100 0 M-40 -360 q40 20 80 0 M0 -470 v190',fill:'none',stroke:'#8a5a1a','stroke-width':5},P.torso);
    for(let i=0;i<6;i++)el('rect',{x:-96+i*32,y:-268,width:28,height:60,fill:'#d9c08a',stroke:OL,'stroke-width':3},P.torso);
    if(opt.cloak!==false)el('path',{d:'M-100 -500 q-60 200 -40 420 l-30 -10 q-30 -230 30 -420z',fill:'#b8272f',stroke:OL,'stroke-width':5},P.torso);
  } else if(uni==='robe'){
    el('path',{d:'M-95 -500 L95 -260 M-95 -420 L60 -250',stroke:'#c9bfa6','stroke-width':12,fill:'none'},P.torso);el('path',{d:'M-30 -505 q30 26 60 0',fill:'none',stroke:OL,'stroke-width':6},P.torso);
  } else if(uni==='royal'){
    shape(P.torso,'M-100 -250 h200 l14 90 h-228z','#7a1f4a','R',6);
    shape(P.torso,'M-90 -498 q90 -30 180 0 q14 110 4 230 q-94 20 -188 0 q-10 -120 4 -230z','url(#gold)','R',6);
    el('path',{d:'M-100 -500 q-60 200 -40 420 l-30 -10 q-30 -230 30 -420z M100 -500 q60 200 40 420 l30 -10 q30 -230 -30 -420z',fill:'#7a1f4a',stroke:OL,'stroke-width':5},P.torso);
  } else if(uni==='pirate'){
    for(let i=0;i<5;i++)el('rect',{x:-95,y:-480+i*44,width:190,height:20,fill:'#c8333a',opacity:0.85},P.torso);
    el('path',{d:'M-30 -505 q30 30 60 0',fill:'none',stroke:OL,'stroke-width':6},P.torso);
  } else if(uni==='pt'){
    txt(P.torso,0,-390,opt.ptText||'ARMY',opt.ptSize||44,opt.ptCol||'#e8e8e8',{weight:900,attrs:{class:'nflip'}});
  } else {
    el('path',{d:'M-35 -505 q35 30 70 0',fill:'none',stroke:OL,'stroke-width':6},P.torso);
  }
  P.armF=el('g',{},P.upper);
  P.armFL=limb(P.armF,[[0,0],[0,110],[0,210]],50,cloth);
  if((uni==='ocp'||uni==='nwu')&&opt.flag!==false){
    const pt=el('g',{},P.armF);
    el('rect',{x:-24,y:22,width:48,height:30,rx:3,fill:'#fff',stroke:OL,'stroke-width':4},pt);
    for(let i=0;i<4;i++) el('rect',{x:-24,y:26+i*7,width:48,height:3.5,fill:'#c8333a'},pt);
    el('rect',{x:-24,y:22,width:22,height:15,fill:'#2b3a7a'},pt);
  }
  P.handF=el('g',{},P.armF);
  P.itemF=el('g',{},P.handF);
  el('circle',{cx:0,cy:0,r:30,fill:skin,stroke:OL,'stroke-width':6},P.handF);
  P.finger=el('g',{opacity:0},P.handF);
  el('path',{d:'M10 -8 h44',stroke:OL,'stroke-width':26,'stroke-linecap':'round'},P.finger);
  el('path',{d:'M10 -8 h44',stroke:skin,'stroke-width':14,'stroke-linecap':'round'},P.finger);
  P.itemF2=el('g',{},P.handF); // items drawn over hand
  // head
  P.head=el('g',{},P.upper);
  const H=P.head;
  el('rect',{x:-30,y:-40,width:60,height:50,fill:skinD,stroke:OL,'stroke-width':6},H);
  if(opt.hair==='bun'){el('circle',{cx:-30,cy:-205,r:42,fill:opt.hairCol||'#3a2a1e',stroke:OL,'stroke-width':6},H);}
  if(opt.hair==='long'){shape(H,'M-105 -150 q-10 140 30 160 h150 q40 -20 30 -160z',opt.hairCol||'#3a2a1e',null,6);}
  el('ellipse',{cx:-92,cy:-120,rx:22,ry:28,fill:skin,stroke:OL,'stroke-width':6},H);
  el('ellipse',{cx:92,cy:-120,rx:22,ry:28,fill:skin,stroke:OL,'stroke-width':6},H);
  shape(H,'M0 -230 c70 0 100 50 100 110 c0 75 -45 120 -100 120 c-55 0 -100 -45 -100 -120 c0 -60 30 -110 100 -110z',skin,'R',7);
  if(opt.hair==='short'||opt.hair==='bun'||opt.hair==='long'||opt.hair==='gray'){
    const hc=opt.hair==='gray'?'#b9b9c0':(opt.hairCol||'#3a2a1e');
    el('path',{d:'M-98 -130 q-10 -100 98 -102 q108 2 98 102 q-30 -55 -98 -62 q-68 7 -98 62z',fill:hc,stroke:OL,'stroke-width':6,'stroke-linejoin':'round'},H);
  } else if(opt.hair==='buzz'){
    el('path',{d:'M-96 -140 q-4 -92 96 -92 q100 0 96 92 q-40 -40 -96 -42 q-56 2 -96 42z',fill:skinD,opacity:0.55},H);
  }
  if(opt.mustache) el('path',{d:'M-34 -64 q34 -18 68 0 q-34 10 -68 0z',fill:opt.hair==='gray'?'#9a9aa3':'#3a2a1e',stroke:OL,'stroke-width':4},H);
  if(opt.glasses){for(const sx of[-40,40])el('circle',{cx:sx,cy:-125,r:34,fill:'none',stroke:OL,'stroke-width':6},H);el('path',{d:'M-6 -125 h12',stroke:OL,'stroke-width':6},H);}
  P.eyes=[];
  const eyeLayer=el('g',{},H);
  for(const sx of [-40,40]){
    const eg=el('g',{transform:`translate(${sx} -125)`},eyeLayer);
    const white=el('ellipse',{cx:0,cy:0,rx:26,ry:30,fill:'#fff',stroke:OL,'stroke-width':5},eg);
    const pupil=el('g',{},eg);
    el('circle',{cx:0,cy:0,r:13,fill:'#1a1320'},pupil);
    el('circle',{cx:-4,cy:-5,r:4.5,fill:'#fff'},pupil);
    const lid=el('rect',{x:-30,y:-36,width:60,height:0,fill:skin},eg);
    const lidLine=el('path',{d:'M-27 0 h54',stroke:OL,'stroke-width':5,opacity:0},eg);
    const brow=el('path',{d:'M-26 0 q26 -10 52 0',fill:'none',stroke:OL,'stroke-width':13,'stroke-linecap':'round'},eg);
    P.eyes.push({eg,white,pupil,lid,lidLine,brow,sx});
  }
  el('path',{d:'M0 -110 q-14 30 4 38',fill:'none',stroke:OL,'stroke-width':5,'stroke-linecap':'round'},H);
  P.blush=el('g',{opacity:0},H);
  for(const sx of[-55,55])el('ellipse',{cx:sx,cy:-80,rx:20,ry:10,fill:'#ff7a8a',opacity:0.5},P.blush);
  P.mouth=el('g',{transform:'translate(0 -50)'},H);
  P.mouthIn=el('path',{d:'',fill:'#6b1b2a',stroke:OL,'stroke-width':6,'stroke-linejoin':'round'},P.mouth);
  P.teeth=el('path',{d:'',fill:'#fff'},P.mouth);
  P.tongue=el('path',{d:'',fill:'#e0606e'},P.mouth);
  P.mouthLine=el('path',{d:'',fill:'none',stroke:OL,'stroke-width':6,'stroke-linecap':'round'},P.mouth);
  P.sweat=[];
  for(let i=0;i<3;i++){P.sweat.push(el('path',{d:'M0 -14 q11 14 0 22 q-11 -8 0 -22z',fill:'#bfe6ff',stroke:OL,'stroke-width':3.5,opacity:0},H));}
  P.tears=el('g',{opacity:0},H);
  for(const sx of[-40,40])el('path',{d:`M${sx-14} -100 q-6 40 -2 70 h12 q2 -30 -6 -70z`,fill:'#8fd3ff',opacity:0.85},P.tears);
  P.hatG=el('g',{},H);
  drawHat(P.hatG,opt.hat,opt);
  P.k=k;
  P.state={};
  return P;
}
function drawHat(g,hat,opt){
  g.innerHTML='';
  if(!hat)return;
  if(hat==='campaign'){
    const h=el('g',{transform:'translate(0 -205)'},g);
    shape(h,'M-175 10 q175 -50 350 0 q8 14 -4 18 q-171 -36 -342 0 q-12 -4 -4 -18z',opt.hatCol?opt.hatCol[0]:'#7a5a36','R',6);
    shape(h,'M-78 4 q-6 -60 20 -92 q38 -18 76 0 q26 32 20 92 q-58 -14 -116 0z',opt.hatCol?opt.hatCol[1]:'#8a6a40','R',6);
    el('path',{d:'M-30 -86 q0 30 -2 70 M30 -86 q2 30 2 70 M0 -94 v76',fill:'none',stroke:OL,'stroke-width':4,opacity:0.7},h);
    el('path',{d:'M-80 -6 q80 -16 160 0',fill:'none',stroke:'#3b2a17','stroke-width':12},h);
    el('circle',{cx:0,cy:-30,r:14,fill:'url(#gold)',stroke:OL,'stroke-width':4},h);
  } else if(hat==='cap'){ // patrol cap
    const h=el('g',{transform:'translate(0 -200)'},g);
    shape(h,'M-100 30 q-4 -70 20 -80 h160 q24 10 20 80 q-100 -20 -200 0z','url(#camo)','R',6);
    shape(h,'M-10 28 q60 -12 130 6 q10 14 -6 18 q-60 -12 -124 -6z','url(#camo)','B',6);
    if(opt.capRank){const r=el('g',{transform:'translate(0 -18) scale(0.7)'},h);el('rect',{x:-22,y:-8,width:44,height:54,rx:4,fill:'#6f6d48',stroke:OL,'stroke-width':4},r);}
  } else if(hat==='cover8'){
    const h=el('g',{transform:'translate(0 -200)'},g);
    shape(h,'M-102 30 q-8 -62 4 -84 h196 q12 22 4 84 q-102 -20 -204 0z','url(#marpat)','R',6);
    el('path',{d:'M-98 -54 l-8 -8 h212 l-8 8',fill:'url(#marpat)',stroke:OL,'stroke-width':5},h);
    shape(h,'M-10 28 q60 -12 130 6 q10 14 -6 18 q-60 -12 -124 -6z','url(#marpat)','B',6);
    el('circle',{cx:0,cy:-14,r:13,fill:'#1d1a14'},h);el('path',{d:'M-10 -4 q10 10 20 0',stroke:'#1d1a14','stroke-width':4,fill:'none'},h);
  } else if(hat==='helmet'){
    const h=el('g',{transform:'translate(0 -195)'},g);
    shape(h,'M-118 40 q-10 -120 118 -125 q128 5 118 125 q-20 8 -40 6 q-80 -20 -156 0 q-22 2 -40 -6z',opt.helmCol||'url(#camo)','R',7);
    el('path',{d:'M-100 20 q100 -30 200 0',fill:'none',stroke:'#2e2a1d','stroke-width':10},h);
    el('rect',{x:-24,y:-60,width:48,height:22,rx:5,fill:'#3a3a3a',stroke:OL,'stroke-width':4},h);
  } else if(hat==='corinth'){
    const h=el('g',{transform:'translate(0 -195)'},g);const cr=opt.crestCol||'#c8333a';
    if(opt.crest!==false){if(opt.transverse)shape(h,'M-170 -40 q170 -120 340 0 q-170 -60 -340 0z',cr,'R',5);else shape(h,'M-20 -140 q-140 -40 -150 120 q20 -10 40 -6 q10 -100 110 -96z',cr,'R',5);}
    shape(h,'M-118 60 q-14 -190 118 -190 q132 0 118 190 l-30 70 l-20 -110 q-68 -14 -136 0 l-20 110z','url(#gold)','R',7);
    el('path',{d:'M-14 -30 v90',stroke:'#8a5a1a','stroke-width':16},h);
  } else if(hat==='nemes'){
    const h=el('g',{transform:'translate(0 -195)'},g);
    shape(h,'M-120 40 q-14 -130 120 -135 q134 5 120 135 l30 170 h-70 l-20 -150 q-60 -10 -120 0 l-20 150 h-70z','#e8c24a','R',6);
    for(let i=0;i<7;i++)el('path',{d:`M${-112+i*6} ${-70+i*22} q${112-i*6} ${-16} ${224-i*12} 0`,fill:'none',stroke:'#2b4f9a','stroke-width':9},h);
    for(const sx of[-1,1])for(let i=0;i<6;i++)el('path',{d:`M${sx*120} ${50+i*26} h${sx*50}`,stroke:'#2b4f9a','stroke-width':9},h);
    el('path',{d:'M-10 -96 q10 -30 20 0 q-4 16 -10 20 q-6 -4 -10 -20z',fill:'url(#gold)',stroke:OL,'stroke-width':3},h);
  } else if(hat==='wig'){
    const h=el('g',{transform:'translate(0 -195)'},g);
    shape(h,'M-124 60 q-20 -160 124 -160 q144 0 124 160 l10 110 h-60 l-14 -150 q-60 -20 -120 0 l-14 150 h-60z',opt.wigCol||'#14110f','R',6);
    el('rect',{x:-124,y:-30,width:248,height:16,rx:6,fill:opt.band||'url(#gold)',opacity:opt.band===null?0:1},h);
  } else if(hat==='laurel'){
    const h=el('g',{transform:'translate(0 -195)'},g);for(let i=0;i<9;i++){const a=Math.PI*(0.1+i*0.1);el('ellipse',{cx:-Math.cos(a)*112,cy:30-Math.sin(a)*60,rx:22,ry:10,fill:'#d9b23a',stroke:OL,'stroke-width':3,transform:`rotate(${-a*57+90} ${-Math.cos(a)*112} ${30-Math.sin(a)*60})`},h);}
  } else if(hat==='beret'){
    const h=el('g',{transform:'translate(0 -205)'},g);
    shape(h,'M-105 25 q-20 -60 60 -70 q100 -10 130 30 q10 30 -20 40 q-80 -20 -170 0z','#1d1d22','R',6);
    el('rect',{x:-104,y:16,width:200,height:16,rx:6,fill:'#3a2a1e',stroke:OL,'stroke-width':4},h);
    el('circle',{cx:-55,cy:-5,r:12,fill:'url(#gold)',stroke:OL,'stroke-width':3},h);
  } else if(hat==='dixie'){
    const h=el('g',{transform:'translate(0 -205)'},g);
    shape(h,'M-92 20 q-6 -50 10 -62 h164 q16 12 10 62 q-92 -14 -184 0z','#fbfbf8','R',6);
    shape(h,'M-108 22 q108 -30 216 0 q6 18 -6 22 q-102 -24 -204 0 q-12 -4 -6 -22z','#fbfbf8','B',6);
  } else if(hat==='ball'){
    const h=el('g',{transform:'translate(0 -200)'},g);
    shape(h,'M-100 30 q-6 -90 100 -92 q106 2 100 92 q-100 -22 -200 0z',opt.capCol||'#1b2240','R',6);
    shape(h,'M-6 26 q70 -14 140 8 q8 14 -8 18 q-62 -12 -128 -6z',opt.capCol||'#1b2240','B',6);
    txt(h,0,4,opt.capText||'NAVY',(opt.capText||'NAVY').length>5?30:40,'#f2c14e',{weight:900,attrs:{class:'nflip'}});
  } else if(hat==='cover'){
    const h=el('g',{transform:'translate(0 -205)'},g);
    shape(h,'M-130 -14 q130 -70 260 0 q10 20 -20 26 h-220 q-30 -6 -20 -26z',opt.khakiCover?'#cdb27c':'#fbfbf8','R',6);
    el('rect',{x:-100,y:8,width:200,height:30,rx:6,fill:'#111',stroke:OL,'stroke-width':5},h);
    el('path',{d:'M-90 34 q90 30 180 0 q-20 26 -90 30 q-70 -4 -90 -30z',fill:'#111',stroke:OL,'stroke-width':5},h);
    el('path',{d:'M-16 -6 l16 -22 l16 22 l-6 20 h-20z',fill:'url(#gold)',stroke:OL,'stroke-width':3},h);
    if(opt.oakLeaves) el('path',{d:'M-60 40 q30 10 60 4 q30 6 60 -4',fill:'none',stroke:'url(#gold)','stroke-width':10},h);
  } else if(hat==='tricorn'){
    const h=el('g',{transform:'translate(0 -200)'},g);
    shape(h,'M-150 20 q150 -150 300 0 q-40 -20 -150 -16 q-110 -4 -150 16z','#1a1a1a','R',6);
    txt(h,0,-14,'☠',50,'#fff',{weight:900});
  } else if(hat==='service'){
    const h=el('g',{transform:'translate(0 -205)'},g);
    shape(h,'M-120 -10 q120 -70 240 0 q10 20 -20 26 h-200 q-30 -6 -20 -26z','#22304f','R',6);
    el('rect',{x:-100,y:10,width:200,height:28,rx:6,fill:'#1a1a1a',stroke:OL,'stroke-width':5},h);
    el('path',{d:'M-90 34 q90 30 180 0 q-20 26 -90 30 q-70 -4 -90 -30z',fill:'#111',stroke:OL,'stroke-width':5},h);
    el('circle',{cx:0,cy:0,r:16,fill:'url(#gold)',stroke:OL,'stroke-width':4},h);
    if(opt.oakLeaves) el('path',{d:'M-60 40 q30 10 60 4 q30 6 60 -4',fill:'none',stroke:'url(#gold)','stroke-width':10},h);
  }
}

function mouthPath(P,open,wide,type){
  const w=wide, h=open*70;
  if(h<4){
    P.mouthIn.setAttribute('d','');P.teeth.setAttribute('d','');P.tongue.setAttribute('d','');
    let d;
    if(type==='worried') d=`M${-w/2} 4 q${w/4} -10 ${w/2} 0 t${w/2} 0`;
    else if(type==='smile') d=`M${-w/2} -4 q${w/2} 26 ${w} 0`;
    else if(type==='smirk') d=`M${-w/2} 2 q${w/2} 6 ${w} -12`;
    else if(type==='sad') d=`M${-w/2} 8 q${w/2} -20 ${w} 0`;
    else if(type==='angry') d=`M${-w/2} 4 q${w/2} -10 ${w} 0`;
    else d=`M${-w/2} 0 h${w}`;
    P.mouthLine.setAttribute('d',d);
    return;
  }
  P.mouthLine.setAttribute('d','');
  let top=type==='angry'?-h*0.25:-h*0.15;
  let curve=type==='smile'||type==='grin'?h*0.25:-h*0.25;
  const d=`M${-w/2} ${top} q${w/2} ${type==='smile'||type==='grin'?h*0.15:-h*0.25} ${w} 0 q${-w*0.05} ${h*1.05} ${-w/2} ${h} q${-w*0.45} ${-h*0.02} ${-w/2} ${-h}z`;
  P.mouthIn.setAttribute('d',d);
  P.teeth.setAttribute('d',`M${-w/2+6} ${top+2} q${w/2-6} ${type==='smile'||type==='grin'?h*0.12:-h*0.22} ${w-12} 0 v${Math.min(16,h*0.3)} q${-(w-12)/2} ${-h*0.1} ${-(w-12)} 0z`);
  P.tongue.setAttribute('d',`M${-w*0.28} ${h*0.8} q${w*0.28} ${-h*0.35} ${w*0.56} 0 q${-w*0.28} ${h*0.2} ${-w*0.56} 0z`);
}

/* expression presets */
const EXPR={
  neutral:{brow:{ang:0,dy:0},mouth:'flat',eye:1},
  happy:{brow:{ang:-8,dy:-10},mouth:'smile',eye:1},
  grin:{brow:{ang:-10,dy:-12},mouth:'grin',eye:1,open:0.45},
  proud:{brow:{ang:-6,dy:-6},mouth:'smirk',eye:0.92},
  smirk:{brow:{ang:10,dy:0},mouth:'smirk',eye:0.85,lid:0.3},
  angry:{brow:{ang:24,dy:8},mouth:'angry',eye:0.9},
  yell:{brow:{ang:26,dy:8},mouth:'angry',eye:0.92,open:0.9},
  worried:{brow:{ang:-20,dy:-6},mouth:'worried',eye:1.08},
  scared:{brow:{ang:-26,dy:-10},mouth:'worried',eye:1.2,pupil:0.6,open:0.25},
  shock:{brow:{ang:-14,dy:-16},mouth:'flat',eye:1.25,pupil:0.6,open:0.6},
  sad:{brow:{ang:-22,dy:-2},mouth:'sad',eye:0.95,lid:0.25},
  tired:{brow:{ang:-6,dy:4},mouth:'flat',eye:0.9,lid:0.5},
  focused:{brow:{ang:14,dy:4},mouth:'flat',eye:0.9,lid:0.15},
  serious:{brow:{ang:12,dy:4},mouth:'flat',eye:0.9},
  calm:{brow:{ang:0,dy:-2},mouth:'smile',eye:0.9,lid:0.35},
  lost:{brow:{ang:-16,dy:-8},mouth:'worried',eye:1.05},
};

/* s: x,y,lean,walk,legPhase,flip,armF,armB,point,expr,talk,look[dx,dy],blink,sweat,tears,blush,headTilt,headDx,headDy,breathe,crouch,sit */
function posePerson(P,s,t=0){
  const k=P.k*(s.scale||1);
  tr(P.root,`translate(${s.x} ${s.y}) scale(${k*(s.flip?-1:1)} ${k})`);
  P.root.querySelectorAll('.nflip').forEach(e=>e.setAttribute('transform',s.flip?'scale(-1 1)':''));
  const seed=P.opt.seed||0;
  const bob=s.walk?Math.abs(Math.sin(s.legPhase))*-12:0;
  const br=s.breathe!==undefined?s.breathe:(Math.sin(t*2.2+seed)*0.5+0.5);
  const crouch=s.crouch||0;
  tr(P.body,`translate(0 ${bob+crouch*60})`);
  tr(P.upper,`rotate(${s.lean||0} 0 -250)`);
  const hip=-250;
  if(s.sit){
    setLimb(P.legL,[[-38,hip],[-40+110,hip+10],[70-40,hip+130]]);
    setLimb(P.legR,[[38,hip],[38+110,hip+10],[110,hip+130]]);
    tr(P.bootL,`translate(${30} ${hip+160})`);tr(P.bootR,`translate(${112} ${hip+160})`);
  } else {
    const sw=s.walk?Math.sin(s.legPhase)*28:0;
    const knee=(a,c)=>[Math.sin(a*Math.PI/180)*120+c*30, hip+Math.cos(a*Math.PI/180)*120-c*20];
    const lA=sw, rA=-sw;
    const kL=knee(lA,crouch), kR=knee(rA,crouch);
    const fL=[kL[0]+Math.sin((lA-Math.max(0,-lA)*0.8)*Math.PI/180)*100-crouch*30,kL[1]+100+crouch*20];
    const fR=[kR[0]+Math.sin((rA-Math.max(0,-rA)*0.8)*Math.PI/180)*100-crouch*30,kR[1]+100+crouch*20];
    setLimb(P.legL,[[-38,hip],[kL[0]-40,kL[1]],[fL[0]-42,fL[1]-10]]);
    setLimb(P.legR,[[38,hip],[kR[0]+40,kR[1]],[fR[0]+42,fR[1]-10]]);
    tr(P.bootL,`translate(${fL[0]-42} ${fL[1]+4})`);
    tr(P.bootR,`translate(${fR[0]+42} ${fR[1]+4})`);
  }
  tr(P.torso,`translate(0 ${-br*4}) scale(1 ${1+br*0.012})`);
  function arm(g,L,hand,sx,ang){
    const [a1,a2]=ang;
    const r1=a1*Math.PI/180, r2=(a1+a2)*Math.PI/180;
    const e=[Math.sin(r1)*110,Math.cos(r1)*110];
    const h=[e[0]+Math.sin(r2)*100,e[1]+Math.cos(r2)*100];
    tr(g,`translate(${sx} ${-470-br*4})`);
    setLimb(L,[[0,0],e,h]);
    tr(hand,`translate(${h[0]} ${h[1]}) rotate(${-(a1+a2)+90})`);
  }
  let aF=s.armF, aB=s.armB;
  if(s.walk&&!aF) aF=[Math.sin(s.legPhase)*25,-8];
  if(s.walk&&!aB) aB=[-Math.sin(s.legPhase)*25,8];
  arm(P.armB,P.armBL,P.handB,-88,aB||[6,4]);
  arm(P.armF,P.armFL,P.handF,88,aF||[-6,-4]);
  op(P.finger,s.point?1:0);
  tr(P.head,`translate(${(s.headDx||0)} ${-500-br*5+(s.headDy||0)}) rotate(${s.headTilt||0})`);
  const E=EXPR[s.expr||'neutral']||EXPR.neutral;
  const es=(s.eyeScale||E.eye||1);
  const bl=Math.max(s.blink!==undefined?s.blink:blinkAt(t,seed+1),E.lid||0, s.lid||0);
  const look=s.look||[0,0];
  for(const e of P.eyes){
    e.white.setAttribute('rx',26*es);e.white.setAttribute('ry',30*es);
    tr(e.pupil,`translate(${look[0]} ${look[1]}) scale(${E.pupil||1})`);
    const lidH=bl*62*es;
    e.lid.setAttribute('y',-31*es);e.lid.setAttribute('height',lidH);e.lid.setAttribute('x',-29*es);e.lid.setAttribute('width',58*es);
    op(e.lidLine,bl>0.85?1:0);
    tr(e.lidLine,`translate(0 ${-31*es+lidH})`);
    const b=s.brow||E.brow;
    const side=e.sx<0?1:-1;
    tr(e.brow,`translate(0 ${-40*es+(b.dy||0)}) rotate(${(b.ang||0)*side})`);
  }
  let open=E.open||0;
  if(s.talk) open=s.talk;
  mouthPath(P,open,s.mouthW||(open>0.5?66:46),E.mouth);
  const sweat=s.sweat||[];
  P.sweat.forEach((d,i)=>{const v=sweat[i];if(!v){op(d,0);return;}op(d,v.o);tr(d,`translate(${v.x} ${v.y}) scale(${v.s||1})`);});
  op(P.tears,s.tears||0);
  op(P.blush,s.blush||0);
}
/* talking mouth oscillation */
function talkAmt(t,on,seed=0){if(!on)return 0;return 0.18+0.32*Math.abs(Math.sin(t*11+seed)*Math.sin(t*4.3+seed*2));}
/* falling sweat set */
function sweatDrops(t,i,amount=1){const st=(t*0.8+i*0.37)%1;return [{x:-70,y:-170+st*90,o:amount*(1-st),s:1.1},{x:75,y:-150+((t*0.6+i*0.21)%1)*80,o:amount*0.85,s:0.9}];}
/* walk helper: returns {x,walk,phase} from x keyframes */
function walkX(keys,t,speed=9){
  const x=track(keys,t,x=>x);
  const dx=track(keys,t+0.05,x=>x)-x;
  const walking=Math.abs(dx)>0.4;
  return {x,walk:walking,phase:t*speed};
}

/* ---------- PROPS ---------- */
const Props={
  money(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-60,-32,120,64,'#7fc47a',{r:6});el('circle',{cx:0,cy:0,r:20,fill:'#5aa357',stroke:OL,'stroke-width':4},m);txt(m,0,11,'$',30,'#2f6b2d',{weight:900});return m;},
  phone(g,x,y,s=1,lit=true){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-22,-40,44,80,'#222',{r:8,shade:null});el('rect',{x:-16,y:-32,width:32,height:58,rx:4,fill:lit?'url(#screen)':'#333'},m);return m;},
  coffee(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);shape(m,'M-30 -60 h60 l-6 60 h-48z','#f4f4f4','R',6);el('path',{d:'M30 -45 q24 0 20 20 q-4 14 -22 10',fill:'none',stroke:OL,'stroke-width':6},m);el('rect',{x:-30,y:-44,width:60,height:16,fill:'#c8333a'},m);return m;},
  notebook(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-70,-50,140,100,'#fdf6e0',{r:6});for(let i=0;i<4;i++)el('path',{d:`M-50 ${-25+i*18} h${70+((i*37)%30)}`,stroke:'#6a7fb0','stroke-width':5},m);return m;},
  broom(g){const m=el('g',{},g);el('path',{d:'M0 -60 L0 220',stroke:OL,'stroke-width':18,'stroke-linecap':'round'},m);el('path',{d:'M0 -60 L0 220',stroke:'#c49a5a','stroke-width':9,'stroke-linecap':'round'},m);shape(m,'M-50 220 h100 l20 70 h-140z','#e3c46b','B',6);return m;},
  rifle(g){const m=el('g',{},g);shape(m,'M-10 -120 h20 v200 h-20z','#3a3a3a',null,5);shape(m,'M-16 60 h32 l10 80 h-52z','#5a4a33',null,5);return m;},
  rucksack(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-80,-130,160,230,'url(#camo)',{r:30});box(m,-60,-20,120,80,'url(#camo)',{r:16});el('path',{d:'M-80 -90 h160',stroke:OL,'stroke-width':6},m);return m;},
  bus(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);
    box(m,-420,-300,840,280,'#f2f2ec',{r:30});el('rect',{x:-420,y:-110,width:840,height:30,fill:'#2b3a7a'},m);
    for(let i=0;i<6;i++){box(m,-380+i*120,-260,100,110,'#ffd88a',{r:10,shade:null});}
    box(m,320,-260,80,200,'#5d6b8f',{r:8,shade:null});
    for(const wx of[-260,260]){el('circle',{cx:wx,cy:-20,r:56,fill:'#222',stroke:OL,'stroke-width':6},m);el('circle',{cx:wx,cy:-20,r:22,fill:'#888'},m);}
    el('rect',{x:400,y:-90,width:30,height:30,rx:6,fill:'#ffef9a',stroke:OL,'stroke-width':4},m);
    return m;},
  truck(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);
    box(m,-360,-330,480,260,'#6b6b45',{r:12});
    for(let i=0;i<6;i++)el('path',{d:`M${-330+i*80} -320 v240`,stroke:'#55553a','stroke-width':8},m);
    box(m,130,-300,230,230,'#76764d',{r:16});box(m,170,-280,150,90,'#9fc6e0',{r:8,shade:null});
    box(m,-380,-90,760,40,'#3d3d2a',{r:8});
    for(const wx of[-250,-120,260]){el('circle',{cx:wx,cy:-30,r:62,fill:'#222',stroke:OL,'stroke-width':6},m);el('circle',{cx:wx,cy:-30,r:24,fill:'#666'},m);}
    return m;},
  desk(g,x,y,w=520,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-w/2,-230,w,40,'url(#wood)',{r:6});box(m,-w/2+20,-190,140,190,'#7d5233',{r:6});box(m,w/2-160,-190,140,190,'#7d5233',{r:6});return m;},
  papers(g,x,y,n=8,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);const items=[];for(let i=0;i<n;i++){const p=el('g',{transform:`translate(${(i*7)%11-5} ${-i*14}) rotate(${(i*13)%9-4})`},m);box(p,-70,-12,140,14,'#fbf8ef',{r:2,shade:null,sw:4});items.push(p);}return m;},
  table(g,x,y,w=900,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-w/2,-200,w,40,'url(#wood)',{r:6});shape(m,`M${-w/2+20} -160 h${w-40} v160 h${-(w-40)}z`,'#5a3a22','B',6);return m;},
  sign(g,x,y,a,b){const m=el('g',{transform:`translate(${x} ${y})`},g);el('rect',{x:-12,y:-520,width:24,height:520,fill:'#7d5233',stroke:OL,'stroke-width':5},m);
    const L=el('g',{transform:'translate(0 -460)'},m);shape(L,'M-20 -40 h-260 l-40 40 l40 40 h260z','#e9d8b8','R',6);txt(L,-170,14,a,40,OL,{weight:900});
    const R=el('g',{transform:'translate(0 -340)'},m);shape(R,'M20 -40 h260 l40 40 l-40 40 h-260z','#f2c14e','R',6);txt(R,170,14,b,40,OL,{weight:900});return {m,L,R};},
  door(g,x,y,label,col){const m=el('g',{transform:`translate(${x} ${y})`},g);box(m,-130,-460,260,460,'#5b3a26',{r:10});const d=el('g',{},m);box(d,-110,-440,220,440,col,{r:8});el('circle',{cx:70,cy:-220,r:12,fill:'url(#gold)',stroke:OL,'stroke-width':4},d);
    box(m,-140,-540,280,70,'#fdf6e0',{r:10});txt(m,0,-490,label,44,OL,{weight:900});return {m,d};},
  tv(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-200,-260,400,240,'#222',{r:12,shade:null});const sc=el('rect',{x:-184,y:-246,width:368,height:212,rx:6,fill:'url(#screen)'},m);box(m,-30,-20,60,20,'#333',{r:4,shade:null});return {m,sc};},
  can(g,x,y,col='#2ecc71',s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-22,-80,44,80,col,{r:8});el('path',{d:'M-14 -50 l10 -18 l4 14 l10 -14',fill:'none',stroke:'#fff','stroke-width':5},m);return m;},
  bunk(g,x,y,s=1,sleepers=[]){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);
    for(const px of[-260,260]) el('rect',{x:px-10,y:-520,width:20,height:520,fill:'#6b6f7a',stroke:OL,'stroke-width':5},m);
    for(const by of[-150,-400]){box(m,-270,by-40,540,50,'#3e5c3a',{r:6});box(m,-270,by-60,540,24,'#e8e8e8',{r:8,shade:null});box(m,-250,by-90,110,40,'#fff',{r:14,shade:null});}
    return m;},
  mapboard(g,x,y,w=700,h=440,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-w/2,-h,w,h,'#d9e7c8',{r:10});
    el('path',{d:`M${-w/2+30} ${-h*0.3} q${w*0.2} ${-h*0.3} ${w*0.4} ${-h*0.1} t${w*0.45} ${-h*0.25}`,fill:'none',stroke:'#6aa0d8','stroke-width':14},m);
    for(let i=0;i<5;i++){el('path',{d:`M${-w/2+60+i*w/6} ${-h+60+((i*53)%(h-140))} q30 -30 60 0 q-30 40 -60 0z`,fill:'#a9c98d',stroke:'#6f8f5a','stroke-width':4},m);}
    const arrows=el('g',{},m);
    el('path',{d:`M${-w/4} ${-h*0.25} q${w*0.2} ${-h*0.35} ${w*0.4} ${-h*0.4}`,fill:'none',stroke:'#c8333a','stroke-width':12,'stroke-dasharray':'24 14',class:'arrow'},arrows);
    el('path',{d:`M${w*0.15-20} ${-h*0.67} l40 2 l-18 34z`,fill:'#c8333a'},arrows);
    return {m,arrows};},
  slides(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-300,-360,600,340,'#fff',{r:8});box(m,-300,-360,600,60,'#2b3a7a',{r:8,shade:null});txt(m,0,-316,'BRIEFING 47 of 112',30,'#fff');
    for(let i=0;i<4;i++)el('rect',{x:-240+i*130,y:-60-(60+i*40),width:90,height:60+i*40,fill:['#f2c14e','#c8333a','#5aa357','#3a6cff'][i],stroke:OL,'stroke-width':4},m);return m;},
  comment(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);shape(m,'M-160 -120 h320 q30 0 30 30 v140 q0 30 -30 30 h-200 l-60 50 v-50 h-60 q-30 0 -30 -30 v-140 q0 -30 30 -30z','#fff','B',8);for(let i=0;i<3;i++)el('circle',{cx:-70+i*70,cy:-20,r:20,fill:'#2b3a7a'},m);return m;},
  qmark(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);txt(m,0,0,'?',220,'#f2c14e',{weight:900,attrs:{stroke:OL,'stroke-width':10,'paint-order':'stroke'}});return m;},
  guidon(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);el('rect',{x:-6,y:-560,width:12,height:560,fill:'#7d5233',stroke:OL,'stroke-width':4},m);const f=el('path',{d:'',fill:'#c8333a',stroke:OL,'stroke-width':5},m);const t=txt(m,90,-470,'A CO',36,'#fff',{weight:900});return {m,f,t};},
  memorial(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);
    shape(m,'M-80 0 l10 -60 h50 l10 60z','#3b3127','R',6);shape(m,'M10 0 l10 -60 h50 l10 60z','#3b3127','R',6);
    shape(m,'M-14 -60 h28 v-280 h-28z','#3a3a3a',null,5);shape(m,'M-24 -340 h48 v40 h-48z','#5a4a33',null,5);
    shape(m,'M-80 -330 q-10 -120 80 -125 q90 5 80 125z','url(#camo)','R',6);
    el('rect',{x:-60,y:-130,width:120,height:40,rx:6,fill:'url(#silver)',stroke:OL,'stroke-width':4},m);return m;},
  ladder(g,x,y,h,rungs,col='url(#gold)'){const m=el('g',{transform:`translate(${x} ${y})`},g);
    for(const px of[-90,90]) el('rect',{x:px-12,y:-h,width:24,height:h,rx:8,fill:col,stroke:OL,'stroke-width':5},m);
    const R=[];for(let i=0;i<rungs;i++){const ry=-30-i*(h-60)/(rungs-1);R.push(ry);el('rect',{x:-90,y:ry-8,width:180,height:16,rx:6,fill:col,stroke:OL,'stroke-width':4},m);}return {m,R};},
  police(g,x,y){const m=el('g',{transform:`translate(${x} ${y})`},g);const r=el('circle',{cx:-40,cy:0,r:120,fill:'#ff3b3b',opacity:0},m);const b=el('circle',{cx:60,cy:0,r:120,fill:'#3b7bff',opacity:0},m);return {m,r,b};},
  bag(g,x,y,s=1){const m=el('g',{transform:`translate(${x} ${y}) scale(${s})`},g);box(m,-150,-120,300,120,'#4f5a3a',{r:40});el('path',{d:'M-60 -120 q60 -60 120 0',fill:'none',stroke:OL,'stroke-width':10},m);return m;},
  gate(g,x,y){const m=el('g',{transform:`translate(${x} ${y})`},g);
    box(m,-60,-420,120,420,'#c9b28a',{r:6});box(m,-90,-470,180,60,'#8a7350',{r:6});
    const arm=el('g',{transform:'translate(40 -170)'},m);el('rect',{x:0,y:-12,width:520,height:24,rx:8,fill:'#fff',stroke:OL,'stroke-width':5},arm);for(let i=0;i<5;i++)el('rect',{x:20+i*100,y:-12,width:50,height:24,fill:'#c8333a'},arm);
    const lamp=el('circle',{cx:0,cy:-500,r:22,fill:'#ffd27a',stroke:OL,'stroke-width':5},m);
    return {m,arm,lamp};},
};

/* ---------- STAGE ---------- */
function makeStage(svg){
  defs(svg);
  const root=el('g',{},svg);
  const cam=el('g',{},root);
  const L={};
  for(const n of['sky','far','mid','near','back','chars','props','front','fx']) L[n]=el('g',{},cam);
  const hud=el('g',{},root);
  const vign=el('rect',{x:0,y:0,width:1920,height:1080,fill:'url(#vign)'},root);
  const fade=el('rect',{x:0,y:0,width:1920,height:1080,fill:'#000',opacity:0},root);
  return {svg,root,cam,L,hud,vign,fade,people:[],
    camera(s,x,y,shake=0,t=0){ // s zoom, x,y center offset
      const sx=Math.sin(t*61)*shake, sy=Math.cos(t*47)*shake;
      tr(cam,`translate(960 540) scale(${s}) translate(${-960-x+sx} ${-540-y+sy})`);
      tr(L.sky,`translate(${x*0.7} ${y*0.7})`);tr(L.far,`translate(${x*0.45} ${y*0.45})`);tr(L.mid,`translate(${x*0.2} ${y*0.2})`);
    }};
}

/* ---------- BACKGROUNDS ---------- */
function clouds(g,n,seed,cols,yr=[60,360]){
  const cr=rnd(seed);const C=[];
  for(let i=0;i<n;i++){const c=el('g',{},g);const w=180+cr()*240,y=yr[0]+cr()*(yr[1]-yr[0]);const col=cols[i%cols.length];
    const cg=el('g',{opacity:0.92},c);for(let j=0;j<6;j++)el('ellipse',{cx:j*w/6,cy:-Math.sin(j/5*Math.PI)*45+10,rx:w/5,ry:28+cr()*18,fill:col},cg);el('ellipse',{cx:w*0.42,cy:18,rx:w*0.62,ry:22,fill:col},cg);
    C.push({g:c,x:cr()*2800-400,y,sp:6+cr()*12});}
  return t=>C.forEach(c=>tr(c.g,`translate(${((c.x+t*c.sp)%2900)-500} ${c.y})`));
}
function treeLine(g,y,col,seed){let d=`M-500 ${y+60}`;const r=rnd(seed);for(let x=-500;x<=2500;x+=40)d+=` Q${x+20} ${y-20-r()*60} ${x+40} ${y+20-r()*30}`;d+=` L2500 ${y+120} L-500 ${y+120}z`;el('path',{d,fill:col},g);}
function building(parent,x,y,w,h,floors,opt={}){
  const g=el('g',{transform:`translate(${x} ${y})`},parent);
  el('rect',{x:0,y:-h,width:w,height:h,fill:opt.fill||'url(#bldg)',stroke:OL,'stroke-width':6},g);
  if(opt.roof!==false)el('path',{d:`M-20 ${-h} L${w/2} ${-h-70} L${w+20} ${-h}z`,fill:opt.roofCol||'#6c5a73',stroke:OL,'stroke-width':6,'stroke-linejoin':'round'},g);
  const cols=Math.max(1,Math.floor(w/90));
  for(let f=0;f<floors;f++)for(let c=0;c<cols;c++){
    const wx=30+c*(w-60)/cols, wy=-h+30+f*(h-40)/floors;
    const lit=opt.night?((f*7+c*3)%3!==0):((f*7+c*3)%5===0);
    el('rect',{x:wx,y:wy,width:46,height:58,fill:lit?'#ffd88a':(opt.night?'#2a3256':'#5d6b8f'),stroke:OL,'stroke-width':5},g);
    el('path',{d:`M${wx+23} ${wy} v58 M${wx} ${wy+29} h46`,stroke:OL,'stroke-width':3},g);
  }
  if(opt.door!==false)el('rect',{x:w/2-35,y:-110,width:70,height:110,fill:'#6a4a3a',stroke:OL,'stroke-width':6},g);
  return g;
}
function groundDots(g,y0,h,cols,seed,n=380){const r=rnd(seed);for(let i=0;i<n;i++){const y=y0+Math.pow(r(),1.4)*h;const s=1+((y-y0)/h)*4;el('ellipse',{cx:-500+r()*2900,cy:y,rx:s*2.2,ry:s*1.2,fill:r()>0.5?cols[0]:cols[1],opacity:0.8},g);}}
function flagWave(parent,x,y,w=330,h=200){
  const flag=el('g',{transform:`translate(${x} ${y})`},parent);
  el('rect',{x:-6,y:0,width:12,height:520,fill:'#d8d2c8',stroke:OL,'stroke-width':4},flag);
  el('circle',{cx:0,cy:-6,r:12,fill:'url(#gold)',stroke:OL,'stroke-width':4},flag);
  const st=[];for(let i=0;i<7;i++)st.push(el('path',{d:'',fill:i%2?'#fff':'#c8333a'},flag));
  const can=el('path',{d:'',fill:'#2b3a7a'},flag);const ol=el('path',{d:'',fill:'none',stroke:OL,'stroke-width':5},flag);
  return t=>{
    const fpt=(u,v)=>{const wv=Math.sin(u*5-t*6)*18*u+Math.sin(u*9-t*9)*6*u;return [12+u*w,6+v*h+wv+u*20];};
    const quad=(u0,u1,v0,v1)=>{let d='M'+fpt(u0,v0).join(' ');const N=12;for(let i=1;i<=N;i++)d+=' L'+fpt(u0+(u1-u0)*i/N,v0).join(' ');for(let i=N;i>=0;i--)d+=' L'+fpt(u0+(u1-u0)*i/N,v1).join(' ');return d+'z';};
    st.forEach((s,i)=>s.setAttribute('d',quad(0,1,i/7,(i+1)/7)));can.setAttribute('d',quad(0,0.42,0,4/7));ol.setAttribute('d',quad(0,1,0,1));
  };
}
function rainFx(g,n=160,seed=4){const r=rnd(seed);const D=[];for(let i=0;i<n;i++)D.push({e:el('path',{d:'M0 0 l-10 34',stroke:'#dfe9f5','stroke-width':3,opacity:0.6},g),x:r()*2400-200,y:r()*1200,v:900+r()*500});
  return t=>D.forEach(d=>tr(d.e,`translate(${d.x-((t*d.v*0.3)%1200)*0.3} ${((d.y+t*d.v)%1300)-120})`));}
function particles(g,n,col,seed,area=[0,0,1920,1080],vy=-30){const r=rnd(seed);const P=[];for(let i=0;i<n;i++)P.push({e:el('circle',{r:2+r()*4,fill:col,opacity:0.5},g),x:area[0]+r()*area[2],y:area[1]+r()*area[3],v:vy*(0.5+r()),ph:r()*6});
  return t=>P.forEach(p=>{p.e.setAttribute('cx',p.x+Math.sin(t+p.ph)*12);p.e.setAttribute('cy',area[1]+(((p.y-area[1]+t*p.v)%area[3])+area[3])%area[3]);});}

const BG={
  dusk(S,o={}){const L=S.L;el('rect',{x:-500,y:-400,width:2900,height:1300,fill:'url(#skyDusk)'},L.sky);
    const sun=el('g',{transform:'translate(1380 620)'},L.sky);el('circle',{r:260,fill:'url(#sunglow)'},sun);el('circle',{r:70,fill:'#fff3c4'},sun);
    const cl=clouds(L.sky,7,11,['#f6b48a','#e98f7d']);treeLine(L.far,640,'#5b4a6e',5);
    if(o.tower!==false){const tw=el('g',{transform:'translate(960 470)'},L.far);el('path',{d:'M-50 0 L50 0 L35 220 L-35 220z',fill:'none',stroke:'#3e3250','stroke-width':10},tw);el('path',{d:'M-45 40 L45 120 M45 40 L-45 120 M-40 130 L40 210 M40 130 L-40 210',stroke:'#3e3250','stroke-width':6},tw);el('rect',{x:-70,y:-70,width:140,height:70,fill:'#4a3c5e'},tw);el('path',{d:'M-90 -70 L0 -120 L90 -70z',fill:'#3e3250'},tw);el('rect',{x:-55,y:-58,width:110,height:30,fill:'#ffd27a',opacity:0.85},tw);}
    building(L.mid,-300,770,620,330,3);building(L.mid,1580,760,560,300,3);
    const fl=o.flag!==false?flagWave(L.mid,o.flagX||1200,260):()=>{};
    el('rect',{x:-500,y:760,width:2900,height:700,fill:'url(#ground)'},L.near);groundDots(L.near,770,560,['#8f7a63','#d6c3a5'],3);
    return t=>{cl(t);fl(t);};},
  dawn(S,o={}){const L=S.L;el('rect',{x:-500,y:-400,width:2900,height:1300,fill:'url(#skyDawn)'},L.sky);
    const sun=el('g',{transform:'translate(600 700)'},L.sky);el('circle',{r:300,fill:'url(#sunglow)'},sun);el('circle',{r:80,fill:'#fff3c4'},sun);
    const cl=clouds(L.sky,6,21,['#f5c3c9','#e7a4b8']);treeLine(L.far,650,'#6a5a86',8);
    building(L.mid,-200,770,560,280,2,{roofCol:'#5a5a7a'});building(L.mid,1500,770,700,320,3,{roofCol:'#5a5a7a'});
    const fl=o.flag!==false?flagWave(L.mid,1250,280):()=>{};
    el('rect',{x:-500,y:760,width:2900,height:700,fill:'url(#concrete)'},L.near);groundDots(L.near,770,560,['#8c877e','#bdb8ae'],7,200);
    return t=>{cl(t);fl(t);};},
  day(S,o={}){const L=S.L;el('rect',{x:-500,y:-400,width:2900,height:1300,fill:'url(#skyDay)'},L.sky);
    const sun=el('g',{transform:'translate(1600 180)'},L.sky);el('circle',{r:200,fill:'url(#sunglow)',opacity:0.7},sun);el('circle',{r:60,fill:'#fff7d1'},sun);
    const cl=clouds(L.sky,7,31,['#ffffff','#eef6fb']);treeLine(L.far,640,'#6f9a5a',3);
    if(o.buildings!==false){building(L.mid,-260,770,600,300,3,{roofCol:'#7a6a5a'});building(L.mid,1600,770,600,330,3,{roofCol:'#7a6a5a'});}
    el('rect',{x:-500,y:760,width:2900,height:700,fill:o.ground||'url(#ground)'},L.near);groundDots(L.near,770,560,o.dots||['#8f7a63','#d6c3a5'],13);
    return t=>cl(t);},
  night(S,o={}){const L=S.L;el('rect',{x:-500,y:-400,width:2900,height:1300,fill:'url(#skyNight)'},L.sky);
    const r=rnd(77);const stars=[];for(let i=0;i<90;i++)stars.push(el('circle',{cx:r()*2900-500,cy:r()*600-200,r:1+r()*2.5,fill:'#fff',opacity:0.8},L.sky));
    el('circle',{cx:1500,cy:150,r:60,fill:'#f4f1d0'},L.sky);el('circle',{cx:1525,cy:135,r:52,fill:'#1c2350'},L.sky);
    treeLine(L.far,650,'#151a38',9);
    if(o.buildings!==false){building(L.mid,-300,770,620,330,3,{night:true,fill:'#3a3f66',roofCol:'#232845'});building(L.mid,1600,770,600,300,3,{night:true,fill:'#3a3f66',roofCol:'#232845'});}
    el('rect',{x:-500,y:760,width:2900,height:700,fill:'#2d2b3e'},L.near);
    return t=>stars.forEach((s,i)=>op(s,0.5+0.4*Math.sin(t*2+i)));},
  rainField(S){const L=S.L;el('rect',{x:-500,y:-400,width:2900,height:1300,fill:'url(#skyRain)'},L.sky);
    const cl=clouds(L.sky,8,41,['#6b7686','#7c8797'],[20,260]);treeLine(L.far,620,'#4a5a4a',12);treeLine(L.mid,700,'#3d4d3d',14);
    el('rect',{x:-500,y:760,width:2900,height:700,fill:'url(#mud)'},L.near);
    for(let i=0;i<8;i++)el('ellipse',{cx:-200+i*330,cy:880+((i*97)%160),rx:120,ry:16,fill:'#8fa0b0',opacity:0.45},L.near);
    const rn=rainFx(L.fx);return t=>{cl(t);rn(t);};},
  hill(S){const L=S.L;el('rect',{x:-500,y:-400,width:2900,height:1300,fill:'url(#skyDay)'},L.sky);
    const sun=el('g',{transform:'translate(400 200)'},L.sky);el('circle',{r:220,fill:'url(#sunglow)'},sun);el('circle',{r:60,fill:'#fff7d1'},sun);
    const cl=clouds(L.sky,6,51,['#fff','#eef6fb']);
    el('path',{d:'M-500 760 Q300 520 900 600 T2400 400 V1400 H-500z',fill:'#8bb36a'},L.far);
    el('path',{d:'M-500 1100 L2400 380 V1400 H-500z',fill:'url(#grass)',stroke:OL,'stroke-width':6},L.near);
    const r=rnd(5);for(let i=0;i<40;i++){const x=r()*2900-500;const y=1100-(x+500)*0.248+10+r()*200;el('path',{d:`M${x} ${y} l6 -22 l6 22`,fill:'none',stroke:'#3f6a2e','stroke-width':4},L.near);}
    return t=>cl(t);},
  interior(S,o={}){const L=S.L;
    el('rect',{x:-500,y:-400,width:2900,height:1200,fill:o.wall||'url(#wallWarm)'},L.far);
    el('rect',{x:-500,y:740,width:2900,height:30,fill:o.trim||'#8a6a4a',stroke:OL,'stroke-width':5},L.far);
    el('rect',{x:-500,y:770,width:2900,height:700,fill:o.floor||'url(#floorWood)'},L.near);
    for(let i=0;i<14;i++)el('path',{d:`M${-500+i*220} 770 L${-700+i*260} 1500`,stroke:'#000',opacity:0.08,'stroke-width':6},L.near);
    if(o.window){const w=el('g',{transform:`translate(${o.window[0]} ${o.window[1]})`},L.far);box(w,-170,-150,340,300,o.night?'#1c2350':'#9fd3f0',{r:6,shade:null});
      if(o.night){el('circle',{cx:60,cy:-60,r:28,fill:'#f4f1d0'},w);}
      el('path',{d:'M0 -150 v300 M-170 0 h340',stroke:OL,'stroke-width':12},w);el('rect',{x:-170,y:-150,width:340,height:300,fill:'none',stroke:OL,'stroke-width':12},w);}
    if(o.lamp){const l=el('g',{transform:`translate(${o.lamp[0]} -40)`},L.far);el('path',{d:'M0 0 v120',stroke:OL,'stroke-width':6},l);shape(l,'M-60 180 l20 -60 h80 l20 60z','#f2c14e',null,6);el('ellipse',{cx:0,cy:420,rx:420,ry:340,fill:'url(#lampglow)'},l);}
    if(o.flagWall){const f=el('g',{transform:`translate(${o.flagWall[0]} ${o.flagWall[1]})`},L.far);for(let i=0;i<7;i++)el('rect',{x:0,y:i*24,width:300,height:24,fill:i%2?'#fff':'#c8333a'},f);el('rect',{x:0,y:0,width:130,height:96,fill:'#2b3a7a'},f);el('rect',{x:0,y:0,width:300,height:168,fill:'none',stroke:OL,'stroke-width':6},f);}
    return ()=>{};},
  gold(S){const L=S.L;el('rect',{x:-1500,y:-5000,width:4900,height:7000,fill:'#0b1022'},L.sky);el('rect',{x:-500,y:-400,width:2900,height:1900,fill:'url(#spot)'},L.sky);
    const rays=el('g',{transform:'translate(960 540)',opacity:0.06},L.sky);for(let i=0;i<24;i++)el('path',{d:'M0 0 L1600 -80 L1600 80z',fill:'#f2c14e',transform:`rotate(${i*15})`},rays);
    const pt=particles(L.far,50,'#f2c14e',9,[-200,-100,2300,1300],-40);
    return t=>{tr(rays,`translate(960 540) rotate(${t*5})`);pt(t);};},
  pentagon(S){const L=S.L;el('rect',{x:-500,y:-400,width:2900,height:1300,fill:'url(#skyDay)'},L.sky);
    const cl=clouds(L.sky,6,61,['#fff','#eef6fb']);
    const p=el('g',{transform:'translate(960 690)'},L.far);
    shape(p,'M-700 0 L-560 -200 L560 -200 L700 0 Z','#d8d3c6','B',6);for(let i=0;i<5;i++)el('path',{d:`M${-620+i*20} ${-30-i*34} H${620-i*20}`,stroke:'#a59f90','stroke-width':6},p);
    for(let i=0;i<22;i++)el('rect',{x:-600+i*55,y:-130,width:26,height:30,fill:'#6a7fa8'},p);
    el('rect',{x:-500,y:690,width:2900,height:800,fill:'url(#grass)'},L.near);el('rect',{x:-500,y:760,width:2900,height:700,fill:'url(#concrete)'},L.near);
    const fl=flagWave(L.mid,1500,240);return t=>{cl(t);fl(t);};},
  congress(S){const L=S.L;el('rect',{x:-500,y:-400,width:2900,height:1200,fill:'#6b2a2a'},L.far);
    for(let i=0;i<10;i++)el('rect',{x:-400+i*300,y:-200,width:60,height:1000,fill:'#5a2222'},L.far);
    const dais=el('g',{transform:'translate(960 560)'},L.far);box(dais,-900,-120,1800,160,'url(#wood)',{r:10});
    for(let i=0;i<9;i++){const sx=-800+i*200;const hd=el('g',{transform:`translate(${sx} -170)`},dais);el('circle',{cx:0,cy:0,r:44,fill:SKINS[i%7][0],stroke:OL,'stroke-width':5},hd);el('path',{d:'M-60 80 q60 -60 120 0',fill:'#22304f',stroke:OL,'stroke-width':5},hd);}
    el('circle',{cx:960,cy:200,r:110,fill:'url(#gold)',stroke:OL,'stroke-width':8,opacity:0.9},L.far);
    el('rect',{x:-500,y:770,width:2900,height:700,fill:'#5a3a2a'},L.near);
    const flash=el('rect',{x:-500,y:-400,width:2900,height:1900,fill:'#fff',opacity:0},L.fx);
    return t=>{const f=[2.1,5.3,9.8,13.2,17.6].some(a=>t>a&&t<a+0.12);op(flash,f?0.35:0);};},
};
