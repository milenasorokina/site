'use strict';
// ---------- furniture that turns: fl 0 front, 1 mirrored (old), 2 looks right, 3 looks left, 4 shows its back ----------
const TURN={chair:[0,2,4,3],'bamboo chair':[0,2,4,3],sofa:[0,2,4,3],'red sofa':[0,2,4,3],'mint armchair':[0,2,4,3],'reading chair':[0,2,4,3],'snowy armchair':[0,2,4,3],bench:[0,2,4,3],'double bed':[0,2,3],'canopy bed':[0,2,3],table:[0,2]};
const nextTurn=(k,f)=>{const L=TURN[k];if(!L)return f?0:1;const i=L.indexOf(+f||0);return L[(i<0?0:i+1)%L.length]};
const flFor=(k,f)=>TURN[k]?TURN[k].includes(+f)?+f:0:f?1:0;
const mirO=o=>o.fl==1||o.fl==3,sideO=o=>(o.fl==2||o.fl==3)&&!!TURN[o.k],turnArt=(k,f)=>f>1&&TURN[k]&&ART[k+(f==4?' b':' s')]||null;
const toolKind=()=>!tool?'':tool.t=='place'?tool.n:tool.t=='move'&&tool.o&&S.o[tool.o]?S.o[tool.o].k:'';
function turnIt(){gho.f=nextTurn(toolKind(),gho.f);sfx(3)}
// where to sit. Returns [x, y, height, layer, looks to]
function seatsOf(o){const I=IT[o.k],s=sprOf(o),z=I.sit-2,d=o.fl==3?-1:1;if(sideO(o)){const X_=o.x+d*2;return s.height>38?[[X_,o.y-26,z-3,27,d>0?2:3],[X_,o.y-9,z-3,10,d>0?2:3]]:[[o.x+d,o.y-1,z,1,d>0?2:3]]}
 if(o.fl==4)return(s.width>34?[-9,9]:[0]).map(x=>[o.x+x,o.y-1,z,-3,1]);return null}
