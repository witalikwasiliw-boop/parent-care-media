import * as E from './akit.js';const {T,AP,CREW,bearDraw,ANI,hut,ship,sub,sealBoat,rowboat,crates,aurora,snow,hutInterior,dateCardSet,arcticSet,textCard,smoke,ss,INK,mat,box,cyl,DOWN,HIPS,POINTR,SHOUT,rifle,mug,paper,glass,rng}=E;
import {A,CARDS} from './ashots.js';
export const sets={};dateCardSet(sets,CARDS);
const El=(x,a,b,r,s=r,rot=0)=>{x.beginPath();x.ellipse(a,b,r,s,rot,0,7)};
const fs=(x,f,lw=9)=>{x.fillStyle=f;x.fill();x.strokeStyle=INK;x.lineWidth=lw;x.stroke()};
// items
export const whiteFlag=(x,a,b,t)=>{x.fillStyle='#5a4a3a';x.fillRect(a-6,b-420,12,480);x.save();x.translate(a,b-420);x.beginPath();x.moveTo(0,0);for(let k=0;k<=8;k++)x.lineTo(k*28,Math.sin(t*4+k*.7)*10);x.lineTo(224,120);for(let k=8;k>=0;k--)x.lineTo(k*28,120+Math.sin(t*4+k*.7)*10);x.closePath();fs(x,'#f8f8f4',6);x.restore()};
const pistol=(x,a,b)=>{x.save();x.translate(a,b);x.rotate(Math.PI/2);x.beginPath();x.moveTo(-20,-10);x.lineTo(90,-10);x.lineTo(90,14);x.lineTo(10,14);x.lineTo(0,70);x.lineTo(-30,70);x.closePath();fs(x,'#2a2a2e',6);x.restore()};
const crate=(x,a,b)=>{x.beginPath();x.rect(a-110,b-170,220,170);fs(x,'#a8804c',8);x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.moveTo(a-110,b-170);x.lineTo(a+110,b);x.stroke()};
const jarV=(x,a,b)=>{x.beginPath();x.roundRect(a-40,b-110,80,110,14);x.fillStyle='rgba(255,210,120,.7)';x.fill();x.strokeStyle=INK;x.lineWidth=6;x.stroke();x.fillStyle='#c8283c';x.fillRect(a-42,b-128,84,22);x.fillStyle='#fff';x.font='900 30px Inter';x.textAlign='center';x.fillText('VIT',a,b-50)};
const accordion=(x,a,b,t)=>{const k=60+Math.sin(t*4)*30;x.save();x.translate(a,b);x.beginPath();x.rect(-150,-110,70,200);fs(x,'#c8283c',7);x.beginPath();x.rect(80,-110,70,200);fs(x,'#c8283c',7);x.fillStyle='#f4f1e6';for(let i=0;i<5;i++)x.fillRect(-140,-90+i*36,50,16);x.strokeStyle=INK;x.lineWidth=5;for(let i=0;i<7;i++){const xx=-80+i*(160/6);x.beginPath();x.moveTo(xx,-100);x.lineTo(xx+(i%2?10:-10)*k/60,0);x.lineTo(xx,90);x.stroke()}x.restore()};
const ski=(x,a,b)=>{x.fillStyle='#8a5a34';x.fillRect(a-6,b-300,12,380)};
const pole=(x,a,b)=>{x.fillStyle='#6a6a70';x.fillRect(a-5,b-380,10,460)};
const can=(x,a,b)=>{x.beginPath();x.roundRect(a-50,b-120,100,120,10);fs(x,'#b8b8c0',6);x.fillStyle='#c8a050';x.fillRect(a-50,b-90,100,40)};
const book=(x,a,b)=>{x.beginPath();x.rect(a-80,b-110,160,120);fs(x,'#2a4a7a',7);x.fillStyle='#f4f1e6';x.fillRect(a-70,b-100,140,8)};
const dege=(o={})=>AP(0,{hat:'wool',beard:'#6a4a30',...o});
const capt=(o={})=>AP(3,{hat:'capN',col:'#1d2a4a',sweater:1,beard:'#d8d8dc',hair:'#d8d8dc',...o});
const RIF={s:1,x:150,y:640,e:[170,740],item:rifle},HOLD=it=>[{s:-1,x:-150,y:820},{s:1,x:150,y:600,e:[200,720],item:it}],CARRY=[{s:-1,x:-120,y:560,e:[-200,650],item:crate},{s:1,x:120,y:560,e:[200,650]}];
const tc=(S,txt,p,t0,col,w,f,sub,t1=1e9,sc)=>textCard(S,txt,p,t0,col,w,f,sub,t1,sc||(S.inside?1.3:2));
const BEAR=(S,o,p,oo={})=>S.card(800,1200,330,(x,t)=>bearDraw(x,t,typeof o=='function'?o(t):o),{p,fps:30,...oo});
const H=(j,k=0)=>A(0,j,k),D=(j,k=0)=>A(2,j,k),K4=(j,k=0)=>A(4,j,k),Wn=(j,k=0)=>A(6,j,k),Lg=(j,k=0)=>A(8,j,k),M=(j,k=0)=>A(10,j,k),Wt=(j,k=0)=>A(12,j,k),Su=(j,k=0)=>A(14,j,k),Af=(j,k=0)=>A(15,j,k),Ls=(j,k=0)=>A(16,j,k);
// ======== NIGHT camp (hook, dark) ========
{const S=arcticSet(sets,'night',{sky:'night',shore:-14,seed:7});
 hut(S,[-3.2,0,-4],.15,1,1);hut(S,[3.6,0,-5.5],-.2,.9,1);crates(S,[-7,0,-3],6,3);
 // weather mast + thermometer box
 S.add(cyl(.06,.06,4,mat('#8a8a90'),6),[6.5,2,-1]);S.add(box(.7,.6,.5,mat('#f4f4f0')),[6.5,1.4,-1]);S.add(box(.9,.05,.05,mat('#8a8a90')),[6.5,3.8,-1]);
 snow(S,[0,3,4],30,15,160);
 // hook: 11 men in a line, one with white flag
 for(let i=0;i<11;i++)CREW(S,t=>(i==0?dege({arms:[{s:-1,x:-150,y:820},{s:1,x:160,y:560,e:[200,700],item:whiteFlag}],f:{eye:'open',mouth:t>H(1)+6&&t<H(1)+9?'open':'flat',brow:1,turn:0}}):AP(i,{arms:[{s:-1,x:-150,y:820},RIF],f:{eye:Math.sin(t*1.3+i)>.9?'closed':'open',mouth:'flat',turn:(i-5)*.04}})),[-5+i,0,1.2+(i%2)*.5],{res:i==0?1:.55,fps:i==0?30:15,show:t=>t<H(2,1)});
 tc(S,'SEPT 3, 1945',[0,3.2,1],H(0)+.4,'#1a3a6a',1000,140,'WORLD WAR II IS OVER',H(0)+9);
 tc(S,'11 MEN',[0,3.2,1],H(1)+3,'#c8283c',800,160,'STILL AT THEIR POST',H(1,1));
 tc(S,'NOBODY CAME',[0,3.3,1],H(2)+1.8,'#c8283c',900,150,null,H(2)+7);
 tc(S,'HOW DID THEY LAST A YEAR?',[0,3.3,1],H(2)+7.2,'#1a3a6a',1300,120,null,H(2,1));
 // dark scene: bear, two men to thermometer
 BEAR(S,t=>({flip:1,walk:t<K4(1)+9||t>K4(3,1),sniff:t>K4(1)+9&&t<K4(3,1),growl:t>K4(1)+4&&t<K4(1)+6}),[0,0,0],{show:t=>t>K4(0,1)-.2&&t<A(4,null,1),move:t=>[10-Math.min(8,Math.max(0,t-K4(1))*.8),0,2.5],res:.8});
 tc(S,'RULE #1',[2,3.2,2.5],K4(1)+5.5,'#c8283c',800,150,'NEVER GO OUT ALONE',K4(2));
 for(let i=0;i<2;i++)CREW(S,t=>(i==0?AP(4,{arms:t>K4(4)?[{s:-1,x:-150,y:820},{s:1,x:300,y:420,e:[240,520],item:paper}]:DOWN,walk:t>K4(4)&&t<K4(4)+5,f:{eye:t>K4(2)&&t<K4(2,1)?'wide':'open',mouth:t>K4(2)&&t<K4(2,1)?'talk':'flat',brow:1,turn:.2},cold:1}):dege({arms:[{s:-1,x:-150,y:820},RIF],walk:t>K4(4)&&t<K4(4)+5,f:{eye:'squint',mouth:t>K4(3)&&t<K4(3,1)?'talk':'flat',brow:-1,turn:-.2}})),[0,0,0],{show:t=>t>K4(1,1)-.3,move:t=>{const k=ss(K4(4),K4(4)+5,t);return[-1.6+i*1.1+k*5.6,0,1.2+k*-1.2]}});
 tc(S,'EVERY 3 HOURS',[5,3,0],K4(4)+5.2,'#1a3a6a',900,130,'DAY AND NIGHT',K4(4,1));}
