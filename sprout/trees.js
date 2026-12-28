'use strict';
// ---------- the trees of the farm, made the same way as the ones in the forest ----------
function farmTrees(K){const{sheet,noise,trunk,crown,branch,snowOn,spruce,birch,oak,TR,TL,TK}=K,bark=[TR,TL,TK];
 // a round fruit tree. B0: where the clumps sit, fl: blossom colours
 const leafy=(n,w,h,sd,s,c,fl,o={})=>sheet(n,w,h,sd,G=>{const q=G.q,cx=w/2|0,foot=h-2,fork=foot-20,tw=o.tw||7,B=[];
  if(!c){trunk(G,cx,fork,foot,tw,o.bk||bark);const b=o.bk||bark;branch(G,cx-2,fork+3,-2.3-q()*.15,17,3.6,2,b);branch(G,cx+1,fork+2,-1.52-q()*.12,20,3.8,2,b);branch(G,cx+3,fork+4,-.8-q()*.12,16,3.4,2,b);const nz=noise(q);snowOn(G,(x,y)=>y<foot-7,(x,y)=>nz(x*.3+y*.05)>.33?2:0);return}
  trunk(G,cx,fork-8,foot,tw,o.bk||bark);if(!o.lean){branch(G,cx-2,fork+1,-2.4,9,2.4,0,bark);branch(G,cx+2,fork+1,-.75,9,2.4,0,bark)}
  const sx=(w-26)/34,m=fork-13,J=(k,sp,y,rx,ry,bend)=>{for(let i=0;i<k;i++){const d=i-(k-1)/2;B.push([cx+d*sp*sx+q()*4-2,y+Math.abs(d)*bend+q()*4-2,rx+q()*2.6,ry+q()*2.2])}};
  if(o.tall){J(1,0,m-26,6.5,6,0);J(2,10,m-19,7.6,6.6,2)}J(3,10,m-11,8,7,3);J(4,10.5,m-2,8.4,7,1.6);J(4,11.6,m+7,8.2,6.4,-1);crown(G,B,c,s,o.tint);
  // blossom sits in little bunches
  if(fl)for(let i=0;i<(o.fn||64);i++){const b=B[q()*B.length|0],a=q()*6.28,r=Math.sqrt(q())*.95,x=b[0]+Math.cos(a)*r*b[2]|0,y=b[1]+Math.sin(a)*r*b[3]|0;if(!G.get(x,y)||!G.get(x+1,y))continue;const k=fl[q()*fl.length|0];G.set(x,y,k);G.set(x+1,y,k);if(q()<.5)G.set(x,y-1,k);if(q()<.4)G.set(x+1,y+1,fl[fl.length-1])}
  if(o.snow){const nz=noise(q);snowOn(G,(x,y)=>y<foot-24,(x,y)=>nz(x*.28)*4.2)}});
 const FR={apple:[['#5fb858',['#ffffff','#fff0f4','#ffd6e2'],7],['#3f9c48',0,7],['#cf8430',0,7]],cherry:[['#ff9cc2',['#ffffff','#ffd2e4','#ff78ac'],21],['#2f9150',0,21],['#d23c48',0,21]],peach:[['#ffb09c',['#fff2ec','#ffd4c6','#ff8f7e'],33],['#58a548',0,33],['#e29136',0,33]],maple:[['#93c048',0,45],['#4b9f45',0,45],['#d8342e',0,45]]};
 for(const n in FR)for(let s=0;s<4;s++){const f=FR[n][s],mp=n=='maple',o={tint:n=='cherry'&&s==0?'#fff0f6':n=='peach'&&s==0?'#fff4e2':(n=='maple'||n=='cherry')&&s==2?'#ffa860':0,tall:mp,tw:mp?8:7};leafy(n+s,mp?66:62,mp?80:68,FR[n][0][2],s,f&&f[0],f&&f[1],o)}
 for(let s=0;s<4;s++){leafy('lemon'+s,60,66,57,s==2?1:s==3?1:s,['#58ac4a','#469c40','#4f9a3e','#3f8f4c'][s],s==0?['#fffdf0','#fff3c4']:0,{snow:s==3,fn:34});leafy('orange'+s,60,66,71,s==2?1:s==3?1:s,['#3a9c4c','#2a8a40','#2f8a3c','#2a7f48'][s],s==0?['#ffffff','#f4fff0']:0,{snow:s==3,fn:34});
  oak('oak'+s,76,84,s==3?33:5,s);birch('birch'+s,48,86,7,s);spruce('pine'+s,56,84,11,5,s);
  for(const[n,sd,C_]of[['raspberry',5,['#4fae58','#3f9c4e','#c8702e']],['currant',12,['#6cae4a','#4f9444','#d89a3a']],['blackberry',27,['#3f9a62','#2f8450','#a84a34']]])sheet(n+s,38,30,sd,G=>{const q=G.q,B=[[10,18,7.5,6.6],[19,13,8.6,7.6],[28,18,7.5,6.6],[14,22,8,5.6],[25,22,8,5.6]];if(s==3){for(let i=0;i<8;i++)branch(G,19+(i-3.5)*1.5,28,-1.57+(i-3.5)*.22,13+q()*4,1.9,1,['#7d5a44','#9a745a','#5c4030']);const nz=noise(q);snowOn(G,()=>1,x=>nz(x*.36)>.36?2:0);for(let x=5;x<33;x++){const h=Math.sin((x-4)/29*3.14)*4+nz(x*.3)*1.6;for(let i=0;i<h;i++)G.set(x,28-i,i<1?'#b9cce6':i<h-1.6?'#dfeaf8':'#ffffff')}return}for(let i=0;i<3;i++)trunk(G,13+i*6,22,29,2,bark,0);crown(G,B,C_[s],s);if(s==0)for(let i=0;i<16;i++){const b=B[q()*B.length|0],x=b[0]+(q()-.5)*b[2]*1.5,y=b[1]+(q()-.5)*b[3]*1.4;if(G.get(x,y)&&G.get(x+1,y+1)){G.set(x,y,'#fff');G.set(x+1,y,'#fff');G.set(x,y+1,'#ffe8f0')}}})}
 ART.sapling=ART.wleaf1y;leafy('sapling2',40,46,9,1,'#4fae4c',0,{tw:4})}
