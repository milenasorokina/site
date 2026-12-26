'use strict';
// ---------- content ----------
const CR=['','carrot','radish','strawberry','tomato','corn','sunflower','cabbage','blueberry','pumpkin','watermelon'];
//            price sell sec mature raw seasons
const CROP=[0,[2,6,20,5,15,[3,0]],[3,9,25,6,16,[3,0]],[5,15,40,7,17,[0]],[7,21,50,8,18,[1]],[9,27,60,9,19,[1]],[10,32,75,10,20,[1,2]],[12,38,85,11,21,[3,2]],[15,48,100,12,22,[0,1]],[20,70,140,13,23,[2]],[30,110,180,14,24,[1]]];
const PROD=['egg','feather','wool','truffle','milk','honey','jam','cheese','scarf','cake'];
const RN=[...CR.slice(1),...PROD];RN.unshift('');
const RSP=[0,15,16,17,18,19,20,21,22,23,24,26,27,28,29,30,31,55,56,57,58];
const REW=['','','','','','','','','','','','chicken','duck','sheep','pig','cow','sprinkler','beehive','bench','lantern','jam pot','cheese press','loom','oven','scarecrow','rain bell','flowers','stone path','dog'];
const IT={},SEAS=['spring','summer','autumn','winter'];
const it=(n,o)=>{IT[n]=Object.assign({n},o)};
for(let i=1;i<11;i++){it(CR[i],{s:CROP[i][1],sp:CROP[i][4],crop:i});it('diamond '+CR[i],{s:CROP[i][1]*25+100,dia:CROP[i][3],pl:1,lit:18,d:'one in three hundred'})}
[8,14,30,50,45,25,60,150,110,50].forEach((s,i)=>it(PROD[i],{s,sp:RSP[11+i]}));
[['apple',12],['cherry',16],['peach',20],['dragonfruit',60],['lemon',18],['orange',18],['raspberry',9],['currant',8],['blackberry',12],['shell',6],['blue shell',14],['golden shell',60],['starfish',20],['pearl',120],['starstone',60],['horseshoe',45]].forEach(([n,s])=>it(n,{s}));
for(const f of FISH)it(f.n,{s:f.v,fish:f});
// animals: price, seconds, product, speed
const AN={chicken:{p:40,t:30,g:'egg',sp:'chicken',v:20},duck:{p:70,t:45,g:'feather',sp:'duck',v:17},sheep:{p:120,t:60,g:'wool',sp:'sheep',back:12,v:10},pig:{p:180,t:80,g:'truffle',sp:'pig',back:9,v:12},cow:{p:250,t:70,g:'milk',sp:'cow',back:15,v:8},dog:{p:350,sp:'dog',v:34,back:9},horse:{p:450,t:90,g:'horseshoe',v:26,sp:'horse',back:17,d:'the fastest ride. drops lucky horseshoes'},
 'guinea pig':{p:150,v:18,m:1,d:'wheek wheek!'},goat:{p:320,t:60,g:'milk',v:18,m:1,d:'gives milk and opinions'},cat:{p:220,v:24,m:1,d:'judges you softly'},alpaca:{p:550,t:55,g:'wool',v:12,m:1,d:'fancy fast wool'},capybara:{p:700,v:8,m:1,d:'everyone near is calm and works faster'},peacock:{p:900,t:40,g:'feather',v:12,m:1,d:'very aware of being beautiful'},
 bunny:{p:180,v:26,m:1,se:[0],d:'soft, fast, up to something'},parrot:{p:380,t:55,g:'feather',v:22,m:1,se:[1],d:'repeats your secrets'},turtle:{p:240,v:5,m:1,se:[1],d:'will get there eventually'},fox:{p:420,v:30,m:1,se:[2],d:'very polite around the chickens'},hedgehog:{p:260,t:110,g:'truffle',v:10,m:1,se:[2],d:'sniffs out truffles'},penguin:{p:450,v:13,m:1,se:[3],d:'came for the fish'},reindeer:{p:800,v:20,m:1,se:[3],d:'red nose included'}};
Object.assign(AN,{camel:{p:1100,t:60,g:'milk',v:12,m:1,back:16,d:'gives milk, in no hurry'},elephant:{p:2500,v:9,m:1,back:27,d:'waters the beds around it'}});
Object.assign(AN.goat,{se:[0,2]});Object.assign(AN.alpaca,{se:[0,3]});AN.capybara.se=[1];AN.peacock.se=[1,2];
for(const k in AN)it(k+'*',{animal:k,p:AN[k].p,shop:AN[k].m?'zoo':'mini',se:AN[k].se,sp:AN[k].sp||k,d:AN[k].d||(AN[k].g?'gives '+AN[k].g:'finds and brings you products')});
const M=(shop,rows)=>rows.forEach(([n,p,o,d])=>it(n,Object.assign({p,shop,pl:1,d,s:Math.floor(p*.5)},o)));
M('mini',[['sprinkler',150,{sp:43},'plants nearby grow twice as fast'],['beehive',200,{sp:44},'makes honey. sunflowers help'],['scarecrow',60,{sp:67},'crows keep away'],['jam pot',150,{sp:51},'2 strawberries make jam'],['cheese press',250,{sp:52},'2 milk make cheese'],['loom',220,{sp:53},'2 wool make a scarf'],['oven',180,{sp:54},'2 eggs make a cake'],['rain bell',250,{sp:47},'ring it to call the rain'],['dirt path',1,{flat:1,lay:9,by:20},'like the big road, only narrow. 20 pieces, draw it with the mouse'],['stone path',2,{sp:68,flat:1,lay:12,by:10},'stepping stones. 10 pieces, draw them with the mouse'],
 ['apple tree',30,{tree:'apple',art:'sapling'},'apples! shake it when ripe'],['cherry tree',45,{tree:'cherry',art:'sapling'},'pink all spring'],['peach tree',60,{tree:'peach',art:'sapling'},'soft peaches'],['lemon tree',70,{tree:'lemon',art:'sapling'},'lemons even in winter'],['orange tree',70,{tree:'orange',art:'sapling'},'oranges even in winter'],['raspberry bush',35,{tree:'raspberry',art:'raspberry1'},'berries again and again'],['currant bush',30,{tree:'currant',art:'currant1'},'berries again and again'],['blackberry bush',45,{tree:'blackberry',art:'blackberry1'},'berries again and again'],['oak',15,{tree:'oak',art:'sapling'},'just a good tree'],['birch',15,{tree:'birch',art:'sapling'},'white and golden'],['pine',15,{tree:'pine',art:'sapling'},'green in the snow']]);