// ======== TWILIGHT (last sunrise / sun returns) ========
{const S=arcticSet(sets,'twi',{sky:'twi',shore:-10,seed:9});hut(S,[-3,0,-2],.2,1,1);hut(S,[3,0,-3.5],-.2,.9,1);
 S.card(1000,1000,40,(x,t)=>{let y;if(t<200)y=600-Math.sin(ss(K4(0),K4(0,1),t)*3.14)*120+ss(K4(0)+10,K4(0,1),t)*300;else y=900-ss(Lg(0),Lg(0)+5,t)*500;const g=x.createRadialGradient(500,y,0,500,y,300);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(.25,'rgba(255,190,120,.9)');g.addColorStop(1,'rgba(255,120,80,0)');x.fillStyle=g;x.fillRect(0,0,1000,1000)},{p:[0,-4,-90],shadow:false,foot:0,face:1,fps:15});
 tc(S,'OCT 18: LAST SUNRISE',[0,4,-2],K4(0)+1,'#c8283c',1100,120,null,K4(0)+9);
 tc(S,'NO SUN FOR 4+ MONTHS',[0,4,-2],K4(0)+9.2,'#1a3a6a',1100,120,null,K4(0,1));
 for(let i=0;i<5;i++)CREW(S,t=>AP(i,{arms:i==0?[{s:-1,x:-150,y:820},{s:1,x:-40,y:250,e:[200,330]}]:DOWN,f:{eye:t>Lg(0)+2?'happy':'open',mouth:t>Lg(0)+2?'smile':'flat',turn:0}}),[-2.4+i*1.2,0,2],{res:.6,fps:20,show:t=>t>Lg(0)-1&&t<Lg(0,1)+.2});
 tc(S,'MARCH 1: THE SUN IS BACK',[0,3.6,2],Lg(0)+.8,'#e08a20',1200,120,null,Lg(0,1));}
