'use strict';
// ---------- hair, clothes and hats from the town. They are added to the ends of the old lists ----------
const N_HS=HAIRS.length,N_HC=HAIRC.length,N_HT=HATS.length,N_TP=TOPS.length,N_EX=EXT.length,N_GL=GLS.length;
HAIRS.push('pixie','pigtails','high bun','waves','afro','side shave','spikes','mullet','crown braid','long wavy');
HAIRC.push('#8fe0c4','#c0a0f0','#ffb0c4','#9ab8e8','#ff5a1f','#203a78','#c8e850','#ff6a8a','#ff8a4a','#4ab8e0');
// colours that change from the roots to the ends
const HGR={18:['#ff5a7a','#ffb04a','#ffe86a','#6ae08a','#5ab8ff','#b07aff'],19:['#ffd23a','#ff8a3a','#ff4a7a','#8a3ac8'],20:['#eafcff','#8ae0f0','#3a9ae0','#2a4ac0']};
HATS.push('baker hat','top hat','fishing hat','detective hat','cat headphones','sun hat','big bow','bucket hat','party hat','flower pot','feather hat');
TOPS.push('cardigan','patchwork sweater','leather jacket','sailor suit','kimono','sparkle dress','tracksuit','velvet coat');
EXT.push('parrot friend','bow tie','pearl necklace','fairy wings','tote bag');GLS.push('star glasses','cat eye glasses','3d glasses');
for(const[k,A]of[['ht',HATS],['tp',TOPS],['ex',EXT],['gl',GLS]])while(LOOKP[k].length<A.length)LOOKP[k].push(-1);
const W_I=(k,n)=>[k,({ht:HATS,tp:TOPS,ex:EXT,gl:GLS,hs:HAIRS})[k].indexOf(n)];
function wdUp(){const w=S.wd;if(!w)return;if(!w.hs)w.hs=[...Array(N_HS).keys()];if(!w.hc)w.hc=[...Array(N_HC).keys()]}
function hairG(L,c){const G=HGR[L.hc];if(!G)return c;const base=HAIRC[L.hc],K=[base,shade(base,-.28),shade(base,.22)].map(tHex_),g=c.getContext('2d',{willReadFrequently:true}),im=g.getImageData(0,0,c.width,c.height),D=im.data,Y=[],H=G.map(tHex_);let y0=99,y1=0;for(let i=0;i<D.length;i+=4){const k=K.findIndex(q=>Math.abs(q[0]-D[i])+Math.abs(q[1]-D[i+1])+Math.abs(q[2]-D[i+2])<5&&D[i+3]>200);if(k>=0){const y=(i/4/c.width)|0;Y.push([i,k,y]);y0=Math.min(y0,y);y1=Math.max(y1,y)}}for(const[i,k,y]of Y){const u=(y-y0)/Math.max(1,y1-y0)*(H.length-1),a=Math.min(H.length-1,Math.round(u)),m=k==1?.74:k==2?1.16:1;for(let j=0;j<3;j++)D[i+j]=Math.min(255,H[a][j]*m)}g.putImageData(im,0,0);return c}
const tHex_=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
function lookHair(o){const{r,e,dir,hx,hy,hc,hd,hl,hs}=o;
 if(hs=='pixie'){if(dir==0){r(hx,hy+3,7,1,hc);r(hx,hy+4,4,1,hc);r(hx+11,hy+3,1,4,hc);r(hx+3,hy-1,5,1,hl)}else if(dir==2){r(hx+6,hy+3,6,1,hc);r(hx+9,hy+4,3,1,hc);r(hx,hy+8,3,1,hd)}else r(hx+1,hy+9,10,1,hd)}
 if(hs=='pigtails'){if(dir==2){e(hx+1,hy+5,3,3,hc);r(hx-2,hy+6,4,9,hc);r(hx-2,hy+14,4,1,hd);r(hx-1,hy+5,3,1,'#ff5a8a')}else for(const s of[0,1]){const x=s?hx+12:hx-4;r(x,hy+4,4,11,hc);r(x+(s?0:1),hy+15,3,1,hd);r(x+(s?-1:2),hy+3,3,2,'#ff5a8a');r(x+1,hy+6,1,6,hl)}}
 if(hs=='high bun'){e(hx+(dir==2?4:6),hy-4,4,3.4,hc);r(hx+(dir==2?2:4),hy-6,3,1,hl);r(hx+(dir==2?1:3),hy-2,6,1,'#ffd23a')}
 if(hs=='waves'||hs=='long wavy'){const n=hs=='waves'?10:17;if(dir==1){for(let i=0;i<n;i++){const w=i%4<2?1:0;r(hx-1-w,hy+3+i,14+w*2,1,hc);if(i%4==3){r(hx,hy+3+i,3,1,hd);r(hx+6,hy+3+i,4,1,hd)}}for(let i=0;i<n;i+=4)r(hx+3,hy+4+i,1,3,hl)}else if(dir==2){for(let i=0;i<n;i++)r(hx-1-(i%4<2?1:0),hy+3+i,6,1,i%4==3?hd:hc);r(hx+8,hy+2,4,2,hc)}else{for(let i=0;i<n;i++)for(const s of[0,1]){const w=i%4<2?1:0;r(s?hx+11:hx-2-w+1,hy+2+i,2+w,1,i%4==3?hd:hc)}r(hx,hy+2,5,2,hc);r(hx+8,hy+2,4,1,hc);r(hx,hy+4,2,2,hc)}}
 if(hs=='afro'){const fx=dir==0?hx+1:hx+4,fw=dir==1?0:dir==2?9:10,C=[[6,2,11,9],[-3,0,3,3],[2,-5,3,3],[9,-5,3,3],[15,0,3,3],[14,6,3,3],[-2,6,3,3]];for(let y=-9;y<13;y++)for(let x=-7;x<20;x++){if(!C.some(q=>((x+.5-q[0])/q[2])**2+((y+.5-q[1])/q[3])**2<=1))continue;const X=hx+x;if(y>2&&X>=fx&&X<fx+fw)continue;r(X,hy+y,1,1,(x*5+y*7)%11==0?hl:(x*3+y*5)%13==0?hd:hc)}}
 if(hs=='side shave'){if(dir==0){r(hx,hy+1,3,7,shade(o.sk,-.22));r(hx+3,hy+2,9,2,hc);r(hx+7,hy+4,5,3,hc);r(hx+10,hy+4,3,11,hc);r(hx+11,hy+5,1,9,hl)}else if(dir==1){r(hx,hy+1,8,14,hc);r(hx+9,hy+2,3,8,shade(o.sk,-.22));r(hx,hy+15,7,1,hd)}else{r(hx-1,hy+2,7,13,hc);r(hx,hy+14,5,1,hd);r(hx+6,hy+2,6,2,hc);r(hx+1,hy+5,1,8,hl)}}
 if(hs=='spikes'){for(let i=0;i<5;i++){const x=hx+i*2.6|0;r(x,hy-4-(i%2)*2,2,4+(i%2)*2,hc);r(x,hy-5-(i%2)*2,1,1,hl)}if(dir==0){r(hx+1,hy+3,2,2,hc);r(hx+5,hy+3,2,1,hc);r(hx+9,hy+3,2,2,hc)}}
 if(hs=='mullet'){if(dir==1){r(hx,hy+8,12,8,hc);r(hx+1,hy+15,10,2,hd)}else if(dir==2){r(hx-2,hy+7,6,9,hc);r(hx-3,hy+15,5,2,hd);r(hx+7,hy+2,5,2,hc)}else{r(hx-1,hy+7,2,9,hc);r(hx+11,hy+7,2,9,hc);r(hx+1,hy+3,10,1,hc)}}
 if(hs=='crown braid'){for(let i=0;i<6;i++){r(hx+i*2,hy+(dir==1?-1:0)+(i%2),2,2,i%2?hd:hl)}r(hx-1,hy+1,1,3,hd);r(hx+12,hy+1,1,3,hd);for(const[a,c]of[[1,'#ff8ab0'],[5,'#fff'],[9,'#ffd23a']])r(hx+a,hy-1,2,1,c)}}