M('mini',[['wooden stand',40,{ped:15}],['velvet stand',120,{ped:18}],['marble pedestal',220,{ped:27}],['golden pedestal',500,{ped:29,lit:20}],['glass dome',350,{ped:7,lit:20,gc:'160,225,255'}]]);
M('home',[['table',60,{}],['chair',30,{sit:9}],['sofa',160,{sit:9}],['red sofa',160,{sit:9}],['round rug',80,{flat:1}],['persian rug',180,{flat:1}],['bookshelf',120,{}],['floor lamp',70,{lit:46}],['fireplace',320,{lit:56,fire:1}],['aquarium',260,{lit:26,aq:1},'your fish swim here'],['gramophone',240,{act:'music'},'click for another tune'],['tv',200,{lit:22}],['kitchen',300,{}],['fridge',160,{}],['bathtub',220,{sit:8}],['piano',450,{act:'piano'},'click to play a few notes'],['arcade',500,{lit:26,act:'arcade'},'click for a high score'],['teddy',50,{act:'hugme'}],['potted palm',60,{}],['clock',130,{}],['painting: sea',90,{wall:1}],['painting: cow',90,{wall:1}],['heart frame',70,{wall:1}],['window',110,{wall:1,lit:20}],['garland',60,{wall:1}],['disco ball',380,{lit:60,disco:1}],['double bed',400,{bed:1,sit:16}]]);
M('garden',[['bench',80,{sp:45,sit:4}],['lantern',60,{sp:46,lit:52}],['flowers',25,{sp:66}],['fountain',400,{lit:14}],['swing',260,{sit:10,swing:1},'wheee'],['hammock',220,{sit:8}],['gnome',60,{act:'gnome'},'he watches'],['flamingo',70,{}],['string lights',150,{lit:44}],['well',280,{act:'wish'},'throw in $1, make a wish'],['picnic',90,{flat:1,sit:-2}],['campfire',90,{lit:60,fire:1,flat:0}],['umbrella',110,{}],['statue',500,{}],['greenhouse',350,{glass:1},'beds under it ignore winter'],['snowman',70,{se:[3],nw:1}],['new year tree',180,{lit:40}]]);
M('green',[['rose bush',90,{}],['hydrangea',90,{}],['moonflower',160,{lit:26},'glows at night'],['lotus',120,{water:1},'looks best on the pond'],['cactus',60,{}],['bonsai',200,{}],['flytrap',140,{act:'snap'},'careful'],['dragonfruit tree',400,{tree:'dragon',art:'dragon1'},'rare fruit, $60 each']]);
M('odd',[['trampoline',280,{act:'jump'},'boing'],['telescope',300,{act:'stars'},'look at the stars'],['fireworks',40,{use:1,sp:null,art:'star jar'},'one big colourful boom'],['disco ball',380,{lit:60,disco:1}],['star jar',150,{lit:34},'a little bit of night sky'],['boat',350,{water:1,sit:6},'sit in it on the pond'],['alien plant',260,{lit:18},'it hums'],['arcade',500,{lit:26,act:'arcade'},'click for a high score']]);
it('wardrobe',{});
// ---------- seasonal goods: 0 spring, 1 summer, 2 autumn, 3 winter
const SEAGOODS=(se,shop,rows)=>rows.forEach(([n,p,o,d])=>it(n,Object.assign({p,shop,pl:1,se:[se],nw:1,d,s:Math.floor(p*.5)},o)));
SEAGOODS(0,'home',[['flower vase',60,{}],['mint armchair',150,{sit:9}],['bunny lamp',110,{lit:44}],['tulip rug',120,{flat:1}],['painting: tulips',90,{wall:1}]]);
SEAGOODS(0,'garden',[['flower arch',240,{},'walk under it together'],['birdhouse',90,{say:['tweet','chirp chirp','rent is due'],nt:44}],['bird bath',130,{}],['wheelbarrow',110,{}]]);
SEAGOODS(0,'green',[['tulips',45,{}],['daffodils',45,{}],['lilac',120,{}]]);
SEAGOODS(0,'odd',[['frog statue',120,{say:['ribbit','...ribbit?','kiss me, I am a prince'],nt:14}],['wind chime',90,{say:['ding','dling dling','♪'],nt:47}]]);
SEAGOODS(1,'home',[['fan',90,{say:['whoosh','so fresh'],nt:18}],['bamboo chair',90,{sit:9}],['seaside rug',130,{flat:1}],['surfboard',160,{}]]);
SEAGOODS(1,'garden',[['lemonade stand',260,{say:['one lemonade please!','sour!','50 cents'],nt:30}],['kiddie pool',240,{sit:5},'sit in it. yes, both of you'],['sun lounger',170,{sit:7}],['grill',190,{lit:20,say:['tsss','smells good','who wants corn?'],nt:10}],['sand castle',130,{}]]);
SEAGOODS(1,'green',[['lavender',60,{}],['poppies',45,{}],['banana plant',150,{}]]);
SEAGOODS(1,'odd',[['firefly jar',120,{lit:40,gc:'220,255,110'}],['beach ball',40,{say:['boing','bop'],nt:26}]]);
SEAGOODS(2,'home',[['reading chair',180,{sit:9}],['pumpkin lamp',110,{lit:46}],['leaf rug',120,{flat:1}],['candle set',60,{lit:34}],['tea cart',150,{say:['more tea?','clink'],nt:36}]]);
SEAGOODS(2,'garden',[['hay bale',40,{sit:12}],['jack o lantern',70,{lit:40}],['pumpkin carriage',900,{sit:20,lit:30},'home before midnight'],['apple cart',160,{}],['leaf pile',50,{act:'leaves'},'jump in']]);
SEAGOODS(2,'green',[['mushroom ring',80,{},'do not step inside'],['chrysanthemums',45,{}],['maple',60,{tree:'maple',art:'maple2',pl:0},'a tree that turns bright red']]);
SEAGOODS(2,'odd',[['crystal ball',220,{lit:24,gc:'190,150,255',say:['I see... a carrot','someone will be tickled soon','the answer is cheese','ask again after dinner','a kiss is in your future'],nt:40}],['cauldron',260,{lit:30,gc:'130,255,100',say:['blub','needs more frog','do not taste it'],nt:9}]]);
SEAGOODS(3,'home',[['stockings',90,{wall:1}],['cocoa table',140,{say:['sip','extra marshmallows'],nt:30}],['snowflake rug',140,{flat:1}],['gingerbread house',160,{lit:26,say:['do not eat the roof','nom'],nt:28}],['snowy armchair',190,{sit:9}]]);
SEAGOODS(3,'garden',[['ice swan',320,{lit:18,gc:'150,220,255'}],['sled',120,{sit:10}],['igloo',700,{lit:24,say:['anyone home?','echo... echo...'],nt:20}],['candy cane',45,{}],['snow lantern',80,{lit:48}]]);
SEAGOODS(3,'green',[['holly',60,{}],['poinsettia',45,{}],['frost rose',200,{lit:28,gc:'150,220,255'},'glows blue at night']]);
SEAGOODS(3,'odd',[['snow globe',150,{say:['*shake shake*','a tiny us in there'],nt:42}],['aurora lamp',420,{lit:64,gc:'120,255,190'},'northern lights for the bedroom']]);
{const Z_={'red sofa':[2,3],'persian rug':[2,3],fireplace:[2,3],aquarium:[0,1],gramophone:[0,2],tv:[1,3],fridge:[0,1],bathtub:[0,1],piano:[2,3],arcade:[1,3],teddy:[0,3],'potted palm':[1],clock:[2],'painting: sea':[1],'painting: cow':[0,2],'heart frame':[0,3],garland:[3],'disco ball':[1,3],fountain:[0,1],swing:[0],hammock:[1],gnome:[0,2],flamingo:[1],'string lights':[1,3],well:[0,2],picnic:[0,1],campfire:[2,3],umbrella:[1],statue:[2,3],greenhouse:[2,3],snowman:[3],'new year tree':[3],hydrangea:[1],moonflower:[2,3],lotus:[1],cactus:[1],bonsai:[0,2],flytrap:[2],'dragonfruit tree':[1],trampoline:[0,1],telescope:[2,3],boat:[0,1],'alien plant':[2]};for(const k in Z_)IT[k].se=Z_[k]}
const LSE={ht:{2:[2,3],4:[0,1],6:[0],7:[3],8:[0],9:[2],11:[1],14:[2],15:[0,2],16:[0],17:[1],18:[1],19:[2],20:[3],21:[3]},gl:{},ex:{1:[2,3],3:[3,0],4:[0,1],7:[2],8:[0],9:[1],10:[2]},tp:{8:[0,2],9:[2,3]}};
const LOOKP={ht:[0,0,90,150,120,140,160,90,220,180,260,200,600,170,240,130,280,220,190,140,110,650],gl:[0,0,80,120,160,-1],ex:[0,60,140,320,260,120,90,300,280,80,240,-1],tp:[0,0,0,0,0,0,0,150,130,120,-1]};
const WALLS=[['cream','#ffe2c4','#f2cfa9'],['mint','#c8ead2','#b2dcc0'],['rose','#ffc9d6','#f5b3c4'],['sky','#c4e2f5','#aed2ea'],['night','#3a3a6a','#4a4a80'],['forest','#4f7a5a','#5f8c6a'],['wine','#7a2f45','#8c3f55'],['sun','#ffe08a','#f5d070']];
const FLOORS=[['oak','#c98a55','#b3753f'],['dark oak','#7a4a32','#683c28'],['tile','#e8e4dc','#cfd6dc'],['pink tile','#ffd9e2','#f5c2d0'],['stone','#9a96a8','#868294'],['grass','#5fb05a','#4f9c4c']];
const HOUSE=[[176,112],[240,136],[320,160],[416,190]],HUP=[400,1200,3000];
const FW=960,FH=672,POND={x:150,y:520,rx:104,ry:66},HX=250,HY=170,ORDL=ORD.split('|'),WHOL=WHO.split('|'),TXTL=TXT.split('|'),TXT2L=TXT2.split('|');
const inPond=(x,y,m=0)=>((x-POND.x)/(POND.rx+m))**2+((y-POND.y)/(POND.ry+m))**2<1;
const DAY=420,BUSH=['raspberry','currant','blackberry'],FRUIT=['apple','cherry','peach','lemon','orange','dragon',...BUSH],EVER=['dragon','lemon','orange'];
let S=null,host=false;const DO=new Set,DA=new Set;let dG=true,EV=[];
const R=n=>Math.random()*n,pick=a=>a[Math.random()*a.length|0],dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const season=()=>((S.day-1)%16)/4|0,isNight=()=>S.t>.82||S.t<.22;
function newState(){S={v:1,day:15,t:.3,money:80,inv:{},un:{1:1},on:1,ord:null,wx:null,dis:null,book:{},house:{lv:0,wall:0,floor:0,walls:[0],floors:[0]},notes:[],wd:{ht:[0,1],gl:[0,1],ex:[0],tp:[0,1,2,3,4,5,6]},o:{},a:{},nid:1,bell:0,dd:0,crow:null,hog:null,guestT:60};
 const add=(k,s,x,y,e)=>putO(k,s,x,y,e);
 for(let i=0;i<6;i++)add('bed','f',HX+110+(i%3)*16,HY+6+(i/3|0)*16,{c:i<3?1:0,g:i<3?20:0,q:0});
 for(const[x,y,t]of[[80,130,'oak'],[60,300,'birch'],[900,300,'oak'],[700,80,'pine'],[640,600,'pine'],[320,630,'birch'],[880,600,'oak'],[110,70,'pine'],[40,420,'pine']])add('tree','f',x,y,{t,g:999,f:FRUIT.includes(t)&&t!='peach'?90:0});
 add('lantern','f',HX+50,HY+14);add('bench','f',330,480);add('flowers','f',HX-44,HY+8);add('flowers','f',HX-26,HY+12);
 add('double bed','h',34,86);add('wardrobe','h',150,72);add('round rug','h',92,96);add('floor lamp','h',64,66);add('window','h',94,34);
 S.inv={'flowers':2};nextOrder();return S}