// ======== DROP-OFF (day bay) ========
{const S=arcticSet(sets,'drop',{sky:'day',shore:-8,seed:11});
 const sh=ship(S,[0,0,-16],0,1.2,'#4a4e56');const sb=sub(S,[-12,.2,-24],.1,1);
 S.tick=[t=>{const k=ss(D(5),D(5)+9,t);sh.position.set(-k*30,0,-16-k*20);sb.position.set(-12-k*30,.2,-24-k*20);const a=ss(D(0),D(0)+10,t);if(t<D(1)){sh.position.x=20-a*20}}];
 crates(S,[-6,0,-2],6,4);crates(S,[-3,0,-3.4],6,5);crates(S,[3,0,-2.6],5,6);
 S.add(cyl(.5,.5,1.2,mat('#7a3a2a'),10),[5.6,.6,-1.2]);S.add(cyl(.5,.5,1.2,mat('#7a3a2a'),10),[6.7,.6,-1.4]);
 tc(S,'SVALBARD',[0,4,-10],D(0)+8,'#1a3a6a',800,150,'CLOSER TO THE POLE THAN TO OSLO',D(1));
 tc(S,'SECRET WEATHER REPORTS',[0,3.4,0],D(1)+1,'#1a3a6a',1200,110,'FOR THE GERMAN ARMY',D(1,1));
 tc(S,'80 TONS',[-2,3.6,-2],D(2)+8.5,'#c8283c',800,160,'IN 2 DAYS',D(2)+12.5);
 tc(S,'1,800 ITEMS',[-2,3.6,-2],D(2)+12.6,'#c8283c',800,160,null,D(2,1));
 for(let i=1;i<9;i++)CREW(S,t=>AP(i,{arms:CARRY,walk:1,f:{eye:'squint',mouth:'flat',brow:-1,turn:.3}}),[0,0,0],{res:.5,fps:15,show:t=>t>D(2)-.3&&t<D(3,1),move:t=>{const k=((t*.12+i*.13)%1);return[-8+k*14,0,1.2+(i%3)*.9]}});
 CREW(S,t=>dege({arms:t>D(3)&&t<D(3,1)?POINTR:HIPS,f:{eye:'open',mouth:t>D(3)&&t<D(3,1)?'talk':'flat',brow:-1,turn:.25}}),[-4.4,0,3.4],{show:t=>t>D(3)-1&&t<D(4,1)});
 tc(S,'WILHELM DEGE',[-4.4,2.7,3.4],D(4)+8.5,'#1a3a6a',900,110,'GEOGRAPHY TEACHER',D(4,1));
 tc(S,'NO DOCTOR',[2,3.2,3],D(4)+1.5,'#c8283c',800,150,'TRAINED TO PULL TEETH',D(4)+8.3);
 for(let i=0;i<11;i++)CREW(S,t=>AP(i,{arms:i==2?[{s:-1,x:-150,y:820},{s:1,x:-40,y:250,e:[200,330]}]:DOWN,f:{eye:'open',mouth:'frown',turn:0}}),[-5+i,0,2.2],{res:.5,fps:15,show:t=>t>D(5)-.3});
 tc(S,'ALONE',[0,3.4,2],D(5,1)-3.2,'#1a3a6a',700,170,null,1e9);}
