'use strict';
// ---------- one place for all the prices. Simple work pays a little, long and clever work pays well ----------
{const s=(o)=>{for(const n in o)if(IT[n])IT[n].s=o[n]},p=o=>{for(const n in o)if(IT[n])IT[n].p=o[n]},rd=v=>v<60?Math.max(5,Math.round(v/5)*5):v<1000?Math.round(v/10)*10:Math.round(v/50)*50;
 // beds: the longer it grows, the better it pays for a minute
 const C0={};CR.forEach((n,i)=>i&&(C0[n]=IT[n].s));s({carrot:5,radish:8,strawberry:14,tomato:20,corn:27,sunflower:33,cabbage:42,blueberry:55,pumpkin:82,watermelon:130,eggplant:168,'pineapple':205});
 for(const n in IT){const I=IT[n];if(I.tr||I.dia||n.startsWith('golden ')&&CR.includes(n.slice(7)))I.s=Math.round(I.s*(I.dia&&!I.tr?1.2:.6)/5)*5||5}
 // animals give less by themselves, the workshop makes it worth something
 const A={chicken:[60,45],duck:[110,85],sheep:[260,110],pig:[480,150],cow:[650,110],dog:[900],horse:[1800,150],'guinea pig':[150],goat:[800,100],cat:[300],alpaca:[1400,90],capybara:[2200],peacock:[2400,75],bunny:[260],parrot:[900,95],turtle:[400],fox:[900],hedgehog:[800,190],penguin:[1200],reindeer:[2600],camel:[2800],elephant:[6500]};for(const k in A){AN[k].p=A[k][0];IT[k+'*'].p=A[k][0];if(A[k][1]&&AN[k].t)AN[k].t=A[k][1]}
 s({egg:6,feather:12,wool:24,truffle:45,milk:30,horseshoe:15,honey:24,jam:64,cheese:140,scarf:115,cake:40,pizza:270});
 s({apple:9,cherry:11,peach:14,lemon:13,orange:13,raspberry:6,currant:5,blackberry:8,dragonfruit:75});p({'apple tree':90,'cherry tree':140,'peach tree':200,'lemon tree':240,'orange tree':240,'raspberry bush':80,'currant bush':60,'blackberry bush':110,'dragonfruit tree':1400});
 // forest, beach, water
 s({porcini:18,chanterelle:14,morel:17,'oyster mushroom':14,'wild strawberry':8,bilberry:7,lingonberry:8,cranberry:9,rosehip:8,shell:4,'blue shell':9,starfish:14,'golden shell':60,pearl:140,minnow:4,perch:7,crucian:9,sardine:6,mackerel:11,flounder:17,goldfish:28,wood:2});
 // the mine: raw stone is cheap, bars and deep finds are not
 s({plank:2,stone:2,sand:1,clay:3,coal:4,glass:6,brick:7,'copper ore':6,'iron ore':8,'gold ore':28,'copper bar':22,'iron bar':30,'gold bar':110,'pink quartz':45,amethyst:60,emerald:180,'glowing mushroom':18,amber:90,'amber with a fly':280,'dinosaur bone':110});
 // furniture and fun: small things cheaper, impressive things cost real money
 const keep=['cafe','craft','mini'];for(const n in IT){const I=IT[n];if(!I.p||I.animal||I.tree||keep.includes(I.shop)&&!I.ped)continue;I.p=rd(I.p<100?I.p*.7:I.p<200?I.p*1.3:I.p<400?I.p*2.2:I.p*3.2)}
 p({scarecrow:60,'small pet cage':140,'double bed':700});
 for(const k of['ht','gl','ex','tp'])LOOKP[k]=LOOKP[k].map(v=>v<=0?v:rd(v<150?v:v<250?v*1.6:v*2.6));
 HUP.splice(0,3,600,3000,9000);CUP.splice(0,3,2500,8000,20000);
 // cars are a serious hobby
 Object.assign(CCOST,{sh:1500,co:150,st:300,sc:100,wh:120,tp:[0,900,500,4000,120,450,200,350,400]})
 // made at the workbench, and also sold in the little shop
 Object.assign(IT['wooden fence'],{p:3,by:10,mini:1});Object.assign(IT['stone tiles'],{p:3,by:10,mini:1,d:'a light floor for the machines. draw it square by square, anything can stand on it'});
 // the bell is not for sale, it is the gift of the very last town letter
 Object.assign(IT['rain bell'],{p:0,shop:'gift'})}