function putO(k,s,x,y,e){const i=S.nid++;S.o[i]=Object.assign({i,k,s,x:Math.round(x),y:Math.round(y)},e||{});DO.add(i);return S.o[i]}
function delO(i){delete S.o[i];DO.add(+i)}
function addA(k,x,y){const i=S.nid++;S.a[i]={i,k,x:Math.round(x),y:Math.round(y),hx:x,hy:y,t:0,n:'',tx:x,ty:y,w:0,f:0,hp:0};DA.add(i);return S.a[i]}
function inv(n,q){S.inv[n]=(S.inv[n]||0)+q;if(S.inv[n]<=0)delete S.inv[n];if(q>0)book(n);dG=true}
function book(n){S.book[n]=(S.book[n]||0)+1;if(S.book[n]==1){dG=true;if(!IT[n]||!IT[n].p||IT[n].animal)ev({e:'book',m:n})}}
function money(q){S.money=Math.min(999999,S.money+q);dG=true;if(S.money>=1e5)once('rich')}
function ev(e){EV.push(e)}
const say=(s,x,y,m,c)=>ev({e:'txt',s,x,y,m,c}),snd=(n,s)=>ev({e:'sfx',n,s}),puff=(s,x,y,c,n)=>ev({e:'puff',s,x,y,c,n:n||10});
function nextOrder(){const n=S.on;let it_=[],rw=0,mon=0,who,txt;
 if(n<=ORDL.length){const[a,b,c]=ORDL[n-1].split('/'),q=a.split(',').map(Number);for(let i=0;i<q.length;i+=2)it_.push([RN[q[i]],q[i+1]]);rw=+b;mon=+c;who=+TXTL[n-1][0];txt=TXTL[n-1].slice(1)}
 else{const ok=RN.slice(1).filter(r=>{const c=CR.indexOf(r);return c>0?S.un[c]:(S.book[r]||0)>0});for(let i=0;i<2+n%2&&ok.length;i++){const k=ok.splice(R(ok.length)|0,1)[0];it_.push([k,3+(R(6)|0)])}let v=0;for(const[k,q]of it_)v+=IT[k].s*q;mon=Math.round(v*1.6+40);who=1+(R(6)|0);txt=pick(TXT2L)}
 S.ord={it:it_,rw,mon,who,txt};dG=true}
