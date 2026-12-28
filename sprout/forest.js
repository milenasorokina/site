'use strict';
// ---------- wood, the campfire and grandma's errands ----------
it('wood',{s:4,d:'for the fire and the workshop'});it('log fire',{fix:1,art:'camp logs',lit:120});
const TREE=n=>n=='wpine'||n=='woak'||n=='wbirch',FIREC=5,FIREB=130;
WOODS.forEach((w,i)=>{const r=(Math.sin(i*127.1+w[1]*3.7)*43758.5)%1,u=Math.abs(r);if(w[0]=='woak'&&u<.42)w[0]='wbirch';w[3]='abc'[u*997%(w[0]=='wpine'||w[0]=='woak'?3:2)|0]});
// a few more fallen logs, only where they can be seen and reached
{const Q=rng(77);for(let i=0,c=0;i<900&&c<5;i++){const x=150+Q()*(WW-300)|0,y=150+Q()*225|0;if(solidW(x-30,y)||solidW(x+30,y)||inSpring(x,y,34)||Math.abs(y-wRoad(x))<24||Math.abs(x-MINE[0])<110&&y<290||WOODS.some(w=>Math.abs(w[1]-x)<(w[0]=='fallen log'?120:40)&&Math.abs(w[2]-y)<16||(TREE(w[0])||w[0]=='woak')&&w[2]>y&&w[2]-y<80&&Math.abs(w[1]-x)<44))continue;WOODS.push(['fallen log',x,y,'a']);c++}}
// 0 just cut, 1 young tree, 2 grown
const cutSt=i=>{const c=S.ch&&S.ch[i];return c==null?2:Math.min(2,S.day-c)};
const chopable=i=>{const w=WOODS[i];return w&&(TREE(w[0])&&w[2]>122||w[0]=='fallen log')&&cutSt(i)==2};
// may a fire with its two logs stand here
const fireOK=(x,y)=>!(x<54||x>WW-54||y>WH-30||[-34,0,34].some(q=>solidW(x+q,y))||WOODS.some((w,i)=>cutSt(i)&&w[0]!='fern'&&w[0]!='fly agaric'&&Math.abs(w[1]-x)<46&&Math.abs(w[2]-y)<10)||Object.values(S.o).some(o=>o.s=='w'&&o.k!='log fire'&&Math.abs(o.x-x)<44&&Math.abs(o.y-y)<14)||Math.abs(GRAN[0]-x)<56&&Math.abs(GRAN[1]-y)<18);
const fireTool=()=>{if(tool&&tool.t=='fire')return setTool(null);if(!theFire()&&(S.inv.wood||0)<FIREC)return toast('A fire needs '+FIREC+' wood. Chop a tree!','no');setTool({t:'fire'})};
const theFire=()=>{for(const i in S.o)if(S.o[i].k=='log fire')return S.o[i]};
function woodArt(w){const n=w[0],s=season();return TREE(n)||n=='fern'||n=='wbush'?ART[n+s+(w[3]||'a')]:s==3&&ART[n+' snow']||ART[n]}
const shArt=o=>o.s=='w'&&season()==3&&ART['w: '+o.k+' snow']||ART['w: '+o.k]||icoOf(o.k);
// ---------- host ----------
const CHP={};
Object.assign(ACT,{
 chop(p,a){const i=a.n,w=WOODS[i];if(!chopable(i))return;const need=w[0]=='fallen log'?3:w[0]=='wbirch'?4:5;CHP[i]=(CHP[i]||0)+1;const P=PL[p],d=P&&P.x>w[1]?-1:1;ev({e:'hit',n:i,p});if(CHP[i]<need)return;delete CHP[i];S.ch=S.ch||{};S.ch[i]=S.day;dG=true;const q=w[0]=='woak'?5:w[0]=='wpine'?4:3;inv('wood',q);if(TREE(w[0]))bump('tree');ev({e:'fell',n:i,d,q})},
 fire(p,a,o,A,no){const f=theFire(),x=Math.round(a.x),y=Math.round(a.y);if(!f&&(S.inv.wood||0)<FIREC)return no('a fire needs '+FIREC+' wood. chop a tree!');if(!fireOK(x,y))return no('it does not fit there');if(f){puff('w',f.x,f.y-6,'#8a8494',14);for(const k in PL)if(PL[k].sc=='w')ev({e:'fmove',p:k});f.x=x;f.y=y;DO.add(f.i);snd(3,'w');puff('w',x,y-6,'#ffb84a',20);return}inv('wood',-FIREC);putO('log fire','w',x,y,{b:FIREB});snd(10,'w');puff('w',x,y-6,'#ffb84a',26)},
 feed(p,a,o,A,no){if(!o||o.k!='log fire')return;if(o.b>200)return no('it burns well already');if((S.inv.wood||0)<3)return no('you need 3 wood');inv('wood',-3);o.b=Math.min(260,o.b+70);DO.add(o.i);snd(0,'w');puff('w',o.x,o.y-8,'#ffb84a',18)},
 gask(){const g=S.gq;if(!g||g.on)return;g.on=1;dG=true},
 gpay(p,a,o,A,no){const g=S.gq;if(!g||!g.on||g.ok)return;if(!granCan())return no('not everything is here yet');for(const[k,q]of g.it)inv(k,-q);g.ok=1;S.gk=(S.gk||0)+1;bump('gran');money(g.mon);let gift='',m='Grandma says thank you! +$'+g.mon;if(S.gk==2){if(!S.wd.ht.includes(22))S.wd.ht.push(22);m+='. She knitted you a hat, it is in your clothes!'}else if(S.gk==5)m+='. She told you her recipe: forest pie! It is in the cafe menu';else{gift=['jam','honey','cake','scarf','jam'][S.gk%5];inv(gift,1);m+=' and '+(gift=='jam'||gift=='honey'?'a jar of ':'a ')+gift}g.gift=gift;dG=true;snd(10);ev({e:'toast',m});ev({e:'gran',ok:1});puff('w',GRAN[0],GRAN[1]-26,'#ffb0c0',24)}});