function lookTop(o){const{r,dir,b,bx,bw,tc,td,tl,bc,sk,top,pose}=o;
 if(top=='cardigan'){if(dir==0){r(11,19+b,3,7,'#fff6e8');r(10,19+b,1,7,tl);r(14,19+b,1,7,tl);for(let i=0;i<3;i++)r(14,20+b+i*2,1,1,'#7a4a1a')}else if(dir==2)r(bx+5,19+b,2,6,'#fff6e8');r(bx,25+b,bw,1,tl)}
 if(top=='patchwork sweater'){const Q=['#e0485a','#ffd23a','#3a9ab8','#6ab85a','#a05ac0'];for(let j=0;j<7;j++)for(let i=0;i<bw;i++)r(bx+i,19+b+j,1,1,Q[((i/3|0)+(j/3|0)*2)%5]);r(bx,25+b,bw,1,'#ffd23a')}
 if(top=='leather jacket'){r(bx,19+b,bw,7,'#2a2430');r(bx,25+b,bw,1,'#15111a');if(dir==0){r(11,19+b,3,7,tc);r(10,19+b,1,7,'#c8d0dc');r(9,19+b,2,2,'#4a4454');r(14,19+b,2,2,'#4a4454')}else if(dir==1){r(10,21+b,5,3,'#e0304c');r(11,22+b,3,1,'#fff')}else r(bx+5,19+b,1,7,'#c8d0dc')}
 if(top=='sailor suit'){r(bx,19+b,bw,7,'#fff');r(bx,19+b,bw,2,'#2a4a9a');if(dir==0){r(11,21+b,3,2,'#e0304c');r(12,23+b,1,2,'#e0304c')}if(dir==1)r(bx,19+b,bw,4,'#2a4a9a');r(bx,25+b,bw,1,'#2a4a9a');if(dir==1)r(bx+1,22+b,bw-2,1,'#fff')}
 if(top=='kimono'){r(bx,19+b,bw,10,tc);for(const[i,j]of[[1,20],[5,22],[2,27],[6,27]])if(i<bw)r(bx+i,j+b,1,1,'#ffd0e0');r(bx,23+b,bw,2,'#ffd23a');if(dir==0){r(11,19+b,1,3,'#fff');r(12,20+b,1,3,'#fff');r(13,19+b,1,2,'#fff')}if(dir==1)r(10,22+b,5,4,'#e0a020');if(pose!='lie'){r(bx-1,26+b,bw+2,3,tc);r(bx-1,28+b,bw+2,1,td)}}
 if(top=='sparkle dress'){r(bx,19+b,bw,6,tc);if(pose!='lie')for(let i=0;i<5;i++)r(bx-1-(i>>1),25+b+i,bw+2+(i>>1)*2,1,i%2?td:tc);for(const[i,j]of[[1,20],[4,21],[6,23],[2,24],[0,26],[5,27],[3,28]])r(bx+i,j+b,1,1,'#fff');if(dir!=1)r(bx+1,19+b,bw-2,1,sk)}
 if(top=='tracksuit'){r(bx,19+b,bw,7,tc);r(bx,19+b,1,7,'#fff');r(bx+bw-1,19+b,1,7,'#fff');if(dir==0){r(12,19+b,1,6,'#fff');r(9,21+b,2,1,'#ffd23a')}r(bx,25+b,bw,1,'#fff')}
 if(top=='velvet coat'){r(bx,19+b,bw,8,'#7a1c3a');if(pose!='lie')r(bx-1,26+b,bw+2,3,'#7a1c3a');r(bx,19+b,bw,1,'#f4ecdc');if(dir==0){r(12,20+b,1,8,'#4a1024');for(let i=0;i<3;i++){r(10,21+b+i*2,1,1,'#ffd23a');r(14,21+b+i*2,1,1,'#ffd23a')}}if(pose!='lie')r(bx-1,28+b,bw+2,1,'#f4ecdc')}}