const canOrder=()=>S.ord.it.every(([k,q])=>(S.inv[k]||0)>=q);
const near=(o,k,r)=>{for(const i in S.o){const p=S.o[i];if(p.k==k&&p.s==o.s&&dist(p.x,p.y,o.x,o.y)<r)return p}};
const PT_=32,PENP=6;
const penOf=(x,y)=>{for(const i in S.o){const p=S.o[i];if(p.k=='pen'&&x>p.x&&x<p.x+p.w&&y>p.y&&y<p.y+p.h)return p}};
// what can stand on a pedestal
const showy=n=>IT[n]&&(IT[n].dia||['pearl','golden shell','starstone'].includes(n));
const cozy=()=>{let n=0;for(const i in S.o){const o=S.o[i];if(o.d&&IT[o.k]&&IT[o.k].ped)n+=3;if(o.s=='f'&&IT[o.k]&&['garden','green','odd'].includes(IT[o.k].shop))n++}return n};
const bedPrice=()=>{let n=0;for(const i in S.o)if(S.o[i].k=='bed')n++;return 3+Math.floor(n/4)};
function bedOK(x,y,sc='f',ex=0){if(sc!='f'||x<12||y<24||x>FW-12||y>FH-12||inPond(x,y,14))return 0;if(x>HX-50&&x<HX+50&&y>HY-62&&y<HY+10)return 0;for(const i in S.o){const o=S.o[i];if(o.i==ex)continue;if(o.k=='bed'&&Math.abs(o.x-x)<16&&Math.abs(o.y-y)<16)return 0;if(o.k=='tree'&&Math.abs(o.x-x)<12&&Math.abs(o.y-y)<11)return 0}return 1}
const n_trail=k=>k=='dirt path';
function putOK(k,s,x,y){const I=IT[k];if(!I)return 0;if(I.wall)return s=='h'&&x>8&&x<HOUSE[S.house.lv][0]-8;if(n_trail(k)&&s!='f')return 0;if(s=='f'){if(x<8||y<20||x>FW-8||y>FH-4)return 0;if(I.water)return 1;if(inPond(x,y,2))return 0;if(x>HX-46&&x<HX+46&&y>HY-50&&y<HY+2)return 0;return 1}
 if(s=='h'){if(I.tree||I.glass||I.water)return 0;const[w,h]=HOUSE[S.house.lv];if(!I.flat&&y>h-16&&Math.abs(x-w/2)<sprOf({k}).width/2+12)return 0;return x>8&&x<w-8&&y>46&&y<h-2}if(s=='b')return!I.tree&&!I.glass&&(I.water?y<14&&y>-30:y>16&&y<150)&&x>10&&x<650;return 0}
