'use strict';
// ---------- pixel helpers ----------
const OUT='#291814',OR_='#ff9a2e';
function mk(w,h,fn,o=1){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});
 const g={x,w,h,r(a,b,p,q,k){x.fillStyle=k;x.fillRect(a|0,b|0,p,q)},
  e(cx,cy,rx,ry,k){x.fillStyle=k;for(let y=Math.floor(cy-ry);y<=cy+ry;y++){const t=1-((y+.5-cy)/ry)**2;if(t<=0)continue;const d=Math.sqrt(t)*rx,a=Math.round(cx-d),b=Math.round(cx+d);if(b>a)x.fillRect(a,y,b-a,1)}},
  l(a,b,p,q,k){x.fillStyle=k;const n=Math.max(Math.abs(p-a),Math.abs(q-b),1);for(let i=0;i<=n;i++)x.fillRect(Math.round(a+(p-a)*i/n),Math.round(b+(q-b)*i/n),1,1)},
  clr(a,b,p,q){x.clearRect(a,b,p,q)}};
 fn(g);x.setTransform(1,0,0,1,0,0);if(o)outline(c,typeof o=='string'?o:OUT);const f=document.createElement('canvas');f.width=w;f.height=h;f.getContext('2d').drawImage(c,0,0);return f}
function outline(c,k){const x=c.getContext('2d',{willReadFrequently:true}),w=c.width,h=c.height,d=x.getImageData(0,0,w,h),a=d.data,L=[];
 const f=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&a[(j*w+i)*4+3]>40;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!f(i,j)&&(f(i-1,j)||f(i+1,j)||f(i,j-1)||f(i,j+1)))L.push([i,j]);
 x.fillStyle=k;for(const[i,j]of L)x.fillRect(i,j,1,1)}
function shade(h,f){if(h.length==4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];let n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;const m=v=>Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)));return'#'+((1<<24)+(m(r)<<16)+(m(g)<<8)+m(b)).toString(16).slice(1)}
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// ---------- original sheet ----------
const BX="0,54,16,16|32,104,12,4|51,80,12,8|54,89,10,7|97,54,15,10|31,70,12,9|43,70,14,9|57,70,14,9|16,54,10,14|115,0,13,18|71,70,13,9|84,70,13,9|112,54,15,10|97,70,15,9|63,80,8,8|64,89,7,7|17,97,8,6|25,97,7,6|71,89,7,7|78,89,7,7|85,89,7,7|92,89,7,7|99,89,8,7|115,97,9,5|71,80,20,8|124,97,4,5|107,89,7,7|91,80,10,8|0,104,7,5|114,89,7,7|32,97,6,6|112,70,11,9|0,80,11,9|101,80,14,8|0,89,14,8|57,54,19,11|37,54,20,13|38,97,11,6|49,97,11,6|121,89,7,7|53,0,32,32|85,0,26,32|0,97,10,7|0,70,12,10|60,97,14,6|12,70,5,10|10,97,7,7|74,97,11,6|85,97,9,6|7,104,5,5|76,54,14,11|17,70,14,10|11,80,13,9|24,80,13,9|94,97,5,6|99,97,7,6|14,89,9,8|23,89,11,8|34,89,9,8|106,97,9,6|90,54,7,11|0,0,53,54|12,104,16,5|111,0,4,20|28,104,4,5|43,89,11,8|26,54,11,14|37,80,14,9".split('|').map(s=>s.split(',').map(Number));
let SH;const S0=[];
function loadSheet(cb){SH=new Image;SH.onload=()=>{BX.forEach((b,i)=>{const c=document.createElement('canvas');c.width=b[2];c.height=b[3];c.getContext('2d').drawImage(SH,b[0],b[1],b[2],b[3],0,0,b[2],b[3]);S0[i+1]=c});cb()};SH.src='sheet.png'}
function recolor(c,map){const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const x=o.getContext('2d');x.drawImage(c,0,0);const d=x.getImageData(0,0,c.width,c.height),a=d.data;
 for(let i=0;i<a.length;i+=4)if(a[i+3]>9){const m=map(a[i],a[i+1],a[i+2]);if(m){a[i]=m[0];a[i+1]=m[1];a[i+2]=m[2]}}x.putImageData(d,0,0);return o}
