'use strict';
// ---------- the well: one coin, one wish a day for each of you. It works until the end of the day ----------
const WSH=[['mach','Fast machines','the jam pot, loom, ovens, furnace and bees work twice as fast','jam pot'],
 ['crop','Lucky harvest','big, golden and diamond vegetables come 2.5 times more often','golden carrot'],
 ['grow','Quick beds','everything on the beds grows twice as fast','carrot'],
 ['anim','Generous animals','eggs, milk and wool are ready twice as fast','milk'],
 ['fish','Good bite','rare fish come much more often, in the pond and in the sea','perch'],
 ['mine','Rich stones','every stone in the mine gives twice as much','iron ore'],
 ['cafe','Hungry guests','guests in the cafe pay one and a half times more','dish: apple pie'],
 ['love','Two hearts','everything you do together today gives double hearts','rose bouquet'],
 ['gift','Surprise me','the well decides itself what you need. it falls out at once','crystal ball']];
const WGF=[['golden carrot',2],['starstone',1],['gold bar',2],['truffle',2],['pink quartz',2],['amethyst',2],['feather',3],['rose',3],['wood',12],['iron bar',3],['mountain thyme',3],['horseshoe',1]];
const wOn=k=>!!(S&&S.wi&&S.wi.d===S.day&&S.wi.k.includes(k)),wMine=p=>S.wi&&S.wi.d===S.day&&S.wi.p[ckP(p)];
AWARDS.push(['Be careful what you wish for','make 10 wishes at the well','wishes',10,'well']);
ACT.wishw=(p,a,o,A,no)=>{if(!WSH.some(w=>w[0]==a.w)||!o||o.k!='well')return;const W=S.wi&&S.wi.d===S.day?S.wi:(S.wi={d:S.day,k:[],p:{}}),k=ckP(p);if(W.p[k])return no('one wish a day. come back tomorrow');if(a.w!='gift'&&W.k.includes(a.w))return no('this one has already come true today');if(S.money<1)return no('the well takes one coin');money(-1);W.p[k]=a.w;bump('wishes');
 // the well decides: half of the wishes come true
 if(Math.random()<.5){W.no=W.no||{};W.no[k]=1;dG=true;snd(6,o.s);ev({e:'toast',m:plName(p)+' made a wish. '+pick(['The well said nothing','Plop. And silence','The well is thinking about something else today','The coin is gone, the wish too','Somebody down there laughed'])+'. Try again tomorrow'});ev({e:'wellw',s:o.s,x:o.x,y:o.y,no:1});return}
 let m;if(a.w=='gift'){const L=WGF.filter(g=>IT[g[0]]),g=L[R(L.length)|0];inv(g[0],g[1]);m='The well gave '+plName(p)+' '+g[1]+' '+g[0]}else{W.k.push(a.w);m=plName(p)+' made a wish: '+WSH.find(w=>w[0]==a.w)[1].toLowerCase()+' until the end of the day'}dG=true;snd(6,o.s);ev({e:'toast',m:'It came true! '+m});ev({e:'wellw',s:o.s,x:o.x,y:o.y})};
function wellEv(e){if(e.e!='wellw'||me.sc!=e.s)return;if(e.no){burst(e.s,e.x,e.y-30,['#8fb8d8','#5a7a98'],12,40);[26,22,17].forEach((n,i)=>beep(n,2,.3+i*.16,.2,4));txt(e.s,e.x,e.y-56,'...','#c8d4e8');return}burst(e.s,e.x,e.y-34,['#8fd8ff','#fff','#ffec27','#ff9ad8'],40,90);[28,33,36,40,45].forEach((n,i)=>beep(n,0,.25+i*.1,.24,6))}
function openWell(o){openP('<h2>The wishing well</h2>');pkind='well:'+o.i;const mk=carK(me),W=S.wi&&S.wi.d===S.day?S.wi:null,my=W&&W.p[mk],bad=W&&W.no&&W.no[mk],p=document.createElement('p');p.style.cssText='margin-bottom:12px;max-width:620px;font-size:17px';p.innerHTML=bad?`You asked for <b>${WSH.find(w=>w[0]==my)[1].toLowerCase()}</b>, but the well said nothing. Try again tomorrow.`:my?`It came true: <b>${WSH.find(w=>w[0]==my)[1].toLowerCase()}</b>. The next wish is tomorrow.`:'Throw in <b>$1</b> and choose. One wish a day for each of you, and it comes true <b>half of the time</b>. If it does, it works for both of you until the end of the day.';win.append(p);
 grid(WSH.map(([k,n,d,i])=>{const on=k!='gift'&&W&&W.k.includes(k),b=card(i,n+(on?' <span class="tag">today</span>':''),d,null,()=>{if(my)return toast('One wish a day. Come back tomorrow');if(on)return toast('This one has already come true today');req({k:'wishw',w:k,i:o.i});closeP()});if(my&&!on)b.style.opacity=.55;return b}))}
// the picture of the well for the award, and the hedgehog who walks around at night
function wellArt(){const A=(n,w,h,f,o)=>ART[n]=mk(w,h,f,o),Q='#6a4a34',QL='#a8805a',QD='#4a3226',F='#f4d4ac',FD='#d8a878';
 const hog=(g,f,nose)=>{for(const x of f?[6,16]:[8,14])g.r(x,13,3,3,FD);g.e(9.5,8.4,8.6,6.4,Q);for(let j=0;j<5;j++)for(let i=0;i<7;i++){const x=2+i*2.3+(j%2),y=3+j*2.2;if(((x-9.5)/8)**2+((y-8.4)/5.8)**2<1){g.r(x,y,1,2,(i+j)%3?QL:'#d8b48a');g.r(x+1,y+1,1,1,QD)}}g.e(17.4,10+nose,4.6,3.8,F);g.r(20,9+nose,3,3,F);g.r(22,9+nose,2,2,OUT);g.r(17,8+nose,2,2,OUT);g.r(17,8+nose,1,1,'#fff');g.r(16,12+nose,2,1,'#ff9ab0');g.e(14.4,6+nose,1.8,1.8,FD);g.r(8,13,9,1,FD)};
 A('hog',26,17,g=>hog(g,0,0));A('hog2',26,17,g=>hog(g,1,0));A('hog1',26,17,g=>hog(g,0,2));
 A('hogb',20,17,g=>{g.e(10,9,8.4,7.2,Q);for(let j=0;j<6;j++)for(let i=0;i<7;i++){const x=2+i*2.4+(j%2),y=2+j*2.3;if(((x-10)/7.8)**2+((y-9)/6.6)**2<1){g.r(x,y,1,2,(i+j)%3?QL:'#d8b48a');g.r(x+1,y+1,1,1,QD)}}g.e(14,12,2.6,2.2,F);g.r(15,12,2,2,OUT);g.r(13,10,1,1,OUT)});
 ART.hedgehog=ART.hog;ART.hedgehog2=ART.hog2}
