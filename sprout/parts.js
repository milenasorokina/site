'use strict';
// ---------- partitions: low walls that split the room by eye. No doors: wherever a piece is missing, there is a way through ----------
it('partition',{shop:'home',p:5,by:10,mini:1,pl:1,mk:1,s:0,fn:3,lay:16,d:'a low wall for the house, splits the room by eye. draw it with the mouse'});
const PTH=24,pSnap=(x,y)=>{const[w,h]=ROOM('h');return[Math.max(8,Math.min(w-8,Math.round((x-8)/16)*16+8)),Math.max(48,Math.min(48+((h-52)/16|0)*16,Math.round((y+6-48)/16)*16+48))]};
const partOK=(s,x,y)=>{if(s!='h')return 0;const[w,h]=ROOM('h');return x>=8&&x<=w-8&&y>=48&&y<=h-4&&(x-8)%16==0&&(y-48)%16==0&&!(Math.abs(x-w/2)<20&&y>h-26)&&!Object.values(S.o).some(o=>o.k=='partition'&&o.x==x&&o.y==y)};
// who stands next to whom. The last piece of a line reaches the wall of the room by itself
let _ptm=null,_ptk='';function partMap(){let k=S.house.lv+'';for(const i in S.o){const o=S.o[i];if(o.k=='partition'&&!HID(o))k+='|'+o.x+','+o.y}if(k==_ptk)return _ptm;_ptk=k;const[w,h]=ROOM('h'),K=new Set,M=new Map;for(const i in S.o){const o=S.o[i];if(o.k=='partition'&&!HID(o))K.add(o.x+','+o.y)}const on=(x,y)=>K.has(x+','+y);for(const q of K){const[x,y]=q.split(',').map(Number),n={x,y,L:on(x-16,y),R:on(x+16,y),U:on(x,y-16),D:on(x,y+16),dl:16};n.xa=n.L?x-8:x==8&&n.R?0:x-3;n.xb=n.R?x+8:x==w-8&&n.L?w:x+3;M.set(q,n);if(!n.D&&n.U&&y+16>h-2){n.D=1;n.dl=h-2-y;n.end={x,y:h-2,U:1,xa:x-3,xb:x+3}}}return _ptm=M}
function partRects(){const R_=[];for(const n of partMap().values()){R_.push([n.xa-3,n.xb+3,n.y-6,n.y+1.5]);if(n.D)R_.push([n.x-6,n.x+6,n.y-2,n.y+n.dl])}return R_}
const partAt=(x,y)=>partRects().some(b=>x>b[0]&&x<b[1]&&y>b[2]&&y<b[3]);
function dPart1(n){const W=WALLS[S.house.wall],H=PTH,{x,y,xa,xb}=n,t=y-H-3,r=(a,b,c,d,k)=>{C.fillStyle=k;C.fillRect(a,b,c,d)},CP_='#a8704c',CL='#cf9a70',w=xb-xa;
 r(xa,t-1,w,1,OUT);r(xa,y,w,1,OUT);r(xa,t,w,3,CP_);r(xa,t,w,1,CL);r(xa,y-H,w,H-3,W[1]);for(let q=Math.floor(xa/12)*12;q<xb;q+=12){const a=Math.max(xa,q),b=Math.min(xb,q+5);if(b>a)r(a,y-H,b-a,H-3,W[2])}r(xa,y-H,w,1,shade(W[1],-.18));r(xa,y-3,w,3,'#fff1e8');r(xa,y-1,w,1,'#cdb8a8');
 if(!n.L&&xa>0)r(xa-1,t-1,1,H+5,OUT);if(!n.R&&xb==x+3)r(xb,t-1,1,H+5,OUT);
 if(n.U)r(x-3,t-1,6,2,CP_);
 if(n.D){const l=n.dl;r(x-4,t+(xa<x-3?3:0),1,l-(xa<x-3?3:0),OUT);r(x+3,t+(xb>x+3?3:0),1,l-(xb>x+3?3:0),OUT);r(x-3,t+(n.U||xa<x-3||xb>x+3?0:1),6,l,CP_);r(x-3,t,1,l,CL);if(!n.U)r(x-3,t,6,1,CL)}}
function dPart(o){if(o.i<0){dPart1({x:o.x,y:o.y,xa:o.x-3,xb:o.x+3});return}const n=partMap().get(o.x+','+o.y);if(!n)return;const hid=q=>Object.values(PL).some(p=>p.sc=='h'&&p.y<q.y&&p.y>q.y-(PTH+14)&&p.x>q.xa-9&&p.x<q.xb+9);C.globalAlpha=hid(n)?.45:1;dPart1(n);C.globalAlpha=1}
const partEnds=E=>{for(const n of partMap().values())if(n.end)E.push([n.end.y,()=>dPart1(n.end)])};
// a quick hand does not leave holes: the cells between the last and the new one are filled too
function partLine(a,b){const L=[];let[x,y]=a;while(x!=b[0]||y!=b[1]){if(x!=b[0])x+=Math.sign(b[0]-x)*16;else y+=Math.sign(b[1]-y)*16;L.push([x,y]);if(L.length>60)break}return L}
// these are small enough for a table too
for(const n of['tv','frog statue','cake stand','gingerbread house','fan','beach ball','cash register','telescope'])if(IT[n])IT[n].sm=1;
function partArt(){ART.partition=mk(30,28,g=>{g.r(2,2,26,3,'#a8704c');g.r(2,2,26,1,'#cf9a70');g.r(2,5,26,20,'#ffe2c4');for(const x of[4,12,20])g.r(x,5,4,18,'#f2cfa9');g.r(2,22,26,3,'#fff1e8');g.r(2,24,26,1,'#cdb8a8')})}
function openPart(){const n=S.inv.partition||0;if(n){closeP();setTool({t:'place',n:'partition'});return}if(S.money<50){toast('You need $50','no');sfx(4);return}req({k:'buy',n:'partition',q:10});closeP();setTimeout(()=>{if(S.inv.partition&&me.sc=='h')setTool({t:'place',n:'partition'})},host?40:700)}
