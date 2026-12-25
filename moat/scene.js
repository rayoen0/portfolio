/* The drawing around the words: sky, shore, the water seen from above, then the cut and everything under it.
   All numbers are units of the picture (1440 wide on a computer, 390 on a phone). It is drawn once, in layers, so that
   move.js can lift the water, drop the bridge and sink the icons without drawing anything again. */
(function(){
var M=window.Moat=window.Moat||{},root=document.documentElement,$=function(i){return document.getElementById(i);},t=function(k){return M.t?M.t(k):'';};
var DESK={W:1440,H:4820,hor:712,rise:60,cut:1958,
  bank:{top:638,x:836,side:36,base:838,rise:68},moon:[640,92,23],
  phone:[944,46,370,783],lapY:821,
  bobs:[['tiktok',742,846,82,-17],['x',902,790,54,16],['youtube',1370,806,76,13]],
  sink:[['instagram',1236,2226,196,-13,1,66],['tiktok',792,2420,150,21,.93],['youtube',1210,2606,166,14,.86,150],['x',470,2716,122,-24,.8]],
  rope:[1040,2800],tiles:[['reels',628,3690,-15,1.25],['explore',868,3806,12,1.25]],
  wallL:[[0,64],[300,58],[700,84],[1200,70],[1700,96],[2200,82],[2640,92]],wallR:[[0,1384],[400,1376],[900,1352],[1500,1372],[2000,1350],[2640,1362]],
  floor:[[0,4506],[150,4486],[330,4500],[520,4534],[720,4520],[900,4538],[1080,4512],[1260,4484],[1440,4500]],back:[[0,4440],[200,4462],[430,4448],[660,4478],[880,4456],[1120,4474],[1300,4440],[1440,4452]],
  dug:[['instagram',262,4478,196,-19],['tiktok',566,4536,124,23],['x',892,4528,112,-14],['youtube',1158,4484,172,15]],
  shafts:[[300,150,-120,900],[620,90,-200,1150],[860,190,-250,820],[1190,110,-300,1050]]};
var PH={W:390,H:4200,hor:896,rise:44,cut:2002,
  bank:null,moon:[350,34,10],
  phone:[41.5,382,310,657],lapY:1033,
  bobs:[['tiktok',30,1086,46,-19],['youtube',356,1076,50,14]],
  sink:[['instagram',302,2300,104,-13,1],['tiktok',92,2380,82,21,.93],['youtube',286,2496,92,14,.86,70],['x',134,2560,66,-24,.8]],
  rope:[195,2964,2926],tiles:[['reels',104,3530,-14,.86],['explore',276,3580,11,.86]],
  wallL:[[0,8],[500,6],[1100,10],[1600,8],[2040,12]],wallR:[[0,383],[500,385],[1100,379],[1600,383],[2040,378]],
  floor:[[0,3994],[50,3986],[110,3998],[175,4010],[240,4002],[310,3990],[390,3998]],back:[[0,3966],[70,3976],[150,3964],[230,3978],[320,3964],[390,3970]],
  dug:[['instagram',58,3984,82,-19],['tiktok',150,4008,48,23],['x',238,4004,44,-14],['youtube',324,3986,70,15]],
  shafts:[[60,60,-60,420],[180,80,-110,520],[320,50,-120,460]]};

var seed;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
var f=function(n){return (+n).toFixed(1);};
/* a soft line through points */
function soft(p,move){var d=(move===false?'L':'M')+f(p[0][0])+' '+f(p[0][1]);for(var i=0;i<p.length-1;i++){var a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+='C'+f(b[0]+(c[0]-a[0])/6)+' '+f(b[1]+(c[1]-a[1])/6)+' '+f(c[0]-(e[0]-b[0])/6)+' '+f(c[1]-(e[1]-b[1])/6)+' '+f(c[0])+' '+f(c[1]);}return d;}
function cutY(x,L){var k=L.W<500?.42:1;return L.cut+Math.sin(x/(236*k)+.6)*4.5*k+Math.sin(x/(97*k)+2)*2.6*k;}
function wave(L,x0,x1,dy,step){var d='';for(var x=x0;x<=x1+step;x+=step)d+=(x===x0?'M':'L')+f(x)+' '+f(cutY(x,L)+dy);return d;}
/* a column of bubbles, each its own small picture. Drawn where the still picture has them; move.js lets them rise from y to y-h */
function bubbles(x,y,n,s,h){var o='';for(var i=0;i<n;i++){var t=(i+.4)/n,g=.3+.7*t,r=s*g*(.65+.5*rnd()),w=Math.max(1,s*.13),R=r+w,bx=x+Math.sin(i*1.9+x)*s*1.5+(rnd()-.5)*s,by=y-h*t;
  o+='<svg class="bu" viewBox="'+f(-R)+' '+f(-R)+' '+f(2*R)+' '+f(2*R)+'" style="left:'+f(bx-R)+'px;top:'+f(by-R)+'px;width:'+f(2*R)+'px;height:'+f(2*R)+'px;--b:'+f(h*t)+'px;--c:'+f(-h*(1-t))+'px;--s0:'+(.3/g).toFixed(2)+';--s1:'+(1/g).toFixed(2)+';--o:'+f(.95-.35*t)+';--t:'+f(4+(i*7+n)%4)+'s;--p:'+t.toFixed(3)+'"><circle r="'+f(r)+'" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".62" stroke-width="'+f(w)+'"/><path d="M'+f(-r*.52)+' '+f(-r*.12)+'A'+f(r*.54)+' '+f(r*.54)+' 0 0 1 '+f(-r*.06)+' '+f(-r*.53)+'" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="'+f(Math.max(1,r*.17))+'" stroke-linecap="round"/></svg>';}return o;}
/* one thing in the water: a square drawing of side 2h, standing with its middle at x,y */
function thing(cls,x,y,h,inner,more){return '<svg class="'+cls+'" viewBox="'+f(-h)+' '+f(-h)+' '+f(2*h)+' '+f(2*h)+'" style="left:'+f(x-h)+'px;top:'+f(y-h)+'px;width:'+f(2*h)+'px;height:'+f(2*h)+'px;'+(more||'')+'">'+inner+'</svg>';}
function icon(n,s){return '<image href="img/apps/'+n+'.jpg" x="'+(-s/2)+'" y="'+(-s/2)+'" width="'+s+'" height="'+s+'" clip-path="inset(0 round '+f(s*.225)+'px)"/>';}
/* a reflection: the thing itself upside down, pulled sideways and broken up by the water, gone after a short way */
var RN=0;
function refl(x,y,w,h,inner,op,small,sd){var n='r'+(RN++),k=small?2:1;sd=sd||7+RN;
  return '<defs><linearGradient id="'+n+'g" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="'+y+'" y2="'+(y+h)+'"><stop stop-color="#fff"/><stop offset=".35" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="'+n+'m" maskUnits="userSpaceOnUse" x="'+(x-w)+'" y="'+(y-10)+'" width="'+w*3+'" height="'+(h+20)+'"><rect x="'+(x-w)+'" y="'+(y-10)+'" width="'+w*3+'" height="'+(h+20)+'" fill="url(#'+n+'g)"/></mask>'+
   '<filter id="'+n+'f" filterUnits="userSpaceOnUse" x="'+(x-w*.2)+'" y="'+(y-10)+'" width="'+w*1.4+'" height="'+(h+20)+'" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="'+.007*k+' '+.052*k+'" numOctaves="2" seed="'+sd+'" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="'+56/k+'" xChannelSelector="R" yChannelSelector="A" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 5.500 0 0 -1.900" result="b"/><feComposite in="d" in2="b" operator="in"/><feGaussianBlur stdDeviation="'+4.5/k+' '+1.8/k+'"/></filter></defs><g mask="url(#'+n+'m)" opacity="'+op+'"><g filter="url(#'+n+'f)">'+inner+'</g></g>';}
/* where words stand, in units of the picture: the water stays calm there */
function calmBoxes(L,u,x0){var pr=$('pic').getBoundingClientRect(),o=[];document.querySelectorAll('h1,.says p,.says small,.s2 h2,.s2 p,.swim .dry,.s3 p,.s4 h2,.s4 p,.end strong,footer p,footer a').forEach(function(e){var g=document.createRange();g.selectNodeContents(e);[g.getBoundingClientRect()].forEach(function(r){o.push([(r.left-pr.left)/u+x0,(r.top-pr.top)/u,(r.right-pr.left)/u+x0,(r.bottom-pr.top)/u]);});});return o;}
function hit(L,xa,xb,y,p){return L._calm.some(function(b){return xb>b[0]-p&&xa<b[2]+p&&y>b[1]-p*.7&&y<b[3]+p;});}
function surf(id,L){var y0=L.hor;return '<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="'+y0+'" y2="'+(L.cut+12)+'"><stop style="stop-color:var(--s0)"/><stop offset=".3" style="stop-color:var(--s1)"/><stop offset=".72" style="stop-color:var(--s2)"/><stop offset="1" style="stop-color:var(--s3)"/></linearGradient>';}

function scene(L,x0,x1){
  var small=L.W<500,o='',i,y,x,hor=L.hor,VW=x1-x0,dark=matchMedia('(prefers-color-scheme:dark)').matches;
  seed=4711;
  var lay='',put=function(id,a,b){lay+='<svg id="'+id+'" viewBox="'+x0+' '+a+' '+VW+' '+(b-a)+'" preserveAspectRatio="none" style="top:calc('+a+'*var(--u));height:calc('+(b-a)+'*var(--u))">'+o+'</svg>';o='';};
  var q=small?.22:1,dep=L.H-L.cut,stops=[[0,'--d0'],[150*q,'--d1'],[300*q,'--d2'],[640,'--d3'],[1050,'--d4'],[small?1400:1650,'--d5'],[small?1800:2250,'--d6'],[small?2198:2862,'--d7']];
  o+='<defs>'+surf('gs',L)+'<linearGradient id="gk" x2="0" y2="1"><stop style="stop-color:var(--sky)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient>'+
   '<linearGradient id="gd" x2="0" y2="1">'+stops.map(function(s){return '<stop offset="'+(s[0]/dep).toFixed(4)+'" style="stop-color:var('+s[1]+')"/>';}).join('')+'</linearGradient>'+
   '<linearGradient id="gr" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
   '<linearGradient id="ge" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="'+L.cut+'" y2="'+(L.cut+dep*.62)+'"><stop stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity=".07"/></linearGradient>'+
   '<filter id="bl" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="'+(small?7:16)+'"/></filter><filter id="b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="'+(small?26:60)+'"/></filter><filter id="b3" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="'+(small?4:8)+'"/></filter></defs>';
  /* sky */
  o+='<rect x="'+x0+'" width="'+VW+'" height="'+(hor+4)+'" fill="url(#gk)"/>';
  if(dark){for(i=0;i<(small?60:130);i++){x=x0+rnd()*VW;y=rnd()*hor*.86;if(!hit(L,x,x,y,small?8:12))o+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(.5+rnd()*rnd()*1.5)+'" fill="#E2EDF4" opacity="'+f(.2+rnd()*.55)+'"/>';}
    var m=L.moon;o+='<circle cx="'+m[0]+'" cy="'+m[1]+'" r="'+m[2]*3.4+'" fill="#9CC6E2" opacity=".12" filter="url(#bl)"/><path transform="translate('+m[0]+' '+m[1]+') rotate(-28) scale('+m[2]+')" d="M.5-.866A1 1 0 1 0 .5 .866A.95 .95 0 0 1 .5-.866Z" fill="#E8F1F7"/>';}
  /* the far shore */
  var hh=small?46:104,pt=function(k,h,ph){var p=[];for(var x=x0-40;x<=x1+80;x+=small?34:86)p.push([x,L.hor-h*(.55+.45*Math.sin(x/(small?60:170)*k+ph))]);return soft(p)+'L'+(x1+90)+' '+(L.hor+6)+'L'+(x0-50)+' '+(L.hor+6)+'Z';};
  o+='<path d="'+pt(1,hh,1.2)+'" style="fill:var(--hills)" opacity=".75"/><path d="'+pt(1.7,hh*.55,.4)+'" style="fill:var(--hills2)"/>';
  put('sky',0,hor+10);
  /* the water from above */
  o+='<rect x="'+x0+'" y="'+hor+'" width="'+VW+'" height="'+(L.cut+14-hor)+'" fill="url(#gs)"/><rect x="'+x0+'" y="'+hor+'" width="'+VW+'" height="'+(small?1.2:2)+'" fill="#fff" opacity="'+(dark?.25:.8)+'"/>';
  var span=L.cut-hor,N=small?120:210;
  for(i=0;i<N;i++){var t=Math.pow(rnd(),.78),len=(small?.5:1)*(12+128*t)*(.6+.8*rnd()),a=(small?.6:1)*(.7+5*t);y=hor+8+t*(span-34);x=x0+rnd()*VW;
    if(L.bank&&x<L.bank.x+52&&y>L.bank.base-96&&y<L.bank.base+190)continue;
    if(hit(L,x,x+len,y,small?9:24))continue;
    o+='<path d="M'+f(x)+' '+f(y)+'q'+f(len/4)+' '+f(-a*1.6)+' '+f(len/2)+' 0t'+f(len/2)+' 0" fill="none" style="stroke:var('+(i%3?'--ripl':'--rips')+')" stroke-width="'+f((small?.7:1)*(.9+2.1*t))+'" stroke-linecap="round" opacity="'+((i%3?.72:.42)*(dark?.45:1)).toFixed(2)+'"/>';}
  put('surf',hor,L.cut+14);
  /* the shore the words stand on; move.js cuts it off at the water, wherever that stands */
  if(L.bank){var B=L.bank,by=B.base,j='';
    o+='<path d="M'+x0+' '+(B.top-10)+'H'+(B.x+B.side)+'L'+B.x+' '+(B.top+12)+'H'+x0+'Z" style="fill:var(--cope)"/><path d="M'+(B.x+B.side)+' '+(B.top-10)+'L'+B.x+' '+(B.top+12)+'V'+(by+30)+'L'+(B.x+B.side)+' '+(by+6)+'Z" style="fill:var(--wall2)"/><rect x="'+x0+'" y="'+(B.top+12)+'" width="'+(B.x-x0)+'" height="240" style="fill:var(--wall)"/><rect x="'+x0+'" y="'+(B.top+12)+'" width="'+(B.x-x0)+'" height="9" style="fill:var(--cope2)"/>';
    for(var r=0;r<5;r++){y=B.top+21+r*50;j+='M'+x0+' '+(y+50)+'H'+B.x;for(x=B.x-(r%2?52:104);x>x0;x-=104)j+='M'+x+' '+y+'v50';}
    o+='<path d="'+j+'" fill="none" style="stroke:var(--joint)" stroke-width="2" opacity=".5"/><path d="M'+B.x+' '+(B.top+71)+'l'+B.side+' -20M'+B.x+' '+(B.top+121)+'l'+B.side+' -20M'+B.x+' '+(B.top+171)+'l'+B.side+' -20" style="stroke:var(--joint)" stroke-width="2" opacity=".5"/>';
    put('wall',B.top-12,B.top+252);
    var bw=function(dy){var p=[];for(var x=x0-20;x<=B.x;x+=46)p.push([x,by+dy+Math.sin(x/61)*3.2]);p.push([B.x+4,by+dy+4]);p.push([B.x+B.side+4,by+dy-20]);return p;};
    o+='<path d="'+soft(bw(6))+'" fill="none" stroke="#fff" stroke-width="3.500" opacity="'+(dark?.4:.95)+'" stroke-linecap="round"/><path d="'+soft(bw(17))+'" fill="none" stroke="#fff" stroke-width="2" opacity="'+(dark?.16:.5)+'"/>';
    o+=refl(x0,by+16,B.x+B.side-x0,96,'<path d="M'+(x0-60)+' '+(by-10)+'H'+(B.x+B.side)+'V'+(by+70)+'L'+B.x+' '+(by+100)+'H'+(x0-60)+'Z" fill="'+(dark?'#0A131A':'#0B4A60')+'"/>',dark?.6:.34);put('bankw',by-40,by+140);}
  /* the phone in the water, seen in the water */
  var P=L.phone,cx=P[0]+P[2]/2,fy=P[1]+P[3],e=small?.8:1;
  var rh=small?120:230,rx=P[0],rw=P[2],rr=small?46:56,bz=small?5:8;
  o+='<ellipse cx="'+cx+'" cy="'+(fy+2)+'" rx="'+rw*.47+'" ry="'+(small?5:9)+'" fill="#04161D" opacity="'+(dark?.6:.34)+'" filter="url(#b3)"/>'+refl(rx,fy-6,rw,rh,'<path d="M'+rx+' '+(fy+rh)+'V'+(fy+rr*.4)+'Q'+rx+' '+(fy-8)+' '+(rx+rr)+' '+(fy-8)+'H'+(rx+rw-rr)+'Q'+(rx+rw)+' '+(fy-8)+' '+(rx+rw)+' '+(fy+rr*.4)+'V'+(fy+rh)+'Z" fill="'+(dark?'#05090C':'#0A2B37')+'"/><path d="M'+(rx+bz)+' '+(fy+rh)+'V'+(fy+rr*.45)+'Q'+(rx+bz)+' '+(fy+bz)+' '+(rx+rr)+' '+(fy+bz)+'H'+(rx+rw-rr)+'Q'+(rx+rw-bz)+' '+(fy+bz)+' '+(rx+rw-bz)+' '+(fy+rr*.45)+'V'+(fy+rh)+'Z" fill="'+(dark?'#2F6C97':'#2F9FC4')+'"/>',dark?.8:.72,small);
  put('phw',fy-70,fy+rh+30);
  [[.6,1],[.74,.62],[.92,.34]].forEach(function(k){o+='<ellipse cx="'+cx+'" cy="'+(L.lapY+6)+'" rx="'+f(P[2]*k[0]*(small?.86:1))+'" ry="'+f(P[2]*k[0]*.085)+'" fill="none" stroke="#fff" stroke-width="'+f(2.4*e)+'" opacity="'+(k[1]*(dark?.4:.9)).toFixed(2)+'"/>';});
  put('rings',L.lapY-60,L.lapY+70);

  /* ---------- the cut ---------- */
  var bottom=L.H,st=small?8:16;
  o+='<path d="'+wave(L,x0-20,x1+20,small?-7:-16,st)+'V'+(L.cut+40)+'H'+(x0-20)+'Z" fill="#fff" opacity="'+(dark?.12:.34)+'"/>';
  o+='<clipPath id="uw"><path d="'+wave(L,x0-20,x1+20,0,st)+'V'+bottom+'H'+(x0-20)+'Z"/></clipPath><g clip-path="url(#uw)"><rect x="'+x0+'" y="'+(L.cut-20)+'" width="'+VW+'" height="'+(dep+20)+'" fill="url(#gd)"/>';
  o+='<path d="'+wave(L,x0-20,x1+20,small?9:22,st)+'" fill="none" stroke="#fff" stroke-width="'+(small?4:9)+'" opacity=".16"/><path d="'+wave(L,x0-20,x1+20,small?20:50,st)+'" fill="none" stroke="#fff" stroke-width="'+(small?2:4)+'" opacity=".1"/>';
  L.shafts.forEach(function(s){o+='<path d="M'+s[0]+' '+(L.cut-10)+'h'+s[1]+'l'+(s[2]+s[1]*.7)+' '+s[3]+'h'+(-s[1]*2.6)+'Z" fill="url(#gr)" style="opacity:var(--shaft)" filter="url(#bl)"/>';});
  /* walls of the moat */
  var wl=L.wallL.map(function(p){return [p[1],L.cut-30+p[0]];}),wr=L.wallR.map(function(p){return [p[1],L.cut-30+p[0]];}),wb=small?34:78,bw2=small?56:132,jn='';
  var pl=soft(wl)+'L'+(x0-20)+' '+(wl[wl.length-1][1]+90)+'V'+(L.cut-30)+'Z',pr=soft(wr)+'L'+(x1+20)+' '+(wr[wr.length-1][1]+90)+'V'+(L.cut-30)+'Z';
  for(y=L.cut,i=0;y<L.H;y+=wb,i++){jn+='M'+x0+' '+y+'H'+x1;for(x=Math.floor(x0/bw2)*bw2+(i%2?bw2/2:0);x<x1;x+=bw2)jn+='M'+x+' '+y+'v'+wb;}
  o+='<clipPath id="wa"><path d="'+pl+pr+'"/></clipPath><path d="'+pl+pr+'" fill="#021118" opacity=".36"/><g clip-path="url(#wa)"><path d="'+jn+'" fill="none" stroke="url(#ge)" stroke-width="'+(small?1:2)+'" opacity=".5"/></g><path d="'+soft(wl)+soft(wr)+'" fill="none" stroke="url(#ge)" stroke-width="'+(small?1.5:3)+'"/>';
  /* what floats in it */
  for(i=0;i<(small?50:130);i++){y=L.cut+dep*(.12+.78*rnd());x=x0+rnd()*VW;if(hit(L,x,x,y,small?6:14))continue;o+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f((small?.7:1)*(.8+rnd()*1.9))+'" fill="#CFE9F2" opacity="'+(.1+rnd()*.28).toFixed(2)+'"/>';}
  /* the bell's light and its rope */
  var R=L.rope;o+='<ellipse cx="'+R[0]+'" cy="'+(R[1]+(small?260:420))+'" rx="'+(small?200:460)+'" ry="'+(small?230:470)+'" fill="#7CC9E2" opacity="'+(dark?.2:.26)+'" filter="url(#b2)"/>';
  o+='<path d="M'+R[0]+' '+(R[2]||L.cut-20)+'V'+(R[1]+10)+'" stroke="#BFE0EC" stroke-width="'+(small?2.5:5)+'" opacity=".62"/><path d="M'+R[0]+' '+(R[2]||L.cut-20)+'V'+(R[1]+10)+'" stroke="#0B3442" stroke-width="'+(small?2.5:5)+'" stroke-dasharray="'+(small?'2 5':'3 9')+'" opacity=".4"/>';
  o+='</g>';
  /* by night the line has the colour of the letters: behind the words it is fainter, so they stay letters */
  var wa=small?19:86,wz=small?362:1310,wf=small?16:60,gx=function(x,op){return '<stop offset="'+f((x-x0)/VW)+'" stop-color="#fff" stop-opacity="'+op+'"/>';};
  if(dark)o+='<linearGradient id="gl" gradientUnits="userSpaceOnUse" x1="'+x0+'" x2="'+x1+'" y1="0" y2="0">'+gx(wa-wf,.62)+gx(wa,.2)+gx(wz,.2)+gx(wz+wf,.62)+'</linearGradient>';
  o+='<path d="'+wave(L,x0-20,x1+20,0,st)+'" fill="none" stroke="'+(dark?'url(#gl)':'#fff')+'" stroke-width="'+(small?2.2:4.5)+'" opacity="'+(dark?1:.96)+'"/>';
  put('cut',L.cut-70,L.H);
  return lay;
}

function lap(L){ /* only as high as the metal edge of the phone, so nothing on the screen is covered */
  var small=L.W<500,P=L.phone,a=P[0]-(small?12:22),b=P[0]+P[2]+(small?12:22),y=L.lapY,p=[],x,n=0,dark=matchMedia('(prefers-color-scheme:dark)').matches,sc=small?.7:1;
  for(x=a;x<=b+1;x+=(b-a)/12,n++){var t=Math.abs((x-(a+b)/2)/((b-a)/2));p.push([x,y+(n%2?1.6:-1.6)*sc-(t>.72&&t<.95?9*sc:0)+(t>=.95?8*sc:0)]);}
  return '<svg width="1" height="1"><defs>'+surf('gl',L)+'<linearGradient id="gf" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="'+(y+8*sc)+'" y2="'+(y+17*sc)+'"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="gm" maskUnits="userSpaceOnUse" x="'+(a-20)+'" y="'+(y-40)+'" width="'+(b-a+40)+'" height="100"><rect x="'+(a-20)+'" y="'+(y-40)+'" width="'+(b-a+40)+'" height="100" fill="url(#gf)"/></mask></defs><path mask="url(#gm)" d="'+soft(p)+'L'+b+' '+(y+20*sc)+'H'+a+'Z" fill="url(#gl)"/><path d="'+soft(p)+'" fill="none" stroke="#fff" stroke-width="'+3.2*sc+'" stroke-linecap="round" opacity="'+(dark?.5:1)+'"/></svg>';
}
function bobs(L){var dark=matchMedia('(prefers-color-scheme:dark)').matches;
  return L.bobs.map(function(b,i){var s=b[3],w=s*.92,wy=b[2]+s*.2,l='M'+f(b[1]-w)+' '+wy+'q'+f(w/2)+' '+f(-s*.09)+' '+f(w)+' 0t'+f(w)+' 0',
      ride=function(dx){return '<g transform="translate('+(b[1]+dx)+' '+b[2]+')"><g class="ride" style="--n:'+i+'"><g transform="rotate('+b[4]+')">'+icon(b[0],s)+'</g></g></g>';};
    return '<svg width="1" height="1"><clipPath id="ba'+i+'"><path d="'+l+'V'+(b[2]-s*1.3)+'H'+f(b[1]-w)+'Z"/></clipPath><clipPath id="bb'+i+'"><path d="'+l+'V'+(b[2]+s*1.3)+'H'+f(b[1]-w)+'Z"/></clipPath>'+
    '<ellipse cx="'+b[1]+'" cy="'+(wy+s*.03)+'" rx="'+f(s*.98)+'" ry="'+f(s*.17)+'" fill="none" stroke="#fff" stroke-width="2" opacity="'+(dark?.25:.65)+'"/>'+
    '<g clip-path="url(#bb'+i+')" opacity=".34">'+ride(3)+'</g><g clip-path="url(#ba'+i+')">'+ride(0)+'</g>'+
    '<path d="M'+f(b[1]-s*.64)+' '+(wy+1)+'q'+f(s*.32)+' '+f(-s*.09)+' '+f(s*.64)+' 0t'+f(s*.64)+' 0" fill="none" stroke="#fff" stroke-width="'+f(s*.045)+'" stroke-linecap="round" opacity="'+(dark?.6:1)+'"/></svg>';}).join('');}

/* ---------- the keep ---------- */
/* seen straight on: one gate, and the bridge that shuts it hangs on two chains. Down, it comes towards you over the water.
   What stands still is drawn here; the bridge itself is drawn by M.bridge(p,q), p from 0 (shut) to 1 (down), q how far the grille is up. */
function chain(x1,y1,x2,y2,sag){var d='M'+f(x1)+' '+f(y1)+'Q'+f((x1+x2)/2+sag*.3)+' '+f((y1+y2)/2+sag)+' '+f(x2)+' '+f(y2);return '<path d="'+d+'" fill="none" style="stroke:var(--chain)" stroke-width="7" stroke-dasharray="9 5" stroke-linecap="round"/><path d="'+d+'" fill="none" style="stroke:var(--chain)" stroke-width="2.500"/>';}
M.bridge=function(p,q){
  var th=p*Math.PI/2,c=Math.cos(th),n=Math.sin(th),mix=function(a,b){return a+(b-a)*p;},fat=12*Math.sin(2*th),o='',i,y,h,
    hy=mix(550,546),hw=mix(64,62),ty=hy-162*c+156*n,tw=mix(74,82)+fat,iw=mix(58,66)+fat,ew=mix(62,76)+fat,e=-11*c+11*n,gb=546-170*q,
    A=[.136,.259,.383,.506,.63,.753,.8765],B=[.1026,.2115,.327,.449,.577,.7115,.8526],pl='',bars='';
  [257,279,300,321,343].forEach(function(x){bars+='M'+x+' 320V'+f(gb);});
  o+='<clipPath id="kg"><path d="M236 546V394a64 64 0 0 1 128 0V546Z"/></clipPath><g clip-path="url(#kg)" style="stroke:var(--keep3)" stroke-width="5" opacity=".7"><path d="'+bars+'M230 350H370M230 372H370'+(q<1&&q>0?'M230 '+f(gb-26)+'H370M230 '+f(gb-4)+'H370':'')+'"/></g>';
  if(p>0)o+='<path d="M236 546V500L262 480H338L364 500V546Z" fill="#fff" opacity="'+(.07*p).toFixed(3)+'"/>';
  for(i=0;i<7;i++){var z=mix(A[i],B[i]);y=hy+(ty-hy)*z;h=hw+(tw-hw)*z;pl+='M'+f(300-h)+' '+f(y)+'H'+f(300+h);}
  if(p>.4)o+='<path d="M250 590L214 684H392L356 590Z" fill="#04222D" opacity="'+(.26*(p-.4)/.6).toFixed(3)+'" transform="translate(12 10)"/>';
  o+='<path d="M'+f(300-hw)+' '+f(hy)+'H'+f(300+hw)+'L'+f(300+tw)+' '+f(ty)+'H'+f(300-tw)+'Z" style="fill:var(--plank)"/>';
  var end='M'+f(300-tw)+' '+f(ty)+'H'+f(300+tw)+'L'+f(300+tw-4*c)+' '+f(ty+e)+'H'+f(300-tw+4*c)+'Z';
  o+='<path d="'+end+'" style="fill:var(--plank)"/>'+(p<1?'<path d="'+end+'" fill="#fff" opacity="'+(.28*c).toFixed(3)+'"/>':'')+(p>0?'<path d="'+end+'" style="fill:var(--plank2)" opacity="'+n.toFixed(3)+'"/>':'');
  o+='<path d="'+pl+'" style="stroke:var(--plank2)" stroke-width="3"/><path d="M'+f(300-mix(50,50))+' '+f(hy)+'L'+f(300-iw)+' '+f(ty)+'M350 '+f(hy)+'L'+f(300+iw)+' '+f(ty)+'" style="stroke:var(--plank2)" stroke-width="6" opacity=".85"/>';
  if(p<1)o+='<path d="M232 550H368" style="stroke:var(--plank2)" stroke-width="7" stroke-linecap="round" opacity="'+c.toFixed(3)+'"/>';
  var cy=ty+mix(2,-10);
  return o+chain(212,312,300-ew,cy,mix(2,10))+chain(388,312,300+ew,cy,mix(-2,10))+'<circle cx="'+f(300-ew)+'" cy="'+f(cy+mix(2,1))+'" r="7" style="fill:var(--chain)"/><circle cx="'+f(300+ew)+'" cy="'+f(cy+mix(2,1))+'" r="7" style="fill:var(--chain)"/>';
};
function keep(small){
  var o='',i,k=small?.5:1.05,dark=matchMedia('(prefers-color-scheme:dark)').matches;seed=99;
  var mer=function(x,y,n,w,h){var d='M'+x+' '+(y+h);for(var i=0;i<n;i++)d+='V'+(i%2?y+h:y)+'H'+(x+(i+1)*w);return d+'V'+(y+h+2)+'H'+x+'Z';};
  /* what the water shows of it */
  var sd=8+RN,seen=function(door){return refl(10,572,590,124,'<ellipse cx="305" cy="560" rx="292" ry="44" style="fill:var(--isle2)"/><path d="M150 560H488V720H150Z" style="fill:var(--keep)"/><path d="M236 560H364V640H236Z" style="fill:var('+door+')"/>',dark?.5:.85,small,sd);};
  o+='<g class="ru">'+seen('--plank')+'</g><g class="rd">'+seen('--wall')+'</g>';
  /* the island */
  o+='<path d="M8 548C40 512 150 498 305 498S570 512 602 546C616 578 470 596 305 596S-10 580 8 548Z" style="fill:var(--isle2)"/><path d="M12 540C46 506 152 492 305 492S566 506 598 538C608 566 466 582 305 582S0 568 12 540Z" style="fill:var(--isle)"/><path d="M-6 566C60 598 180 606 305 606S560 598 616 562" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="'+(dark?.55:.95)+'"/>';
  /* the tower */
  o+='<path d="M450 92l38-18V522l-38 20Z" style="fill:var(--keep3)"/><path d="M450 94V40l38-18V76Z" style="fill:var(--keep3)"/><path d="'+mer(150,40,5,60,52)+'" style="fill:var(--keep)"/><rect x="150" y="90" width="300" height="452" style="fill:var(--keep)"/><path d="M150 132H450" style="stroke:var(--keep2)" stroke-width="9"/><path d="M450 132l38-17" style="stroke:var(--keep2)" stroke-width="9" opacity=".7"/><path d="M150 139H450" style="stroke:var(--keep3)" stroke-width="2"/><path d="M150 512H450V542H150Z" style="fill:var(--keep2)"/>';
  o+='<path d="M'+[[170,186,56],[384,172,48],[214,214,44],[168,262,44],[392,286,42],[170,420,44],[396,398,40],[172,470,40],[398,462,38],[330,236,50]].map(function(b){return b[0]+' '+b[1]+'h'+b[2]+'v22h'+(-b[2])+'Z';}).join('M')+'" fill="none" style="stroke:var(--keep2)" stroke-width="3.500" stroke-linejoin="round"/>';
  o+='<rect x="292" y="176" width="16" height="78" rx="8" style="fill:var(--wall)"/>';
  /* the gate, with its two chain holes */
  o+='<path d="M236 542V394a64 64 0 0 1 128 0V542Z" style="fill:var(--keep3);stroke:var(--keep3)" stroke-width="20" stroke-linejoin="round"/><path d="M236 546V394a64 64 0 0 1 128 0V546Z" style="fill:'+(dark?'#0A151C':'#08303F')+'"/>';
  o+='<g style="fill:var(--wall);stroke:var(--keep3)" stroke-width="5"><circle cx="212" cy="312" r="10"/><circle cx="388" cy="312" r="10"/></g>';
  /* the bank where somebody waits */
  o+=refl(116,758,372,54,'<path d="M126 740H478V812H126Z" style="fill:var(--wall)"/>',dark?.6:.5,small,sd+1)+'<path d="M126 716H478V766Q300 778 126 766Z" style="fill:var(--wall)"/><path d="M160 682H444L478 716H126Z" style="fill:var(--cope)"/><path d="M126 716H478V726H126Z" style="fill:var(--cope2)"/><path d="M196 726V768M282 726V771M368 726V771M440 726V768" style="stroke:var(--joint)" stroke-width="2.500" opacity=".7"/><path d="M108 768q16-7 32 0t32 0 32 0 32 0 32 0 32 0 32 0 32 0 32 0 32 0 32 0 32 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="'+(dark?.55:1)+'"/>';
  var box='<svg width="'+640*k+'" height="'+820*k+'" viewBox="0 0 640 820"';
  return box+'>'+o+'</svg>'+box+' class="mv"><g id="bridge">'+M.bridge(0,0)+'</g><g id="guest"><ellipse cx="0" cy="41" rx="40" ry="6" fill="#04222D" opacity=".28"/><g transform="rotate(-5)">'+icon('instagram',78)+'</g></g></svg>';
}

/* ---------- under water ---------- */
function sink(L){var small=L.W<500,k=small?.52:1,o='';seed=77;
  var col=L.sink.map(function(s){return bubbles(s[1]+s[3]*.12,s[2]-s[3]*.62,s[6]?Math.max(3,Math.round(s[6]/22)):small?6:8,13*k,s[6]||(small?.9:1)*Math.min(250*k,s[2]-s[3]*.62-L.cut-(small?120:86)));});
  L.sink.forEach(function(s,i){o+='<div class="it" data-y="'+s[2]+'" data-far="'+Math.round((small?.5:1)*(44+s[3]*.23))+'">'+col[i]+thing('ic',s[1],s[2],s[3]*.75,'<g transform="rotate('+s[4]+')">'+icon(s[0],s[3])+'<rect x="'+(-s[3]/2)+'" y="'+(-s[3]/2)+'" width="'+s[3]+'" height="'+s[3]+'" rx="'+s[3]*.225+'" fill="#0F6F8E" opacity="'+f((1-s[5])*.9)+'"/></g>','filter:brightness('+s[5]+') saturate('+(.55+s[5]*.45)+')')+'</div>';});
  /* the two parts you switched off, falling out of the bell */
  L.tiles.forEach(function(d){o+='<div class="it" data-y="'+d[2]+'" data-far="'+(small?32:64)+'">'+bubbles(d[1],d[2]-62*d[4],5,9*k,130*k)+thing('ic',d[1],d[2],84*d[4],'<g transform="rotate('+d[3]+') scale('+d[4]+')"><rect x="-64" y="-45.500" width="128" height="91" rx="25" fill="#0B4A60"/><rect x="-63" y="-44.500" width="126" height="89" rx="24" fill="#1C9CC4" fill-opacity=".26" stroke="#BFE0EC" stroke-opacity=".7" stroke-width="2"/><g color="#F4FAFC" transform="translate(-17 -29)">'+(d[0]==='reels'?G('reels',35.500,29.500):G('explore',32,29))+'</g><text y="31" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,SF Pro Text,Segoe UI,sans-serif" font-size="13.500" font-weight="500" fill="#F4FAFC">'+t('lite.'+d[0])+'</text></g>')+'</div>';});
  return '<div class="un">'+o+'</div>';}

/* the messages, in the bell and in Lite on the phone */
M.mail=function(){
  var C=[['#F2B8A0','#7A3B2E'],['#BFD9C6','#2F5B46'],['#F4D58A','#6B4A12'],['#B9CFE8','#2B4A73'],['#D9C6E6','#54336B'],['#F0C9BC','#84402F']],
      A=((M.copy&&M.copy.bell&&M.copy.bell.rows)||[]).slice(0,6).map(function(r,i){return [M.esc(r[0]),M.esc(r[1]),i<2].concat(C[i]);});
  var li=A.map(function(a){return '<li'+(a[2]?' class="new"':'')+'><i style="background:'+a[3]+'"><svg viewBox="0 0 50 50" width="50" height="50" aria-hidden="true"><circle cx="25" cy="20" r="8.500" fill="'+a[4]+'"/><path d="M8 50C8 38 15 32 25 32S42 38 42 50Z" fill="'+a[4]+'"/></svg></i><span><b>'+a[0]+'</b>'+a[1]+'</span>'+(a[2]?'<em></em>':'')+'</li>';}).join('');
  return li;};
function bell(){var li=M.mail();
  var rv='';for(var i=0;i<9;i++)rv+='<circle cx="'+(52+i*57)+'" cy="722" r="5"/>';
  return '<div><div class="sway"><svg class="b" viewBox="0 0 560 800" width="560" height="800" aria-hidden="true"><defs><linearGradient id="ba" x2="0" y2="1"><stop stop-color="#FFFFFF"/><stop offset=".6" stop-color="#E3F3F8"/><stop offset="1" stop-color="#B5DEEB"/></linearGradient><linearGradient id="bm" x2="1"><stop stop-color="#0A3646"/><stop offset=".2" stop-color="#2D7F9B"/><stop offset=".45" stop-color="#14566D"/><stop offset="1" stop-color="#062836"/></linearGradient></defs>'+
   '<path d="M280 6a17 17 0 1 1-.1 0Z" fill="none" stroke="#BFE0EC" stroke-width="7"/><path d="M236 62Q240 38 280 38T324 62Z" fill="url(#bm)"/>'+
   '<path d="M24 706V312C24 156 134 58 280 58S536 156 536 312V706Z" fill="url(#bm)"/><path d="M44 706V314C44 170 146 78 280 78S516 170 516 314V706Z" fill="url(#ba)"/>'+
   '<path d="M44 676q29-10 59 0t59 0 59 0 59 0 59 0 59 0 59 0 59 0V716H44Z" fill="#1C9CC4" opacity=".55"/><path d="M44 676q29-10 59 0t59 0 59 0 59 0 59 0 59 0 59 0 59 0" fill="none" stroke="#fff" stroke-width="4"/>'+
   '<path d="M70 640V318C70 220 118 150 186 116" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9"/>'+
   '<path d="M150 112l-22-26M410 112l22-26" stroke="#0A3646" stroke-width="0"/><rect x="6" y="702" width="548" height="40" rx="12" fill="url(#bm)"/><path d="M16 709H544" stroke="#fff" stroke-opacity=".35" stroke-width="2.500" stroke-linecap="round"/><g fill="#BFE0EC" opacity=".85">'+rv+'</g>'+
   '<g stroke="url(#bm)" stroke-width="9" fill="none"><path d="M16 520q-26 0-26 26t26 26M544 520q26 0 26 26t-26 26"/></g></svg>'+
   '<div class="msg" role="img" aria-label="'+t('bell.aria')+'"><header><img src="img/apps/instagram.jpg" alt="">'+t('bell.title')+'</header><ul>'+li+'</ul></div></div></div>';}

function silt(L){var small=L.W<500,k=small?.48:1,vx=(L._x1-L._x0-L.W)/2,o='',i;seed=31;
  var ext=function(a){return [[-vx-30,a[0][1]-4]].concat(a,[[L.W+vx+30,a[a.length-1][1]-4]]);},fl=ext(L.floor),bk=ext(L.back);
  var at=function(a,x){for(var j=0;j<a.length-1;j++)if(x>=a[j][0]&&x<=a[j+1][0])return a[j][1]+(a[j+1][1]-a[j][1])*(x-a[j][0])/(a[j+1][0]-a[j][0]);return a[0][1];};
  var weed=function(x,y,h,n){var o='';for(var i=0;i<n;i++){var b=(i-(n-1)/2)*11*k,hh=h*(.6+.5*rnd()),w=(rnd()-.5)*40*k;o+='<path d="M'+f(x+b)+' '+(y+30*k)+'C'+f(x+b-18*k)+' '+f(y-hh*.35)+' '+f(x+b+24*k+w)+' '+f(y-hh*.6)+' '+f(x+b+w)+' '+f(y-hh)+'" fill="none" stroke="rgba(80,160,178,.36)" stroke-width="'+f((7-i%3)*k)+'" stroke-linecap="round"/>';}return o;};
  o+='<defs><linearGradient id="gz" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="'+(L.floor[0][1]-20*k)+'" y2="'+L.H+'"><stop class="z1"/><stop offset="1" class="z2"/></linearGradient></defs>';
  var svg=function(x){return '<svg width="1" height="1">'+x+'</svg>';},far,dug='';
  o+='<path d="'+soft(bk)+'V'+(L.H+10)+'H'+(-vx-30)+'Z" class="z2f"/>';
  (small?[[22,3990,96,3],[372,3992,110,4]]:[[92,4500,230,4],[1356,4492,260,5],[1010,4530,90,3]]).forEach(function(w){o+=weed(w[0],w[1],w[2],w[3]);});
  far=svg('<style>.z1{stop-color:var(--z1)}.z2{stop-color:var(--z2)}.z2f{fill:var(--z2)}</style>'+o);o='';
  L.dug.forEach(function(d,i){dug+='<div class="dg" style="--n:'+i+'">'+bubbles(d[1],d[2]-d[3]*.72,3,8*k,(small?70:90)*(d[3]/(small?82:196)))+thing('ic',d[1],d[2],d[3]*.75,'<g transform="rotate('+d[4]+')">'+icon(d[0],d[3])+'<rect x="'+(-d[3]/2)+'" y="'+(-d[3]/2)+'" width="'+d[3]+'" height="'+d[3]+'" rx="'+d[3]*.225+'" fill="#0B4A60" opacity=".22"/></g>','filter:brightness(.86) saturate(.86)')+'</div>';});
  o+='<path d="'+soft(fl)+'V'+(L.H+10)+'H'+(-vx-30)+'Z" fill="url(#gz)"/><path d="'+soft(fl)+'" fill="none" stroke="#D9D6BE" stroke-opacity=".14" stroke-width="'+3.5*k+'"/>';
  /* grains and a few stones; no wavy lines, they read as a second water surface */
  var used=[],free=function(x,y,w){if(used.some(function(p){return Math.abs(p[0]-x)<(p[2]+w)/2+16*k&&Math.abs(p[1]-y)<22*k;}))return false;used.push([x,y,w]);return true;};
  for(i=0;i<(small?16:34);i++){var x=-vx+rnd()*(L.W+2*vx),len=(60+130*rnd())*k,y=at(fl,Math.min(L.W+vx,x+len/2))+(34+rnd()*250)*k;if(y>L.H-14*k||hit(L,x,x+len,y,small?10:26)||!free(x+len/2,y,len))continue;o+='<path d="M'+f(x)+' '+f(y)+'q'+f(len/4)+' '+f(-9*k)+' '+f(len/2)+' 0t'+f(len/2)+' 0" fill="none" stroke="none"/>';for(var gi=0;gi<7;gi++)o+='<circle cx="'+f(x+len*(gi/6))+'" cy="'+f(y+Math.sin(gi*2.3+x)*13*k)+'" r="'+f((1.6+(gi%3)*.8)*k)+'" fill="#E6E1C6" opacity=".2"/>';}
  for(i=0;i<(small?14:26);i++){x=-vx+rnd()*(L.W+2*vx);y=at(fl,x)+(16+rnd()*120)*k;var r=(4+rnd()*9)*k;if(hit(L,x-r,x+r,y,small?10:24)||!free(x,y,r*3.4))continue;o+='<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(r*1.7)+'" ry="'+f(r)+'" fill="#E6E1C6" opacity="'+(.1+rnd()*.1).toFixed(2)+'"/>';}
  var puff='';L.dug.forEach(function(d,i){var w=d[3],g=at(fl,d[1]);for(var j=0;j<7;j++){var a=(j-3)/3;puff+='<i class="pf" style="--n:'+i+';left:'+f(d[1]+a*w*.42)+'px;top:'+f(g+(6+Math.abs(a)*9)*k)+'px;width:'+f(w*(.3+.12*((j*5)%3)))+'px;--x:'+f(a*w*.55)+'px;--y:'+f(-w*(.16+.13*((j*3)%4)*(1-Math.abs(a)*.5)))+'px"></i>';}});
  return '<div class="un">'+far+dug+svg(o)+puff+'</div>';}

var narrow=matchMedia('(max-width:759px),(max-width:959px) and (orientation:portrait)');
function draw(){
  var w=root.clientWidth,small=narrow.matches,L=small?PH:DESK,u=small?Math.min(1.5,w/390):Math.min(1,w/1440);
  root.style.setProperty('--u',u+'px');root.style.setProperty('--k',u);
  var VW=w/u,x0=-(VW-L.W)/2,x1=x0+VW;L._x0=x0;L._x1=x1;L._calm=calmBoxes(L,u,x0);RN=0;
  $('scene').innerHTML=scene(L,x0,x1);
  $('lap').innerHTML=lap(L);$('bob').innerHTML=bobs(L);$('keep').innerHTML=keep(small);$('sink').innerHTML=sink(L);$('bell').innerHTML=bell();$('silt').innerHTML=silt(L);
  document.querySelector('.cross .fill').innerHTML='<svg viewBox="-560 0 620 84" preserveAspectRatio="none"><path d="M-560 0H42Q58 14 44 28T44 56 40 84H-560Z" style="fill:var(--water)" opacity=".45"/><path d="M-560 0H32Q46 14 34 28T34 56 30 84H-560Z" style="fill:var(--water)"/></svg>';
  swim(L,x0,u);
  M.L=L;M.u=u;M.x0=x0;M.small=small;
  if(M.drawn)M.drawn();
}
M.draw=draw;
/* the letters change colour exactly at the waterline */
function swim(L,x0,u){var h=document.querySelector('.swim'),r=h.getBoundingClientRect(),pr=$('pic').getBoundingClientRect(),up=[],i,n=60;
  for(i=0;i<=n;i++){var px=-20+(r.width+40)*i/n;up.push([px,cutY(x0+(r.left-pr.left+px)/u,L)*u-(r.top-pr.top)]);}
  var line=up.map(function(p){return f(p[0])+'px '+f(p[1])+'px';});
  h.children[0].style.clipPath='polygon(-20px -60px,'+f(r.width+20)+'px -60px,'+line.slice().reverse().join(',')+')';
  h.children[1].style.clipPath='polygon('+line.join(',')+','+f(r.width+20)+'px '+f(r.height+80)+'px,-20px '+f(r.height+80)+'px)';}
var last=root.clientWidth;addEventListener('resize',function(){if(root.clientWidth!==last){last=root.clientWidth;draw();}});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',draw);narrow.addEventListener('change',draw);
if(document.fonts)document.fonts.ready.then(draw);
})();