const mvOK=(o,s,x,y)=>o.k=='bed'?bedOK(x,y,s,o.i):o.k=='tree'?s=='f'&&putOK('oak','f',x,y):o.k=='pen'?1:putOK(o.k,s,x,y);
const inSe=I=>!I.se||I.se.includes(season());
const growT=o=>CROP[o.c][2];
function rate(o,rain,se){const c=CROP[o.c];let r=c[5].includes(se)?1.5:se==3?(near(o,'greenhouse',40)?1.2:.75):1;if(rain)r*=2;if(near(o,'sprinkler',38))r*=2;for(const i in S.a){const a=S.a[i];if(a.k=='elephant'&&dist(a.x,a.y,o.x,o.y)<85){r*=1.6;break}}return r}
const plName=p=>(PL[p]&&PL[p].L&&PL[p].L.nm)||'someone';
// ---------- actions (host only) ----------
function act(p,a){const o=a.i!=null?S.o[a.i]:null,A=a.i!=null?S.a[a.i]:null,no=(m)=>{ev({e:'no',to:p,m})};const f=ACT[a.k];if(f)f(p,a,o,A,no)}
// name, what to do, counter, how many, picture
const AWARDS=[['First bank robbery','rob a bank','rob',1,'moneybag'],['Repeat offender','rob a bank 5 times','rob',5,'moneybag'],['Fashion police','come to the market in underwear','market',1,'ic_undies'],['Fish diplomacy','slap your friend with a fish 10 times','slap',10,'tuna'],['Personal taxi','carry your friend for 10 seconds','taxi',1,'ic_taxi'],['It was the wind, I swear','lose your clothes in a hurricane','wind',1,'ic_wind'],['Blanket thief','sleep through 10 nights together','sleep',10,'double bed'],['Ignored by a cat','pet a cat 20 times','cat',20,'cat'],['Too rich to farm','have $100,000','rich',1,'ic_coins'],['Museum director','fill 5 pedestals','museum',1,'golden pedestal'],['Garbage day','throw away 10 things','junk',10,'ic_bin'],['Vitamin C','throw 25 veggies at your friend','veg',25,'orange']];
function bump(k){const c=S.cn=S.cn||{};c[k]=(c[k]||0)+1;dG=true;for(const w of AWARDS)if(w[2]==k&&c[k]>=w[3])award(w[0])}
const once=k=>{if(!(S.cn&&S.cn[k]))bump(k)};
function award(n){const k='award: '+n;if(S.book[k])return;S.book[k]=1;dG=true;ev({e:'ach',m:n})}
const ACT={
 bed(p,a,o,A,no){const c=bedPrice();if(!bedOK(a.x,a.y))return;if(S.money<c)return no('bed costs $'+c);money(-c);putO('bed','f',a.x,a.y,{c:0,g:0,q:0});snd(2,'f');puff('f',a.x,a.y,'#ab5236')},
 pen(p,a,o,A,no){const C_=[];for(let i=0;i<Math.max(1,Math.round((a.w||1)/PT_));i++)for(let j=0;j<Math.max(1,Math.round((a.h||1)/PT_));j++)C_.push([Math.round(a.x)+i*PT_,Math.round(a.y)+j*PT_]);for(const[x,y]of C_){if(!penOK(x,y))continue;if(S.money<PENP)return no('one square costs $'+PENP);money(-PENP);putO('pen','f',x,y,{w:PT_,h:PT_});snd(2,'f');puff('f',x+PT_/2,y+PT_-4,'#ab5236',6)}},
 plant(p,a,o,A,no){if(!o||o.k!='bed'||o.c)return;const c=CROP[a.c];if(!c||!S.un[a.c])return;if(S.money<c[0])return no('not enough money for '+CR[a.c]);money(-c[0]);o.c=a.c;o.g=0;o.q=0;DO.add(o.i);snd(0,'f');puff('f',o.x,o.y,'#742f29',5)},
 harv(p,a,o){if(!o||o.k!='bed'||!o.c||o.g<growT(o))return;const n=CR[o.c];if(o.q==2){inv('diamond '+n,1);say('f',o.x,o.y-16,'DIAMOND '+n+'!!','#8ff0ff');ev({e:'toast',m:'A diamond '+n+'! Sell it, or show it off on a pedestal'});snd(10,'f');puff('f',o.x,o.y,'#8ff0ff',40)}else if(o.q==1){inv(n,5);book('golden '+n);say('f',o.x,o.y-12,'golden! +5','#ffec27');snd(10,'f');puff('f',o.x,o.y,'#ffec27',24)}else{inv(n,1);say('f',o.x,o.y-10,'+1 '+n,'#fff');snd(9,'f')}
  o.c=0;o.g=0;o.q=0;DO.add(o.i)},
 pull(p,a,o){if(o&&o.k=='bed'&&o.c){o.c=0;o.g=0;DO.add(o.i);snd(2,'f')}},
 rm(p,a,o){if(!o)return;if(o.k=='bed'){money(2);delO(o.i)}else if(o.k=='pen'){const G=a.all?penGroup(o):[o];money(G.length*4);for(const q of G)delO(q.i)}else if(o.k=='tree'){const n=o.t=='dragon'?'dragonfruit tree':BUSH.includes(o.t)?o.t+' bush':FRUIT.includes(o.t)?o.t+' tree':o.t;S.inv[n]=(S.inv[n]||0)+1;dG=true;delO(o.i)}else{if(o.d)S.inv[o.d]=(S.inv[o.d]||0)+1;if(o.k=='double bed'){let n=0;for(const i in S.o)if(S.o[i].k=='double bed')n++;if(n<2)return ev({e:'no',to:p,m:'you need at least one bed'})}S.inv[o.k]=(S.inv[o.k]||0)+1;dG=true;delO(o.i)}snd(3,o.s);puff(o.s,o.x+(o.w||0)/2,o.y+(o.h||0)/2,'#c2c3c7',8)},
 rob(p){money(10000);const nm=plName(p),w=S.wd;for(const[k,n]of[['tp',10],['gl',5],['ex',11]])if(!w[k].includes(n))w[k].push(n);dG=true;ev({e:'rob',m:nm+' just robbed a bank!',p});snd(10);bump('rob')},
 junk(p,a,o,A,no){if(o){if(!IT[o.k]||!IT[o.k].pl)return;const k=o.k,s=o.s,x=o.x,y=o.y;ACT.rm(p,a,o);if(S.o[a.i])return;if(--S.inv[k]<1)delete S.inv[k];dG=true;puff(s,x,y-8,'#8a7a6a',22)}else{if(!S.inv[a.n]||!IT[a.n]||!(IT[a.n].pl||IT[a.n].tree))return;if(--S.inv[a.n]<1)delete S.inv[a.n];dG=true;snd(3,'h')}bump('junk')},
 unlay(p,a,o){if(!o||!IT[o.k]||!IT[o.k].lay)return;S.inv[o.k]=(S.inv[o.k]||0)+1;dG=true;delO(o.i);snd(3,o.s)},
 ped(p,a,o,A,no){if(!o||!IT[o.k]||!IT[o.k].ped)return;const old=o.d;if(a.n){if(!showy(a.n)||!S.inv[a.n])return no('it is not in the bag');if(--S.inv[a.n]<1)delete S.inv[a.n];o.d=a.n}else{if(!old)return;o.d=''}if(old)S.inv[old]=(S.inv[old]||0)+1;dG=true;DO.add(o.i);snd(a.n?10:3,o.s);if(a.n)puff(o.s,o.x,o.y-IT[o.k].ped-8,'#dffcff',26);if(Object.values(S.o).filter(z=>z.d&&IT[z.k]&&IT[z.k].ped).length>4)once('museum')},
 mv(p,a,o,A,no){if(!o||o.sh||o.gr)return;let x=Math.round(a.x),y=Math.round(a.y);if(o.k=='pen'){const G=penGroup(o),Q=new Set(G.map(q=>q.i)),dx=x-o.x,dy=y-o.y;if(!G.every(q=>penOK(q.x+dx,q.y+dy,Q)))return no("it doesn't fit there");for(const i in S.a){const b=S.a[i];if(b.by||!G.includes(penOf(b.x,b.y)))continue;for(const k of['x','hx','tx'])b[k]+=dx;for(const k of['y','hy','ty'])b[k]+=dy;DA.add(+i)}for(const q of G){q.x+=dx;q.y+=dy;DO.add(q.i)}snd(0,o.s);return}else if(!mvOK(o,o.s,x,y))return no("it doesn't fit there");o.x=x;o.y=y;if(o.k!='pen'&&o.k!='bed'&&o.k!='tree')o.fl=a.f?1:0;DO.add(o.i);snd(0,o.s);if(o.k!='pen')puff(o.s,x,y,'#fff1e8',8)},
 put(p,a,o,A,no){if(!S.inv[a.n]||!putOK(a.n,a.s,a.x,a.y))return no("can't put it here");const I=IT[a.n];S.inv[a.n]--;if(!S.inv[a.n])delete S.inv[a.n];dG=true;if(I.tree)putO('tree','f',a.x,a.y,{t:I.tree,g:0,f:0});else putO(a.n,a.s,a.x,a.y,{c:0,g:0,fl:a.f?1:0});snd(0,a.s);puff(a.s,a.x,a.y,'#fff1e8',8);book(a.n)},
 buy(p,a,o,A,no){const I=IT[a.n];if(!I||!I.p)return;const q=Math.max(1,Math.min(50,a.q||1));if(I.shop!='mini'&&!inSe(I))return no('not sold this season');if(S.money<I.p*q)return no('you need $'+I.p*q);
  if(I.animal){const k=I.animal,n=Object.values(S.a).filter(z=>z.k!='guest').length;if(n>=60)return no('the farm is full of animals!');const ix=REW.indexOf(k);if(I.shop=='mini'&&ix>0&&ix<16&&!S.un[ix])return;money(-I.p);const pn=Object.values(S.o).filter(z=>z.k=='pen');let x=HX+30+R(60),y=HY+50+R(40);if(pn.length){const q=pn.sort((a,b)=>cnt(a)/(a.w*a.h)-cnt(b)/(b.w*b.h))[0];x=q.x+8+R(q.w-16);y=q.y+12+R(q.h-16)}else if(k=='duck'){x=POND.x;y=POND.y}addA(k,x,y);book(k+'*');snd(5);ev({e:'toast',m:'A new '+k+' is on the farm!'});return}
  money(-I.p*q);S.inv[a.n]=(S.inv[a.n]||0)+q;dG=true;snd(5)},
 sell(p,a){let v=0,n=0;const need={};for(const[k,q]of S.ord.it)need[k]=q;const one=k=>{const I=IT[k],h=S.inv[k]||0;if(!I||!h||!I.s)return;const q=a.n=='all'?Math.max(0,h-(need[k]||0)):Math.min(h,a.q||1);if(q<1)return;v+=I.s*q;n+=q;inv(k,-q)};if(a.n=='all'){for(const k of Object.keys(S.inv))if(!IT[k].p&&!IT[k].dia)one(k)}else one(a.n);if(!n)return;v=Math.round(v*(1+Math.min(cozy(),20)/40));money(v);snd(1);ev({e:'toast',m:'Sold for $'+v})},
 shake(p,a,o){if(!o||o.k!='tree')return;ev({e:'shake',i:o.i});snd(2,'f');if(o.f>=90&&FRUIT.includes(o.t)){const n=o.t=='dragon'?'dragonfruit':o.t,q=o.t=='dragon'?1:BUSH.includes(o.t)?4:3;inv(n,q);say('f',o.x,o.y-30,'+'+q+' '+n,'#fff');ev({e:'fall',x:o.x,y:o.y,n,q});snd(9,'f');o.f=0;DO.add(o.i)}else if(Math.random()<.04){money(3);say('f',o.x,o.y-24,'+$3 ?!','#ffec27')}},
 col(p,a,o,A){if(!A||!AN[A.k]||!AN[A.k].g||A.t<AN[A.k].t)return;A.t=0;inv(AN[A.k].g,1);say('f',A.x,A.y-16,'+1 '+AN[A.k].g,'#fff');snd(6,'f');DA.add(A.i)},
 pet(p,a,o,A){if(!A)return;if(A.k=='cat')bump('cat');say(a.s||'f',A.x,A.y-18,'♥','#ff77a8');snd(3,a.s||'f');if(A.hp!=S.day){A.hp=S.day;A.t=(A.t||0)+15;DA.add(A.i);if(A.k=='guest'){const v=5+cozy();money(v);say('f',A.x,A.y-26,'+$'+v,'#ffec27');snd(10,'f')}}},
 name(p,a,o,A){if(A){A.n=String(a.n).slice(0,14);DA.add(A.i)}},
 take(p,a,o,A,no){if(!A||A.by||A.k=='guest'||S.dis)return;A.by=p;A.md=a.m;DA.add(A.i);snd(3,'f')},
 drop(p,a,o,A){if(!A||A.by!=p)return;A.by=0;A.md=0;A.x=a.x;A.y=a.y;A.hx=A.tx=a.x;A.hy=A.ty=a.y;DA.add(A.i);snd(0,'f')},
 make(p,a,o,A,no){const m={'jam pot':['strawberry','jam'],'cheese press':['milk','cheese'],loom:['wool','scarf'],oven:['egg','cake']}[o&&o.k];if(o&&o.k=='beehive'){if(o.g>=60){o.g=0;inv('honey',1);say(o.s,o.x,o.y-16,'+1 honey','#fff');snd(9,o.s);DO.add(o.i)}return}if(!m)return;if(o.c&&o.g>=60){o.c=0;o.g=0;inv(m[1],1);say(o.s,o.x,o.y-16,'+1 '+m[1],'#fff');snd(9,o.s);DO.add(o.i)}else if(!o.c){if((S.inv[m[0]]||0)<2)return no('needs 2 '+m[0]);inv(m[0],-2);o.c=1;o.g=0;DO.add(o.i);snd(6,o.s)}},
 order(p,a,o,A,no){if(!canOrder())return no('not everything is ready yet');for(const[k,q]of S.ord.it)inv(k,-q);const v=S.ord.mon;money(v);const r=S.ord.rw;let m='The town thanks you! +$'+v;if(r>0&&r<16){S.un[r]=1;m+=r<11?'. New seeds: '+CR[r]:'. New in the shop: '+REW[r]}else if(r==28){addA('dog',HX+20,HY+40);m+='. A dog came to live with you!'}else if(r>15){S.inv[REW[r]]=(S.inv[REW[r]]||0)+(r==27?10:r==26?3:1);m+='. A gift: '+REW[r]}S.on++;nextOrder();snd(10);ev({e:'toast',m})},
 sleep(p,a){PL[p]&&(PL[p].zz=a.v)},
 bell(p,a,o,A,no){if(S.wx||S.bell>0)return no('the bell needs a rest');S.wx={k:season()==3?'snow':'rain',t:90};S.bell=240;dG=true;snd(10)},
 fish(p,a){if(!IT[a.n]||!IT[a.n].fish)return;const first=!S.book[a.n];inv(a.n,1);snd(10);ev({e:'toast',m:plName(p)+' caught '+(a.n[0]=='o'?'an ':'a ')+a.n+(first?'! New for the book':'')})},
 shell(p,a,o){if(o&&o.sh){inv(o.k,1);say('b',o.x,o.y-8,'+1 '+o.k,'#fff');snd(9,'b');delO(o.i)}},
 stone(p,a,o){if(o&&o.k=='starstone'&&o.gr){inv('starstone',1);say('f',o.x,o.y-8,'+1 starstone','#8fffe0');snd(10,'f');delO(o.i)}},
 crow(p){if(S.crow&&!S.crow.l){S.crow.l=1;S.crow.t=0;snd(12,'f');say('f',S.crow.x,S.crow.y-10,'shoo!','#fff')}},
 hog(p){if(S.hog&&!S.hog.p){S.hog.p=1;money(5);say('f',S.hog.x,S.hog.y-12,'♥ +$5','#ff77a8');snd(3,'f')}},
 note(p,a){const t=String(a.x||'').slice(0,240).trim();if(!t)return;S.notes.unshift({w:plName(p),x:t,d:SEAS[season()]+' '+((S.day-1)%4+1)});S.notes=S.notes.slice(0,40);dG=true;ev({e:'toast',m:plName(p)+' left a note in the mailbox'})},
 wall(p,a,o,A,no){const H=S.house;if(!H.walls.includes(a.n)){if(S.money<60)return no('$60');money(-60);H.walls.push(a.n)}H.wall=a.n;dG=true;snd(2)},
 floor(p,a,o,A,no){const H=S.house;if(!H.floors.includes(a.n)){if(S.money<80)return no('$80');money(-80);H.floors.push(a.n)}H.floor=a.n;dG=true;snd(2)},
 up(p,a,o,A,no){const l=S.house.lv;if(l>2)return;if(S.money<HUP[l])return no('you need $'+HUP[l]);money(-HUP[l]);const[w0]=HOUSE[l],[w1]=HOUSE[l+1];S.house.lv++;dG=true;snd(10);ev({e:'toast',m:'The house is bigger now!'})},
 wear(p,a,o,A,no){const l=S.wd[a.s];if(!l||l.includes(a.n))return;const c=LOOKP[a.s][a.n];if(!(c>0))return;if(S.money<c)return no('you need $'+c);money(-c);l.push(a.n);dG=true;snd(5);ev({e:'toast',m:'New in the wardrobe!'})},
 use(p,a){if(!S.inv[a.n])return;inv(a.n,-1);ev({e:'fw',s:a.s,x:a.x,y:a.y})},
 wish(p,a,o){if(S.money<1)return;money(-1);const r=Math.random();if(r<.02){money(100);say(a.s,a.x,a.y-30,'+$100!!','#ffec27');snd(10,a.s)}else say(a.s,a.x,a.y-30,pick(['plink','the well heard you','maybe tomorrow','it will come true','plop']),'#8fd8ff');snd(6,a.s)},
 bug(p,a){if(S.dis&&S.dis.k=='locusts'&&S.dis.p=='on'){S.dis.hp=(S.dis.hp||0)-1;if(S.dis.hp<=0)S.dis.t=0}},
 soc(p,a){const b_={slap:'slap',throw:'veg'}[a.s];if(b_&&a.b&&a.b!=p&&PL[a.b])bump(b_);if(a.s=='blown')once('wind');ev({e:'soc',k:a.s,a:p,b:a.b,v:R(1),it:a.it})},
 ev(p,a){ev(a.m)}
};
// all squares joined with this one
function penGroup(o){const m={};for(const i in S.o){const q=S.o[i];if(q.k=='pen')m[q.x+','+q.y]=q}const G=new Set([o]);for(const q of G)for(const[a,b]of[[0,-1],[0,1],[-1,0],[1,0]]){const z=m[(q.x+a*PT_)+','+(q.y+b*PT_)];if(z)G.add(z)}return[...G]}
const penOK=(x,y,skip)=>{if(x<8||y<20||x>FW-8-PT_||y>FH-6-PT_)return 0;if(x+PT_>HX-44&&x<HX+44&&y+PT_>HY-50&&y<HY+4)return 0;for(const i in S.o){const o=S.o[i];if(o.k=='pen'&&!(skip&&skip.has(o.i))&&Math.abs(o.x-x)<PT_&&Math.abs(o.y-y)<PT_)return 0}return 1};
// pens drawn by hand in older farms become squares
function oldPens(){for(const i in S.o){const o=S.o[i];if(o.k!='pen'||o.w==PT_&&o.h==PT_)continue;const a=Math.max(1,Math.round(o.w/PT_)),b=Math.max(1,Math.round(o.h/PT_));let{x,y}=o;delete S.o[i];x=Math.round(Math.max(8,Math.min(x,FW-8-a*PT_)));y=Math.round(Math.max(20,Math.min(y,FH-6-b*PT_)));for(let c=0;c<a;c++)for(let r=0;r<b;r++){const X=x+c*PT_,Y=y+r*PT_;if(!Object.values(S.o).some(q=>q.k=='pen'&&q.w==PT_&&Math.abs(q.x-X)<PT_&&Math.abs(q.y-Y)<PT_))putO('pen','f',X,Y,{w:PT_,h:PT_})}}}
const cnt=q=>{let n=0;for(const i in S.a){const a=S.a[i];if(a.x>q.x&&a.x<q.x+q.w&&a.y>q.y&&a.y<q.y+q.h)n++}return n};
// ---------- simulation (host) ----------
let secT=0;
function nextMorning(){S.day+=S.t>.5?1:0;S.t=.27;for(const i in S.o){const o=S.o[i];if(o.k=='bed'&&o.c)growBed(o,9999);else if(o.k=='tree'){o.g+=200;if(FRUIT.includes(o.t)&&(season()!=3||EVER.includes(o.t)))o.f=99}else if(o.k=='beehive'||o.c)o.g=99;DO.add(+i)}for(const i in S.a){S.a[i].t+=999;DA.add(+i)}ev({e:'toast',m:'Good morning! Everything grew overnight'});ev({e:'wake',who:Object.keys(PL).length>1&&R(1)<.25?pick(Object.keys(PL)):0});snd(10);dG=true}
function growBed(o,d){const N=growT(o);if(o.g>=N)return;const b=Math.min(3,o.g*3/N|0);o.g=Math.min(N,o.g+d);if(o.g>=N){const r=Math.random();o.q=r<.0033?2:r<.063?1:0}if(Math.min(3,o.g*3/N|0)!=b)DO.add(o.i)}
function forceDis(k){S.dis={k,p:'warn',t:20,x:-60,y:200+R(300),hp:14};dG=true;for(const i in S.a){const a=S.a[i];if(a.by){a.by=0;a.md=0}DA.add(+i)}ev({e:'warn',k})}
function sim(dt){S.t+=dt/DAY;if(S.t>=1){S.t-=1;S.day++;dG=true}
 // everybody asleep?
 const pp=Object.values(PL);if(pp.length&&isNight()&&pp.every(p=>p.zz)){S.zz=(S.zz||0)+dt;if(S.zz>2.5){S.zz=0;if(pp.length>1)bump('sleep');pp.forEach(p=>p.zz=0);nextMorning()}}else S.zz=0;
 secT+=dt;if(secT>=1){const d=secT;secT=0;slow(d)}
 const se=season(),night=isNight();
 for(const i in S.a){const a=S.a[i],K=AN[a.k]||{v:14};if(a.by){const p=PL[a.by];if(!p||p.sc!='f'){a.by=0;a.md=0;a.hx=a.tx=a.x;a.hy=a.ty=a.y;DA.add(+i)}else{a.x=p.x;a.y=p.y;a.w=p.m;a.f=p.d==2||p.d==0?0:1}continue}
  a.wt=(a.wt||0)-dt;if(a.wt<0){a.wt=2+R(5);if(a.k=='guest'){a.tx=HX+60+R(400);a.ty=HY+40+R(280);if(inPond(a.tx,a.ty,10))a.tx+=200}else if(a.k=='dog'){let q=Object.values(S.a).find(z=>AN[z.k]&&AN[z.k].g&&z.t>=AN[z.k].t&&!z.by);if(q){a.tx=q.x+8;a.ty=q.y;a.wt=3;a.go=q.i}else{const p=pick(pp);if(p&&p.sc=='f'&&R(1)<.7){a.tx=p.x+R(50)-25;a.ty=p.y+R(40)-20}else{a.tx=a.x+R(120)-60;a.ty=a.y+R(100)-50}}}else{const q=penOf(a.x,a.y);if(q){const L=[q];for(const i in S.o){const z=S.o[i];if(z.k=='pen'&&Math.abs(z.x-q.x)+Math.abs(z.y-q.y)==PT_)L.push(z)}const z=pick(L),h=i=>Object.values(S.o).some(c=>c.k=='pen'&&c.x==z.x+i*PT_&&c.y==z.y),w=Math.min(15,(aSpr(a).width/2|0)-2),lo=z.x+(h(-1)?0:w),hi=z.x+PT_-(h(1)?0:w);a.tx=lo<hi?lo+R(hi-lo):z.x+PT_/2;a.ty=z.y+10+R(PT_-14)}else if(a.k=='duck'&&R(1)<.7){const an=R(6.28),r=Math.sqrt(R(1))*.8;a.tx=POND.x+Math.cos(an)*r*POND.rx;a.ty=POND.y+Math.sin(an)*r*POND.ry}else{a.tx=a.hx+R(110)-55;a.ty=a.hy+R(90)-45}if(R(1)<.35){a.tx=a.x;a.ty=a.y}}
   a.tx=Math.max(14,Math.min(FW-14,a.tx));a.ty=Math.max(34,Math.min(FH-10,a.ty));if(a.k!='duck'&&inPond(a.tx,a.ty,8)){a.tx=a.x;a.ty=a.y}if(a.tx>HX-50&&a.tx<HX+50&&a.ty>HY-60&&a.ty<HY+6)a.ty=HY+20}
  const dx=a.tx-a.x,dy=a.ty-a.y,q=Math.hypot(dx,dy);a.w=q>1.5?1:0;if(a.w){const v=Math.min(q,K.v*dt);const nx=a.x+dx/q*v,ny=a.y+dy/q*v;if(a.k!='duck'&&inPond(nx,ny,6)){a.tx=a.x;a.ty=a.y}else{a.x=nx;a.y=ny}a.f=dx<0?1:0}else if(a.go){const z=S.a[a.go];a.go=0;if(z&&AN[z.k].g&&z.t>=AN[z.k].t){ACT.col(0,{},null,z);snd(11,'f')}}}
 // crow
 if(S.crow){const c=S.crow,b=S.o[c.s];c.t+=dt;if(c.l){c.x+=90*dt*(c.x>FW/2?1:-1);c.y-=60*dt;if(c.t>4)S.crow=null}else if(!b||!b.c){c.l=1;c.t=0}else{const dx=b.x-c.x,dy=b.y-c.y,q=Math.hypot(dx,dy);if(q>2){c.x+=dx/q*Math.min(q,80*dt);c.y+=dy/q*Math.min(q,80*dt);c.t=0}else if(c.t>16){say('f',b.x,b.y-12,'the crow ate it!','#ff77a8');snd(4,'f');b.c=0;b.g=0;DO.add(b.i);c.l=1;c.t=0}}}
 if(S.hog){const h=S.hog;h.x+=h.d*6*dt;if(h.x<-10||h.x>FW+10||(!night&&!h.o)){S.hog=null}}
 disaster(dt)}
