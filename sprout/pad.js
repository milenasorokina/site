'use strict';
// ---------- controller ----------
// The left stick walks, A uses the thing in front of you. The right stick moves a pointer, like a mouse.
const PAD={on:false,lx:0,ly:0,rx:0,ry:0,t:'xbox',b:[],pv:[],cur:0,ox:0,oy:0,tg:null,el:null,sig:'',rt:0,rd:'',gp:null,id:-1};
const PN={xbox:{a:'A',b:'B',x:'X',y:'Y',lb:'LB',rb:'RB',lt:'LT',rt:'RT',vw:'View',mn:'Menu'},ps:{a:'✕',b:'○',x:'□',y:'△',lb:'L1',rb:'R1',lt:'L2',rt:'R2',vw:'Create',mn:'Options'},sw:{a:'A',b:'B',x:'X',y:'Y',lb:'L',rb:'R',lt:'ZL',rt:'ZR',vw:'-',mn:'+'}};
const PC={xbox:{a:'#3fae4a',b:'#d8403a',x:'#3a7ad8',y:'#d8a01f'},ps:{a:'#4a78d8',b:'#d8485a',x:'#c85aa8',y:'#3fae8a'},sw:{a:'#4a4454',b:'#4a4454',x:'#4a4454',y:'#4a4454'}};
const pg=k=>PN[PAD.t][k]||{up:'▲',dn:'▼',lf:'◄',rg:'►'}[k]||k;
const PI={a:0,b:1,x:2,y:3,lb:4,rb:5,lt:6,rt:7,vw:8,mn:9,up:12,dn:13,lf:14,rg:15};
const pIdx=k=>PAD.t=='sw'&&{a:1,b:0,x:3,y:2}[k]!=null?{a:1,b:0,x:3,y:2}[k]:PI[k];
const pHit=k=>PAD.b[pIdx(k)]&&!PAD.pv[pIdx(k)],pUp=k=>!PAD.b[pIdx(k)]&&PAD.pv[pIdx(k)],pDown=k=>!!PAD.b[pIdx(k)];
const padKind=id=>/xbox|xinput|045e/i.test(id)?'xbox':/playstation|dualsense|dualshock|054c|wireless controller/i.test(id)?'ps':/nintendo|switch|joy-?con|pro controller|057e/i.test(id)?'sw':'xbox';
function rum(a,b,ms){try{const v=PAD.gp&&PAD.gp.vibrationActuator;v&&v.playEffect&&v.playEffect('dual-rumble',{duration:ms,strongMagnitude:a,weakMagnitude:b})}catch(e){}}
function padMode(on){if(PAD.on==on)return;PAD.on=on;document.body.classList.toggle('pad',on);PAD.cur=0;PAD.lx=PAD.ly=0;if(!on){PAD.tg=null;PAD.bar=0;padFocus(null);if(M_.d)mUp();mIn=false}hud.bk=null;if(started&&S)hud();if(tool)hint()}
// Steam and some drivers turn a controller into a second mouse and keyboard. While the controller itself is being used, those are ignored
const padBusy=()=>PAD.on&&performance.now()-(PAD.la||0)<900;
addEventListener('mousemove',e=>{if(padBusy()){e.stopImmediatePropagation();return}if(PAD.on&&Math.abs(e.movementX)+Math.abs(e.movementY)>2)padMode(false)},true);
for(const t of['mousedown','mouseup','click','contextmenu'])addEventListener(t,e=>{if(!e.isTrusted)return;if(padBusy()){e.stopImmediatePropagation();e.preventDefault();return}if(t=='mousedown'&&PAD.on)padMode(false)},true);
for(const t of['keydown','keyup'])addEventListener(t,e=>{if(!e.isTrusted||/INPUT|TEXTAREA/.test(e.target.tagName))return;if(padBusy()){e.stopImmediatePropagation();e.preventDefault();return}if(t=='keydown'&&PAD.on)padMode(false)},true);
addEventListener('gamepadconnected',()=>{if(started)toast('Controller connected')});
addEventListener('gamepaddisconnected',e=>{if(PAD.id==e.gamepad.index){PAD.b=[];PAD.id=-1;if(PAD.on){padMode(false);if(started)toast('The controller is gone','no')}}});
// ---------- reading the buttons ----------
// browsers name the buttons of unknown controllers in their own order, here they all become the usual one
const hatD=v=>{const o=Array(4).fill(false);if(v==null||v>1.05||v<-1.05)return o;const k=Math.round((v+1)*3.5);o[0]=[7,0,1].includes(k);o[3]=[1,2,3].includes(k);o[1]=[3,4,5].includes(k);o[2]=[5,6,7].includes(k);return o};
function pNorm(g){const p=g.buttons.map(b=>b.pressed||b.value>.5),a=[...g.axes];if(g.mapping=='standard')return{b:p,a:a.slice(0,4)};const k=padKind(g.id);let b=p.slice(),x=[a[0]||0,a[1]||0,a[2]||0,a.length>5?a[5]:a[3]||0];if(k=='ps'&&!/linux/i.test(navigator.platform))[b[0],b[1],b[2],b[3]]=[p[1],p[2],p[0],p[3]];else if(a.length>5&&k!='sw')x=[a[0],a[1],a[3],a[4]];if(a.length>9)hatD(a[9]).forEach((v,i)=>{b[12+i]=b[12+i]||v});else if(a.length>7&&b.length<14){b[14]=a[6]<-.5;b[15]=a[6]>.5;b[12]=a[7]<-.5;b[13]=a[7]>.5}return{b,a:x}}
// every browser hands the controllers over a little differently, so they are copied by hand into one plain shape
let padErr='',padRaw=0;const PSEEN={};
addEventListener('gamepadconnected',e=>{if(e.gamepad)PSEEN[e.gamepad.index]=e.gamepad});addEventListener('gamepaddisconnected',e=>{if(e.gamepad)delete PSEEN[e.gamepad.index]});
function padList(){const out=[];padErr='';padRaw=0;try{const f=navigator.getGamepads||navigator.webkitGetGamepads;if(!f){padErr='this browser has no controller support';return out}let l=f.call(navigator)||[];const n=Math.max(l.length||0,4);for(let i=0;i<n;i++){let g=l[i]||(l.item?l.item(i):null);if(!g&&PSEEN[i])g=PSEEN[i];if(!g)continue;padRaw++;const b=[],a=[],B=g.buttons||[],X_=g.axes||[];for(let k=0;k<B.length;k++){const v=B[k];b.push(typeof v=='object'&&v?{pressed:!!v.pressed||v.value>.5,value:+v.value||0}:{pressed:v>.5,value:+v||0})}for(let k=0;k<X_.length;k++)a.push(+X_[k]||0);if(b.length+a.length<2)continue;out.push({id:String(g.id||'controller'),index:g.index==null?i:g.index,mapping:g.mapping||'',buttons:b,axes:a,vibrationActuator:g.vibrationActuator})}}catch(e){padErr=String(e&&e.message||e)}if(!out.length&&HIDP.L.length){for(const p of HIDP.L)out.push(p.g);padErr=''}return out}
// a device that lies still is not a controller in use, even when one of its axes is stuck at the end
const PB={};
function padUsed(g,n){const k=g.index+g.id,z=PB[k];if(!z){PB[k]={b:n.b.slice(),a:n.a.slice()};return n.b.some((v,i)=>v&&i<16)&&g.mapping=='standard'}n.b.forEach((v,i)=>{if(!v)z.b[i]=false});const r=n.b.some((v,i)=>v&&!z.b[i])||n.a.some((v,i)=>Math.abs(v)>.45&&Math.abs(v-z.a[i])>.4);n.a.forEach((v,i)=>{if(Math.abs(v)<.2)z.a[i]=0});return r}
function padRead(){const L=padList();PAD.n=L.length;if(!L.length||document.hidden){PAD.pv=PAD.b;PAD.b=[];PAD.lx=PAD.ly=PAD.rx=PAD.ry=0;return 0}
 let g=null,N_=null,use=0;for(const c of L){const n=pNorm(c),u=padUsed(c,n);if(c.index==PAD.id&&!use||u&&(!use||c.index==PAD.id)){g=c;N_=n;use=use||u}else if(!g){g=c;N_=n}}
 const z=PB[g.index+g.id];if(z)N_={b:N_.b.map((v,i)=>v&&!z.b[i]),a:N_.a.map((v,i)=>Math.abs(z.a[i])>.3&&Math.abs(v-z.a[i])<.4?0:v)};
 if(PAD.id!=g.index){PAD.id=g.index;PAD.t=padKind(g.id);PAD.b=[]}if(N_.b.some(v=>v))PAD.seen=1;PAD.gp=g;PAD.pv=PAD.b;PAD.b=N_.b;const dz=(x,y)=>{const m=Math.hypot(x,y);return m<.28?[0,0]:[x/m*Math.min(1,(m-.2)/.75),y/m*Math.min(1,(m-.2)/.75)]};[PAD.lx,PAD.ly]=dz(N_.a[0]||0,N_.a[1]||0);[PAD.rx,PAD.ry]=dz(N_.a[2]||0,N_.a[3]||0);
 if(use){PAD.la=performance.now();padMode(true)}return 1}