function lookHat(o){const{r,e,dir,hx,hy,H,hat,tc,tl}=o;
 if(hat=='baker hat'){r(hx,H,12,3,'#fff');r(hx,H+2,12,1,'#d8d0c8');e(hx+3,H-3,4,4,'#fff');e(hx+9,H-3,4,4,'#fff');e(hx+6,H-5,4,4,'#fff');r(hx+5,H-4,1,3,'#e4dcd4')}
 if(hat=='top hat'){r(hx-2,H+1,16,2,'#2a2438');r(hx+1,H-8,10,9,'#2a2438');r(hx+1,H-2,10,2,'#e0304c');r(hx+2,H-8,1,8,'#5a5470')}
 if(hat=='fishing hat'){r(hx-2,H+2,16,2,'#6a7a4a');r(hx+1,H-3,10,5,'#7a8a5a');r(hx+1,H,10,1,'#4a5a30');r(hx+9,H-1,2,2,'#ff5a4a');r(hx+3,H-1,1,2,'#ffd23a')}
 if(hat=='detective hat'){r(hx-2,H+1,16,2,'#7a5a3a');r(hx,H-3,12,4,'#96744e');r(hx+3,H-4,6,1,'#96744e');for(let i=0;i<4;i++)r(hx+1+i*3,H-3,1,4,'#7a5a3a');r(hx+5,H-5,2,1,'#5a4028')}
 if(hat=='cat headphones'){r(hx,H-1,12,2,'#ff5aa0');for(const q of[1,8]){r(hx+q,H-4,3,3,'#ff5aa0');r(hx+q+1,H-5,1,1,'#ff5aa0');r(hx+q+1,H-3,1,2,'#ffc0dc')}if(dir==2)r(hx+4,hy+4,4,5,'#ff5aa0'),r(hx+5,hy+5,2,3,'#8affff');else{r(hx-2,hy+4,3,5,'#ff5aa0');r(hx+11,hy+4,3,5,'#ff5aa0')}}
 if(hat=='sun hat'){r(hx-5,H+2,22,2,'#f4e4b8');r(hx-3,H+1,18,1,'#fff4d0');r(hx+1,H-3,10,5,'#f4e4b8');r(hx+1,H,10,2,'#ff8ab0');e(hx+2,H+1,2,2,'#fff')}
 if(hat=='big bow'){const c='#e0304c';r(hx+1,H-4,4,5,c);r(hx+7,H-4,4,5,c);r(hx,H-5,2,6,c);r(hx+10,H-5,2,6,c);r(hx+5,H-2,2,3,'#ff8a98')}
 if(hat=='bucket hat'){r(hx-1,H+1,14,3,tc);r(hx+1,H-2,10,3,tl);r(hx-1,H+3,14,1,shade(tc,-.25))}
 if(hat=='party hat'){for(let i=0;i<9;i++)r(hx+6-(i*.55|0),H-8+i,1+(i*.55|0)*2,1,['#ff5a8a','#ffd23a','#4ab8e0'][i%3]);e(hx+6.5,H-9,1.6,1.6,'#fff')}
 if(hat=='flower pot'){r(hx+1,H-3,10,5,'#c8603a');r(hx,H-4,12,2,'#e08a5a');r(hx+5,H-9,1,5,'#3f8a4a');e(hx+5.5,H-10,2.6,2.4,'#ff8ab0');r(hx+5,H-11,1,1,'#ffd23a');r(hx+3,H-6,2,1,'#5aa85a')}
 if(hat=='feather hat'){r(hx-2,H+1,16,2,'#3a5a8a');r(hx+1,H-2,10,3,'#4a6aa0');for(let i=0;i<8;i++)r(hx+9+(i>4?1:0),H-9+i,2,1,i%2?'#ff9ab0':'#fff')}}