const granCan=()=>S.gq&&S.gq.on&&!S.gq.ok&&S.gq.it.every(([k,q])=>(S.inv[k]||0)>=q);
const GASK=['I want to bake a pie today.','Guests are coming and I promised them dinner!','My jars are empty, and winter is long.','The cat ate all my supplies. I do not even have a cat.','My knee hurts. It needs a compress. Do not ask.','My sister says her soup is better. We will see.','I dreamed of mushrooms all night.','The doctor said more berries. I like this doctor.'],GWOOD='My stove is hungry and my back is old.';
function newErrand(){const se=season(),kinds=[...new Set(FORAGE[se])],it_=[];const wood=R(1)<.22,n=R(1)<.35?1:2;while(it_.length<n&&kinds.length){const k=kinds.splice(R(kinds.length)|0,1)[0];it_.push([k,n==1?4+(R(2)|0):2+(R(2.6)|0)])}if(wood)it_[it_.length-1]=['wood',4+(R(4)|0)];S.gq={d:S.day,it:it_,on:0,ok:0,m:wood?GWOOD:GASK[R(GASK.length)|0],mon:Math.round((it_.reduce((a,[k,q])=>a+IT[k].s*q,0)*.9+10)/5)*5};dG=true;
 // everything she asks for really grows out there today
 for(const[k,q]of it_)if(k!='wood'){let h=0;for(const i in S.o)if(S.o[i].s=='w'&&S.o[i].sh&&S.o[i].k==k)h++;for(;h<q+1;h++)forage(k)}}
function forestSim(d){const f=theFire();if(f){f.b-=d;if(f.b<22&&!f.lo){f.lo=1;DO.add(f.i);if(isNight())ev({e:'low'})}else if(f.b>=30)f.lo=0;if((forestSim.t=(forestSim.t||0)+d)>8){forestSim.t=0;DO.add(f.i)}if(f.b<=0){puff('w',f.x,f.y-6,'#8a8494',20);delO(f.i)}}
 if(S.ch)for(const i in S.ch)if(S.day-S.ch[i]>1||S.day<S.ch[i]){delete S.ch[i];dG=true}
 const g=S.gq;if(!granHome()){if(!g||g.d!=S.day)newErrand()}else if(g&&g.on&&!g.ok&&!g.ms&&S.t>.8){g.ms=1;dG=true;ev({e:'gran',ok:0})}}