// ---------- windows: jumping from button to button ----------
const padBox=()=>panel?win:!started?$('#ttl'):null;
const padEls=()=>[...padBox().querySelectorAll('button,input,textarea,.up,.bin,.sall')].filter(e=>!e.disabled&&e.offsetParent&&!e.readOnly);
function padFocus(e){if(PAD.el&&PAD.el!=e)PAD.el.classList.remove('pf');PAD.el=e;if(e){e.classList.add('pf');const r=e.getBoundingClientRect();PAD.er=[r.left+r.width/2,r.top+r.height/2]}}
function padKeep(){const B=padBox(),h=B.querySelector('h2,h1'),sig=(h?h.textContent:'')+pkind.split(':')[0];if(PAD.el&&PAD.el.isConnected&&B.contains(PAD.el)&&PAD.el.offsetParent&&!PAD.el.disabled&&PAD.sig==sig){PAD.el.classList.add('pf');return}
 const L=padEls();if(!L.length){padFocus(null);return}let e=null;if(PAD.sig==sig&&PAD.er){let d=1e9;for(const z of L){const r=z.getBoundingClientRect(),q=Math.hypot(r.left+r.width/2-PAD.er[0],r.top+r.height/2-PAD.er[1]);if(q<d){d=q;e=z}}}
 else e=L.find(z=>z.matches('.card,.dish,.soc button'))||L.find(z=>z.id=='play')||L.find(z=>z.id!='x'&&!z.closest('.nav')&&z.tagName=='BUTTON')||L.find(z=>z.id!='x')||L[0];PAD.sig=sig;padFocus(e)}