function lookGl(o){const{r,dir,hx,hy,gl}=o;if(dir==1)return;
 if(gl=='star glasses'){const c='#ffd23a';for(const q of dir==2?[15]:[8,14]){r(q-1,hy+5,4,2,c);r(q,hy+4,2,4,c);r(q,hy+5,1,1,'#fff')}if(dir==0)r(11,hy+5,3,1,c);else r(9,hy+5,5,1,c)}
 if(gl=='cat eye glasses'){const c='#a82a6a';for(const q of dir==2?[14]:[7,13]){r(q,hy+4,4,1,c);r(q,hy+8,4,1,c);r(q-1,hy+5,1,3,c);r(q+4,hy+5,1,3,c)}if(dir==0){r(5,hy+3,2,1,c);r(17,hy+3,2,1,c)}else r(9,hy+5,4,1,c)}
 if(gl=='3d glasses'){if(dir==0){r(6,hy+4,12,1,'#fff');r(6,hy+5,1,4,'#fff');r(17,hy+5,1,4,'#fff');r(11,hy+5,2,4,'#fff');r(7,hy+5,4,3,'#e0304c');r(13,hy+5,4,3,'#3a8ae0');r(7,hy+8,10,1,'#fff')}else{r(9,hy+4,9,1,'#fff');r(13,hy+5,4,3,'#3a8ae0');r(13,hy+8,5,1,'#fff')}}}
