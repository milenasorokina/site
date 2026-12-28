'use strict';
// ---------- animals really sleep at night: they lie down and close their eyes ----------
const SMALL=['guinea pig','bunny','hedgehog'];
const asleep=a=>isNight()&&!a.w&&!a.by&&!!AN[a.k]&&!(S.dis&&a.s!='h')&&!(a.k=='hedgehog'&&a.cg)&&!(a.k=='duck'&&a.s!='h'&&inPond(a.x,a.y));
const _sl={};
// everybody without a picture of his own: the legs are folded under the body, the eye becomes a line
function sleepPic(k){if(_sl[k])return _sl[k];if(ART[k+' z'])return _sl[k]=ART[k+' z'];const s=ART[k];if(!s)return null;const w=s.width,h=s.height,D=s.getContext('2d').getImageData(0,0,w,h),A=D.data,on=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&A[(y*w+x)*4+3]>60,dk=(x,y)=>{const i=(y*w+x)*4;return on(x,y)&&A[i]<60&&A[i+1]<45&&A[i+2]<50};const cnt=[];let mx=0;for(let y=0;y<h;y++){let n=0;for(let x=0;x<w;x++)if(on(x,y))n++;cnt.push(n);mx=Math.max(mx,n)}let c=h;while(c>h*.5&&cnt[c-1]<mx*.68)c--;if(c<h*.55)c=h-3;c=Math.min(h,c+2);
 return _sl[k]=(()=>{const o=document.createElement('canvas');o.width=w;o.height=c+1;const x=o.getContext('2d');x.drawImage(s,0,0,w,c,0,0,w,c);x.fillStyle=OUT;for(let i=0;i<w;i++)if(on(i,c-1)&&c<h)x.fillRect(i,c,1,1);
  // the eye: a small dark spot inside the head, right half, upper part
  let e=null;for(let y=2;y<c-2&&!e;y++)for(let i=w-3;i>w*.45;i--){if(!dk(i,y)||dk(i-1,y)&&dk(i-2,y)||dk(i+1,y))continue;let n=0,u=y;while(dk(i,u)){n++;u++}if(n<1||n>3)continue;let ok=1;for(let a=-2;a<4;a++)for(const b of[y-1,y+n])if(!on(i+a>w-1?w-1:i+a,b)&&a>-2&&a<2)ok=0;if(!on(i-1,y)||!on(i+1,y)||dk(i,y-1))ok=0;if(ok){e=[i,y,n,dk(i-1,y)?1:0];break}}
  if(e){const[i,y,n,m]=e,p=(y*w+i+1)*4;x.fillStyle=`rgb(${A[p]},${A[p+1]},${A[p+2]})`;x.fillRect(i-m,y,1+m,n);x.fillStyle=OUT;x.fillRect(i-1,y+n-1,3,1)}return o})()}
function restArt(){const A=(n,w,h,f,o)=>ART[n]=mk(w,h,f,o);
 A('cat z',28,16,g=>{const B='#3f3848',D='#2c2634',L='#5a5166';g.e(13,9.4,11.4,5,B);g.e(12,8,8,2.6,L);g.e(12,9.4,8.4,2.8,B);for(let i=0;i<9;i++)g.r(3+i*1.6,12+(i>6?0:1),3,2,i%4==3?L:D);g.r(1,8,3,5,B);g.r(17,5,9,8,B);g.r(18,4,7,1,B);g.r(17,2,3,4,B);g.r(23,2,3,4,B);g.r(18,3,1,2,'#ff9db0');g.r(24,3,1,2,'#ff9db0');g.r(18,8,3,1,OUT);g.r(23,8,3,1,OUT);g.r(21,9,2,1,'#ff9db0');g.r(20,10,4,1,L);g.r(15,11,4,2,'#ff004d');g.r(17,12,6,2,'#f4ede4')});
 A('dog z',34,19,g=>{const B='#b8703a',D='#8f5228',L='#e2a766';g.e(12,11.6,11,5.6,B);g.e(11,8.6,7,2,'#cc8248');g.e(10,14,6,2,L);g.r(1,12,2,4,B);g.r(2,15,8,2,D);g.r(17,3,10,9,'#c67c42');g.r(18,2,8,1,'#c67c42');g.r(26,7,5,4,L);g.r(30,7,1,2,OUT);g.r(23,7,3,1,OUT);g.r(17,12,9,1,D);g.r(16,3,4,8,D);g.r(17,3,2,7,'#a0602f');g.r(15,13,4,2,'#ff004d');g.r(18,13,12,3,B);g.r(26,14,4,2,L)});
}
// at home: the cat looks for something soft, the dog lies next to the bed
const softs=()=>Object.values(S.o).filter(o=>o.s=='h'&&IT[o.k]&&!o.r&&(IT[o.k].bed||/sofa|armchair|reading chair/.test(o.k)));
function goSleep(a,dt){if(a.k!='cat'&&a.k!='dog')return 0;const o=a.sb&&S.o[a.sb];if(a.sb&&(!o||o.s!='h')){a.sb=0;a.sp=0;DA.add(a.i);return 0}
 if(a.sb){if(a.k=='cat'){a.x=a.hx=a.tx=o.x+soft(o)[0];a.y=a.hy=a.ty=o.y}a.w=0;return 1}
 if(a.sp===-1)return 0;if(!a.sp){const L=softs().filter(o=>a.k=='dog'?IT[o.k].bed:!homeA().some(b=>b!=a&&b.sb==o.i&&b.k=='cat'));if(!L.length){a.sp=-1;return 0}const B=L.filter(o=>IT[o.k].bed);a.sp=(a.k=='cat'&&R(1)<.4?pick(L):pick(B.length?B:L)).i;a.st_=0}
 const b=S.o[a.sp];if(!b){a.sp=0;return 0}const tx=b.x+(a.k=='dog'?-(sprOf(b).width/2|0)+10:soft(b)[0]),ty=b.y+(a.k=='dog'?9:7),d=Math.hypot(tx-a.x,ty-a.y);a.st_=(a.st_||0)+dt;a.tx=tx;a.ty=ty;if(d<5||a.st_>30){a.w=0;if(a.k=='cat'){a.sb=b.i;puff('h',a.x,a.y-6,'#fff',4)}else{a.x=tx;a.y=ty;a.sb=b.i;a.f=0}DA.add(a.i);return 1}return 2}