function padMove(dx,dy){const a=PAD.el&&PAD.el.getBoundingClientRect();if(!a)return;const ax=a.left+a.width/2,ay=a.top+a.height/2;let b=null,bd=1e9;for(const z of padEls()){if(z==PAD.el)continue;const r=z.getBoundingClientRect(),x=r.left+r.width/2-ax,y=r.top+r.height/2-ay,p=dx?x*dx:y*dy;if(p<5)continue;
  // buttons that overlap the row or the column come first
  const o=dx?Math.max(0,Math.max(a.top,r.top)-Math.min(a.bottom,r.bottom)):Math.max(0,Math.max(a.left,r.left)-Math.min(a.right,r.right)),s=Math.abs(dx?y:x),d=p+o*3+s*.35;if(d<bd){bd=d;b=z}}
 if(b){b.scrollIntoView({block:'nearest'});padFocus(b);beep(40,0,0,.03,2)}}
function padWin(dt){padKeep();const inp=document.activeElement;if(inp&&/INPUT|TEXTAREA/.test(inp.tagName)){if(pHit('b')||pHit('a')){inp.blur();return}}
 const d=pDown('up')||PAD.ly<-.55?'u':pDown('dn')||PAD.ly>.55?'d':pDown('lf')||PAD.lx<-.55?'l':pDown('rg')||PAD.lx>.55?'r':'';if(d){PAD.rt-=dt;if(d!=PAD.rd||PAD.rt<=0){PAD.rt=d!=PAD.rd?.34:.11;if(!PAD.hold)padMove(d=='l'?-1:d=='r'?1:0,d=='u'?-1:d=='d'?1:0)}}PAD.rd=d;if(!d)PAD.hold=0;
 if(panel&&PAD.ry)win.scrollTop+=PAD.ry*900*dt;
 if(pHit('a')&&PAD.el){audioStart();const e=PAD.el;if(/INPUT|TEXTAREA/.test(e.tagName))e.focus();else e.click();return}
 if(!panel)return;
 if(pHit('b')){if(pkind=='pit'&&pitBack())return;if(pkind!='first')closeP();return}
 const n=win.querySelector('.nav');if(n&&(pHit('lb')||pHit('rb'))){const T=[...n.children],i=T.findIndex(e=>e.classList.contains('on')),j=(i+(pHit('rb')?1:-1)+T.length)%T.length;PAD.sig='';T[j].click();sfx(3);return}
 if(pkind=='first')return;
 for(const[k,t]of[['lt','bag'],['rt','shop'],['mn','menu'],['vw','book']])if(pHit(k)){const same=k=='lt'?pkind.startsWith('bag'):k=='rt'?pkind.startsWith('shop'):k=='mn'?/^Sprout/.test(PAD.sig):/^Book/.test(PAD.sig);closeP();if(!same)padOpen(t);return}
}
function padOpen(t){PAD.hold=1;setTool(null);if(fs)endFish();PAD.sig='';if(t=='bag')openBag('things');else if(t=='shop')openShop(me.sc=='c'?'cafe':'seeds');else if(t=='menu')openMenu();else if(t=='book')openBook('awards');else if(t=='map')openMap();else if(t=='emo')openEmo()}
// ---------- what is in front of us ----------
const PDIR=[[0,1],[0,-1],[1,0],[-1,0]];
function waterPt(){const lim=me.sit?145:96;if(me.sc=='b'){if(me.y>104)return null;const x=Math.max(20,Math.min(630,me.x+(PDIR[me.d]||[0,0])[0]*22)),y=Math.max(-26,Math.min(8,me.y-60));return dist(x,y,me.x,me.y)<lim?[x,y]:null}if(me.sc!='f')return null;
 const T=[];if(!me.sit)T.push(PDIR[me.d]);const a=POND.x-me.x,b=POND.y-me.y,l=Math.hypot(a,b)||1;T.push([a/l,b/l]);for(const[dx,dy]of T)for(let t=22;t<(me.sit?130:64);t+=6)if(inPond(me.x+dx*t,me.y+dy*t,-7)){for(let u=t+26;u>=t;u-=6)if(inPond(me.x+dx*u,me.y+dy*u,-7)&&dist(0,0,dx*u,dy*u)<lim)return[me.x+dx*u,me.y+dy*u]}return null}
const FARMM=['jam pot','cheese press','loom','oven','beehive','pizza oven'];
// what A does with an object, or nothing
function padUse(o){const I=IT[o.k]||{};if(roseOn(o))return'pick roses';if(o.k=='rock'||I.fn)return'';if(I.cst)return'open';if(I.stl){const a=stlRd(o);return a?'take '+AN[a.k].g:'stall'}if(I.cert)return'read';if(o.k=='bed')return o.c?o.g>=growT(o)?'harvest':'':'plant '+CR[seed];if(o.sh||o.gr)return'pick up';if(o.k=='log fire')return Math.abs(me.x-o.x)>24?'sit':'add 3 wood';if(o.k=='tree')return o.f>=90&&FRUIT.includes(o.t)?'pick fruit':'shake';if(o.k=='wardrobe')return'wardrobe';if(I.bed)return'lie down';
 if(me.sc=='h'&&eatT(o.k)){const h=S.hd[me.id];return h?h.d?'put on the table':'':(o.in||[]).length?'eat':I.seats?'sit':''}
 if(inKit(me.sc)&&(I.st||I.seats)){const h=S.hd[me.id],L=o.in||[];if(I.seats)return h&&h.p?'serve':(!h||h.dt)&&o.ds&&o.ds.some(v=>v)?'take plates':'';if(I.st=='fridge')return h&&(h.x||!h.n)?'':'fridge';if(I.st=='rack')return h?h.dt?'put plates back':h.d&&!h.p?'put on a plate':'':'';if(I.st=='bin')return h&&!h.dt?'throw away':'';if(I.st=='counter'||I.st=='pass')return h?L.length<(I.st=='pass'?3:1)&&!h.dt?'put here':'':L.length?'take':'';if(I.st=='board')return h?h.n&&!h.x&&!L.length?'chop':'':o.done?'take':'';return o.done?h?'':'take':o.r?'':h?h.n?'put in':'':L.length?'take back':''}
 if(I.sit)return'sit';if(FARMM.includes(o.k))return'use';if(o.k=='rain bell')return'ring';if(I.ped)return'pedestal';if(I.say)return'touch';if(I.act)return'use';return''}