function disaster(dt){const D=S.dis;if(!D)return;D.t-=dt;if(D.p=='warn'){if(D.t<=0){D.p='on';D.t={hurricane:24,meteors:20,locusts:40,ufo:26}[D.k];D.n=0;D.lost=0;dG=true;ev({e:'start',k:D.k})}return}
 const beds=()=>Object.values(S.o).filter(o=>o.k=='bed');
 if(D.k=='hurricane'){D.x+=44*dt;D.y+=Math.sin(D.t*1.3)*60*dt;D.y=Math.max(90,Math.min(FH-60,D.y));for(const i in S.o){const o=S.o[i];if(o.s!='f'||o.k=='tree'||o.k=='pen'||o.hit==S.day)continue;const q=dist(o.x,o.y,D.x,D.y);if(q<58||(q<260&&R(1)<dt*.012)){o.hit=S.day;if(o.k=='bed'){if(o.c){D.lost++}if(R(1)<.6){puff('f',o.x,o.y,'#742f29',10);delO(o.i)}else{o.c=0;o.g=0;DO.add(o.i)}}else if(IT[o.k]&&!IT[o.k].flat){const nx=Math.max(20,Math.min(FW-20,o.x+R(160)-80)),ny=Math.max(40,Math.min(FH-20,o.y+R(120)-60));if(putOK(o.k,'f',nx,ny)){ev({e:'fly',i:o.i,x:o.x,y:o.y});o.x=nx|0;o.y=ny|0;DO.add(o.i)}}}}}
 if(D.k=='meteors'){D.nt=(D.nt||0)-dt;if(D.nt<0&&D.t>2.5){D.nt=1.3+R(.8);const b=pick(beds()),x=b&&R(1)<.45?b.x+R(20)-10:60+R(FW-120),y=b&&R(1)<.5?b.y:80+R(FH-120);ev({e:'met',x,y});D.q=D.q||[];D.q.push([x,y,1.6])}for(const m of D.q||[]){m[2]-=dt;if(m[2]<0&&!m[3]){m[3]=1;for(const o of beds())if(dist(o.x,o.y,m[0],m[1])<22){if(o.c)D.lost++;delO(o.i)}if(!inPond(m[0],m[1])&&R(1)<.7)putO('starstone','f',m[0],m[1],{gr:1})}}D.q=(D.q||[]).filter(m=>!m[3])}
 if(D.k=='locusts'){const b=beds().filter(o=>o.c).sort((a,c)=>dist(a.x,a.y,D.x,D.y)-dist(c.x,c.y,D.x,D.y))[0];const tx=b?b.x:FW+80,ty=b?b.y-6:200,q=dist(tx,ty,D.x,D.y)||1,v=Math.min(q,42*dt);D.x+=(tx-D.x)/q*v;D.y+=(ty-D.y)/q*v;if(b&&q<8){b.nib=(b.nib||0)+dt;if(b.nib>1.4){b.c=0;b.g=0;b.nib=0;D.lost++;DO.add(b.i);puff('f',b.x,b.y,'#00b543',8)}}}
 if(D.k=='ufo'){const c=beds().filter(o=>o.c);if(!D.g||!S.o[D.g]||!S.o[D.g].c){const b=c.length?pick(c):null;D.g=b?b.i:0;D.hv=0}const b=S.o[D.g],tx=b?b.x:FW/2+Math.sin(D.t)*200,ty=b?b.y:FH/2,q=dist(tx,ty,D.x,D.y)||1,v=Math.min(q,90*dt);D.x+=(tx-D.x)/q*v;D.y+=(ty-D.y)/q*v;if(b&&q<4){D.hv=(D.hv||0)+dt;if(D.hv>1.6){b.c=0;b.g=0;D.lost++;DO.add(b.i);D.g=0;snd(6,'f')}}}
 if(D.t<=0){const aid=20+D.lost*15+(D.k=='ufo'?100:0);money(aid);book('survived: '+D.k);if(D.k=='ufo'){S.inv['alien plant']=(S.inv['alien plant']||0)+1}ev({e:'toast',m:{hurricane:'The hurricane is over. Everyone is safe! The town sends $'+aid,meteors:'The sky is quiet again. Look for starstones! +$'+aid,locusts:'The locusts are gone! The town sends $'+aid,ufo:'They left $'+aid+' and a strange plant. Polite.'}[D.k]});ev({e:'end'});snd(10);S.dis=null;S.dd=S.day;dG=true;for(const i in S.a){const a=S.a[i];a.x=a.hx;a.y=a.hy;a.tx=a.x;a.ty=a.y;DA.add(+i)}}}
