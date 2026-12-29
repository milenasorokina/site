'use strict';
// ---------- the playground and everything that swings ----------
// a swing goes towards us and away from us: th is the angle, dy where the seat is then
const swOcc=(sc,x,y)=>Object.values(PL).some(p=>p.sc==sc&&(p.sit||p.st)&&Math.abs(p.x-x)<5&&Math.abs(p.y-y)<6);
function swMove(x,occ){const th=occ?Math.sin(now*2.5+x)*.75:Math.sin(now*.9+x)*.05;return{th,dy:Math.sin(th)*6-(1-Math.cos(th))*16}}
// the ropes and the seat. bar: y of the beam, sy: y of the resting seat
function dSwing(x,bar,sy,w,m,rope='#e8d5a0',seat='#8a4a2a'){const Y=Math.round(sy+m.dy),q=w+Math.round(Math.sin(m.th)*1.2);for(const s of[-1,1]){const n=Y-bar;for(let i=0;i<=n;i++){const u=i/n,X=Math.round(x+s*(w+(q-w)*u));C.fillStyle=OUT;C.fillRect(X-1,bar+i,3,1)}for(let i=0;i<=n;i++){const u=i/n,X=Math.round(x+s*(w+(q-w)*u));C.fillStyle=i%3==2?shade(rope,-.25):rope;C.fillRect(X,bar+i,1,1)}}C.fillStyle=OUT;C.fillRect(x-q-2,Y-1,q*2+5,5);C.fillStyle=seat;C.fillRect(x-q-1,Y,q*2+3,3);C.fillStyle=shade(seat,.3);C.fillRect(x-q-1,Y,q*2+3,1)}
// is somebody on a swing or on the spring dragon? Then he moves together with it
function toyOf(p){if(!(p.sit||p.st)||p.ps=='lie')return null;if(p.sc=='n'){for(const q of TPROP){if(q.k=='t swings'&&Math.abs(p.y-q.y)<6&&Math.abs(Math.abs(p.x-q.x)-SWX)<5)return{sw:swMove(p.x>q.x?q.x+SWX:q.x-SWX,1)};if(q.k=='swing'&&Math.abs(p.x-q.x)<5&&Math.abs(p.y-q.y)<6)return{sw:swMove(q.x,1)};if(q.k=='t horse'&&Math.abs(p.x-q.x)<6&&Math.abs(p.y-q.y)<6)return{x:q.x,y:q.y,a:hrsA(q)}}return null}
 for(const o of SO(p.sc))if(o.k=='swing'&&Math.abs(p.x-o.x)<5&&Math.abs(p.y-o.y)<6)return{sw:swMove(o.x,1)};return null}
const SWX=16,hrsA=q=>Math.sin(now*3.6+q.x)*.2;
// props of the town that move
function toyDraw(p,X,Y,se){if(p.k=='t swings'){C.drawImage(se==3?snowTop('t swings'):ART['t swings'],X,Y);for(const s of[-1,1]){const x=p.x+s*SWX;dSwing(x,p.y-53,p.y-13,7,swMove(x,swOcc('n',x,p.y)),'#c8d0dc','#3a6ad0')}return 1}
 if(p.k=='swing'){C.drawImage(se==3?snowTop('swing base'):ART['swing base'],X,Y);dSwing(p.x,p.y-37,p.y-12,6,swMove(p.x,swOcc('n',p.x,p.y)));return 1}
 if(p.k=='t horse'&&swOcc('n',p.x-2,p.y)){C.save();C.translate(p.x,p.y);C.rotate(hrsA(p));C.drawImage(se==3?snowTop('t horse'):ART['t horse'],X-p.x,Y-p.y);C.restore();return 1}return 0}
// the slide: up the ladder, sit down, whoosh
function slideGo(p){if(me.sld)return;closeP();stand();q=null;me.sld={p,t:0,b:-1};me.vz=me.vx=me.vy=0}
function slideMove(dt){const s=me.sld,p=s.p;s.t+=dt;const T=s.t,B=n=>{if(s.b<n){s.b=n;return 1}return 0};me.m=0;me.rot=0;
 if(T<1.15){const u=T/1.15;me.x=p.x-18;me.y=p.y+2;me.z=u*36;me.d=1;me.ps='reach';me.m=1;if(B(T*6|0))beep(30+(T*6|0)*2,1,0,.04,2)}
 else if(T<1.6){me.x=p.x-17+(T-1.15)/.45*7;me.y=p.y+2;me.z=36;me.d=2;me.ps='sit';if(B(20))say1(pick(['Ready...','Here I go!','It looked lower from down there.']))}
 else if(T<2.35){const u=(T-1.6)/.75,e=u*u*.75+u*.25;me.x=p.x-10+e*40;me.y=p.y+2;me.z=36*(1-e)+1;me.d=2;me.ps='sit';me.rot=.42;if(B(21))[60,56,52,47,43,38].forEach((n,i)=>beep(n,0,i*.11,.1,3));if(Math.random()<.5)PT.push({s:'n',x:me.x-6,y:me.y-me.z,vx:-20,vy:-8,g:0,c:season()==3?'#fff':'#ffe08a',t:.3,z:1})}
 else if(T<2.85){const u=(T-2.35)/.5;me.x=p.x+30+u*13;me.y=p.y+2+u*4;me.z=Math.sin(u*3.14)*7;me.d=2;me.ps='cheer';if(B(22)){say1(pick(['Wheeee!','Again!','Too fast!','My turn is never over!']));burst('n',p.x+34,p.y+4,season()==3?'#fff':'#d8c8a8',9,36);beep(12,6,0,.1,4)}}
 else{me.sld=null;me.z=0;me.ps='walk';me.d=0;me.rot=0}}