function padTargets(alt){const L=[],[dx,dy]=PDIR[me.d]||[0,1],px=me.x+dx*13,py=me.y+dy*9,sc=me.sc;
 const add=(x,y,r,cx,cy,l,f,pen=0,o)=>{if(dist(x,y,me.x,me.y)>r)return;L.push({x,y,cx,cy,l,f,o,s:dist(x,y,px,py)+pen})};
 for(const i in S.o){const o=S.o[i];if(o.s!=sc||notMy(o)||Math.abs(o.x-me.x)>90||Math.abs(o.y-me.y)>90)continue;const I=IT[o.k]||{};
  if(o.k=='pen'){if(alt){const e=Math.min(Math.abs(me.x-o.x),Math.abs(me.x-o.x-PT_),Math.abs(me.y-o.y),Math.abs(me.y-o.y-PT_));if(me.x>o.x-12&&me.x<o.x+PT_+12&&me.y>o.y-12&&me.y<o.y+PT_+12&&e<14)L.push({x:o.x+16,y:o.y+16,cx:o.x+16,cy:o.y+PT_,l:'pen',o,f:()=>openObj(o),s:34})}continue}
  if(alt){if(o.sh||o.gr||I.fix)continue;const s=o.k=='bed'?S0[1]:sprOf(o);add(o.x,I.wall?o.y+24:o.y,Math.max(34,s.width/2+20),o.x,o.y-(o.k=='bed'?0:s.height/2),'move, put away',()=>openObj(o),FLATK(o)?22:I.wall?10:0,o);continue}
  const l=padUse(o);if(!l&&o.k!='bed')continue;const s=o.sh||o.gr||o.k=='bed'?null:sprOf(o),ps=I.st=='pass';
  if(ps){const n=(o.in||[]).length,k=S.hd[me.id]?n:n-1;add(o.x,78,38,o.x,o.y-50+13*k,l,()=>goUse(o),0,o);continue}
  add(o.x,o.y+(me.sc=='c'?5:2),o.k=='bed'?30:I.water?70:Math.max(36,s?s.width/2+20:0),o.x,o.y-(s?Math.min(s.height/2,16):0),l,()=>me.sc=='c'&&(I.st||I.seats)?goUse(o):useObj(o),(o.k=='bed'?l?-3:14:0)+(o.k=='tree'&&l=='shake'?12:0)+(I.say||I.act?5:0)+(FLATK(o)&&o.k!='bed'?8:0),o)}
 for(const i in S.a){const a=S.a[i];if(a.by||aSc(a)!=sc||sc=='f'&&S.dis)continue;const x=a.dx==null?a.x:a.dx,y=a.dy==null?a.y:a.dy,K=AN[a.k]||{},rd=K.g&&a.t>=K.t,s=aSpr(a);if(a.k=='guest'&&(alt||a.hp==S.day))continue;
  add(x,y,Math.max(34,s.width/2+18),x,y-s.height/2,alt?a.n||a.k:a.k=='guest'?'say hi':rd?'take '+K.g:a.n||a.k,()=>{if(!S.a[a.i])return;if(a.k=='guest')req({k:'pet',i:a.i});else if(rd&&!alt)req({k:'col',i:a.i});else openAni(S.a[a.i])},rd?-6:7,null)}
 if(alt)return L;
 if(sc=='f'){if(S.crow&&!S.crow.l)add(S.crow.x,S.crow.y,60,S.crow.x,S.crow.y-5,'shoo!',()=>req({k:'crow'}),-30);if(S.hog&&!S.hog.p)add(S.hog.x,S.hog.y,38,S.hog.x,S.hog.y-6,'pet',()=>req({k:'hog'}),-10);{const u=ufoAt('f');if(u&&!u.up&&!u.sh)add(u.x+50,u.y+10,44,u.x,u.y-24,'saucer',openUfo)}add(HX,HY+6,28,HX,HY-14,'go in',GO.h);if(!isNight())add(HX-64,HY+36,30,HX-64,HY+6,'talk',openOrder);add(HX+53,HY+26,28,HX+53,HY+10,'mail',openMail);add(FW-28,332,38,FW-28,316,'map',openMap)}
 if(sc=='j'){if(SKI&&SKI.st=='wait')add(me.x,me.y,60,me.x,me.y,'go!',skiGo);return L}
 if(sc=='y'){for(const dx of[-70,0,70])add(YSP[0]+dx,YSP[1]+14,44,YSP[0]+dx,YSP[1]-30,'shop',()=>openTrunk());add(YSH[0]+50,YSH[1]+10,30,YSH[0],YSH[1]-20,'fly home',()=>flyAsk(1,1));add(YMOM[0]-4,YMOM[1]+12,22,YMOM[0],YMOM[1]-20,'talk',yMomTalk);add(YFR[0]+4,YFR[1]+13,20,YFR[0],YFR[1]-20,'talk',()=>ySay(2));add(YSF[0],YSF[1]+8,34,YSF[0],YSF[1]-14,'sit',ySeat);add(YTL[0],YTL[1]+10,24,YTL[0],YTL[1]-20,'look',openTele);add(me.x,me.y,60,me.x,me.y,'jump',yJump,30);return L}
 if(sc=='d'){add(LAD[0],LAD[1]+8,30,LAD[0],LAD[1]-20,'up',surface);for(const q of seaS_().q)if(q.st=='d')add(q.x,q.y,24,q.x,q.y-8,'take',()=>req({k:'spick',i:q.i}));const p=partner();if(p&&p.sc=='d')add(p.x,p.y,24,p.x,p.y-20,'share air',()=>req({k:'sair',b:p.id}),6);add(me.x,me.y,60,me.x,me.y,'dig',digSea,30);return L}
 if(sc=='k'){KST.forEach(([x,y],i)=>add(x+40,y+12,34,x,y-20,'ride',()=>cabGo(i)));add(LDG[0],LDG[1]+12,30,LDG[0],LDG[1]-20,'go in',GO.l);add(SKG[0],SKG[1]+12,34,SKG[0],SKG[1]-20,'ski',skiGate);add(KBR[0],KBR[1]+14,30,KBR[0],KBR[1]-20,'read',openSkiB);add(KPK[0],KPK[1]+26,44,KPK[0],KPK[1],'go',openMap)}
 if(ROAMSC.includes(sc))for(const id in ROAM){const p=ROAM[id].sc==sc&&fkAt(FK[id]);if(p&&p.sc==sc)add(p.x,p.y,46,p.x,p.y-20,'talk',()=>talkTo(id),-8)}if(inTown(sc))twPad(add);{const f=sc=='f'&&S.tw&&visWho(),p=f&&visAt(f);if(p)add(p.x,p.y,44,p.x,p.y-20,'talk',()=>talkTo(f.id),-8)}
 if(sc=='l'){add(38,116,26,22,90,'call',openPhone);for(const s of[-1,1])add(125+s*36,102,24,125+s*13,80,'sit',()=>sitAt(125+s*13,97,9,1));add(125,138,24,125,130,'channel',()=>req({k:'ltv'}));add(LDOOR,140,22,LDOOR,146,'out',leaveLodge)}
 if(sc=='m'){STALL.forEach((s,i)=>{const[a,b]=stFront(s);add(a,b,34,s[3],s[4]-20,'look',()=>openStall(i))});add(290,206,44,290,186,'make a wish',()=>req({k:'wish',s:'m',x:290,y:196}));add(668,216,30,668,186,'go in',GO.c);add(24,226,36,24,212,'map',openMap)}
 if(sc=='b'){add(445,-6,26,460,-20,'dive',dive);add(SBRD[0],SBRD[1]+12,30,SBRD[0],SBRD[1]-20,'read',openSea);add(24,106,36,24,94,'map',openMap);for(const[a,b,z]of[[252,82,-1],[272,82,-1],[283,102,3],[357,102,3],[351,18,1],[375,18,1]]){const pr=partner();if(pr&&pr.sit&&Math.abs(pr.x-a)<6&&Math.abs(pr.y-b)<8)continue;add(a,b<24?26:b,b<24?46:28,a,b-8,'sit',()=>sitAt(a,b,z,1))}}
 if(sc=='c'){const[w,h]=ROOM('c');add(CDX(),h-8,20,CDX(),h+26,' ',leaveCafe,4);add(CDX()+30,h-8,20,CDX()+30,h-14,S.cafe.open?'close the cafe':'open the cafe',()=>req({k:'copen'}),6);const g=Object.values(S.cu).find(g=>g.st==6&&!g.n);if(g&&me.x>cK())add(g.x,g.y,66,g.x,g.y+30,'take the order',()=>takeOrder(g),-26)}
 {const A=sc=='f'&&alV(carK(me));if(A&&!A.aw)add(A.x,A.y,36,A.x,A.y-26,alMine(A)?'answer':'talk',openAlien,alMine(A)?-10:3)}if(sc=='f')add(WKX-22,WKY+6,26,WKX-22,WKY-14,'workshop',GO.s);if(sc=='s'){ST_.forEach((z,i)=>add(z[1],z[2]+8,34,z[1],z[2]-26,z[0],()=>useSt(i)));add(SROOM[0]/2,SROOM[1]-6,22,SROOM[0]/2,SROOM[1]+26,' ',()=>go('f',WKX-22,WKY+14),4)}
 if(sc=='t'){add(GARG[0]-10,GARG[1]+8,60,GARG[0],GARG[1]-30,'garage',()=>openGarage());add(STRT[0],STRT[1]+8,50,STRT[0],STRT[1]-30,'race',openStart)}
 if(UG(sc)){add(LIFT[0],LIFT[1]+8,36,LIFT[0],LIFT[1]-26,'lift',openLift);if(sc=='u'&&!granHome())add(GUS[0],GUS[1],40,GUS[0],GUS[1]-20,gusCan()?'give':'talk',gusTalk);for(const i in S.o){const o=S.o[i];if(o.s==sc&&o.k=='rock'&&!o.br&&!(digT&&digT.i==o.i))add(o.x,o.y,38,o.x,o.y-14,'dig',()=>goDig(o),2,o)}}
 if(sc=='h'){const[w,h]=ROOM('h');add(w/2,h-6,22,w/2,h+26,' ',()=>GO.f(),4)}
 if(sc=='w'){if(!granHome())add(GRAN[0],GRAN[1],42,GRAN[0],GRAN[1]-20,granCan()?'give':'talk',()=>granTalk());WOODS.forEach((w,i)=>{if(Math.abs(w[1]-me.x)<40&&Math.abs(w[2]-me.y)<30&&!(chopT&&chopT.n==i)&&chopable(i))add(w[1],w[2],w[0]=='fallen log'?40:27,w[1],w[2]-12,'chop',()=>goChop(i),6)});add(MINE[0],MINE[1]+8,44,MINE[0],MINE[1]-40,'go in',()=>GO.u());add(24,GRAN[1],38,24,GRAN[1]-14,'map',openMap)}
 const w=!me.ani&&waterPt();if(w)L.push({x:w[0],y:w[1],cx:w[0],cy:w[1],l:'fish',f:()=>startFish(w[0],w[1]),s:30,w:1});return L}