function slow(d){const se=season(),rain=S.wx&&S.wx.k=='rain',night=isNight();if(S.bell>0)S.bell-=d;const si=(S.day-1)>>2;if(S.si!=si){if(S.si!=null)ev({e:'season'});S.si=si;dG=true}
 if(S.wx){S.wx.t-=d;if(S.wx.t<=0){if(S.wx.k=='rain'&&!night){ev({e:'rainbow'})}S.wx=null;dG=true}}else if(R(1)<.0035*d&&!S.dis){S.wx={k:se==3?'snow':'rain',t:40+R(50)};dG=true}
 if(!S.dis&&S.day>S.dd+3&&S.day>17&&S.t>.3&&S.t<.75&&R(1)<.00025*d)forceDis(pick(['hurricane','hurricane','meteors','locusts','ufo']));
 for(const p of Object.values(PL)){if(p.by&&PL[p.by]){p.cy=(p.cy||0)+d;if(p.cy>=10)once('taxi')}else p.cy=0;if(p.und>now&&p.sc=='m')once('market')}
 for(const i in S.a){const a=S.a[i];if(a.k=='elephant'&&R(1)<d*.2){const B=Object.values(S.o).filter(o=>o.k=='bed'&&o.c&&dist(o.x,o.y,a.x,a.y)<85);if(B.length){const o=pick(B);puff('f',o.x,o.y-8,'#8fd8ff',10)}}}
 const capy=Object.values(S.a).filter(a=>a.k=='capybara');
 for(const i in S.o){const o=S.o[i];if(o.k=='bed'){if(o.c)growBed(o,rate(o,rain,se)*d)}else if(o.k=='tree'){const b=o.g<60?0:o.g<150?1:2;o.g=Math.min(999,o.g+d*(rain?2:1));if((o.g<60?0:o.g<150?1:2)!=b)DO.add(+i);if(b==2&&(se!=3||EVER.includes(o.t))&&FRUIT.includes(o.t)&&o.f<90){o.f+=d;if(o.f>=90)DO.add(+i)}}
  else if(o.k=='beehive'&&o.g<60){let s=0;for(const j in S.o){const b=S.o[j];if(b.k=='bed'&&b.c==6&&dist(b.x,b.y,o.x,o.y)<60)s++}o.g+=d*(1+Math.min(s,6)*.3);if(o.g>=60)DO.add(+i)}else if(o.c&&o.g<60&&['jam pot','cheese press','loom','oven'].includes(o.k)){o.g+=d;if(o.g>=60){DO.add(+i);snd(10,o.s)}}}
 let gn=0;for(const i in S.a){const a=S.a[i];if(a.k=='guest'){gn++;a.life-=d;if(a.life<0){delete S.a[i];DA.add(+i)}continue}const K=AN[a.k];if(!K||!K.g||a.t>=K.t)continue;let r=penOf(a.x,a.y)?1.5:1;if(a.k!='capybara'&&capy.some(c=>dist(c.x,c.y,a.x,a.y)<90))r*=1.4;a.t+=d*r;if(a.t>=K.t)DA.add(+i)}
 if(!night&&!S.dis&&gn<Math.min(3,cozy()/4|0)&&R(1)<.02*d){const g=addA('guest',FW-10,330);g.life=90;g.lk=R(999)|0}
 if(!S.crow&&!night&&!S.dis&&R(1)<.011*d){const c=Object.values(S.o).filter(o=>o.k=='bed'&&o.c&&!near(o,'scarecrow',90));if(c.length>3){const b=pick(c);S.crow={x:b.x+(R(1)<.5?-220:220),y:b.y-140,s:b.i,l:0,t:0};snd(12,'f')}}
 if(!S.hog&&night&&R(1)<.02*d)S.hog=R(1)<.5?{x:-8,y:260+R(300),d:1,p:0}:{x:FW+8,y:260+R(300),d:-1,p:0};
 let sh=0;for(const i in S.o)if(S.o[i].sh)sh++;if(sh<7&&R(1)<.05*d){const r=R(1);putO(r<.5?'shell':r<.75?'blue shell':r<.9?'starfish':r<.97?'golden shell':'pearl','b',30+R(510),22+R(48),{sh:1})}}