const _gc={};
function gold(id,q){const k=id+'_'+q;return _gc[k]=_gc[k]||recolor(typeof id=='number'?S0[id]:ART[id],(r,g,b)=>{const l=(r*.4+g*.45+b*.15)/255;if(l<.15)return null;return q==2?(l<.35?[60,150,215]:l<.6?[125,225,255]:[238,255,255]):(l<.35?[171,82,54]:l<.6?[255,163,0]:[255,236,90])})}
// ---------- people ----------
const SKIN=['#fff1e0','#ffd9b8','#f0b98d','#c98a5c','#95603c','#5f3b26'];
const HAIRC=['#2b1b17','#5a3422','#8f4a2b','#c0452c','#e2a03f','#f4dc8a','#e9e4dc','#ff77a8','#7e5bd0','#3fa7d6','#3fb36b'];
const EYEC=['#2b1b17','#3a7d44','#2d6fb0','#7a4a22','#7b8a86','#8a3fb0'];
const CLOTHC=['#ff004d','#ff77a8','#ffa300','#ffec27','#00b543','#125359','#29adff','#3a4aa0','#7e2553','#fff1e8','#83769c','#2f2a33','#ab5236'];
const HAIRS=['short','long','bob','curtain','ponytail','buns','braids','curly','messy','bald','mohawk','beard'];
const TOPS=['tee','hoodie','striped','overalls','sweater','dress','plaid','suit','raincoat','knit star','robber suit','heart sweater','wedding dress','wedding suit','silver suit'];
const BOTS=['jeans','shorts','skirt','long skirt'];
const HATS=['none','straw hat','beanie','cowboy hat','flower crown','cat ears','bunny ears','santa hat','frog hat','witch hat','chicken hat','strawberry hat','crown','headphones','pumpkin head','beret','halo','pirate hat','duck hat','leaf crown','earmuffs','ice crown','grandma hat','miner helmet','emerald crown','veil','antennas'];
const GLS=['none','round glasses','sunglasses','heart glasses','monocle','robber mask'];
const EXT=['none','scarf','cape','angel wings','bee wings','backpack','balloon','tiny crow','butterfly wings','flower lei','bat wings','money bag','emerald necklace'];
const _pc=new Map;
function person(L,dir,fr,pose){const key=[L.sk,L.hs,L.hc,L.ey,L.tp,L.tc,L.bt,L.bc,L.ht,L.gl,L.ex,L.un|0,L.bl|0,L.km|0,dir,fr,pose].join();let c=_pc.get(key);if(c)return c;if(_pc.size>900)_pc.clear();c=hairG(L,drawPerson(L,dir,fr,pose));_pc.set(key,c);return c}
// dir 0 down 1 up 2 right (left is flipped)
const OUTF={'wedding dress':['#fffaf6','#fffaf6'],'wedding suit':['#3a3448','#3a3448'],'silver suit':['#c8d4e4','#aebbd0'],'heart sweater':['#e0304c']};
function drawPerson(L,dir,fr,pose){const of_=!L.un&&OUTF[TOPS[L.tp]]||[],sk=SKIN[L.sk],sd=shade(sk,-.16),hc=HAIRC[L.hc],hd=shade(hc,-.28),hl=shade(hc,.22),rob=!L.un&&TOPS[L.tp]=='robber suit',hk=rob?'#17121c':sk,tc=L.un?'#fff6ee':rob?'#f7f2ea':of_[0]||CLOTHC[L.tc],td=shade(tc,-.25),tl=shade(tc,.3),bc=rob?'#f7f2ea':of_[1]||CLOTHC[L.bc],bd=shade(bc,-.25),ey=EYEC[L.ey];
 const un=L.un,top=un?'under':TOPS[L.tp],bot=un?'boxers':top=='dress'||top=='wedding dress'?'dress':top=='wedding suit'||top=='silver suit'?'jeans':rob?'jeans':BOTS[L.bt],hs=HAIRS[L.hs],hat=HATS[L.ht],ex=un?'none':EXT[L.ex];
 const A=[0,1,0,-1][fr%4],by=(fr%2&&pose=='walk')?1:0,sit=pose=='sit'||pose=='ride';
 const Y=8; // vertical offset for hats
 return mk(34,46,g=>{const X=5;const r=(x,y,w,h,c)=>g.r(X+x,Y+y,w,h,c),e=(x,y,a,b,c)=>g.e(X+x,Y+y,a,b,c);
  const b=by; // bob
  // back extras
  if(ex=='cape'&&dir!=1){r(6,20+b,12,10,'#b01040');r(5,24+b,14,6,'#b01040')}
  const wing=(c,c2,s)=>{if(dir==2){g.e(X+4,Y+20+b,4,5*s,c);g.e(X+3,Y+20+b,2,3*s,c2)}else{g.e(X+2,Y+20+b,5,5*s,c);g.e(X+22,Y+20+b,5,5*s,c);g.e(X+1,Y+20+b,3,3*s,c2);g.e(X+23,Y+20+b,3,3*s,c2)}};
  // feathered wings: a bent top edge and three rows of feathers
  const angel=()=>{const W='#ffffff',M='#e3edf9',S_='#b4c8e2';const one=s=>{const p=(x,y,w,h,c)=>g.r(s<0?X+12-x-w:X+12+x,Y+y+b,w,h,c);
   // columns from the shoulder outwards: top edge rises, every feather is longer than the one before
   for(const[x,t,e]of[[3,16,19],[5,13,21],[7,11,23],[9,9,25],[11,8,27],[13,9,29]]){p(x,t,2,e-t,W);p(x,e,1,1,W);p(x,e-1,2,1,S_);if(x>3)p(x,t+7,1,e-t-9,S_)}
   p(15,12,1,14,W);p(15,25,1,2,S_);for(const[x,y,w]of[[5,17,4],[9,15,3],[12,15,3]])p(x,y,w,1,M);for(const[x,y]of[[8,12],[11,10],[13,12]])p(x,y,1,2,M)};if(dir==2)one(-1);else{one(-1);one(1)}};
  if(dir!=1&&ex=='angel wings')angel();if(dir!=1&&ex=='bee wings')wing('#c9f1ff','#fff',.8);if(dir!=1&&ex=='butterfly wings')wing('#ff9a3a','#ffd86b',1.1);if(dir!=1&&ex=='bat wings')wing('#3a2a55','#5a4380',1);
  if(dir!=1&&ex=='backpack'){if(dir==2)r(4,20+b,4,7,'#ab5236');else{r(5,20+b,14,6,'#ab5236')}}
  if(dir!=1&&(hs=='long'||hs=='curtain')){dir==2?r(5,12+b,6,hs=='long'?14:10,hd):r(5,12+b,14,hs=='long'?14:10,hd)}
  if(dir==2&&hs=='ponytail'){r(2,12+b,4,3,hc);r(1,14+b,4,8,hd)}
  if(dir!=1&&hs=='braids'){if(dir!=2){r(4,15+b,3,10,hc);r(17,15+b,3,10,hc);r(4,18+b,3,1,hd);r(17,18+b,3,1,hd);r(4,21+b,3,1,hd);r(17,21+b,3,1,hd)}else{r(5,15+b,4,10,hc);r(5,18+b,4,1,hd);r(5,21+b,4,1,hd)}}
  // legs
  const sh=L.bt==1?sk:bc,ls=dir==2?A*2:0,shoe='#5a3422';
  if(pose!='lie'){
  if(sit&&un){if(dir==2){r(11,26,6,3,sk);r(10,25,4,3,'#9fdcff');r(12,26,1,1,'#ff2f5d');r(16,27,2,4,shoe)}else{r(8,26,3,4,sk);r(13,26,3,4,sk);r(8,25,8,3,'#9fdcff');r(9,26,1,1,'#ff2f5d');r(13,26,1,1,'#ff2f5d');r(8,30,3,1,shoe);r(13,30,3,1,shoe)}}
  else if(sit){if(dir==2){r(11,26,6,3,bot=='shorts'?sk:bc);r(16,27,2,4,shoe)}else{r(8,26,3,4,bot=='shorts'?sk:bc);r(13,26,3,4,bot=='shorts'?sk:bc);r(8,30,3,1,shoe);r(13,30,3,1,shoe)}}
  else{const l1=dir==2?9-ls:9,l2=dir==2?12+ls:13,h1=dir!=2&&A>0?1:0,h2=dir!=2&&A<0?1:0;
   r(l2,26,3,4-h2,sk);r(l1,26,3,4-h1,sk);
   if(bot=='jeans'){r(l2,26,3,4-h2,bd);r(l1,26,3,4-h1,bc)}else if(bot=='shorts'){r(l2,26,3,2,bd);r(l1,26,3,2,bc)}
   r(l2,30-h2,dir==2?4:3,2,shoe);r(l1,30-h1,dir==2?4:3,2,shoe);
   if(un){r(l2,26,3,2,'#7cc4ee');r(l1,26,3,2,'#9fdcff');r(l1,28-h1,3,2,'#fff');r(l2,28-h2,3,2,'#fff');r(l1,28-h1,3,1,sk);r(l2,28-h2,3,1,sk)}
   if(bot=='skirt'){r(8,25+b,9,2,bc);r(7,27+b,11,1,bd)}if(bot=='long skirt'){r(8,25+b,9,2,bc);r(7,27+b,11,3,bc);r(6,29+b,13,1,bd);for(let i=0;i<4;i++)r(8+i*3,28+b,1,1,tl)}}}
  // body
  const bw=dir==2?7:8,bx=dir==2?9:8;r(bx,19+b,bw,7,tc);r(bx,25+b,bw,1,td);
  if(un){r(bx,24+b,bw,3,'#9fdcff');r(bx,23+b,bw,1,'#ff2f5d');for(const[i,j]of[[1,25],[4,26],[6,25]])r(bx+i,j+b,1,1,'#ff2f5d');if(dir!=1)r(bx+2,19+b,bw-4,1,sk);r(bx,19+b,1,1,sk);r(bx+bw-1,19+b,1,1,sk)}
  if(top=='dress'){r(bx-1,24+b,bw+2,3,tc);r(bx-2,27+b,bw+4,2,tc);r(bx-2,28+b,bw+4,1,td);if(dir!=1)r(bx+2,20+b,bw-4,1,tl)}
  if(top=='heart sweater'){r(bx,25+b,bw,1,tl);r(bx,19+b,bw,1,tl);if(dir==0){r(10,21+b,2,2,'#fff');r(13,21+b,2,2,'#fff');r(10,22+b,5,1,'#fff');r(11,23+b,3,1,'#fff');r(12,24+b,1,1,'#fff')}else if(dir==1){r(11,21+b,1,1,'#fff');r(13,21+b,1,1,'#fff');r(11,22+b,3,1,'#fff');r(12,23+b,1,1,'#fff')}else r(13,21+b,2,2,'#fff')}
  if(top=='wedding dress'){r(bx,19+b,bw,1,dir==1?tc:sk);r(bx,23+b,bw,1,'#ffb8cc');for(let i=0;i<(pose=='lie'?3:7);i++)r(bx-1-(i>>1),24+b+i,bw+2+(i>>1)*2,1,i%3==2?'#ecdfe8':'#fffaf6');if(pose!='lie'){r(bx-4,30+b,bw+8,1,'#ffd6e2');for(let i=0;i<bw+7;i+=3)r(bx-4+i,29+b,1,1,'#ffd6e2')}if(dir!=1)r(dir==2?bx+4:12,21+b,1,1,'#ffb8cc')}
  if(top=='wedding suit'){if(dir==0){r(11,19+b,2,4,'#fff');r(10,19+b,1,3,'#46405a');r(13,19+b,1,3,'#46405a');r(10,19+b,1,1,'#ff5a7a');r(13,19+b,1,1,'#ff5a7a');r(11,19+b,2,1,'#c8304a');r(14,21+b,2,2,'#ff4a6a');r(14,23+b,1,1,'#3fa34d')}else if(dir==2){r(14,19+b,2,3,'#fff');r(13,21+b,2,2,'#ff4a6a')}}
  if(top=='silver suit'){r(bx,19+b,bw,2,'#eef4ff');r(bx,24+b,bw,1,'#5ac8e8');if(dir==0){r(11,21+b,2,2,'#a87aff');r(11,21+b,1,1,'#e0d0ff')}r(bx,21+b,1,3,'#9aa8c0')}
  if(top=='striped')for(let i=0;i<3;i++)r(bx,20+b+i*2,bw,1,'#fff1e8');
  if(top=='overalls'){r(bx,22+b,bw,4,bc);r(bx+1,19+b,1,3,bc);r(bx+bw-2,19+b,1,3,bc);if(dir!=1)r(bx+3,23+b,2,1,bd)}
  if(top=='sweater'||top=='knit star'){r(bx,21+b,bw,1,tl);r(bx,24+b,bw,1,tl);if(top!='sweater'&&dir==0){r(11,21+b,2,3,'#ffec27');r(10,22+b,4,1,'#ffec27')}}
  if(top=='hoodie'&&dir!=1){r(bx+1,23+b,bw-2,2,td);r(bx+2,19+b,1,3,'#fff');}
  if(top=='plaid')for(let i=0;i<bw;i+=3){r(bx+i,19+b,1,7,td)}if(top=='plaid'){r(bx,21+b,bw,1,td);r(bx,24+b,bw,1,tl)}
  if(top=='suit'&&dir==0){r(11,19+b,2,4,'#fff');r(11,20+b,1,3,'#ff004d')}
  if(top=='raincoat'){r(bx-1,24+b,bw+2,3,tc);if(dir==0)for(let i=0;i<3;i++)r(12,20+b+i*2,1,1,'#fff')}
  if(rob){for(let i=0;i<4;i++)r(bx,19+b+i*2,bw,1,'#241d2b');if(pose!='lie')if(sit){if(dir==2)for(const q of[12,14,16])r(q,26,1,3,'#241d2b');else for(const q of[27,29]){r(8,q,3,1,'#241d2b');r(13,q,3,1,'#241d2b')}}else{const l1=dir==2?9-ls:9,l2=dir==2?12+ls:13;for(const q of[27,29]){r(l2,q,3,1,'#241d2b');r(l1,q,3,1,'#241d2b')}}}
  if(!un)lookTop({r,e,dir,b,bx,bw,tc,td,tl,bc,sk,top,pose});
  // arms
  const sl=un?0:top=='tee'||top=='dress'||top=='overalls'||top=='wedding dress'?2:5,arm=(x,y,h)=>{r(x,y,2,h,hk);r(x,y,2,Math.min(h,rob?h-2:sl),td);if(rob)for(let i=0;i<h-2;i+=2)r(x,y+i,2,1,'#241d2b')};
  if(pose=='carry'||pose=='cheer'){if(dir==2){arm(12,13+b,7)}else{r(4,12+b,2,8,hk);r(18,12+b,2,8,hk);r(4,16+b,2,4,td);r(18,16+b,2,4,td);r(6,19+b,2,2,td);r(16,19+b,2,2,td)}}
  else if(pose=='shy'){if(dir==2){r(11,20,2,4,hk);r(12,23,5,2,hk)}else if(dir==0){r(6,20,2,4,hk);r(16,20,2,4,hk);r(7,23,5,2,hk);r(12,23,5,2,hk);r(11,23,1,2,sd)}else{r(6,20,2,4,hk);r(16,20,2,4,hk)}}
  else if(pose=='reach'){if(dir==2){r(14,20+b,6,2,hk);r(14,20+b,sl,2,td)}else if(dir==0){arm(6,20+b,7);arm(16,20+b,7)}else{arm(6,17+b,5);arm(16,17+b,5)}}
  else if(dir==2){arm(11+(pose=='walk'?A*2:0),20+b,6)}else{arm(6,20+b+(A>0?1:0),6);arm(16,20+b+(A<0?1:0),6)}
  if(ex=='emerald necklace'&&dir!=1){r(bx+1,18+b,1,1,'#ffc93a');r(bx+bw-2,18+b,1,1,'#ffc93a');r(bx+2,19+b,bw-4,1,'#ffc93a');r(bx+(bw>>1)-1,20+b,2,2,'#2fc070');r(bx+(bw>>1)-1,20+b,1,1,'#c8ffe0')}
  if(ex=='scarf'){r(bx-1,18+b,bw+2,2,'#ff004d');r(dir==1?14:9,20+b,2,5,'#d0003f')}
  if(ex=='cape'&&dir==1){r(6,19+b,12,11,'#c01848');r(6,29+b,12,1,'#7e1030')}
  if(ex=='backpack'&&dir==1){r(8,19+b,8,8,'#ab5236');r(9,23+b,6,3,'#c97a4a')}
  if(ex=='money bag'){const bg=(x,y)=>{e(x,y,5.5,5,'#8a5a2e');e(x-1,y-1,3.6,3.4,'#b27a42');r(x-2,y-7,4,2,'#8a5a2e');r(x-2,y-5,4,1,'#ffd23a');r(x-1,y-2,3,1,'#ffe98a');r(x-1,y-1,1,1,'#ffe98a');r(x-1,y,3,1,'#ffe98a');r(x+1,y+1,1,1,'#ffe98a');r(x-1,y+2,3,1,'#ffe98a');r(x,y-3,1,7,'#ffe98a')};if(dir==2)bg(5,23+b);else if(dir==1)bg(12,23+b);else bg(20,27+b)}
  // head
  const hx=6,hy=7+b;r(hx+1,hy,10,12,sk);r(hx,hy+1,12,10,sk);r(hx+1,hy+11,10,1,sd);
  if(dir==0){const cl=pose=='lie'||pose=='kiss';for(const q of[9,14]){if(cl)r(q-1,hy+7,2,1,OUT);else{r(q,hy+5,1,3,ey);r(q,hy+5,1,1,OUT);if(L.ey>0)r(q,hy+7,1,1,shade(ey,.3))}}
   r(7,hy+8,2,1,'#ff9d9d');r(15,hy+8,2,1,'#ff9d9d');if(pose=='cheer')r(11,hy+8,2,2,'#a02040');else r(11,hy+9,2,1,shade(sk,-.4))}
  if(dir==2){const q=15;if(pose=='kiss')r(q-1,hy+6,2,1,OUT);else{r(q,hy+5,1,3,ey);r(q,hy+5,1,1,OUT)}r(14,hy+8,2,1,'#ff9d9d');r(17,hy+8,1,1,shade(sk,-.4));r(18,hy+6,1,2,sk);if(pose=='kiss')r(18,hy+8,1,1,'#ff5d7d')}
  if(L.bl&&dir!=1){if(dir==0){r(7,hy+7,3,2,'#ff5f6e');r(14,hy+7,3,2,'#ff5f6e')}else r(13,hy+7,3,2,'#ff5f6e')}
  if(L.km&&dir!=1){for(const[i,j]of dir==0?[[7,4],[14,3],[8,9],[15,9]]:[[14,4],[12,9],[15,9]]){r(i,hy+j,2,1,'#e0184a');r(i,hy+j+1,2,1,'#ff5d86')}}
  // hair
  if(hs!='bald'&&hs!='mohawk'){
   r(hx+1,hy-2,10,3,hc);r(hx,hy-1,12,3,hc);r(hx+3,hy-2,4,1,hl);
   if(dir==1){r(hx,hy,12,hs=='short'||hs=='messy'||hs=='beard'?9:11,hc);r(hx+2,hy+2,3,1,hl);r(hx,hy+8,12,1,hd);
    if(hs=='long'){r(hx-1,hy+8,14,11,hc);r(hx-1,hy+18,14,1,hd);r(hx+3,hy+9,1,8,hd);r(hx+8,hy+9,1,8,hd)}if(hs=='curtain'){r(hx-1,hy+8,14,7,hc);r(hx-1,hy+14,14,1,hd)}
    if(hs=='ponytail'){r(10,hy+3,4,12,hd);r(10,hy+3,4,2,'#ff77a8')}if(hs=='braids'){r(5,hy+9,3,10,hc);r(16,hy+9,3,10,hc);r(5,hy+13,3,1,hd);r(16,hy+13,3,1,hd)}}
   else if(dir==2){r(hx,hy,5,hs=='short'||hs=='beard'?7:10,hc);r(hx,hy+(hs=='short'?6:9),5,1,hd);r(hx+4,hy+1,8,2,hc);if(hs=='curtain')r(hx+9,hy+2,3,2,hc);if(hs=='bob'){r(hx-1,hy+3,6,9,hc)}}
   else{r(hx,hy+1,1,8,hc);r(hx+11,hy+1,1,8,hc);
    if(hs=='curtain'){r(hx,hy+1,5,2,hc);r(hx+7,hy+1,5,2,hc);r(hx,hy+3,3,2,hc);r(hx+9,hy+3,3,2,hc);r(hx-1,hy+3,2,13,hc);r(hx+11,hy+3,2,13,hc)}
    else if(hs=='long'){r(hx,hy+1,12,2,hc);r(hx+1,hy+3,3,1,hc);r(hx-1,hy+2,2,17,hc);r(hx+11,hy+2,2,17,hc)}
    else if(hs=='bob'){r(hx,hy+1,12,3,hc);r(hx-1,hy+1,2,11,hc);r(hx+11,hy+1,2,11,hc)}
    else if(hs=='messy'){r(hx,hy+1,12,2,hc);r(hx+2,hy+3,2,1,hc);r(hx+6,hy+3,3,1,hc);r(hx-1,hy,1,3,hc);r(hx+12,hy-1,1,3,hc)}
    else{r(hx,hy+1,12,2,hc);r(hx+1,hy+3,4,1,hc)}}
   if(hs=='curly'){for(const[a,c]of[[0,0],[3,-2],[7,-3],[11,-2],[13,1],[13,5],[-1,5]])if(dir!=2||a<13)e(hx+a,hy+c,3,3,a%2?hc:hd)}
   if(hs=='buns'){e(hx,hy-2,3,3,hc);e(hx+12,hy-2,3,3,hc);r(hx-1,hy-3,1,1,hl);r(hx+11,hy-3,1,1,hl)}
   if(hs=='messy'){r(hx+2,hy-4,2,2,hc);r(hx+6,hy-3,2,1,hc);r(hx+9,hy-4,2,2,hc)}
   if(hs=='beard'&&dir!=1){if(dir==0){r(hx,hy+8,3,3,hc);r(hx+9,hy+8,3,3,hc);r(hx+1,hy+10,10,3,hc);r(hx+4,hy+8,4,1,hc);r(11,hy+9,2,1,'#c06060')}else{r(hx+5,hy+9,7,4,hc)}}}
  lookHair({r,e,dir,hx,hy,hc,hd,hl,hs,sk});
  if(hs=='mohawk')dir==2?r(hx+1,hy-4,9,5,hc):r(hx+4,hy-5,4,dir==1?11:7,hc);
  // glasses
  const gl=GLS[L.gl];if(gl!='none'&&dir!=1){const gc=gl=='sunglasses'?'#1a1420':gl=='robber mask'?'#17121c':gl=='heart glasses'?'#ff2f6d':'#6a4a2a';if(gl=='robber mask'){if(dir==0){r(hx,hy+4,12,4,gc);r(8,hy+5,2,2,'#fff');r(14,hy+5,2,2,'#fff');r(9,hy+5,1,2,ey);r(14,hy+5,1,2,ey)}else{r(hx,hy+4,12,4,gc);r(14,hy+5,3,2,'#fff');r(15,hy+5,1,2,ey)}}else if(dir==0){if(gl=='monocle'){r(13,hy+4,3,1,'#ffa300');r(13,hy+8,3,1,'#ffa300');r(12,hy+5,1,3,'#ffa300');r(16,hy+5,1,3,'#ffa300')}
    else if(gl=='round glasses'){for(const q of[8,13]){r(q,hy+4,3,1,gc);r(q,hy+8,3,1,gc);r(q-1,hy+5,1,3,gc);r(q+3,hy+5,1,3,gc)}}else{r(7,hy+5,10,1,gc);r(7,hy+5,4,3,gc);r(13,hy+5,4,3,gc);r(8,hy+5,1,1,'#fff');r(14,hy+5,1,1,'#fff')}}
   else{if(gl=='round glasses'||gl=='monocle'){r(14,hy+4,3,1,gc);r(14,hy+8,3,1,gc);r(13,hy+5,1,3,gc);r(17,hy+5,1,3,gc);r(9,hy+5,4,1,gc)}else{r(14,hy+5,4,3,gc);r(9,hy+5,5,1,gc)}}}
  // hats
  const H=hy-2;lookHat({r,e,dir,hx,hy,H,hat,tc,tl,td,hc});lookGl({r,e,dir,hx,hy,gl:GLS[L.gl]});if(!un)lookEx({r,e,dir,b,bx,bw,ex,hx,hy});
  if(hat=='straw hat'){r(hx-3,H+2,18,2,'#e8b84a');r(hx+1,H-3,10,5,'#ffd86b');r(hx+1,H,10,2,'#ff004d')}
  if(hat=='veil'){if(dir==1){r(hx-1,H+1,14,18,'#f4f0ff');r(hx,H+18,12,3,'#e4dcf4');r(hx+2,H+4,1,14,'#fff');r(hx+8,H+4,1,14,'#fff')}else if(dir==2){r(hx-2,H+2,4,17,'#f4f0ff');r(hx-2,H+18,4,1,'#e4dcf4')}else{r(hx-3,H+3,2,16,'#f4f0ff');r(hx+13,H+3,2,16,'#f4f0ff')}r(hx,H,12,2,'#fff');['#ffb8cc','#ffffff','#ff8fb0','#ffffff','#ffb8cc'].forEach((c,i)=>{r(hx+i*2.4,H-1+(i%2),3,2,c)})}
  if(hat=='antennas'){for(const[q,d]of[[2,-1],[9,1]]){r(hx+q,H-3,1,4,'#8a94a8');r(hx+q+d,H-5,1,2,'#8a94a8');r(hx+q+d-1,H-8,3,3,'#7dffb0');r(hx+q+d-1,H-8,1,1,'#e8fff0')}r(hx,H,12,1,'#8a94a8')}
  if(hat=='beanie'){r(hx,H-1,12,4,tc);r(hx+2,H-3,8,2,tc);r(hx,H+2,12,2,tl);r(hx+4,H-5,4,2,'#fff')}
  if(hat=='grandma hat'){r(hx-1,H-1,14,5,'#c8304a');r(hx,H-4,12,3,'#c8304a');r(hx+2,H-6,8,2,'#c8304a');r(hx-1,H+2,14,3,'#f4e6d0');for(let i=0;i<7;i++)r(hx-1+i*2,H+2,1,3,'#d8c4a4');for(let i=0;i<4;i++){r(hx+1+i*3,H-2,1,1,'#fff');r(hx+i*3,H-1,3,1,'#fff')}r(hx+4,H-9,4,4,'#fff');r(hx+4,H-9,4,1,'#f4e6d0')}
  if(hat=='miner helmet'){r(hx-1,H-1,14,4,'#f0b429');r(hx,H-4,12,3,'#f0b429');r(hx+2,H-5,8,1,'#ffd76a');r(hx-2,H+2,16,2,'#c98a14');if(dir!=1){const q=dir==2?hx+11:hx+4;r(q,H-3,4,4,'#5a6270');r(q+1,H-2,2,2,'#fffbe0')}}
  if(hat=='emerald crown'){r(hx,H-1,12,3,'#ffc93a');r(hx,H+1,12,1,'#d8921a');for(const q of[0,3,5,8,10])r(hx+q,H-4-(q==5?2:0),2,3+(q==5?2:0),'#ffc93a');r(hx+5,H-4,2,3,'#2fc070');r(hx+5,H-4,1,1,'#c8ffe0');r(hx+1,H,1,1,'#2fc070');r(hx+10,H,1,1,'#2fc070')}
  if(hat=='cowboy hat'){r(hx-3,H+1,18,2,'#8f4a2b');r(hx-4,H,2,2,'#8f4a2b');r(hx+14,H,2,2,'#8f4a2b');r(hx+1,H-4,10,5,'#ab5e36');r(hx+4,H-5,4,2,'#8f4a2b');r(hx+1,H,10,1,'#ffec27')}
  if(hat=='flower crown')['#ff77a8','#fff','#ffec27','#ff77a8','#29adff','#fff'].forEach((c,i)=>{r(hx-1+i*2.4,H+1+(i%2),3,2,c)});
  if(hat=='cat ears'){for(const q of[hx,hx+8]){r(q,H-2,4,3,hc);r(q+1,H-3,2,1,hc);r(q+1,H-1,2,2,'#ff9dbd')}}
  if(hat=='bunny ears'){for(const q of[hx+1,hx+8]){r(q,H-8,3,9,'#fff');r(q+1,H-6,1,6,'#ff9dbd')}}
  if(hat=='santa hat'){r(hx-1,H+1,14,3,'#fff');r(hx,H-2,12,3,'#ff004d');r(hx+3,H-4,9,2,'#ff004d');r(hx+8,H-6,5,2,'#e0003f');r(hx+12,H-5,4,4,'#fff')}
  if(hat=='frog hat'){r(hx-1,H-1,14,5,'#4fc04f');r(hx,H-4,4,4,'#4fc04f');r(hx+8,H-4,4,4,'#4fc04f');if(dir!=1){r(hx+1,H-3,2,2,'#fff');r(hx+9,H-3,2,2,'#fff');r(hx+2,H-3,1,2,OUT);r(hx+9,H-3,1,2,OUT);r(hx+4,H+1,4,1,'#2b7a35')}}
  if(hat=='witch hat'){r(hx-4,H+2,20,2,'#3a2a55');r(hx+1,H-2,10,4,'#4b3570');r(hx+3,H-5,7,3,'#4b3570');r(hx+6,H-8,5,3,'#4b3570');r(hx+1,H,10,2,'#ff9a2e')}
  if(hat=='chicken hat'){e(hx+6,H-1,7,5,'#fff');r(hx+11,H-5,5,5,'#fff');r(hx+12,H-7,3,2,'#ff004d');r(hx+16,H-3,2,2,'#ffa300');r(hx+13,H-4,1,2,OUT);r(hx-2,H-4,3,4,'#fff')}
  if(hat=='strawberry hat'){r(hx,H-1,12,4,'#ff2f50');r(hx+1,H-3,10,2,'#ff2f50');r(hx+2,H-5,8,2,'#3fa34d');r(hx+5,H-7,2,2,'#3fa34d');for(let i=0;i<4;i++)r(hx+1+i*3,H-1+i%2*2,1,1,'#ffec27')}
  if(hat=='crown'){r(hx+1,H-1,10,3,'#ffd23a');for(const q of[1,5,9])r(hx+q,H-4,2,3,'#ffd23a');r(hx+5,H,2,1,'#ff004d');r(hx+2,H,1,1,'#29adff');r(hx+9,H,1,1,'#29adff')}
  if(hat=='headphones'){r(hx+1,H-1,10,2,'#444');dir==2?r(hx+3,hy+4,4,5,'#ff77a8'):(r(hx-2,hy+4,3,5,'#ff77a8'),r(hx+11,hy+4,3,5,'#ff77a8'))}
  if(hat=='pumpkin head'){e(hx+6,hy+4,9,8,'#ff9a1f');for(const q of[0,6,12])r(hx+q,hy-2,1,12,'#e07810');r(hx+5,hy-6,3,3,'#3fa34d');if(dir==0){r(hx+1,hy+2,3,3,OUT);r(hx+8,hy+2,3,3,OUT);r(hx+2,hy+7,8,2,OUT);r(hx+4,hy+7,1,1,'#ff9a1f')}if(dir==2){r(hx+9,hy+2,3,3,OUT);r(hx+8,hy+7,6,2,OUT)}}
  if(hat=='beret'){r(hx-1,H-1,14,4,'#c0304a');r(hx+1,H-3,12,2,'#c0304a');r(hx+6,H-5,1,2,'#7e2035');r(hx+2,H-2,4,1,'#e8607a')}
  if(hat=='halo'){r(hx+1,H-6,10,1,'#ffd23a');r(hx,H-5,2,2,'#ffd23a');r(hx+10,H-5,2,2,'#ffd23a');r(hx+1,H-3,10,1,'#ffec9a')}
  if(hat=='pirate hat'){r(hx-3,H,18,3,'#2f2a33');r(hx-1,H-3,14,3,'#2f2a33');r(hx+2,H-5,8,2,'#2f2a33');r(hx-3,H+2,18,1,'#ffd23a');if(dir!=1){r(hx+4,H-3,4,3,'#fff');r(hx+4,H-2,1,1,OUT);r(hx+7,H-2,1,1,OUT)}}
  if(hat=='duck hat'){r(hx-1,H-1,14,5,'#ffd84a');r(hx+1,H-4,10,3,'#ffd84a');if(dir==0){r(hx+3,H-2,1,2,OUT);r(hx+8,H-2,1,2,OUT);r(hx+4,H+1,4,2,OR_)}if(dir==2){r(hx+9,H-2,1,2,OUT);r(hx+12,H,4,2,OR_)}}
  if(hat=='leaf crown')['#d8282f','#ffa53a','#e07a1f','#ffd86b','#d8282f','#8fbf4a'].forEach((c,i)=>{r(hx-1+i*2.4,H+(i%2),3,3,c);r(hx+i*2.4,H-1+(i%2),1,1,c)});
  if(hat=='earmuffs'){r(hx,H,12,1,'#fff');dir==2?r(hx+2,hy+4,5,6,'#ff9dbd'):(r(hx-3,hy+4,4,6,'#ff9dbd'),r(hx+11,hy+4,4,6,'#ff9dbd'))}
  if(hat=='ice crown'){r(hx+1,H-1,10,3,'#a8e4ff');for(const[q,k]of[[1,3],[3,5],[5,7],[8,5],[10,3]])r(hx+q,H-1-k,1,k,'#dff6ff');r(hx+5,H,2,1,'#3a7dc0')}
  if(ex=='flower lei'){for(let i=0;i<5;i++)r((dir==2?9:8)+i*1.8,19+b+(i==0||i==4?0:1),2,2,['#ff77a8','#ffec27','#fff','#ff004d','#ffa300'][i])}
  if(dir==1&&ex=='butterfly wings')wing('#ff9a3a','#ffd86b',1.1);if(dir==1&&ex=='bat wings')wing('#3a2a55','#5a4380',1);
  if(dir==1&&ex=='angel wings')angel();if(dir==1&&ex=='bee wings')wing('#c9f1ff','#fff',.8);
  if(ex=='balloon'){g.l(X+19,Y+22+b,X+23,Y+8,'#fff');g.e(X+23,Y+3,5,6,'#ff2f50');g.r(X+21,Y,2,2,'#ffb0c0')}
  if(ex=='tiny crow'){const q=dir==2?7:16;r(q,16+b,4,3,'#2a2433');r(q+3,15+b,2,2,'#2a2433');r(q+5,16+b,1,1,'#ffa300')}
 })}
