'use strict';
// ---------- letters made of pixels, for the garage ----------
const PXF={A:'ehhvhhh',B:'uhhuhhu',C:'ehggghe',D:'uhhhhhu',E:'vgguggv',F:'vgguggg',G:'ehgnhhe',H:'hhhvhhh',I:'e44444e',J:'72222ic',K:'hikokih',L:'ggggggv',M:'hrllhhh',N:'hhpljhh',O:'ehhhhhe',P:'uhhuggg',Q:'ehhhlid',R:'uhhukih',S:'fgge11u',T:'v444444',U:'hhhhhhe',V:'hhhhha4',W:'hhhllla',X:'hha4ahh',Y:'hhha444',Z:'v1248gv',0:'ehjlphe',1:'4c4444e',2:'eh1248v',3:'v2421he',4:'26aiv22',5:'vgu11he',6:'68guhhe',7:'v124888',8:'ehhehhe',9:'ehhf12c','.':'00000cc',',':'0000c48',"'":'c480000','!':'4444004','?':'eh12404','-':'000v000','$':'4fke5u4','/':'01248g0','+':'044v440',':':'0cc0cc0','%':'op248j3','×':'0ha4ah0','(':'2488842',')':'8422248','●':'0evvve0','○':'0ehhhe0','›':'8421248','‹':'2484842'};
for(const k in PXF)PXF[k]=PXF[k].replace(/ /g,'');
const pxW=t=>[...t].reduce((a,c)=>a+(c==' '?4:c=='.'||c==','||c=="'"||c==':'||c=='!'?4:6),0)-1;
function pxDraw(X,t,x,y,c){X.fillStyle=c;for(const ch of String(t).toUpperCase()){const g=PXF[ch];if(g)for(let j=0;j<7;j++){const v=parseInt(g[j],32);for(let i=0;i<5;i++)if(v>>(4-i)&1)X.fillRect(x+i,y+j,1,1)}x+=ch==' '||ch=='.'||ch==','||ch=="'"||ch==':'||ch=='!'?4:6}return x}
// a line of pixel letters as an element. It takes the colour of the text around it, the real words stay inside for reading
const _pxt={};function pxT(t,s=2){t=String(t);const k=t.toUpperCase(),w=pxW(k);let u=_pxt[k+s];if(!u){const c=document.createElement('canvas');c.width=w*s;c.height=7*s;const x=c.getContext('2d');x.scale(s,s);pxDraw(x,k,0,0,'#fff');u=_pxt[k+s]=c.toDataURL()}return`<i class="pt" style="width:${w*s}px;height:${7*s}px;-webkit-mask-image:url(${u});mask-image:url(${u})">${t}</i>`}
// words become pixel letters, pictures between them stay
const pxH=(h,s=2)=>String(h).replace(/(^|>)([^<>]+)(?=<|$)/g,(m,a,t)=>a+(t.trim()?pxT(t.trim(),s):t));