// ---------- what everybody sees ----------
let FALL=[],HITS={},chopT=null;
function forestEv(e){if(e.e=='fmove'&&e.p==NET.id&&me.sit)stand();if(e.e=='hit'){const w=WOODS[e.n],p=PL[e.p];HITS[e.n]=now;if(p){p.chp=now;p.chd=w[1]<p.x?-1:1}if(me.sc!='w')return;const lg=w[0]=='fallen log';beep(lg?20:16,6,0,.07,5);beep(26,3,.01,.04,3);for(let i=0;i<7;i++)PT.push({s:'w',x:w[1],y:w[2]-(lg?8:10)-R(5),vx:R(60)-30,vy:-20-R(30),g:120,c:pick(['#e8bd84','#c98a54','#7a4a2e']),t:.5,z:2});if(!lg&&season()==3)for(let i=0;i<8;i++)PT.push({s:'w',x:w[1]+R(40)-20,y:w[2]-30-R(40),vx:0,vy:10,g:60,c:'#fff',t:.9,z:2})}
 if(e.e=='fell'){const w=WOODS[e.n],lg=w[0]=='fallen log';if(chopT&&chopT.n==e.n)chopT=null;if(!lg)FALL.push({n:e.n,t:now,d:e.d,a:woodArt(w),q:e.q});else woodPop(w[1],w[2]-6,e.q);if(me.sc=='w'){beep(14,6,0,.3,3);beep(9,6,.75,.25,6)}}
 if(e.e=='low'&&me.sc=='w')toast('The fire is going out! Add some wood','warn');
 if(e.e=='gran'){if(e.ok){gSay={m:pick(['Oh, you are golden children!','Perfect! Come tomorrow, I will think of something.','My sister will be so jealous.']),t:now+5}}else toast('It is dark, grandma went home. She will ask for something new tomorrow')}}
function woodPop(x,y,q){if(me.sc!='w')return;txt('w',x,y-22,'+'+q+' wood','#ffe2a8');for(let i=0;i<14;i++)PT.push({s:'w',x:x+R(20)-10,y:y-R(8),vx:R(80)-40,vy:-30-R(40),g:160,c:pick(['#e8bd84','#c98a54','#7a4a2e']),t:.7,z:2})}
function startChop(n){const w=WOODS[n];if(!chopable(n))return;q=null;me.d=w[1]<me.x?3:2;chopT={n,t:0,x:me.x,y:me.y}}
function chopTick(){if(!chopT)return;const w=WOODS[chopT.n];if(me.m||q||me.sit||me.sc!='w'||dist(me.x,me.y,chopT.x,chopT.y)>4||!chopable(chopT.n)){chopT=null;return}if(now-chopT.t>.42){chopT.t=now;req({k:'chop',n:chopT.n})}}
function goChop(n){const w=WOODS[n],lg=w[0]=='fallen log',s=me.x<w[1]?-1:1;to(w[1]+s*(lg?22:15),w[2]+(lg?5:2),lg?14:7,()=>startChop(n))}
function treeAt(x,y){let b=-1;WOODS.forEach((w,i)=>{if(!chopable(i))return;const lg=w[0]=='fallen log';if(lg?Math.abs(x-w[1])<29&&y<w[2]+1&&y>w[2]-20:Math.abs(x-w[1])<9&&y<w[2]+2&&y>w[2]-24)if(b<0||w[2]>WOODS[b][2])b=i});return b}
function granGo(){to(GRAN[0],GRAN[1]+4,34,()=>granTalk())}
const PLU={wood:'pieces of wood',porcini:'porcini',coal:'coal',stone:'stones',clay:'clay','copper ore':'copper ore','iron ore':'iron ore',cheese:'cheese',honey:'honey'},itList=L=>L.map(([k,q])=>q+' '+(PLU[k]&&q>1?PLU[k]:q<2?(k=='wood'?'piece of wood':k):k.endsWith('berry')?k.slice(0,-1)+'ies':k+'s')).join(' and ');
function granTalk(first){const g=S.gq;[24,27,25,29].forEach((n,i)=>beep(n,3,i*.07,.05,2));if(!first&&granCan()){req({k:'gpay'});return}
 if(g&&!g.on&&!first){req({k:'gask'});gSay={m:g.m+' Bring me '+itList(g.it)+' before dark, dear.',t:now+9};return}
 if(first&&g&&!g.on){gSay={m:'Good '+(S.t<.45?'morning':'day')+', dear! Come closer, I need your help.',t:now+6};return}
 if(S.t>.66&&!(granTalk.d==S.day)){granTalk.d=S.day;gSay={m:GRSAY[0],t:now+8};return}
 if(g&&g.on&&!g.ok&&gN%2){gN++;gSay={m:'I am still waiting for '+itList(g.it.map(([k,q])=>[k,q-(S.inv[k]||0)]).filter(z=>z[1]>0))+'.',t:now+5};return}
 gSay={m:GRSAY[gN++%GRSAY.length],t:now+6}}