function sitTurned(o){const L=seatsOf(o);if(!L)return 0;const pr=partner();let q=L.slice().sort((a,b)=>dist(a[0],a[1]-10,wx(),wy())-dist(b[0],b[1]-10,wx(),wy()));if(L.length>1&&pr&&pr.sit&&dist(pr.x,pr.y,q[0][0],q[0][1])<9)q=q.reverse();const s=q[0];to(o.x,o.y+4,36,()=>{sitAt(s[0],s[1],s[2],s[3]);me.d=s[4]});return 1}
// lying on a bed that stands sideways: only the head on the pillow is seen
const bedOf=p=>{if(p.ps!='lie')return null;for(const i in S.o){const o=S.o[i];if(o.s==p.sc&&IT[o.k]&&IT[o.k].bed&&sideO(o)&&Math.abs(Math.abs(p.x-o.x)-bedHX(o))<3&&p.y>o.y-32&&p.y<o.y)return o}return null};
const bedHX=o=>o.k=='canopy bed'?23:15;
function lieTurned(o){const pr=partner(),x=o.x-(o.fl==3?-1:1)*bedHX(o),b=o.k=='canopy bed'?6:0,Y=[o.y-22-b,o.y-7-b];let y=Y[Math.abs(wy()-(Y[0]-11))<Math.abs(wy()-(Y[1]-11))?0:1];if(pr&&pr.sit&&pr.ps=='lie'&&dist(pr.x,pr.y,x,y)<9)y=Y[0]+Y[1]-y;sitAt(x,y,0,1,'lie');me.sit.dz=30}
function dLieHead(p,img,b){const d=b.fl==3?1:-1;C.save();C.translate(Math.round(p.x),Math.round(p.y-11));C.rotate(d*Math.PI/2);C.drawImage(img,4,0,26,20,-13,-11,26,20);C.restore()}
function turnArts(){const A=(n,w,h,f,o)=>ART[n]=mk(w,h,f,o),W='#ab5236',WD='#7a3a26',WL='#c97a4a',LG='#5a2c1c';
 // chairs
 A('chair s',16,24,g=>{g.r(2,1,4,14,W);g.r(2,1,1,14,WL);g.r(2,12,12,4,WL);g.r(2,15,12,1,WD);g.r(2,16,2,7,WD);g.r(11,16,2,7,WD);g.r(6,16,1,4,LG)});
 A('chair b',14,22,g=>{g.r(2,1,10,13,W);g.r(2,1,10,1,WL);g.r(4,4,6,2,WD);g.r(4,8,6,2,WD);g.r(2,14,10,2,WD);g.r(2,16,2,5,WD);g.r(10,16,2,5,WD)});
 {const B='#b8923a',H='#d8b45a',L='#f0d88a';A('bamboo chair s',20,29,g=>{for(const x of[2,5])g.r(x,2,2,16,x==2?B:H);g.r(2,4,5,2,L);g.r(2,10,5,2,L);g.r(2,15,16,4,L);g.r(2,18,16,2,B);g.r(3,20,2,8,B);g.r(15,20,2,8,B);g.r(6,9,3,6,'#ff7a5a')});
  A('bamboo chair b',20,29,g=>{for(const x of[3,6,9,12,15])g.r(x,2,2,17,H);g.r(2,3,16,2,B);g.r(2,10,16,2,B);g.r(2,17,16,3,B);g.r(3,20,2,8,B);g.r(15,20,2,8,B)})}
 // armchairs: colour, light, dark
 for(const[n,c,l,d]of[['mint armchair','#7fd8b0','#b5f0d4','#4fae88'],['reading chair','#7a4a32','#a5683f','#5a3422'],['snowy armchair','#dfe8f5','#ffffff','#b5c8e0']]){
  const arm=g=>{g.r(6,14,16,5,c);g.r(6,14,16,1,l);g.r(7,18,15,7,d);g.r(20,15,2,10,c)};
  A(n+' s',26,30,g=>{g.r(2,3,8,22,c);g.r(2,3,8,2,l);g.r(2,3,2,20,d);g.r(9,12,12,6,l);if(n[0]!='m'){const q=n[0]=='r'?'#ffb63a':'#ff004d';g.r(9,6,3,7,q)}arm(g);g.r(3,25,3,4,WD);g.r(18,25,3,4,WD)});A(n+' sa',26,30,g=>{arm(g)});
  A(n+' b',24,30,g=>{g.r(3,2,18,20,c);g.r(3,2,18,2,l);g.r(2,12,3,12,d);g.r(19,12,3,12,d);g.r(5,20,14,4,d);g.r(6,7,12,1,d);g.r(4,24,3,5,WD);g.r(17,24,3,5,WD)})}
 // sofas
 for(const[n,c,l,d,p,q]of[['sofa','#3a7dc0','#5fa0e0','#2f6aa8','#ffec27','#ff77a8'],['red sofa','#c02048','#e0476a','#a0183a','#fff1e8','#fff1e8']]){const hi=shade(l,.25);
  const arm=g=>{g.r(5,39,20,4,c);g.r(5,39,20,1,l);g.r(5,43,20,6,d);g.r(22,39,3,10,shade(d,-.12))};
  A(n+' s',28,54,g=>{g.r(2,2,9,46,c);g.r(2,2,2,46,d);g.r(4,2,7,1,l);g.r(8,5,16,7,d);g.r(8,5,16,2,c);g.r(10,12,14,28,l);g.r(10,12,14,1,hi);g.r(10,25,14,1,d);g.r(23,12,1,28,d);g.r(9,14,5,8,p);g.r(9,28,5,8,q);arm(g);g.r(3,49,3,4,WD);g.r(21,49,3,4,WD)});A(n+' sa',28,54,g=>arm(g));
  A(n+' b',44,28,g=>{g.r(3,3,38,17,c);g.r(3,3,38,2,l);g.r(2,8,5,15,d);g.r(37,8,5,15,d);g.r(7,18,30,5,d);g.r(21,6,1,12,d);g.r(4,23,3,4,WD);g.r(37,23,3,4,WD)})}
 // the bench
 {const M='#4a4250',ML='#7a7084',w='#a9643a',wl='#c98a54',wh='#e6b27c';const nr=g=>{g.r(3,42,20,2,M);g.r(21,40,2,12,M);g.r(3,32,2,20,M);g.r(3,32,1,20,ML);g.r(2,51,4,2,M);g.r(20,51,4,2,M)};
  A('bench s',26,54,g=>{g.r(3,4,2,14,M);g.r(3,12,20,2,M);g.r(21,12,2,8,M);for(const x of[2,6]){g.r(x,3,3,42,wl);g.r(x,3,1,42,wh);g.r(x+2,3,1,42,w)}for(const x of[10,14,18]){g.r(x,14,4,32,wl);g.r(x,14,1,32,wh);g.r(x+3,14,1,32,w)}g.r(10,46,12,2,w);nr(g)});A('bench sa',26,54,nr);
  A('bench b',50,28,g=>{for(const y of[3,8,13]){g.r(3,y,44,4,wl);g.r(3,y,44,1,wh);g.r(3,y+3,44,1,w)}g.r(3,17,44,2,w);for(const x of[6,41]){g.r(x,2,3,24,M);g.r(x,2,1,24,ML);g.r(x-2,25,7,2,M)}})}
 A('table s',24,34,g=>{g.r(2,2,20,22,WL);g.r(2,2,20,1,'#e09a68');g.r(2,22,20,3,W);g.r(3,25,3,8,WD);g.r(18,25,3,8,WD);g.r(8,8,8,9,'#fff1e8');g.r(10,10,4,4,'#ff004d')});
 // beds
 const bed=(g,x,y,w,hb,P,PL_,PD,dots)=>{g.r(x,y+hb-9,w,7,WD);g.r(x,y+hb-9,w,1,W);g.r(x+4,y+3,w-6,hb-12,'#fff1e8');g.r(x+6,y+5,9,12,'#ffffff');g.r(x+6,y+20,9,12,'#ffffff');g.r(x+6,y+16,9,1,'#d8ccd8');g.r(x+6,y+31,9,1,'#d8ccd8');g.r(x+19,y+3,w-21,hb-10,P);g.r(x+19,y+3,4,hb-10,PL_);g.r(x+19,y+hb-9,w-21,2,PD);for(let j=0;j<Math.floor((hb-16)/5);j++)for(let i=0;i<Math.floor((w-28)/6);i++)g.r(x+26+i*6+(j%2)*3,y+7+j*5,2,2,dots);g.r(x,y-4,5,hb+2,W);g.r(x,y-4,2,hb+2,WL);g.r(x+w-3,y+1,4,hb-3,W);g.r(x+w-3,y+1,4,1,WL);g.r(x,y+hb-3,4,3,WD);g.r(x+w-3,y+hb-3,4,3,WD)};
 A('double bed s',58,50,g=>bed(g,2,6,52,42,'#ff77a8','#ffc2d8','#d04a80','#ffd8e6'));
 A('canopy bed s',82,74,g=>{const P='#ff9ab8',PL='#ffc4d6',PD='#d86a90',G='#ffd23a';bed(g,6,24,69,48,P,PL,PD,'#fff');for(const x of[3,74]){g.r(x,6,5,65,W);g.r(x,6,1,65,WL)}g.r(1,2,80,9,PL);g.r(1,2,80,2,'#fff');for(let i=0;i<10;i++)g.e(5+i*8,11,4,3.4,i%2?P:PL);for(const s of[0,1])for(let i=0;i<32;i++){const w=9-i*.17;g.r(s?74-w:8,12+i,w,1,i%2?P:PL)}g.r(8,41,5,3,G);g.r(69,41,5,3,G)});
}