// ======== HUT INTERIOR (winter, may radio, lessons) ========
{const S=hutInterior(sets,'hut');S.inside=1;
 // sauna corner: steam glow
 S.glow([4.5,1.2,2.5],2.4,'rgba(255,200,160,.35)',.8);
 // crew at table
 const seat=[[-1.2,0,1.2],[0,0,1.3],[1.2,0,1.2],[-1.9,0,-1.1],[1.9,0,-1.1]];
 for(let i=0;i<5;i++)CREW(S,t=>AP(i+1,{nohat:1,arms:t>Wn(2)&&t<Wn(2,1)?HOLD(i==1?jarV:mug):t>Wn(5)&&t<Wn(5)+4&&i==2?HOLD(accordion):(t>Ls(0)?HOLD(book):DOWN),f:{eye:Math.sin(t*1.7+i)>.92?'closed':(t>Wn(3)&&t<Wn(4,1)?'wide':'open'),mouth:t>Wn(5)&&t<Wn(5)+4?'smile':'flat',turn:(seat[i][0])*-.12}}),seat[i],{res:.6,fps:20,show:t=>t<Wn(6)||t>Wn(7)});
 // teacher Dege at the wall with a chalkboard
 S.add(box(3,1.8,.08,mat('#1d3a2a')),[0,2.5,-3.9]);
 S.card(1500,900,500,(x,t)=>{x.fillStyle='rgba(255,255,255,.85)';x.font='900 120px Inter';x.textAlign='center';const w=t<Wn(4)?'GEOGRAPHY':t<Wn(4,1)?'ICE':t<M(0)?'PHILOSOPHY':t<Ls(0)?'X02':'WINTER RULES';x.fillText(w,750,300);if(t>Ls(1)){const R=['1 NEVER ALONE','2 KEEP A SCHEDULE','3 VITAMINS','4 TEACH','5 SPLIT SUPPLIES','6 SAY WHERE YOU ARE'];x.font='900 64px Inter';x.textAlign='left';R.forEach((r,i)=>{const k=[Ls(1),Ls(1)+3.4,Ls(1)+6.6,Ls(2),Ls(2)+4,Ls(2)+7.6][i];if(t>k){x.fillText(r,i<3?120:800,450+(i%3)*120)}})}},{p:[0,1.7,-3.85],shadow:false,foot:0,face:0,fps:15});
 CREW(S,t=>dege({nohat:1,arms:t>Wn(4)&&t<Wn(4,1)||t>Ls(1)?POINTR:(t>M(3)&&t<M(3,1)?HIPS:DOWN),f:{eye:'open',mouth:(t>Wn(4)&&t<Wn(4,1))||(t>M(3)&&t<M(3,1))?'talk':'smile',turn:.2}}),[-2.6,0,-2.6],{show:t=>t>Wn(3)-.5});
 // tooth patient
 CREW(S,t=>AP(7,{nohat:1,arms:[{s:-1,x:-60,y:420,e:[-200,560]},{s:1,x:150,y:820}],f:{eye:t>Wn(6)+.6?'dizzy':'squint',mouth:t<Wn(6,1)?'talk':'open',turn:.2}}),[2.2,0,1.8],{show:t=>t>Wn(5)+6&&t<Wn(7)});
 CREW(S,t=>AP(8,{nohat:1,arms:[{s:-1,x:-150,y:820},{s:1,x:-60,y:420,e:[200,560]}],f:{eye:'squint',mouth:'flat',brow:-1,turn:-.3}}),[3.4,0,1.8],{show:t=>t>Wn(5)+6&&t<Wn(7)});
 tc(S,'HOMEMADE SAUNA',[3.6,2.8,2],Wn(1)+1,'#c8283c',900,120,null,Wn(1,1));
 tc(S,'REINDEER + VITAMINS',[0,2.8,1],Wn(2)+1,'#1a3a6a',1100,110,'NO SCURVY',Wn(2,1));
 tc(S,'POLAR UNIVERSITY',[0,3.6,-3],Wn(3)+5,'#1a3a6a',1000,120,'10 STUDENTS',Wn(4));
 tc(S,'−33.6 °C',[0,2.8,1],Wn(7)+4,'#2a6ad0',800,170,'LATE JANUARY',Wn(7,1));
 // ping pong + tree overlay cards
 S.card(600,600,300,(x,t)=>{x.fillStyle='#2a6a3a';x.beginPath();x.moveTo(300,40);x.lineTo(520,560);x.lineTo(80,560);x.closePath();fs(x,'#2a6a3a',8);for(let k=0;k<7;k++){x.fillStyle=['#ffd23a','#c8283c','#fff'][k%3];x.beginPath();x.arc(150+k*50,450-(k%3)*90,14+Math.sin(t*4+k)*3,0,7);x.fill()}},{p:[-4.6,0,1],show:t=>t>Wn(5)+2&&t<Wn(6),shadow:false,foot:0,face:1});
 // radio news May
 for(let i=0;i<4;i++)CREW(S,t=>AP(i+5,{nohat:1,arms:DOWN,f:{eye:t>M(0)+5?'wide':'open',mouth:t>M(0)+5?'open':'flat',turn:.4}}),[2.4+(i%2)*1.1,0,.6+Math.floor(i/2)*1.2],{res:.6,fps:20,show:t=>t>M(0)-.5&&t<M(1)});
 tc(S,'MAY 7: GERMANY SURRENDERS',[2,2.3,0],M(0)+3,'#c8283c',1300,110,'THEY KNEW',M(1));
 tc(S,'6 RULES THAT STILL WORK',[0,3.6,-3],Ls(0)+1,'#1a3a6a',1200,110,null,Ls(1));
 tc(S,'COOK · BEAR GUARD · TEACHER · DENTIST',[0,3.2,0],Ls(3)+4,'#c8283c',1500,90,'WHICH JOB DO YOU TAKE?',1e9,1.2);}