// ---------- the corner note while we are in the forest ----------
function woodsHud(){const g=S.gq,f=theFire();let h='';if(granHome())h='<p><b>'+(f?'The fire is burning':'It is dark')+'</b><br>'+(f?'nobody will rob you while it burns':'grandma sleeps, someone else does not')+'</p>';
 else if(!g||!g.on)h='<p><b>grandma</b><br>she needs something, go and ask</p>';else if(g.ok)h='<p><b>grandma</b><br>is happy today!</p>';
 else{const L=Math.max(0,Math.min(1,(.8-S.t)/.57));h=`<p><b>grandma, until dark</b></p><div class="gt"><i style="width:${Math.round(L*50)*2}%;background:${L<.2?'#e0483a':'#4fc05a'}"></i></div>${g.it.map(([k,q])=>`<span class="it ${(S.inv[k]||0)>=q?'ok':''}">${ico(k,2)}${Math.min(S.inv[k]||0,q)}/${q}</span>`).join('')}${granCan()?`<br><button class="go" style="margin-top:8px;width:100%">Bring it to grandma! +$${g.mon}</button>`:''}`}return h}
// ---------- drawing ----------
function dFlame(x,y,k){x|=0;y|=0;const kh=Math.max(8,Math.round(26*k/2)*2);flameAt(C,x,y+2,20,kh);flameAt(C,x-7,y+3,8,Math.max(5,Math.round(kh*.45)),4);flameAt(C,x+7,y+3,8,Math.max(5,Math.round(kh*.52)),8);if(Math.random()<.16)PT.push({s:'w',x:x+R(12)-6,y:y-12*k-R(6),vx:R(10)-5,vy:-26-R(14),g:0,c:pick(['#ffb03a','#ff7a2a','#ffe08a']),t:1.1,z:1});if(Math.random()<.05)PT.push({s:'w',x:x+R(6)-3,y:y-22*k,vx:4,vy:-14,g:0,c:'#a8a4b4',t:1.4,z:2})}
const fireK=o=>Math.max(.45,Math.min(1.15,o.b/110));
function fallDraw(E){FALL=FALL.filter(f=>{const T=now-f.t;if(T>1.25){const w=WOODS[f.n];woodPop(w[1]+f.d*34,w[2]-4,f.q);if(me.sc=='w')shake=2;return false}return true});for(const f of FALL){const w=WOODS[f.n],T=Math.min(1,(now-f.t)/.95),a=T*T*T*1.5*f.d+Math.max(0,now-f.t-.95)*0,s=f.a;E.push([w[2]+1,()=>{C.globalAlpha=now-f.t>1.05?.5:1;C.save();C.translate(w[1],w[2]-6);C.rotate(a);C.drawImage(s,-(s.width>>1),7-s.height);C.restore();C.globalAlpha=1}])}}
function axes(E){for(const k in PL){const p=PL[k],T=now-(p.chp||-9);const mn=UG(p.sc);if(p.sc!=me.sc||p.sc!='w'&&!mn||T>.42)continue;const d=p.chd||1,s=mn?ART[TL('iron pickaxe')?'iron pickaxe':'pick']:ART.axe;E.push([p.y+.6,()=>{C.save();C.translate(p.x+d*7|0,p.y-17|0);if(d<0)C.scale(-1,1);C.rotate(-1.1+Math.min(1,T*5)*1.7);C.drawImage(s,-4,mn?5-s.height:-17);C.restore()}])}}
function hovTree(){if(overUI||tool||panel||PAD.on||!mIn||fs)return;const n=treeAt(wx(),wy());if(n<0||chopT||hitObj(wx(),wy()))return;const w=WOODS[n],b=Math.round(Math.sin(now*4)*1.5);bub(w[1],w[2]-(w[0]=='fallen log'?34:42),()=>C.drawImage(ART.axe,w[1]-9|0,w[2]-(w[0]=='fallen log'?44:52)|0))}
// light between the trees
function sunRays(){const t=S.t;if(isNight()||S.wx||t<.27||t>.76)return;const k=Math.min(1,(t-.27)*9,(.76-t)*9),c=season()==3?'235,245,255':season()==2?'255,214,130':'255,246,180';for(let i=0;i<9;i++){const x=40+i*113+Math.sin(i*5.1)*30,w=16+i*7%19,a=(.05+.035*Math.sin(now*.35+i*1.9))*k;if(x>camX+VW+120||x+w<camX-240)continue;C.fillStyle=`rgba(${c},${a.toFixed(3)})`;for(let y=60;y<330;y+=2)C.fillRect(Math.round(x-(y-60)*.42),y,w+(y-60)*.05|0,2)}
 if(Math.random()<.12)PT.push({s:'w',x:camX+R(VW),y:camY+R(VH),vx:R(8)-4,vy:-3,g:0,c:season()==3?'#fff':'#fff3a8',t:2,z:1})}