function playArt(){ART['swing base']=mk(34,42,g=>{const W='#a9643a',WL='#c98a54',PK='#ff77a8';g.r(2,2,3,38,W);g.r(29,2,3,38,W);g.r(2,2,1,38,WL);g.r(29,2,1,38,WL);g.r(1,2,32,3,WL);for(const x of[3,10,18,28])g.r(x,1,3,2,PK)})}
AWARDS.push(['Never too old','go down the slide in the town 10 times','slide',10,'t slide']);ACT.slided=()=>bump('slide');
// big things with room for one person only
const ONE1=/throne$|^knitted armchair$|^gaming chair$|^pumpkin carriage$|^(copper )?bathtub$|^kiddie pool$/;
AWARDS.push(['Singing in the rain','finish a lap on a wet track','wetlap',1,'ic_wheel'],['Ice dance','finish a lap on an icy track','icelap',1,'ski rock']);
// ---------- everything on the playground: slide, swings, dragon and castle ----------
const PLG=['slide','swings','dragon','castle'];ACT.plg=(p,a)=>{if(!PLG.includes(a.w))return;const t=twUp(),k=ckP(p);t.pg=t.pg||{};const L=t.pg[k]=t.pg[k]||[];if(L.includes(a.w))return;L.push(a.w);dG=true;if(L.length==PLG.length)once('child')};
AWARDS.push(['Forever a child','play with everything on the playground: the slide, the swings, the green dragon and the sand castle','child',1,'t horse']);
const plgL=()=>((S.tw&&S.tw.pg)||{})[carK(me)]||[];function plgDo(w){if(plgDo.w==w&&now-plgDo.t<3||plgL().includes(w))return;plgDo.w=w;plgDo.t=now;const n=plgL().length+1;req({k:'plg',w});if(n<PLG.length)toast(`Playground: ${n} of ${PLG.length}`)}
setInterval(()=>{if(!started||!S||!me||me.sc!='n')return;if(me.sld)return plgDo('slide');if(!me.sit)return;for(const q of TPROP){if(q.k=='t swings'&&Math.abs(me.y-q.y)<6&&Math.abs(Math.abs(me.x-q.x)-SWX)<5)plgDo('swings');if(q.k=='t horse'&&Math.abs(me.x-q.x)<6&&Math.abs(me.y-q.y)<6)plgDo('dragon')}},400);
// the sand castle: a few seconds of digging, and then it has a new flag and a new tower
let casT=0,casN=0;const CASF=['#ff004d','#4a9ae0','#ffd23a','#5ac85a','#b070ff','#ff8a3a'];
function castleGo(q){if(casT>now)return;closeP();to(q.x-22,q.y+4,20,()=>{casT=now+2.4;me.d=2;me.ps='reach';me.m=0;for(let i=0;i<6;i++)setTimeout(()=>{if(me.sc!='n'||casT<now-1)return;beep(20+R(8)|0,6,0,.07,3);burst('n',q.x-10+R(18),q.y-6,['#ffe0ae','#f2cc94','#e0b478'],6,38)},i*380);setTimeout(()=>{if(me.sc!='n')return;casN++;me.ps='cheer';[40,45,49,52].forEach((n,i)=>beep(n,0,i*.08,.12,4));burst('n',q.x,q.y-24,['#ffec27','#fff'],10,46);say1(pick(['Ta-da! A castle for a very small king.','This tower is for the ants.','Nobody step on it, please.','I should have been an architect.','There. Now it has a guest room.']));plgDo('castle');setTimeout(()=>{if(me.ps=='cheer')me.ps='walk'},900)},2400)})}
{const o=clickTown;clickTown=function(x,y){for(const q of TPROP)if(q.k=='sand castle'&&Math.abs(x-q.x)<16&&y<q.y+3&&y>q.y-27){castleGo(q);return 1}return o(x,y)}}
{const o=toyDraw;toyDraw=function(p,X,Y,se){if(p.k!='sand castle')return o(p,X,Y,se);C.drawImage(se==3?snowTop('sand castle'):ART['sand castle'],X,Y);if(casN){C.fillStyle=OUT;const n=Math.min(3,casN);for(let i=0;i<n;i++){const x=p.x+[-19,17,-24][i],h=[9,7,6][i];C.fillStyle=OUT;C.fillRect(x-4,p.y-h-1,9,h+1);C.fillStyle='#ffe0ae';C.fillRect(x-3,p.y-h,7,h);C.fillStyle='#f2cc94';C.fillRect(x-3,p.y-3,7,2);C.fillStyle=OUT;C.fillRect(x,p.y-h-6,1,5);C.fillStyle=CASF[(casN+i)%6];C.fillRect(x+1,p.y-h-6,4,3)}}return 1}}