// ---------- objects ----------
const ART={};
function buildArt(){const A=(n,w,h,f,o)=>ART[n]=mk(w,h,f,o),W='#ab5236',WD='#7a3a26',WL='#c97a4a',CR='#fff1e8',RD='#ff004d',PK='#ff77a8',GR='#00b543',GD='#008751',YL='#ffec27',OR='#ffa300',BL='#29adff',GY='#c2c3c7',GK='#83769c';
 // farmhouse
 A('house',84,80,g=>{g.r(8,36,68,40,'#ffccaa');g.r(8,72,68,4,'#a28879');g.r(8,36,68,4,'#e0a888');
  for(let i=0;i<30;i++){const w=36+i*1.55;g.r(42-w,8+i,w*2,1,i%6==5?'#b0103c':i<2?'#ff77a8':'#ee1048')}
  for(let j=0;j<5;j++)for(let i=0;i<18;i++){const y=13+j*6;g.r(4+i*5+(j%2)*2,y-3,1,4,j<4?'#c8103f':'#c8103f')}
  g.clr(0,0,84,8);for(let i=0;i<30;i++){const w=22+i*.68;g.clr(0,8+i,42-w,1);g.clr(42+w,8+i,84,1)}
  g.r(56,0,10,16,'#c2c3c7');g.r(54,0,14,3,'#a28879');g.r(62,3,4,13,'#a28879');
  g.r(34,46,16,30,'#ab5236');g.r(36,48,12,28,'#742f29');g.r(37,50,4,24,'#8f4a2b');g.r(43,50,4,24,'#8f4a2b');g.r(45,61,2,2,YL);
  for(const x of[13,57]){g.r(x-1,46,16,17,'#a25a36');g.r(x,47,14,14,CR);g.r(x+1,48,5,5,'#8fd8ff');g.r(x+8,48,5,5,'#8fd8ff');g.r(x+1,55,5,5,'#8fd8ff');g.r(x+8,55,5,5,'#8fd8ff');g.r(x-1,63,16,4,W);for(let i=0;i<5;i++){g.r(x+i*3,60,2,3,GR);g.r(x+i*3,59,2,2,[PK,YL,PK,'#fff',PK][i])}}
  g.r(32,75,20,3,'#a28879')});
 // trees per type and season
 const tree=(n,cols,trunk,fl,bare)=>{A(n,48,58,g=>{g.r(20,38,8,18,trunk);g.r(20,38,3,18,shade(trunk,.15));g.r(17,54,14,2,trunk);if(bare){for(const[a,b,c,d]of[[23,40,10,20],[24,40,24,12],[25,40,38,18],[14,26,6,24],[34,26,42,26],[24,24,30,14],[23,28,16,12]]){g.l(a,b,c,d,trunk);g.l(a+1,b,c+1,d,trunk)}for(const[x,y]of[[8,19],[22,11],[37,17],[14,11],[29,13]])g.r(x,y,5,2,'#fff');return}
   const[d,m,l]=cols;g.e(24,28,21,13,d);g.e(12,24,11,11,d);g.e(36,24,11,11,d);g.e(24,20,17,16,m);g.e(12,21,9,9,m);g.e(36,21,9,9,m);g.e(18,12,8,6,l);g.e(31,15,6,5,l);g.e(10,18,4,3,l);
   const R=rng(n.length*7+3);if(fl)for(let i=0;i<34;i++){const a=R()*6.3,q=Math.sqrt(R());g.r(24+Math.cos(a)*q*19,20+Math.sin(a)*q*13,R()<.5?2:1,1,fl)}else for(let i=0;i<14;i++){const a=R()*6.3,q=Math.sqrt(R());g.r(24+Math.cos(a)*q*18,22+Math.sin(a)*q*12,2,1,d)}})};
 const TR='#7a4a2e',sp=['#125359','#008751','#00b543'],su=['#0f4d4a','#007a48','#2fae4a'],au=['#a0401f','#e07a1f','#ffb63a'];
 for(const[t,f]of[['apple','#fff'],['cherry','#ff9ec4'],['peach','#ffc2b0'],['oak',null]]){const pc=t=='cherry'?['#c9527f','#ff8fb8','#ffc4da']:t=='peach'?['#c97860','#ffa890','#ffd6c8']:t=='apple'?['#4f9a5a','#8fd08a','#e8ffe0']:sp;tree(t+'0',pc,TR,f);tree(t+'1',su,TR);tree(t+'2',t=='cherry'?['#8f1f2f','#d8384a','#ff7a5a']:au,TR);tree(t+'3',su,TR,null,1)}
 tree('birch0',['#3f9a4f','#7fd06a','#c0f090'],'#e8e4dc');tree('birch1',['#2f8a4a','#5fbf5a','#9fe07a'],'#e8e4dc');tree('birch2',['#c08a10','#ffc82e','#fff07a'],'#e8e4dc');tree('birch3',su,'#e8e4dc',null,1);
 tree('maple0',['#5a8a3a','#8fbf4a','#c8e070'],TR);tree('maple1',['#2f7a3f','#58a848','#94d060'],TR);tree('maple2',['#8f1020','#d8282f','#ff6a4a'],TR);tree('maple3',su,TR,null,1);
 for(const s of[0,1,2,3])A('pine'+s,40,58,g=>{g.r(17,46,6,10,TR);for(let k=0;k<4;k++){const y=4+k*11,w=7+k*3.4;for(let i=0;i<15;i++){const q=2+i*w/15;g.r(20-q,y+i,q*2,1,i<4&&s==3?'#fff':i>11?'#0f4d4a':'#1f7a50')}if(s==3)g.r(20-w+2,y+12,5,2,'#fff')}});
 for(const s of[0,1,2,3]){tree('lemon'+s,s==3?['#2f6a4a','#4f9a5a','#dff0e0']:['#1f6a3a','#3f9f3f','#8fd04a'],TR,s==0?'#fffbe0':null);tree('orange'+s,s==3?['#1f5a40','#2f8a4a','#dff0e0']:['#0f5a3a','#1f8a3f','#4fb84a'],TR,s==0?'#fff':null);
  for(const[n,d,m,l]of[['raspberry','#1f6a45','#3f9a50','#7fcf6a'],['currant','#2a5a35','#4a8a3f','#9fcf5a'],['blackberry','#1a4a40','#2f7a4a','#5faa5a']]){const q=s==2?['#8a3a20','#c8662a','#f0a040']:s==3?['#5a4a40','#7a6a5a','#fff']:[d,m,l];A(n+s,30,24,g=>{g.e(15,15,13,8,q[0]);g.e(9,12,7,7,q[1]);g.e(21,12,7,7,q[1]);g.e(15,9,8,7,q[1]);g.e(12,7,4,3,q[2]);g.e(21,9,4,3,q[2]);g.r(9,21,3,2,TR);g.r(18,21,3,2,TR);if(s==0)for(const[x,y]of[[7,12],[14,6],[20,14],[24,10],[12,16]])g.r(x,y,2,2,'#fff')})}}
 for(const s of[0,1,2,3])A('dragon'+s,34,40,g=>{g.r(15,20,5,18,'#4a8a50');for(const[a,b]of[[4,10],[10,4],[17,2],[24,5],[30,11]]){g.l(17,20,a,b,'#3fa35a');g.l(18,20,a+1,b,'#5fc070');g.l(a,b,a+(a<17?-2:2),b+8,'#3fa35a')}});
 A('sapling',14,16,g=>{g.r(6,7,2,8,TR);g.e(4,5,3,3,GR);g.e(10,4,3,3,GR);g.e(7,3,3,3,'#4fd06a')});
 A('sapling2',26,32,g=>{g.r(11,18,4,13,TR);g.e(13,12,11,10,GD);g.e(10,9,6,5,GR)});
 A('apple',9,9,g=>{g.e(4.5,5,3.5,3.4,RD);g.r(3,4,1,1,'#ffb0c0');g.r(4,0,1,2,TR);g.r(5,1,2,1,GR)});
 A('cherry',9,9,g=>{g.e(2.8,6,2,2,'#e01040');g.e(6.4,6,2,2,'#e01040');g.l(3,4,5,1,GD);g.l(6,4,5,1,GD)});
 A('peach',9,9,g=>{g.e(4.5,5,3.5,3.4,'#ffa077');g.r(2,4,2,2,'#ff7a8a');g.r(4,0,1,2,TR);g.r(5,1,2,1,GR)});
 A('lemon',11,9,g=>{g.e(5.5,4.5,4,3,'#ffec27');g.r(1,4,1,1,'#ffec27');g.r(9,4,1,1,'#ffec27');g.r(4,3,2,1,'#fffbc0')});A('orange',9,9,g=>{g.e(4.5,5,3.5,3.4,'#ff9a1f');g.r(3,3,1,1,'#ffd08a');g.r(4,0,2,2,GR)});
 for(const[n,c]of[['raspberry','#ff3f7a'],['currant','#d0102a'],['blackberry','#4a2a6a']])A(n,8,8,g=>{g.e(4,4.5,2.6,2.8,c);g.r(3,3,1,1,'#ffc0d8');g.r(3,1,2,1,GR)});
 A('dragonfruit',10,10,g=>{g.e(5,5.5,3.8,4,'#ff2f8a');g.r(1,3,2,1,'#8fe05a');g.r(7,3,2,1,'#8fe05a');g.r(4,0,1,3,'#8fe05a');g.r(2,7,1,1,'#8fe05a');g.r(7,7,1,1,'#8fe05a')});
 // rare animals (face right)
 A('capybara',24,17,g=>{g.e(11,10,9,5.5,'#a8713f');g.r(15,4,7,7,'#b98050');g.r(20,7,2,3,'#8a5a30');g.r(16,3,2,2,'#8a5a30');g.r(18,6,1,1,OUT);g.r(4,14,3,2,'#8a5a30');g.r(14,14,3,2,'#8a5a30');g.r(5,6,8,1,'#c99463')});
 A('alpaca',22,28,g=>{g.e(9,17,7,5.5,CR);g.r(13,5,5,14,CR);g.e(15.5,5,3.5,4,CR);g.r(18,5,3,3,'#e8cfae');g.r(16,5,1,2,OUT);g.r(13,0,2,3,CR);g.r(4,21,2,6,'#e8d5be');g.r(12,21,2,6,'#e8d5be');g.r(4,15,6,1,'#e5d3c0');g.r(6,18,5,1,'#e5d3c0')});
 A('peacock',26,25,g=>{for(let a=0;a<9;a++){const q=Math.PI*(1.02+a*.1),x=9+Math.cos(q)*11,y=15+Math.sin(q)*13;g.l(9,16,x,y,'#0f8a6a');g.e(x+.5,y+.5,2.4,2.4,'#19b58a');g.r(x,y,1,1,'#3a4aff')}g.e(13,17,5,3.5,'#2a6fd8');g.r(16,8,3,9,'#2a6fd8');g.r(17,7,3,3,'#2a6fd8');g.r(20,8,2,1,OR);g.r(18,8,1,1,'#fff');g.r(17,4,1,2,'#19b58a');g.r(12,20,1,3,OR);g.r(15,20,1,3,OR)});
 A('guinea pig',15,10,g=>{g.e(7,5.5,6,3.6,CR);g.r(2,3,4,5,'#c9743f');g.r(9,2,3,3,'#2f2020');g.r(11,4,1,1,OUT);g.r(13,6,1,1,PK);g.r(3,8,2,1,PK);g.r(9,8,2,1,PK)});
 A('cat',17,15,g=>{g.e(7,9,5,3.5,'#3a3440');g.r(10,3,6,6,'#3a3440');g.r(10,1,2,2,'#3a3440');g.r(14,1,2,2,'#3a3440');g.r(12,5,1,1,YL);g.r(14,5,1,1,YL);g.l(2,8,1,3,'#3a3440');g.l(3,8,2,3,'#3a3440');g.r(4,11,2,3,'#3a3440');g.r(9,11,2,3,'#3a3440')});
 A('goat',20,19,g=>{g.e(8,10,7,4,'#e8e0d5');g.r(13,4,5,6,'#e8e0d5');g.r(13,1,1,3,'#8a7a6a');g.r(15,1,1,3,'#8a7a6a');g.r(16,6,1,1,OUT);g.r(16,10,1,3,'#c2b5a5');g.r(3,13,2,5,'#b5a595');g.r(11,13,2,5,'#b5a595')});
 // ---- garden & market decor
 A('moneybag',22,24,g=>{g.e(11,15,9,7.6,'#8a5a2e');g.e(9.5,13.5,6.6,5.6,'#b27a42');g.r(7,1,8,4,'#8a5a2e');g.r(8,1,2,2,'#b27a42');g.r(7,5,8,2,'#ffd23a');for(const[x,y,w]of[[8,10,6],[8,11,2],[8,13,6],[12,14,2],[8,16,6]])g.r(x,y,w,1,'#ffe98a');g.r(10,9,2,9,'#ffe98a')});
 A('greenhouse',72,64,g=>{g.x.globalAlpha=.34;g.r(4,16,64,46,'#c8f4ff');for(let i=0;i<15;i++)g.r(4+i*2,16-i,64-i*4,1,'#e8fbff');g.x.globalAlpha=1;for(const x of[3,19,35,51,67])g.r(x,16,2,46,CR);for(const y of[16,38,60])g.r(3,y,66,2,CR);for(let i=0;i<15;i++){g.r(3+i*2,15-i,2,2,CR);g.r(67-i*2,15-i,2,2,CR)}g.r(32,1,8,2,CR)},0);
 A('fountain',38,36,g=>{g.e(19,28,17,7,GY);g.e(19,26.5,15,5.5,BL);g.r(17,12,4,15,GY);g.e(19,13,8,3,GY);g.e(19,12,6,2,'#8fd8ff');g.r(18,6,2,6,'#c9f1ff');g.r(8,26,4,1,'#c9f1ff');g.r(24,28,5,1,'#c9f1ff')});
 A('swing',34,42,g=>{g.r(2,2,3,38,W);g.r(29,2,3,38,W);g.r(1,2,32,3,WL);g.l(11,5,11,30,'#e8d5a0');g.l(22,5,22,30,'#e8d5a0');g.r(9,30,16,3,WD);for(const x of[3,10,18,28])g.r(x,1,3,2,PK)});
 A('hammock',44,26,g=>{g.r(1,3,3,22,W);g.r(40,3,3,22,W);for(let i=0;i<36;i++){const y=8+Math.sin(i/36*3.14)*8;g.r(4+i,y,1,4,(i>>2)%2?PK:CR)}});
 A('gnome',11,18,g=>{g.r(3,12,5,5,BL);g.r(2,7,7,3,'#ffccaa');g.r(2,9,7,5,'#fff');g.r(4,11,3,4,'#fff');for(let i=0;i<6;i++)g.r(5-i*.6,1+i,1+i*1.2,1,RD);g.r(3,8,1,1,OUT);g.r(7,8,1,1,OUT)});
 A('flamingo',14,24,g=>{g.e(5,12,4,3,PK);g.r(7,3,2,9,PK);g.r(7,2,4,3,PK);g.r(11,4,2,2,OUT);g.r(5,15,1,8,'#c94f7a');g.r(9,3,1,1,OUT)});
 A('string lights',52,30,g=>{g.r(1,4,2,25,W);g.r(49,4,2,25,W);for(let i=0;i<47;i++){const y=5+Math.sin(i/47*3.14)*8;g.r(3+i,y,1,1,'#444');if(i%6==3)g.r(2+i,y+1,3,3,[YL,PK,'#8fd8ff',OR][(i/6|0)%4])}});
 A('snowman',18,26,g=>{g.e(9,20,7,5,'#fff');g.e(9,12,5.4,4.6,'#fff');g.e(9,6,4,3.6,'#fff');g.r(7,5,1,1,OUT);g.r(11,5,1,1,OUT);g.r(9,6,4,1,OR);g.r(5,1,8,2,'#444');g.r(6,9,7,2,RD);g.r(9,12,1,1,OUT);g.r(9,15,1,1,OUT)});
 A('new year tree',34,48,g=>{g.r(14,40,6,6,TR);for(let k=0;k<3;k++){const y=6+k*12,w=9+k*3;for(let i=0;i<15;i++){const q=1+i*w/15;g.r(17-q,y+i,q*2,1,i>11?'#0f5d4a':'#12834f')}}g.r(15,2,4,4,YL);g.r(16,0,2,8,YL);g.r(13,3,8,2,YL);for(const[x,y,c]of[[14,14,RD],[20,18,BL],[11,26,YL],[18,25,PK],[23,30,OR],[9,37,BL],[16,36,RD],[24,39,YL],[13,20,PK]])g.r(x,y,3,3,c)});
 A('trampoline',36,16,g=>{g.e(18,7,16,5,BL);g.e(18,6.5,13,3.6,'#2f2a40');g.r(4,9,2,6,GY);g.r(30,9,2,6,GY);g.r(17,11,2,4,GY)});
 A('telescope',20,24,g=>{g.l(10,12,4,22,W);g.l(10,12,16,22,W);g.l(10,12,10,22,WD);for(let i=0;i<4;i++)g.l(3,12+i,15,3+i,i<2?'#ffd23a':'#c98a1f');g.r(14,2,4,5,'#8a5a1f')});
 A('statue',18,30,g=>{g.r(2,24,14,5,GK);g.r(4,22,10,2,GY);g.e(9,16,5,6,GY);g.e(9,7,4.5,4.5,GY);g.r(12,7,3,2,OR);g.r(8,6,1,1,OUT);g.r(5,2,8,1,'#ffd23a')});
 A('well',28,32,g=>{g.r(3,18,22,12,GY);for(let i=0;i<6;i++)g.r(4+i*4,20+(i%2)*4,3,2,GK);g.r(5,16,18,3,'#1a6a9a');g.r(4,8,2,10,W);g.r(22,8,2,10,W);for(let i=0;i<8;i++)g.r(12-i*1.4,1+i,4+i*2.8,1,RD);g.r(13,9,1,5,'#e8d5a0');g.r(12,13,4,3,WL)});
 A('picnic',40,24,g=>{for(let j=0;j<11;j++)for(let i=0;i<19;i++)g.r(1+i*2,1+j*2,2,2,((i>>1)+(j>>1))%2?RD:CR);g.r(24,3,10,7,WL);g.r(25,1,8,2,W);g.r(6,8,5,3,YL)});
 A('campfire',18,18,g=>{g.l(3,15,14,12,W);g.l(3,12,14,15,WD);g.r(1,14,3,3,GY);g.r(14,14,3,3,GY)});
 // rare plants
 A('rose bush',18,18,g=>{g.e(9,11,8,6,GD);g.e(8,9,5,4,GR);for(const[x,y]of[[4,7],[10,5],[13,10],[6,12],[9,9]]){g.r(x,y,3,3,RD);g.r(x+1,y+1,1,1,'#ff8fa8')}});
 A('moonflower',14,20,g=>{g.r(6,9,2,10,GD);g.r(3,13,3,2,GR);g.r(8,11,3,2,GR);for(const[x,y]of[[7,2],[3,5],[11,5],[4,9],[10,9]])g.e(x,y,2.4,2.4,'#dfe4ff');g.e(7,6,2,2,'#fff7a0')});
 A('lotus',18,11,g=>{g.e(9,8,8,2.6,GR);for(const[x,h]of[[5,4],[7,6],[9,7],[11,6],[13,4]])g.r(x-1,8-h,2,h,x==9?'#fff':'#ffb0d0')});
 A('cactus',14,20,g=>{g.r(5,3,4,13,'#3fa35a');g.r(1,6,2,5,'#3fa35a');g.r(2,10,3,2,'#3fa35a');g.r(11,4,2,5,'#3fa35a');g.r(9,8,3,2,'#3fa35a');g.r(5,1,3,2,PK);g.r(3,15,8,4,'#c96a3a')});
 A('bonsai',20,18,g=>{g.r(3,14,14,3,'#3a4aa0');g.l(10,13,7,8,TR);g.l(11,13,8,8,TR);g.l(8,9,13,6,TR);g.e(6,6,5,3.4,GD);g.e(14,4,4.5,3,GD);g.e(5,5,3,2,GR);g.e(13,3,3,2,GR)});
 A('hydrangea',18,18,g=>{g.e(9,12,8,5,GD);for(const[x,y]of[[5,7],[12,6],[9,11]]){g.e(x,y,3.8,3.6,'#6f8fff');g.r(x-1,y-2,2,1,'#c0d0ff')}});
 A('flytrap',16,20,g=>{g.r(7,8,2,8,GR);g.e(8,6,6,4.6,'#5fc04a');g.r(3,5,10,2,'#ff4f7a');for(let i=0;i<4;i++){g.r(3+i*3,4,1,1,'#fff');g.r(4+i*3,7,1,1,'#fff')}g.r(4,15,8,4,'#c96a3a')});
 A('alien plant',16,22,g=>{g.r(7,10,2,8,'#7a4fd0');g.e(8,6,5,5,'#8fff6a');g.r(5,5,2,3,OUT);g.r(9,5,2,3,OUT);g.r(3,0,1,3,'#8fff6a');g.r(12,0,1,3,'#8fff6a');g.r(4,17,8,4,GK)});
 // ---- furniture
 A('double bed',38,40,g=>{g.r(1,1,36,14,W);g.r(3,3,32,8,WL);g.r(2,12,34,24,CR);g.r(5,12,12,6,'#fff');g.r(21,12,12,6,'#fff');g.r(2,20,34,16,PK);g.r(2,20,34,3,'#ffc2d8');for(let j=0;j<3;j++)for(let i=0;i<6;i++)g.r(5+i*5+(j%2)*2,26+j*4,2,2,'#ffd8e6');g.r(1,36,36,3,WD)});
 A('wardrobe',26,40,g=>{g.r(1,2,24,35,W);g.r(0,1,26,3,WD);g.r(3,6,9,28,WL);g.r(14,6,9,28,WL);g.r(10,19,1,3,YL);g.r(15,19,1,3,YL);g.r(2,37,3,2,WD);g.r(21,37,3,2,WD);g.r(16,8,5,10,'#8fd8ff');g.r(17,9,1,5,'#fff')});
 A('table',30,22,g=>{g.r(1,2,28,9,WL);g.r(1,10,28,2,W);g.r(3,12,3,9,WD);g.r(24,12,3,9,WD);g.r(12,3,6,4,CR);g.r(13,1,4,3,RD)});
 A('chair',14,20,g=>{g.r(2,1,10,10,W);g.r(4,3,6,6,WL);g.r(1,10,12,4,WL);g.r(2,14,2,5,WD);g.r(10,14,2,5,WD)});
 A('sofa',42,24,g=>{g.r(3,2,36,12,'#3a7dc0');g.r(1,8,6,13,'#2f6aa8');g.r(35,8,6,13,'#2f6aa8');g.r(7,12,28,8,'#5fa0e0');g.r(20,12,1,8,'#2f6aa8');g.r(9,6,7,6,YL);g.r(27,6,7,6,PK);g.r(3,21,3,2,WD);g.r(36,21,3,2,WD)});
 A('red sofa',42,24,g=>{g.r(3,2,36,12,'#c02048');g.r(1,8,6,13,'#a0183a');g.r(35,8,6,13,'#a0183a');g.r(7,12,28,8,'#e0476a');g.r(20,12,1,8,'#a0183a');g.r(9,6,7,6,CR);g.r(27,6,7,6,CR);g.r(3,21,3,2,WD);g.r(36,21,3,2,WD)});
 A('round rug',50,30,g=>{g.e(25,15,24,14,PK);g.e(25,15,19,11,CR);g.e(25,15,14,8,PK);g.e(25,15,7,4,YL)},0);
 A('persian rug',56,34,g=>{g.r(1,1,54,32,'#a0183a');g.r(3,3,50,28,OR);g.r(5,5,46,24,'#a0183a');for(let i=0;i<5;i++)g.e(10+i*9,17,3.4,6,i%2?'#3a4aa0':OR);for(let i=0;i<27;i++){g.r(1+i*2,0,1,1,CR);g.r(1+i*2,33,1,1,CR)}},0);
 A('bookshelf',26,38,g=>{g.r(1,1,24,35,W);for(let j=0;j<4;j++){g.r(3,3+j*8,20,7,WD);const R=rng(j+4);for(let i=0;i<8;i++)g.r(3+i*2.5,4+j*8+(R()*2|0),2,6-(R()*2|0),[RD,BL,YL,GR,PK,CR,OR][R()*7|0])}});
 A('floor lamp',14,34,g=>{g.r(6,10,2,22,'#444');g.r(3,31,8,2,'#444');for(let i=0;i<9;i++)g.r(4-i*.35,1+i,6+i*.7,1,i%2?'#ffe89a':YL)});
 A('fireplace',40,40,g=>{g.r(1,6,38,32,'#b5533c');for(let j=0;j<8;j++)for(let i=0;i<8;i++)g.r(2+i*5+(j%2)*2,7+j*4,4,3,'#c96a4f');g.r(0,2,40,5,W);g.r(9,16,22,22,'#1a1014');g.r(12,33,16,3,WD);g.r(5,0,4,3,RD);g.r(30,-1,4,4,GR)});
 A('aquarium',36,30,g=>{g.r(2,3,32,16,'#39b8ff');g.r(2,3,32,2,'#c9f1ff');g.r(2,17,32,2,'#ffe0a0');g.r(5,11,2,6,GR);g.r(8,13,1,4,GD);g.r(28,10,2,7,GR);g.r(1,20,34,9,W);g.r(3,22,13,5,WL);g.r(19,22,13,5,WL)});
 A('gramophone',20,28,g=>{g.r(2,16,14,8,W);g.r(1,24,16,3,WD);g.e(9,16,6,1.6,'#222');for(let i=0;i<8;i++)g.e(12+i*.4,9-i*.5,1+i*.75,1+i*.6,i%2?'#ffd23a':'#e0a81f');g.e(15.5,5,3,2.6,'#6a4a10')});
 A('tv',26,26,g=>{g.r(1,7,24,15,WD);g.r(3,9,15,11,'#7fe0ff');g.r(4,15,13,4,GR);g.r(20,10,3,2,YL);g.r(20,14,3,2,RD);g.l(12,6,7,1,'#666');g.l(13,6,18,1,'#666');g.r(4,22,2,3,'#444');g.r(20,22,2,3,'#444')});
 A('kitchen',52,34,g=>{g.r(1,10,50,23,CR);g.r(1,9,50,4,'#8a7a6a');for(let i=0;i<4;i++){g.r(3+i*12,15,10,15,'#e8d5c0');g.r(11+i*12,20,1,4,W)}g.r(5,8,10,2,'#444');g.r(6,4,7,4,RD);g.r(20,9,12,3,BL);g.r(25,3,2,6,GY);g.r(27,3,3,2,GY);g.r(38,3,6,6,YL);g.r(40,1,2,2,GR)});
 A('fridge',20,38,g=>{g.r(1,1,18,35,'#dff0f5');g.r(1,13,18,1,GK);g.r(4,5,1,6,GK);g.r(4,16,1,9,GK);g.r(10,5,3,3,RD);g.r(11,17,4,3,YL);g.r(8,22,3,3,PK)});
 A('bathtub',38,24,g=>{g.r(2,8,34,10,'#fff');g.r(4,18,30,3,'#dfe8f5');g.r(4,6,30,4,'#8fd8ff');for(const x of[6,11,15,22,27])g.e(x+1,6,3,2.4,'#fff');g.r(32,1,2,6,YL);g.r(29,1,4,2,YL);g.r(17,3,4,3,YL);g.r(20,4,2,1,OR);g.r(5,21,3,2,YL);g.r(30,21,3,2,YL)});
 A('piano',40,32,g=>{g.r(1,2,38,20,'#2f2430');g.r(3,4,34,6,'#4a3a4a');g.r(1,17,38,5,'#fff');for(let i=0;i<12;i++)g.r(3+i*3,17,2,3,OUT);g.r(3,22,3,9,'#2f2430');g.r(34,22,3,9,'#2f2430');g.r(15,1,9,7,CR);g.r(17,3,5,1,OUT);g.r(17,5,5,1,OUT)});
 A('arcade',22,38,g=>{g.r(1,2,20,35,'#7a3fd0');g.r(3,3,16,5,YL);g.r(5,4,12,3,RD);g.r(3,10,16,11,'#101828');g.r(6,17,3,2,GR);g.r(12,12,3,3,PK);g.r(9,14,1,1,'#fff');g.r(2,22,18,5,'#5a2fa0');g.r(5,21,1,3,RD);g.r(12,23,2,2,YL);g.r(16,23,2,2,BL);g.r(6,30,10,5,'#5a2fa0')});
 A('teddy',16,18,g=>{g.e(8,12,6,5,'#c98a4f');g.e(8,5.5,5,4.4,'#c98a4f');g.e(3.5,2.5,2,2,'#c98a4f');g.e(12.5,2.5,2,2,'#c98a4f');g.e(8,13,3,3,'#ffdca8');g.r(5,5,1,1,OUT);g.r(10,5,1,1,OUT);g.r(7,6,2,2,OUT);g.r(6,9,4,1,RD)});
 A('potted palm',22,34,g=>{g.r(6,25,10,8,'#c96a3a');g.r(5,25,12,2,'#e08a50');g.r(10,12,2,13,TR);for(const[x,y]of[[1,10],[4,3],[11,0],[18,3],[21,10]]){g.l(11,12,x,y,GD);g.l(11,11,x,y-1,GR);g.l(11,13,x,y+1,GD)}});
 A('clock',16,40,g=>{g.r(2,2,12,36,W);g.r(3,0,10,3,WD);g.e(8,9,5,5,CR);g.r(8,6,1,4,OUT);g.r(8,9,3,1,OUT);g.r(5,17,6,16,WD);g.r(8,18,1,9,YL);g.e(8.5,28,2.4,2.4,YL);g.r(1,37,14,2,WD)});
 A('painting: sea',28,20,g=>{g.r(1,1,26,18,'#ffd23a');g.r(3,3,22,14,'#ff9d81');g.e(14,11,4,4,YL);g.r(3,11,22,6,'#2a6fd8');g.r(11,12,6,1,YL);g.r(12,14,4,1,YL)});
 A('painting: cow',22,20,g=>{g.r(1,1,20,18,W);g.r(3,3,16,14,'#8fd8ff');g.r(3,12,16,5,GR);g.r(6,7,9,6,'#fff');g.r(7,8,3,2,OUT);g.r(14,6,4,4,'#fff');g.r(17,8,2,2,PK)});
 A('heart frame',18,16,g=>{g.e(5.5,5.5,4.4,4.4,RD);g.e(12.5,5.5,4.4,4.4,RD);for(let i=0;i<8;i++)g.r(1.5+i,7+i,15-i*2,1,RD);g.r(4,3,2,2,'#ffb0c0')});
 A('window',26,24,g=>{g.r(1,1,24,20,WL);g.r(3,3,9,16,'#8fd8ff');g.r(14,3,9,16,'#8fd8ff');g.r(3,10,20,1,WL);g.r(0,21,26,2,W)});
 A('garland',50,14,g=>{for(let i=0;i<46;i++){const y=2+Math.sin(i/46*3.14)*6;g.r(2+i,y,1,3,i%2?GD:GR);if(i%7==3)g.r(1+i,y+2,3,3,[RD,YL,BL,PK][(i/7|0)%4])}});
 A('star jar',12,16,g=>{g.r(2,4,8,11,'#c9f1ff');g.r(3,1,6,3,W);for(const[x,y]of[[4,7],[7,9],[4,12],[7,13]])g.r(x,y,1,1,'#ffd23a')});
 A('disco ball',14,22,g=>{g.r(6,0,1,8,'#444');g.e(7,14,6,6,GY);for(let j=0;j<5;j++)for(let i=0;i<5;i++)if((i+j)%2)g.r(3+i*2,10+j*2,1,1,'#fff')});
 // boat, blanket for beach etc.
 A('boat',46,20,g=>{for(let i=0;i<9;i++)g.r(2+i,9+i,42-i*2,1,i==2?CR:i%3?W:WD);g.r(8,9,30,3,WD);g.r(12,8,4,3,WL);g.r(28,8,4,3,WL)});
 A('blanket',44,18,g=>{for(let j=0;j<8;j++)for(let i=0;i<21;i++)g.r(1+i*2,1+j*2,2,2,j%3==0?'#fff':((i>>1)%2?'#7ec8e3':'#5fb0d8'))});
 A('umbrella',42,44,g=>{g.r(20,10,2,33,CR);for(let i=0;i<14;i++){const w=4+Math.sqrt(i/13)*16;for(let k=-w;k<w;k++)g.r(21+k,2+i,1,1,((k+w)/(w*2)*6|0)%2?RD:CR)}});
 A('palm',50,64,g=>{for(let i=0;i<44;i++)g.r(22+Math.sin(i/28)*6,62-i,5,1,i%5==0?'#7a4a2e':'#a5693f');const px=28,py=18;for(const[x,y]of[[4,20],[8,8],[18,2],[34,1],[45,8],[48,22]]){for(let k=0;k<4;k++)g.l(px,py+k-1,x+(k%2),y+k,k<2?GR:GD)}g.e(27,20,2.4,2.4,'#6a3a20');g.e(32,21,2.4,2.4,'#6a3a20')});
 A('beach lighthouse',48,112,g=>{const band=(y0,y1,l,m,d)=>{for(let y=y0;y<y1;y++){const w=8.5+(y-32)*.085,a=24-w;g.r(a,y,w*2,1,m);g.r(a,y,w*.55,1,l);g.r(24+w*.35,y,w*.65,1,d)}};for(let i=0;i<5;i++)i%2?band(34+i*14,48+i*14,'#fff','#f3e9e2','#cfc4c8'):band(34+i*14,48+i*14,'#ff5a68','#e0203f','#a81038');band(104,108,'#b9b2c0','#96909f','#6f6a7a');g.r(20,92,8,14,'#5a3422');g.r(21,93,6,13,'#8f4a2b');g.r(25,99,1,1,YL);g.r(20,91,8,1,'#fff');for(const y of[54,78]){g.r(22,y,4,6,'#2f3a5a');g.r(22,y,1,6,'#8fd8ff')}g.r(12,30,24,4,'#3f3a4a');g.r(12,30,24,1,'#6f6a7a');for(let x=12;x<36;x+=4)g.r(x,25,1,5,'#3f3a4a');g.r(12,25,24,1,'#3f3a4a');g.r(17,15,14,15,'#ffe98a');g.r(19,16,3,13,'#fffbe0');for(const x of[17,23,30])g.r(x,15,1,15,'#3f3a4a');for(let i=0;i<9;i++)g.r(23-i*.95,6+i,2+i*1.9,1,i<2?'#ff5a68':'#e0203f');g.r(23,1,2,6,'#3f3a4a');g.r(22,1,4,2,'#ffd23a')});
 const stone=(w,h,s)=>mk(w,h,g=>{const q=rng(s),cx=w/2,cy=h*.58;g.e(cx,cy,w/2-1.5,h*.4,'#6d6880');g.e(cx-1,cy-1.5,w/2-3,h*.32,'#8f8aa2');g.e(cx-w*.12,cy-h*.16,w*.24,h*.15,'#b7b2c6');g.r(cx-w*.2,cy-h*.24,w*.16,1,'#dcd8e6');for(let i=0;i<4;i++)g.r(cx+q()*w*.5-w*.2,cy+q()*h*.24,2,1,'#565169');g.r(cx+w*.1,cy,1,h*.2,'#565169');for(let i=0;i<5;i++)g.r(cx-w*.35+q()*w*.6,cy+h*.27,3,1,'#4f7a5a')},'#2b2636');
 ART.rocks=mk(124,50,g=>{g.r(20,16,90,20,'#3d374c');g.r(12,22,104,12,'#3d374c');for(let i=0;i<40;i++)g.r(14+i*17%98,18+i*7%16,3,1,'#4c465e');for(const[x,y,w,h,s]of[[10,4,34,22,1],[34,0,40,26,2],[66,3,36,24,3],[90,8,30,20,4]])g.x.drawImage(stone(w,h,s),x,y)},0);ART.rocks2=mk(124,50,g=>{for(const[x,y,w,h,s]of[[0,17,32,22,5],[26,16,40,26,6],[58,18,36,24,7],[86,20,34,22,8],[14,32,18,13,9],[74,35,20,13,10]])g.x.drawImage(stone(w,h,s),x,y)},0);
 A('pier',58,64,g=>{for(const x of[4,49])for(const y of[2,22,42]){g.r(x,y,5,20,'#5a3422');g.r(x,y,2,20,'#7a4a30')}for(let i=0;i<9;i++){const y=4+i*6;g.r(6,y,46,5,i%2?'#c08050':'#b57444');g.r(6,y,46,1,'#d9a070');g.r(6,y+5,46,1,'#7a4a2e');g.r(9,y+2,1,1,'#5a3422');g.r(48,y+2,1,1,'#5a3422');g.r(14+i*7%26,y+3,9,1,'#a5663a')}for(const x of[4,49])for(const y of[0,20,40]){g.r(x,y,5,7,'#8f5a38');g.r(x,y,5,2,'#e8d5a0')}});
 A('oldlighthouse',34,84,g=>{for(let i=0;i<58;i++){const w=8+i*.1;g.r(17-w,24+i,w*2,1,(i/10|0)%2?RD:CR)}g.r(6,21,22,4,'#444');g.r(10,10,14,11,YL);g.r(16,10,2,11,'#444');for(let i=0;i<7;i++)g.r(15-i,3+i,4+i*2,1,RD);g.r(16,0,2,4,RD);g.r(14,68,6,14,WD)});
 A('mailbox',14,22,g=>{g.r(6,10,3,11,W);g.r(1,2,12,9,'#3a7dc0');g.r(2,1,10,2,'#5fa0e0');g.r(12,0,1,5,RD);g.r(3,5,5,1,CR)});
 A('signpost',30,30,g=>{g.r(13,3,4,26,W);g.r(3,4,22,7,WL);g.r(25,6,3,3,WL);g.r(6,14,21,7,WL);g.r(3,16,3,3,WL);for(let i=0;i<5;i++){g.r(6+i*3,7,2,1,WD);g.r(9+i*3,17,2,1,WD)}});
 A('starstone',13,11,g=>{g.e(6.5,6.5,5,4,'#6a5a80');g.r(5,3,3,5,'#8fffe0');g.r(3,5,7,2,'#8fffe0')});
 A('bottle',10,14,g=>{g.r(3,5,5,8,'#7fd8b0');g.r(4,1,3,4,'#7fd8b0');g.r(4,0,3,2,W);g.r(4,7,3,5,CR)});
 A('boot',12,11,g=>{g.r(2,1,5,8,'#6a4a2a');g.r(2,6,9,4,'#6a4a2a');g.r(2,9,9,1,'#3a2a1a')});
 A('ufo',44,24,g=>{g.e(22,8,9,7,'#9ff8e0');g.r(19,5,2,3,OUT);g.r(24,5,2,3,OUT);g.e(22,14,21,6,GY);g.e(22,15.5,17,3.6,GK);for(let i=0;i<5;i++)g.e(8+i*7,15,1.8,1.8,[YL,PK,YL,PK,YL][i])});
 A('snowflake',9,9,g=>{g.r(4,0,1,9,'#fff');g.r(0,4,9,1,'#fff');g.l(1,1,7,7,'#fff');g.l(7,1,1,7,'#fff')},0);
 [['shell','#ffb0a0'],['blue shell','#8fd0ff'],['golden shell','#ffd23a']].forEach(([n,c])=>A(n,11,10,g=>{g.e(5.5,5,4.4,4,c);for(const x of[3,5,7])g.r(x,2,1,6,shade(c,-.2));g.r(4,8,3,1,shade(c,-.2))}));
 A('starfish',12,11,g=>{g.r(5,0,2,4,OR);g.r(1,3,10,3,OR);g.r(3,6,6,2,OR);g.r(2,7,2,3,OR);g.r(8,7,2,3,OR);g.r(5,4,1,1,YL)});
 A('pearl',9,9,g=>{g.e(4.5,4.5,3.4,3.4,'#fff');g.r(3,3,2,1,'#ffd8e8');g.r(5,6,2,1,'#c9d8f0')});
 A('i_hand',16,18,g=>{g.r(5,1,3,9,'#ffd9b8');g.r(3,8,11,7,'#ffd9b8');g.r(8,6,3,4,'#ffd9b8');g.r(11,7,3,4,'#ffd9b8');g.r(1,8,3,4,'#ffd9b8');g.r(4,15,8,2,RD)});A('i_bag',18,19,g=>{g.e(9,12,7.4,6,'#c97a4a');g.r(5,4,8,4,'#c97a4a');g.r(4,3,10,2,'#a05a30');g.r(5,7,8,1,YL);g.r(7,11,4,4,'#ffe0a8')});A('i_move',20,20,g=>{g.r(6,1,8,7,'#c02048');g.r(4,5,3,6,'#a0183a');g.r(13,5,3,6,'#a0183a');g.r(7,7,6,4,'#e0476a');g.r(5,11,2,1,WD);g.r(13,11,2,1,WD);g.r(5,15,10,2,BL);for(let i=0;i<4;i++){g.r(2+i,16-i,1,1+i*2-(i?1:0),BL);g.r(17-i,16-i,1,1+i*2-(i?1:0),BL)}});A('i_map',20,18,g=>{g.r(1,3,6,13,'#ffe9b8');g.r(7,2,6,13,'#f2cf8e');g.r(13,3,6,13,'#ffe9b8');g.r(2,10,4,4,'#7fd08a');g.r(14,5,4,3,'#7fd08a');g.r(8,11,4,2,'#7fc8f0');for(const[x,y]of[[3,8],[5,7],[7,8],[9,9]])g.r(x,y,1,1,'#b5533c');g.e(13.5,5.5,3,3,RD);g.r(12,8,3,1,RD);g.r(13,9,1,2,RD);g.r(13,5,1,1,'#fff')});A('i_book',18,19,g=>{g.r(2,1,13,16,'#7a2f8a');g.r(2,1,3,16,'#5a1f6a');g.r(4,15,11,2,'#fff6e0');g.r(6,4,7,5,'#ffd23a');g.r(7,5,5,3,'#fff6e0');g.r(8,6,1,1,'#7a2f8a');g.r(10,6,1,1,'#7a2f8a');g.r(11,1,2,1,RD);g.r(12,16,2,2,RD)});A('i_mail',18,14,g=>{g.r(1,1,16,12,'#fff');for(let i=0;i<8;i++){g.r(1+i,1+i*.8,1,2,'#c98a5a');g.r(16-i,1+i*.8,1,2,'#c98a5a')}g.r(7,6,4,4,RD);g.r(8,7,1,1,'#ffb0c0')});A('t_sun',17,17,g=>{for(const[x,y,w,h]of[[8,1,1,2],[8,14,1,2],[1,8,2,1],[14,8,2,1],[3,3,1,1],[4,4,1,1],[13,3,1,1],[12,4,1,1],[3,13,1,1],[4,12,1,1],[13,13,1,1],[12,12,1,1]])g.r(x,y,w,h,OR);g.e(8.5,8.5,4,4,YL);g.r(6,6,2,1,'#fffbc0')},0);A('t_low',17,17,g=>{for(const[x,y,w,h]of[[8,3,1,2],[2,8,1,1],[14,8,1,1],[4,5,1,1],[12,5,1,1]])g.r(x,y,w,h,OR);g.e(8.5,11,4.6,4.6,'#ff8a4a');g.clr(0,12,17,5);g.r(2,12,13,1,'#c0305a');g.r(4,14,9,1,'#c0305a')},0);A('t_moon',17,17,g=>{g.e(8.5,8.5,6,6,'#5a69b4');g.e(11,7,5,5,'#fff');const x=g.x;x.globalCompositeOperation='destination-out';g.e(11.5,6.6,4.8,4.8,'#000');x.globalCompositeOperation='source-over';g.r(12,3,1,1,OR);g.r(14,7,1,1,OR);g.r(11,7,1,1,OR)},0);A('i_shop',20,18,g=>{for(let i=0;i<6;i++){g.r(1+i*3,2,3,6,i%2?CR:RD);g.r(1+i*3,8,3,1+(i%2),i%2?CR:RD)}g.r(2,10,16,7,WL);g.r(4,11,5,4,'#8fd8ff');g.r(11,11,4,6,WD);g.r(1,1,18,2,'#a0183a')});A('i_farm',20,18,g=>{g.r(2,12,16,5,W);g.r(4,13,3,1,WD);g.r(10,14,4,1,WD);g.r(9,5,2,8,GD);g.e(6,5,4,2.6,GR);g.e(14,4,4,2.6,'#4fd06a')});A('i_home',20,19,g=>{g.r(4,9,12,9,'#ffccaa');for(let i=0;i<8;i++)g.r(9-i,2+i,2+i*2,1,'#ee1048');g.r(8,12,4,6,WD);g.r(13,3,2,4,GK);g.r(5,11,2,2,'#8fd8ff');g.r(13,11,2,2,'#8fd8ff')});A('i_beach',20,18,g=>{g.r(1,1,18,8,'#9fe0ff');g.e(14,5,3,3,YL);g.r(1,8,18,4,BL);g.r(3,9,3,1,'#fff');g.r(9,10,4,1,'#fff');g.r(1,12,18,5,'#ffe0ae');g.r(5,6,1,8,TR);g.r(2,5,7,1,GD);g.r(3,4,2,1,GR);g.r(6,4,2,1,GR);g.r(4,15,2,1,PK)});A('letter',14,11,g=>{g.r(1,1,12,9,'#fff');for(let i=0;i<6;i++){g.r(1+i,1+i*.8,1,1,'#8a5a3a');g.r(12-i,1+i*.8,1,1,'#8a5a3a')}g.r(6,5,2,3,RD)});
 for(const f of FISH)ART[f.n]=f.art?ART[f.art]:mk(f.w||18,f.h||12,g=>{const w=f.w||18,h=f.h||12,cy=h/2;if(f.sh=='jelly'){g.e(w/2,4.5,5,4,f.c);for(let i=0;i<4;i++)g.r(w/2-4+i*2.4,8,1,3+i%2*2,f.d);return}if(f.sh=='octo'){g.e(w/2,5,5,4.4,f.c);for(let i=0;i<4;i++)g.r(w/2-5+i*3,8,2,3+i%2,f.c);g.r(w/2-2,5,1,2,OUT);g.r(w/2+2,5,1,2,OUT);return}
  const ry=f.sh=='long'?h*.24:f.sh=='round'?h*.42:h*.33;g.e(w*.56,cy,w*.36,ry,f.c);g.e(w*.56,cy+ry*.4,w*.28,ry*.5,f.d);for(let i=0;i<4;i++)g.r(1+i*.8,cy-3+i*.8,1.6,6-i*1.6,f.c);g.r(w*.5,cy-ry-1,4,2,f.d);g.r(w*.78,cy-1,1,1,OUT);if(f.st)for(let i=0;i<3;i++)g.r(w*.4+i*3,cy-ry+1,1,ry*2-2,f.st)});
}
const FISH=[
 {n:'minnow',p:'pr',v:6,ch:10,c:'#c2d8e0',d:'#8fb0c0'},{n:'perch',p:'p',v:10,ch:9,c:'#7fb04f',d:'#ffa300',st:'#2f5a2f'},{n:'crucian',p:'p',v:12,ch:8,c:'#e0b050',d:'#c98a30',sh:'round'},
 {n:'goldfish',p:'p',v:30,ch:3,c:'#ff8a1f',d:'#ffd23a',s:[0,1]},{n:'pike',p:'p',v:35,ch:3,c:'#6a8a4a',d:'#c8d8a0',sh:'long',w:26,s:[2,3]},{n:'moon carp',p:'p',v:70,ch:2,c:'#dfe4ff',d:'#a0b0ff',night:1,sh:'round'},
 {n:'old catfish',p:'p',v:200,ch:.5,c:'#5a4a5a',d:'#b0a0a0',w:30,h:14,sh:'long'},{n:'sardine',p:'b',v:8,ch:10,c:'#9fc0e0',d:'#e8f4ff'},{n:'mackerel',p:'b',v:14,ch:8,c:'#3a8ac0',d:'#e8f4ff',st:'#1d4a80'},
 {n:'flounder',p:'b',v:22,ch:5,c:'#c9a070',d:'#e8d0a0',sh:'round'},{n:'clownfish',p:'b',v:40,ch:3,c:'#ff7a1f',d:'#ffb060',st:'#fff',s:[0,1]},{n:'jellyfish',p:'b',v:35,ch:3,c:'#ffb0f0',d:'#d070d0',sh:'jelly',night:1,w:14,h:14},
 {n:'octopus',p:'b',v:60,ch:2,c:'#ff5f7a',d:'#ff5f7a',sh:'octo',w:16,h:14},{n:'tuna',p:'b',v:80,ch:2,c:'#2a4a80',d:'#c2d0e0',w:26,h:16},{n:'ice fish',p:'pb',v:55,ch:3,c:'#c9f1ff',d:'#fff',s:[3]},
 {n:'rainbow fish',p:'pb',v:120,ch:3,c:'#ff77a8',d:'#ffec27',st:'#29adff',rain:1},{n:'star ray',p:'b',v:250,ch:.6,c:'#4a3a90',d:'#ffec27',w:24,h:16,sh:'round',night:1},
 {n:'crystal trout',p:'p',v:170,ch:1.1,c:'#9fe8ff',d:'#fff',need:3,sp:3.7,wd:.09},{n:'lantern fish',p:'b',v:190,ch:1.1,c:'#3a2f6a',d:'#ffd23a',night:1,need:3,sp:3.8,wd:.09,w:26,h:20},{n:'emperor koi',p:'p',v:340,ch:.6,c:'#fff',d:'#ff4a2a',need:4,sp:4,wd:.088,w:34,h:20},{n:'swordfish',p:'b',v:380,ch:.6,c:'#3a6ac0',d:'#dff0ff',need:4,sp:4.2,wd:.086,w:46,h:20},{n:'dragon fish',p:'pb',v:1000,ch:.4,c:'#e02a4a',d:'#ffd23a',need:5,sp:4.3,wd:.092,w:50,h:28},
 {n:'old boot',art:'boot',p:'pb',v:1,ch:2,junk:1},{n:'message bottle',art:'bottle',p:'b',v:15,ch:3,junk:1}];