// ======== MAY outdoor: mines, X02 ========
{const S=arcticSet(sets,'may',{sky:'day',shore:-14,seed:13});hut(S,[-3,0,-3],.15,1,0);hut(S,[3.4,0,-4.5],-.2,.9,0);
 const r=rng(3);for(let i=0;i<10;i++){const a=i/10*6.28;S.add(box(.4,.2,.4,mat('#4a4a40')),[Math.cos(a)*9,.1,Math.sin(a)*6-3])}
 for(let i=0;i<4;i++)smoke(S,[Math.cos(i*1.6)*9,0,Math.sin(i*1.6)*6-3],M(1)+4+i*.4,M(1)+11);
 S.add(cyl(.06,.06,6,mat('#8a8a90'),6),[6,3,-2]);S.add(box(2.4,.05,.05,mat('#8a8a90')),[6,5.8,-2]);
 tc(S,'BLOWING UP THEIR OWN MINES',[0,3.6,2],M(1)+1,'#c8283c',1300,110,null,M(1,1));
 tc(S,'NO MORE CODE',[0,3.4,1],M(2)+1,'#1a3a6a',800,140,'MAY 8',M(2)+9);
 tc(S,'STATION X02',[6,4.2,-2],M(2)+11,'#2f7a46',800,140,'JUST WEATHER NOW',M(2,1));
 for(let i=0;i<3;i++)CREW(S,t=>AP(i+2,{arms:i==0?[{s:-1,x:-150,y:820},{s:1,x:-60,y:420,e:[200,560]}]:DOWN,f:{eye:t>M(1)+4&&t<M(1)+8?'wide':'open',mouth:t>M(1)+4&&t<M(1)+8?'open':'flat',turn:-.1}}),[-1+i*1.3,0,3],{show:t=>t<M(2,1)});}