function lookEx(o){const{r,e,dir,b,bx,bw,ex}=o;
 if(ex=='parrot friend'){const x=dir==2?6:dir==1?4:17,y=12+b;r(x,y,4,6,'#e0304c');r(x,y+4,4,4,'#3a8ae0');r(x+1,y+7,2,4,'#ffd23a');r(x+(dir==1?0:2),y-2,3,3,'#e0304c');r(x+(dir==1?-1:5),y-1,1,2,'#2a2430');r(x+(dir==1?1:3),y-1,1,1,'#fff')}
 if(ex=='bow tie'&&dir!=1){r(bx+(bw>>1)-2,18+b,2,3,'#e0304c');r(bx+(bw>>1)+1,18+b,2,3,'#e0304c');r(bx+(bw>>1),19+b,1,1,'#a01c30')}
 if(ex=='pearl necklace'&&dir!=1)for(let i=0;i<bw-1;i+=2)r(bx+i,18+b+(i>0&&i<bw-2?1:0),1,1,'#fffaf0');
 if(ex=='fairy wings'&&dir==1){for(const s of[-1,1]){e(12+s*6,18+b,4,5,'#d8f0ff');e(12+s*5,25+b,3,4,'#ffd8f0');r(12+s*6,16+b,1,3,'#fff')}}else if(ex=='fairy wings'){if(dir==2){e(5,18+b,3,4,'#d8f0ff');e(6,25+b,2,3,'#ffd8f0')}else{r(2,15+b,4,6,'#d8f0ff');r(18,15+b,4,6,'#d8f0ff');r(3,21+b,3,4,'#ffd8f0');r(18,21+b,3,4,'#ffd8f0')}}
 if(ex=='tote bag'){const x=dir==2?7:18;r(x,22+b,5,6,'#f4e4c0');r(x,22+b,5,1,'#d8c090');r(x+1,19+b,1,3,'#d8c090');r(x+3,19+b,1,3,'#d8c090');r(x+1,24+b,3,2,'#5ab86a')}}