const soft=o=>{const w=sprOf(o).width;return IT[o.k].bed?sideO(o)?[(o.fl==3?-1:1)*w*.24|0,8]:[w*.22|0,5+(IT[o.k].hover||0)]:sideO(o)&&/sofa/.test(o.k)?[(o.fl==3?-3:3),13]:/sofa/.test(o.k)?[w*.2|0,11]:[0,9]};
// how high above the floor an animal lies
const liesUp=a=>{const o=a.sb&&a.k=='cat'&&a.s=='h'&&S.o[a.sb];return o?soft(o)[1]:0};
function wakeAll(L){for(const a of L)if(a.sb||a.sp){const o=S.o[a.sb];if(o&&a.k=='cat'){a.y=a.hy=a.ty=Math.min(ROOM('h')[1]-6,o.y+8)}a.sb=0;a.sp=0;a.wt=1;DA.add(a.i)}}
function cageUp(){const n='guinea pig cage';if(!IT[n]){for(const i in S.o)if(S.o[i].k==n)S.o[i].k=CAGE;for(const q of[S.inv,S.book])if(q&&q[n]){q[CAGE]=(q[CAGE]||0)+q[n];delete q[n]}if(S.dyd&&S.dyd[n])delete S.dyd[n];if(S.box&&S.box[n]){S.box[CAGE]=S.box[n];delete S.box[n]}}}
ACT.cage=(p,a,o,A,no)=>{if(!A||A.s!='h'||!SMALL.includes(A.k))return;if(A.cg){A.fr=1;const c=S.o[A.cg];A.cg=0;if(c){A.x=c.x;A.y=Math.min(ROOM('h')[1]-6,c.y+10)}A.hx=A.tx=A.x;A.hy=A.ty=A.y}else{A.fr=0;if(!Object.values(S.o).some(o=>o.k==CAGE&&o.s=='h'&&homeA().filter(b=>b.cg==o.i).length<CAP)){A.fr=1;return no('there is no free place in a cage')}}DA.add(A.i);snd(3,'h')};
// ---------- footprints on the snow: everybody leaves them, the wind covers them in half a minute ----------
let STEPS=[];const _stp={};function stepTick(){for(const k in PL){const p=PL[k],o=_stp[k]=_stp[k]||{x:p.x,y:p.y,s:p.sc,n:0};if(o.s!=p.sc||Math.hypot(p.x-o.x,p.y-o.y)>60){o.x=p.x;o.y=p.y;o.s=p.sc;continue}if(!(p.sc=='k'||season()==3&&(p.sc=='f'||p.sc=='w'||p.sc=='n'))||p.sc!=me.sc||p.by||p.ps=='cab'||(p.z||0)>1)continue;const d=Math.hypot(p.x-o.x,p.y-o.y);if(d<7)continue;const u=(p.x-o.x)/d,v=(p.y-o.y)/d,A=p.ani&&S.a[p.ani],r=A&&A.md=='ride';o.n^=1;const s=o.n?2.4:-2.4;if(!(p.sc=='f'&&inPond(p.x,p.y,4)))STEPS.push([p.x-v*s*(r?1.6:1),p.y+u*s*.7,now,p.sc,r?1:0]);o.x=p.x;o.y=p.y}if(STEPS.length>260)STEPS.splice(0,STEPS.length-260)}
function drawSteps(sc){if(!STEPS.length)return;STEPS=STEPS.filter(s=>now-s[2]<30);for(const[x,y,t,s,r]of STEPS){if(s!=sc)continue;const a=Math.min(1,(30-(now-t))/8);C.fillStyle=`rgba(120,150,195,${.55*a})`;C.fillRect(x-1|0,y-1|0,r?3:2,r?2:3);C.fillStyle=`rgba(255,255,255,${.6*a})`;C.fillRect(x-1|0,(y|0)+(r?1:2),r?3:2,1)}}