// ======== WAIT: summer shore ========
{const S=arcticSet(sets,'wait',{sky:'day',shore:-6,seed:17});hut(S,[-4,0,-1],.3,1,0);rowboat(S,[2,0,-4.6],.3);crates(S,[5,0,0],6,8);
 tc(S,'NO SHIP. NO PLANE.',[0,3.4,0],Wt(0)+.6,'#c8283c',1000,130,null,Wt(0)+5);
 tc(S,'1 ROWBOAT',[2,2.6,-4.6],Wt(0)+5.2,'#1a3a6a',800,140,'VS THE ARCTIC OCEAN',Wt(0,1));
 for(let i=0;i<3;i++)CREW(S,t=>AP(i+6,{arms:[{s:-1,x:-150,y:760,item:ski},{s:1,x:150,y:760,item:pole}],walk:1,f:{eye:'open',mouth:'smile',turn:.4}}),[0,0,0],{res:.6,fps:20,show:t=>t>Wt(1)-.3&&t<Wt(2)+.5,move:t=>[-10+(t-Wt(1))*1.4+i*1.4,0,2+i*.4]});
 BEAR(S,t=>({flip:1,walk:t<Wt(2)+3,sniff:t>Wt(2)+3}),[0,0,0],{show:t=>t>Wt(2)-.3&&t<Wt(3),move:t=>[12-Math.min(7,(t-Wt(2))*2.5),0,1]});
 tc(S,'BEAR RAID',[5,2.2,0],Wt(2)+.8,'#c8283c',800,150,null,Wt(2)+4.8);
 tc(S,'+9.6 °C',[0,3,0],Wt(2)+5,'#e08a20',800,170,'"TROPICAL" JULY',Wt(3,1));
 CREW(S,t=>AP(9,{nohat:1,arms:HIPS,f:{eye:'happy',mouth:'grin',turn:0}}),[0,0,2.4],{show:t=>t>Wt(2)+4.5&&t<Wt(4)});
 tc(S,'AUG 25: A SHIP WILL COME',[0,3.4,1],Wt(4)+5,'#2f7a46',1200,110,'SEPTEMBER 3',Wt(4,1));
 for(let i=0;i<4;i++)CREW(S,t=>AP(i,{arms:t>Wt(4)+5?[{s:-1,x:-40,y:250,e:[-200,330]},{s:1,x:40,y:250,e:[200,330]}]:DOWN,f:{eye:t>Wt(4)+5?'happy':'open',mouth:t>Wt(4)+5?'grin':'flat',turn:0}}),[-2+i*1.3,0,2],{res:.6,fps:20,show:t=>t>Wt(4)-.3});}
