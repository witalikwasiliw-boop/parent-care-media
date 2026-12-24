const rowOf=(S,n,x0,dx,y,f,o={})=>{const R=[];for(let i=0;i<n;i++)R.push({P:f(S,Object.assign({skinIdx:(i*3+1)%7,seed:20+i,layer:o.layer||'back',scale:o.scale},o.extra||{})),x:x0+i*dx,y});return R;};
function banner(L,text,y=150,col='#1d3b73'){const g=el('g',{opacity:0},L.hud);const w=Math.min(1750,text.length*42+120);box(g,960-w/2,y-60,w,120,col,{r:14});txt(g,960,y+22,text,60,'#fff',{weight:900});return g;}
function popIn(g,t,t0,x,y,s=1){op(g,t>t0?1:0);tr(g,`translate(${x} ${y}) scale(${s*Math.max(0.001,easeOutBack(clamp((t-t0)/0.4,0,1)))})`);}
function hudBoxes(L,items,y=820,col='#1d1a14'){const g=el('g',{opacity:0},L.hud);const n=items.length,w=Math.min(520,1700/n-20);
  items.forEach(([a,b],i)=>{const x=960-(n*(w+20)-20)/2+i*(w+20);box(g,x,y,w,130,col,{r:12});txt(g,x+w/2,y+55,a,Math.min(40,w/a.length*1.6),'#f2d23c',{weight:900});if(b)txt(g,x+w/2,y+103,b,Math.min(30,w/b.length*1.7),'#fff',{weight:700});});return g;}
const CLK=(L,s,x=1560,y=150)=>{const g=el('g',{opacity:0},L.hud);box(g,x-260,y-70,520,140,'#1d1a14',{r:14});const tt=txt(g,x,y+28,s,80,'#ff5a5a',{weight:900});return {g,tt};};