const best=L=>L.reduce((a,b)=>!a||b.s<a.s?b:a,null);
// ---------- the menu at the bottom: down goes there, left and right choose, up once more is the task ----------
const seen_=e=>e&&e.getClientRects().length>0,barEls=()=>[...document.querySelectorAll('#bar button,#calm')].filter(seen_),taskEl=()=>[$('#ordt'),$('#ord')].find(seen_);
function padBar(dt){const L=barEls(),out=()=>{PAD.bar=0;padFocus(null);PAD.lx=PAD.ly=0;PAD.lxw=1;PAD.hold=1;return 1};if(!L.length||me.car||fs)return out();PAD.tg=null;PAD.cur=0;if(M_.d)mUp();
 let d=pDown('lf')||PAD.lx<-.55?'l':pDown('rg')||PAD.lx>.55?'r':pDown('up')||PAD.ly<-.55?'u':pDown('dn')||PAD.ly>.55?'d':'',go=0;if(d){PAD.rt-=dt;if(d!=PAD.rd||PAD.rt<=0){PAD.rt=d!=PAD.rd?.34:.12;go=1}}const nw=d!=PAD.rd;PAD.rd=d;PAD.lx=PAD.ly=0;PAD.bi=Math.min(PAD.bi||0,L.length-1);
 if(pHit('b'))return out();if(go&&PAD.bar==1&&(d=='l'||d=='r')){PAD.bi=(PAD.bi+(d=='l'?-1:1)+L.length)%L.length;beep(40,0,0,.03,2)}else if(go&&nw&&d=='u'){if(PAD.bar==1&&taskEl()){PAD.bar=2;beep(40,0,0,.03,2)}else return out()}else if(go&&nw&&d=='d'&&PAD.bar==2){PAD.bar=1;beep(40,0,0,.03,2)}
 const e=PAD.bar==2?taskEl():L[PAD.bi];if(!e)return out();if(PAD.el!=e||!e.classList.contains('pf'))padFocus(e);if(pHit('a')){audioStart();out();PAD.sig='';(e.id=='ord'&&e.querySelector('button')||e).click();return 1}
 for(const k of['lt','rt','mn','vw','x','y','lb','rb'])if(pHit(k)){out();return 0}return 1}