// ======== SURRENDER: night shore, seal boat ========
{const S=arcticSet(sets,'surr',{sky:'night',shore:-5,seed:19});hut(S,[-4,0,-.5],.3,1,1);
 const bt=sealBoat(S,[0,0,-12],0,1.1);S.tick=[t=>{const k=ss(Su(0)+2,Su(0)+12,t);bt.position.set(14-k*12,Math.sin(t*1.3)*.08,-11+k*3.4)}];
 S.glow([0,1.6,-8],1.2,'rgba(255,220,140,.7)',.9);
 tc(S,'THE BLAASEL',[2,3.2,-7.6],Su(0)+12.5,'#c8283c',800,140,'A NORWEGIAN SEAL-HUNTING BOAT',Su(0,1));
 CREW(S,t=>capt({arms:t>Su(2)+1&&t<Su(2)+6?HOLD(mug):(t>Su(2)+8?[{s:-1,x:-150,y:820},{s:1,x:-60,y:580,e:[-160,700],item:t>Su(2)+9?pistol:null}]:HIPS),f:{eye:t>Su(4)&&t<Su(4,1)?'happy':'open',mouth:(t>Su(1)&&t<Su(1,1))||(t>Su(4)&&t<Su(4,1))?'talk':'smile',turn:-.35}}),[1.1,0,1.4],{show:t=>t>Su(0,1)-.5});
 CREW(S,t=>dege({arms:t>Su(2)+1&&t<Su(2)+6?HOLD(mug):(t>Su(2)+7&&t<Su(2)+9.5?[{s:-1,x:-150,y:820},{s:1,x:260,y:700,e:[200,720],item:pistol}]:DOWN),f:{eye:'open',mouth:'flat',brow:1,turn:.35}}),[-.6,0,1.4],{show:t=>t>Su(0,1)-.5});
 for(let i=1;i<11;i++)CREW(S,t=>AP(i,{arms:DOWN,f:{eye:'open',mouth:t>Su(4)?'smile':'flat',turn:.1}}),[-6+((i-1)%5)*.9,0,(i<6?-.4:.6)+2],{res:.5,fps:15,show:t=>t>Su(0,1)-.5});
 tc(S,'COFFEE FIRST',[0,3,1.4],Su(2)+.8,'#e08a20',800,140,'AND A LITTLE SCHNAPPS',Su(2)+6.5);
 tc(S,'"CAN I KEEP THIS, THEN?"',[.3,3,1.4],Su(4)+.1,'#1a3a6a',1200,110,"BY HIS SON'S ACCOUNT",Su(5));
 tc(S,'THE LAST GERMAN UNIT TO SURRENDER',[0,3.4,1],Su(5)+1,'#c8283c',1400,100,'~4 MONTHS LATE',1e9,1.1);}
// ======== AFTER ========
{const S=arcticSet(sets,'after',{sky:'day',shore:-8,seed:23});const h1=hut(S,[-3,0,-2],.2,1,0);
 const sp=ship(S,[0,0,-14],0,1,'#5a6a7a');S.tick=[t=>{const k=ss(Af(0),Af(0)+12,t);sp.position.set(-k*26,0,-14-k*14);}];
 tc(S,'ALL 11 SURVIVED',[0,3.6,0],Af(0)+8,'#2f7a46',900,140,null,Af(0,1));
 tc(S,'1966',[-1,3.2,1],Af(1)+.6,'#1a3a6a',600,150,'22-YEAR-OLD RYE BREAD',Af(1)+8);
 tc(S,'STILL EDIBLE',[-1,3.2,1],Af(1)+8.2,'#2f7a46',800,150,null,Af(1,1));
 CREW(S,t=>AP(5,{col:'#c8a050',hat:'capN',arms:HOLD(can),f:{eye:t>Af(1)+7?'wide':'open',mouth:t>Af(1)+6?'chew':'flat',turn:.2}}),[-1,0,1.6],{show:t=>t>Af(1)-.5&&t<Af(2)});
 S.add(box(1.2,.6,.8,mat('#6a6a70')),[1.2,.3,.6]);S.glow([1.2,.8,.8],1.2,'rgba(255,230,150,.5)',.8);
 tc(S,'1985: A HIDDEN METAL BOX',[1.2,2.6,.6],Af(2)+1,'#1a3a6a',1100,110,'LOGBOOK + DIARY',1e9);}
