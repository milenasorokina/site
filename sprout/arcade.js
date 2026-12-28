'use strict';
// ---------- the game centre: who is here today ----------
const GSPOT=[[56,206,1,'hk'],[116,206,1,'hk'],[56,278,1,'hk'],[204,176,2,'pl'],[298,170,3,'pl'],[82,98,1,'sh'],[34,110,1,'cl'],[430,262,1,'bw'],[508,262,1,'bw'],[340,166,0,'st']];
function gcNpc(){return[]}function gcSlot(i){return GSPOT[i]}function gcDraw(){}function gcClick(x,y){const i=TRM.ng.it.findIndex(([k,a,b])=>/hockey|pool|claw|shooter/.test(k)&&Math.abs(x-a)<44&&y<b&&y>b-60);if(i<0&&x<392)return 0;toast('The machines are being switched on. Come back very soon!');return 1}function openPrz(){}function arcEv(){}function arcTick(dt){shopTick()}
function gcPad(){}