// ---------- every frame ----------
const curX=()=>me.x+PAD.ox,curY=()=>me.y+PAD.oy;
function padAim(){if(!PAD.on||!S||!started)return;mIn=true;overUI=false;let x,y;if(tool||PAD.cur){x=curX();y=curY()}else if(PAD.tg){x=PAD.tg.cx;y=PAD.tg.cy}else{x=-999;y=-999}M_.x=(x-camX)*Z;M_.y=(y-camY)*Z}
function padTick(dt){if(!started){const e=$('#tpad'),L=padList();if(e){let t=padErr?'controller problem: '+padErr:HIDP.msg||'controller: press any button on it. If it stays silent, click here';if(L.length){const g=L.find(g=>g.index==PAD.id)||L[0],n=pNorm(g),b=n.b.map((v,i)=>v?i:-1).filter(i=>i>=0);t='controller found: '+(g.id.replace(/\(.*/,'').trim()||'gamepad')+(b.length?', button '+b.join(' '):'')}if(e.textContent!=t){e.textContent=t;e.style.display=''}}}if(!padRead()||!PAD.on){if(PAD.on&&M_.d)mUp();return}const ch=document.activeElement&&document.activeElement.id=='chat';if(ch){if(pHit('b'))closeChat();return}
 if(pkind=='arc'&&arcPad(dt))return;if(padBox()){if(!PAD.lxw)PAD.hold=1;PAD.lxw=1;if(M_.d)mUp();const lx=PAD.lx,ly=PAD.ly;padWin(dt);PAD.lx=PAD.ly=0;return}
 if(!started||!S)return;if(PAD.bar&&padBar(dt))return;if(PAD.el)padFocus(null);if(PAD.lxw){PAD.sig='';if(Math.hypot(PAD.lx,PAD.ly)<.1)PAD.lxw=0;PAD.lx=PAD.ly=0}
 if(me.car){PAD.gas=PAD.gp&&PAD.gp.buttons[7]?PAD.gp.buttons[7].value||(pDown('rt')?1:0):0;PAD.brk=PAD.gp&&PAD.gp.buttons[6]?PAD.gp.buttons[6].value||(pDown('lt')?1:0):0;if(pHit('a')||pHit('rb'))nitro();if(pHit('x'))resetCar();if(pHit('y'))req({k:'horn'});if(pHit('b'))leaveRace();return}
 // the pointer
 if((PAD.rx||PAD.ry)&&!fs){if(!tool&&!PAD.cur){PAD.cur=1;const[a,b]=PDIR[me.d]||[0,1];PAD.ox=a*20;PAD.oy=b*16-8}const v=M_.d&&tool?105:170;PAD.ox+=PAD.rx*v*dt;PAD.oy+=PAD.ry*v*dt;PAD.cq=now}
 PAD.ox=Math.max(-VW*.44,Math.min(VW*.44,PAD.ox));PAD.oy=Math.max(-VH*.46,Math.min(VH*.4,PAD.oy));
 if(PAD.cur&&!tool&&(PAD.lx||PAD.ly)&&!PAD.rx&&!PAD.ry&&now-(PAD.cq||0)>.35)PAD.cur=0;
 if(tool&&PAD.tl!=tool){const[a,b]=PDIR[me.d]||[0,1];PAD.ox=a*30;PAD.oy=b*26}PAD.tl=tool;
 if((PAD.lx||PAD.ly)&&me.sit&&!fs)stand();if(PAD.lx||PAD.ly)still=false;
 // aim
 if(M_.d&&!tool&&!PAD.cur){const L=padTargets().filter(t=>t.o&&t.o.k=='bed'&&(M_.md!='p'?t.l=='harvest':1)&&(M_.md!='h'?t.l.startsWith('plant'):1)&&t.o.i!=lastBed);const b=best(L);if(b)PAD.tg=b}
 else PAD.tg=fs||me.by||carried()||tool||PAD.cur?null:me.sit?(w=>w?{cx:w[0],cy:w[1],l:'fish',f:()=>startFish(w[0],w[1]),w:1}:{cx:me.x,cy:me.y-20,l:'stand up',f:stand})(me.ps!='lie'&&waterPt()):best(padTargets());
 padAim();
 if(pHit('a')){audioStart();if(fs)fishClick();else if(me.tr){if(S.o[me.tr.i])tramp(S.o[me.tr.i])}else if(me.by||carried())click(false);else{M_.d=true;M_.t=now;lastBed=0;M_.md='';M_.dn=0;if(tool||PAD.cur)click(false);else if(PAD.tg){const t=PAD.tg;t.f();if(!t.o||t.o.k!='bed')M_.d=false}else M_.d=false}M_.go=false}
 else if(pUp('a')&&M_.d)mUp();if(M_.d)M_.go=false;
 if(pHit('b')){if(fs)endFish();else if(tool&&tool.o)tool.o=null;else if(tool)setTool(null);else if(PAD.cur)PAD.cur=0;else if(me.sit)stand();else if(q)q=null}
 if(pHit('x')&&!fs){if(tool)padFlip();else if(PAD.cur)click(true);else{const t=best(padTargets(1));if(t){PAD.sig='';t.f()}else toast('Nothing to move here')}}
 if(pHit('y')&&!fs&&!tool){const p=partner();if(!p)toast('Your friend is not here yet');else if(p.sc!=me.sc||dist(p.x,p.y,me.x,me.y)>90)toast('Come closer to your friend');else if(!p.by){PAD.sig='';openSoc(p)}}
 if(pHit('rb'))spaceAct();if(pHit('lb')&&tool)padFlip();
 for(const[k,t]of[['lt','bag'],['rt','shop'],['mn','menu'],['vw','book'],['up','map'],['rg','emo']])if(pHit(k)){padOpen(t);return}
 if(pHit('dn')){if(tool)setTool(null);if(fs)endFish();PAD.bar=1;PAD.rd='d';PAD.rt=.4;PAD.tg=null;PAD.cur=0;sfx(3);return}
 if(pHit('lf')){PAD.sig='';if(me.sc=='h')openHouse();else if(me.sc=='c')openPaint();else if(me.sc=='w')fireTool();else if(me.sc=='m'||me.sc=='s'||me.sc=='t'||UG(me.sc))toast('Nothing can be moved here');else{const O=me.sc=='f'?['bed','pen','move']:['move'],i=tool?O.indexOf(tool.t):-1;setTool(i+1<O.length?{t:O[i+1]}:null)}}
 // a little shake in the hands
 if(fs&&fs.ph==1&&PAD.fp!=1)rum(.5,.9,260);PAD.fp=fs?fs.ph:0;if(shake>1.2&&!(PAD.sh>1.2))rum(.8,.5,220);PAD.sh=shake}
function padFlip(){if(tool.t=='pen'||tool.t=='bed'||tool.t=='place'&&IT[tool.n].lay){tool.er=!tool.er;tool.lx=null;hint()}else{turnIt()}}
function padHint(){const g=k=>`<em class="pg">${pg(k)}</em>`,e=tool.t=='pen'||tool.t=='bed'||tool.t=='place'&&IT[tool.n].lay;return{ray:'shoot, once a day',fire:theFire()?'move the fire here':`make a fire here, <b>${FIREC} wood</b>`,bed:tool.er?'take the bed away, hold for many':`dig a bed, <b>$${bedPrice()}</b>, hold to dig many`,pen:tool.er?'hold to take squares away':`add a square, <b>$${PENP}</b>, hold to draw`,move:'pick up, then put down',place:tool.t=='place'&&e?tool.er?'hold to wipe the path away':'hold and walk to draw':`place: <b>${tool.n}</b>`}[tool.t].replace(/^/,g('a')+' ')+`${tool.t=='move'&&!tool.o?'':` &nbsp; ${g('lb')} ${e?tool.er?'draw':'erase':'turn'}`} &nbsp; ${g('b')} done`}
// ---------- the sign over the thing ----------
function padDraw(){if(!PAD.on||panel||!started||me.zz)return;if(tool||PAD.cur){const x=Math.round(curX()),y=Math.round(curY());C.fillStyle=OUT;for(const[a,b,w,h]of[[-1,-7,3,5],[-1,3,3,5],[-7,-1,5,3],[3,-1,5,3]])C.fillRect(x+a,y+b,w,h);C.fillStyle='#fff';for(const[a,b,w,h]of[[0,-6,1,3],[0,4,1,3],[-6,0,3,1],[4,0,3,1]])C.fillRect(x+a,y+b,w,h);return}
 const sign=(x,y,k,l)=>{x=Math.round(x);y=Math.round(y);C.fillStyle=OUT;pxe(x,y,7,7);C.fillStyle=PC[PAD.t][k];pxe(x,y,6,6);LBL.push([x,y+3,pg(k),8,'#fff']);if(l)LBL.push([x,y+14,l,7,'#fff'])};
 if(me.by||carried()){sign(me.x,me.y-62,'a',me.by?'jump off':'throw');return}if(fs)return;const t=PAD.tg;if(!t||M_.d&&t.o&&t.o.k=='bed')return;
 let top=t.cy-14;if(t.o&&t.o.k!='bed'){const s=t.o.sh||t.o.gr?icoOf(t.o.k):sprOf(t.o);top=Math.min(top,t.o.y-Math.min(s.height,46)-(IT[t.o.k]&&IT[t.o.k].st=='pass'?0:4))}else if(t.o)top=t.o.y-24;const b=Math.round(Math.sin(now*4));if(!t.l){return}sign(t.w&&me.sit?me.x:t.cx,Math.max(camY+12,(t.w&&me.sit?me.y-52:top-6)+b),'a',t.l)}
// ---------- help ----------
const PADHELP=[['ls','walk'],['rs','move the pointer: place things, draw paths, choose where to fish'],['a','use what is in front of you: plant, harvest, sit, fish, cook, serve. hold and walk to do many beds'],['b','back, close, put the tool away, stand up'],['x','move a thing or put it in the bag'],['y','your friend: hug, kiss, kick...'],['rb','put down, get off an animal'],['lb','turn a thing, or erase'],['lt','bag'],['rt','shop and seeds'],['up','map'],['rg','emotes'],['lf','bed, pen, move. in a room: walls and floor. in the forest: a fire'],['dn','the menu at the bottom, then left and right. up from there: the task'],['vw','book and awards'],['mn','game menu'],['rt','in a race: gas. '+'the left one is the brake'],['a','in a race: boost'],['x','in a race: back on the road'],['y','in a race: horn'],['rs','in the garage: turn the car']];
function padState(){const e=$('#pst');if(!e)return;const L=padList(),b=L.length?pNorm(L.find(g=>g.index==PAD.id)||L[0]).b:[],on=Object.keys(PI).filter(k=>b[pIdx(k)]);e.className=L.length?'ok':'';e.innerHTML=L.length?'Found: <b>'+esc(L.map(g=>g.id.replace(/\(.*/,'').trim()||'controller').join(', '))+'</b>'+(on.length?' &nbsp; pressed: '+on.map(k=>`<em class="pg">${pg(k)}</em>`).join(' '):' &nbsp; press something to check it'):'The browser does not see a controller. Connect it, click on this page and press any button on it.'}
function openPad(){openP('<h2>Controller</h2><p id="pst"></p>');padState();const tm=setInterval(()=>$('#pst')?padState():clearInterval(tm),120);const d=document.createElement('div');d.className='padh';d.innerHTML=PADHELP.map(([k,t])=>`<div><em class="pg" style="${PC[PAD.t][k]?'background:'+PC[PAD.t][k]+';color:#fff':''}">${k=='ls'?'left stick':k=='rs'?'right stick':pg(k)}</em><span>${t}</span></div>`).join('');win.append(d);const p=document.createElement('p');p.style.cssText='margin:12px 0;max-width:640px';p.innerHTML=`In windows: arrows or the left stick to choose, <b>${pg('a')}</b> to press, <b>${pg('b')}</b> to close, <b>${pg('lb')}</b> and <b>${pg('rb')}</b> to turn the pages.`;const q=document.createElement('p');q.style.cssText='margin:0 0 12px;max-width:640px';q.id='hidm';q.innerHTML='If it is still silent, use the other way: click the button, choose your controller in the small list of the browser and press Connect.';const w_=btn('Connect the other way',()=>hidAsk().then(()=>{const e=$('#hidm');if(e)e.textContent=HIDP.msg||'Connected! Press any button on it.'}));w_.style.marginBottom='14px';$('#pst').after(q,w_);win.append(p,btn('Got it',closeP,'go'))}
const PBAR={Bag:'lt',Shop:'rt','Go to':'up',Emotes:'rg',Book:'vw',Menu:'mn',Do:'dn',Paint:'lf',Room:'lf',Bed:'lf',Fire:'lf'};
