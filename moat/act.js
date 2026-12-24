/* The phone in use: what a tap does, the clock, the guide. Nothing is stored or sent; a reload starts again. */
(function(){
var M=window.Moat,root=document.documentElement,$=function(i){return document.getElementById(i);},phone=$('phone');if(!phone)return;
M.body(phone);
var scr=phone.querySelector('.scr'),body=phone.querySelector('.body'),sb=scr.querySelector('.sb'),STOPPED={instagram:1,tiktok:1,youtube:1,x:1};

/* ---------- what the visitor has done so far ---------- */
var days=function(today){var d=(M.copy.insights&&M.copy.insights.days)||[],o=[];for(var i=6;i>=0;i--)o.push(M.esc(d[(today-i+7)%7]));return o;};
var D={app:'instagram',on:true,open:false,stopped:0,resisted:0,unblocks:0,focus:0,fridge:0,badge:3,lift:'instagram',ticks:[1,0],days:days(new Date().getDay()),
  lite:{app:'instagram',instagram:{reels:1,explore:1},youtube:{shorts:1},tiktok:{foryou:1,explore:1},x:{foryou:1,explore:1}},
  limits:{instagram:{daily:0,stop:0},youtube:{daily:0,stop:0},tiktok:{daily:0,stop:0},x:{daily:0,stop:0}}};
var sess=1500,full=1812,spare=300,gone=0,cur='home',layer=null,others=0,noted=false,held=false,seenMoat=false,back='home',liteBack='lite',holdFrom='tile',frozen=false,job=0,keys=false;
/* a clock as the app writes it: 4:47 under ten minutes, 25m above */
function clock(s){s=Math.max(0,s);if(s<600){s=Math.ceil(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}return Math.ceil(s/60)+'m';}
function count(){D.f=D.open?spare/300:D.on?sess/full:0;D.left=D.open?clock(spare):D.on?clock(sess):'';D.line=380*(D.on?sess/full:0);}
count();

/* ---------- from one screen to the next ---------- */
var finish=null;
function later(ms,f){var me=job;setTimeout(function(){if(me===job)f();},ms);}
function centre(e){var a=e.getBoundingClientRect(),b=scr.getBoundingClientRect(),k=440/b.width;return [(a.left+a.width/2-b.left)*k,(a.top+a.height/2-b.top)*k];}
function ink(name){var v=M.SCREENS[name][1];if((name==='feed'||name==='water')&&M.dark[D.app])v='w';if(name==='litefeed')v='';return v;}
var EASE='cubic-bezier(.22,.8,.28,1)';
function go(name,how,o){
  o=o||{};if(finish)finish();stopHint();count();
  var old=layer,was=old&&!how&&old.querySelector('.rol'),neu=document.createElement('div'),had=phone.contains(document.activeElement),anims=[],top=neu;
  neu.className='layer'+(how?' come':'');neu.innerHTML=M.SCREENS[name][0](D);cur=name;layer=neu;
  if(old)old.setAttribute('inert','');
  var under=how==='shrink'||how==='unsheet'||how==='down'||how==='pop';
  scr.insertBefore(neu,under&&old?old:sb);
  root.dataset.state=name;scr.dataset.ink=ink(name);body.dataset.ink=name==='litefeed'?(M.dark[D.lite.app]?'w':'k'):ink(name);
  if(was&&(was=[was.scrollTop,neu.querySelector('.rol')])[1])was[1].scrollTop=was[0];
  if(M.prep[name])M.prep[name](neu,o);
  var A=function(e,k,ms,ez){if(e)anims.push(e.animate(k,{duration:ms,easing:ez||EASE,fill:'both'}));};
  if(old&&how){
    var at=o.at||[220,478],org=at[0]+'px '+at[1]+'px';
    if(M.still())A(under?old:neu,under?[{opacity:1},{opacity:0}]:[{opacity:0},{opacity:1}],150,'linear');
    else if(how==='zoom'){neu.style.transformOrigin=org;A(neu,[{transform:'scale(.15)',opacity:0,borderRadius:'100px'},{opacity:1,offset:.3},{transform:'none',opacity:1,borderRadius:'62px'}],380);}
    else if(how==='shrink'){old.style.transformOrigin=org;A(old,[{transform:'none',opacity:1,borderRadius:'62px'},{opacity:1,offset:.55},{transform:'scale(.15)',opacity:0,borderRadius:'100px'}],260,'cubic-bezier(.4,0,.6,1)');}
    else if(how==='sheet'){A(neu,[{backgroundColor:'transparent'},{backgroundColor:'transparent'}],1);A(neu.querySelector('.under'),[{backgroundColor:'rgba(0,0,0,0)'},{}],320);A(neu.querySelector('.sheet'),[{transform:'translateY(100%)'},{transform:'none'}],380);}
    else if(how==='unsheet'){A(old.querySelector('.under'),[{},{backgroundColor:'rgba(0,0,0,0)'}],240);A(old.querySelector('.sheet'),[{transform:'none'},{transform:'translateY(104%)'}],260,'cubic-bezier(.4,0,.7,.4)');}
    else if(how==='up')A(neu,[{transform:'translateY(100%)'},{transform:'none'}],380);
    else if(how==='down')A(old,[{transform:'none'},{transform:'translateY(100%)'}],260,'cubic-bezier(.4,0,.7,.4)');
    else if(how==='push'){A(neu,[{transform:'translateX(100%)'},{transform:'none'}],320);A(old,[{transform:'none'},{transform:'translateX(-28%)'}],320);}
    else if(how==='pop'){A(old,[{transform:'none'},{transform:'translateX(100%)'}],240,'cubic-bezier(.4,0,.6,1)');A(neu,[{transform:'translateX(-28%)'},{transform:'none'}],240);}
    else A(neu,[{opacity:0},{opacity:1}],how==='rise'?250:150,'linear');
  }
  var ms=anims.reduce(function(m,a){return Math.max(m,a.effect.getTiming().duration);},0),over=false;
  finish=function(){if(over)return;over=true;finish=null;anims.forEach(function(a){a.cancel();});if(old)old.remove();neu.style.transformOrigin='';};
  if(ms)setTimeout(finish,ms+20);else finish();
  if(had&&keys){var f=o.focus&&neu.querySelector(o.focus)||neu.querySelector('[data-first]')||neu.querySelector('button,a');(f||phone).focus({preventScroll:true});}
  tell(name);arm(4000);
}
M.prep={
  hold:function(e){var c=e.querySelector('[data-hold]'),w=c.querySelector('.wt');
    M.hold(c,{ms:1500,set:function(p){w.style.transform=p?'translateY('+(p*204).toFixed(1)+'px)':'';c.classList.toggle('dry',p>.52);},down:function(on){c.classList.toggle('held',on);},done:crossed,tap:function(){jump(['hold',c]);}});},
  water:function(e,o){if(o.rise)e.querySelector('.flood').style.transform='translateY(574px)';},
  today:function(e){if(D.fresh)setTimeout(function(){D.fresh=false;var m=e.querySelector('.fresh');if(m)m.classList.remove('fresh');},1500);D.fill=false;},
  litefeed:function(e,o){if(o.show&&!M.still())sinkParts(e);var p=e.querySelector('.pz');if(p)later(M.still()?1500:5000,function(){p.classList.add('gone');setTimeout(function(){p.remove();},320);});}
};
/* Lite opens as the whole app; then the parts you left out get their bar and go under */
function sinkParts(e){
  var a=D.lite.app,H=D.lite[a],nv=e.querySelector('.nv'),box=document.createElement('div'),P=M.PARTS[a],n=0,late=0,k=440/scr.getBoundingClientRect().width;
  if(!nv||!M.NAV[a].some(function(x){return H[x[1]];}))return;
  box.innerHTML=M.nav(a,{});var all=box.firstChild;all.style.visibility='hidden';nv.parentNode.appendChild(all);
  var mid=function(x){var r=x.getBoundingClientRect();return (r.left+r.width/2)*k;},L=mid(nv)-220,was=[].map.call(all.children,mid),left=[].slice.call(nv.children);all.remove();
  M.NAV[a].forEach(function(x,i){if(!H[x[1]])return;
    var p=P.filter(function(q){return q[0]===x[1];})[0],g=document.createElement('span');g.className='gh';g.style.left=(was[i]-L)+'px';g.innerHTML=G(x[0],x[2],x[3])+G(p[2],p[3]*x[2]/p[3]*1.06,p[4]*x[2]/p[3]*1.06);nv.appendChild(g);
    g.firstChild.animate([{opacity:1},{opacity:0}],{duration:160,delay:760,fill:'both'});g.lastChild.animate([{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'scale(1.25)',offset:.6},{opacity:1,transform:'none'}],{duration:320,delay:760,fill:'both',easing:'ease-out'});
    late=1420+150*n;n++;g.animate([{transform:'none'},{transform:'translateY(-9px) rotate(-6deg)',offset:.24,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'translateY(110px) rotate(26deg)'}],{duration:620,delay:late,fill:'both',easing:'ease-out'}).onfinish=function(){g.remove();};});
  var j=0;M.NAV[a].forEach(function(x,i){if(H[x[1]])return;var y=left[j++];y.animate([{transform:'translateX('+(was[i]-mid(y)).toFixed(1)+'px)'},{transform:'none'}],{duration:460,delay:late+380,fill:'backwards',easing:EASE});});
}
function tell(n){var s=M.say('say.'+n,{app:M.say('apps.'+D.app),block:M.say('block.name'),left:D.left});if(s&&n!=='home'||job)$('say').textContent=s;}

/* ---------- an app that is shut: it shows for a moment, the water comes, the block screen stands ---------- */
function open(app,from,how){
  job++;D.app=app;back='home';
  if(D.open||!D.on){go('feed',how||'zoom',{at:from});return;}
  go('water',how||'zoom',{at:from,rise:1});
  later(M.still()?450:700,flood);
}
function flood(){
  var f=layer.querySelector('.flood');if(!f)return;
  if(M.still()){M.raise(true);shut();return;}
  f.animate([{transform:'translateY(574px)'},{transform:'translateY(-402px)'}],{duration:1100,easing:EASE,fill:'both'});
  f.querySelectorAll('path').forEach(function(p,i){p.animate([{transform:'translateX('+(i?-70:60)+'px)'},{transform:'none'}],{duration:1100,easing:'ease-out'});});
  setTimeout(function(){if(cur==='water')M.raise(true);},80);
  later(900,shut);
}
function shut(){D.stopped++;if(D.lift==='instagram')D.lift=null;go('blocked','rise');}
function crossed(){
  job++;held=true;D.unblocks++;D.open=true;spare=300;M.raise(false);
  later(180,function(){if(holdFrom==='tile'){D.fresh=true;go('today','unsheet');}else go('feed','unsheet');});
}
/* five minutes later, which here takes fifteen seconds */
function shutAgain(){
  D.open=false;spare=300;job++;
  if(cur==='feed'){back='home';D.dull=true;go('water','',{rise:1});D.dull=false;layer.classList.add('come');later(60,flood);}
  else if(cur==='today')go('today','fade');
}

/* ---------- home ---------- */
function icon(app){return layer.querySelector('.app[data-app="'+app+'"]');}
var last='moat';
function homeward(){
  if(cur==='home'||cur==='notification'){nudge();return;}
  job++;M.raise(false);
  var at={today:'moat',hold:'moat',lite:'moat',liteapps:'moat',litefeed:'moat',insights:'moat',blocked:D.app,water:D.app,feed:D.app}[cur]||cur;
  var spot=[[72,122],[169,122],[270,122],[371,122]],list=['instagram','tiktok','youtube','x','crux','coach','drive','glossary','matrix','stakes','fridge','notes'],i=list.indexOf(at);
  go('home','shrink',{at:i<0?[220,893]:[spot[i%4][0],122+116*Math.floor(i/4)],focus:'[data-app="'+at+'"]'});
  if(others>=3&&!noted&&!D.stopped&&D.on&&!D.open)later(900,function(){if(cur!=='home')return;noted=true;D.badge=4;cur='notification';
    var b=layer.querySelector('.app em');if(b)b.textContent=4;layer.insertAdjacentHTML('beforeend',M.note());$('say').textContent=M.say('apps.instagram')+': '+M.say('home.note');
    var n=layer.querySelector('.note');if(!M.still())n.animate([{transform:'translateY(-160px)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.2,1.1,.3,1)'});
    later(9000,function(){if(!n.isConnected||n===document.activeElement)return;cur='home';if(M.still()){n.remove();return;}n.animate([{transform:'none'},{transform:'translateY(-160px)'}],{duration:260,easing:'ease-in',fill:'both'}).onfinish=function(){n.remove();};});});
}

/* ---------- every button on the phone ---------- */
var DO={
  home:homeward,
  app:function(b){var a=b.dataset.app,at=centre(b.querySelector('.ic'));last=a;
    if(STOPPED[a]){open(a,at);return;}
    job++;if(a==='moat'){seenMoat=true;if(D.lift==='moat')D.lift=null;go('today','zoom',{at:at});return;}
    others++;if(a==='fridge')D.fridge++;go(a,'zoom',{at:at});},
  note:function(b){D.badge=4;open('instagram',[220,105]);},
  close:function(){if(back==='today'){job++;M.raise(false);go('today','down');}else homeward();},
  unblock:function(){job++;holdFrom='shield';go('hold','sheet');},
  stay:function(){job++;D.resisted++;if(holdFrom==='shield')go('blocked','unsheet');else go('today','unsheet');},
  tile:function(){job++;
    if(D.open){D.open=false;spare=300;go('today','fade');}
    else if(D.on){holdFrom='tile';go('hold','sheet');}
    else{D.on=true;sess=full=1800;D.fill=true;go('today','',{focus:'.tile'});}},
  play:function(){job++;var from=D.open?0:D.on?sess/full:0,was=D.on&&!D.open;if(!was||!D.played)D.focus+=30;D.played=true;
    D.open=false;spare=300;D.on=true;D.fill=!was;sess=full=1800;go('today','',{focus:'.play'});
    if(M.still())return;var r=layer.querySelector('.rg'),me=layer;M.run(900,function(p){if(layer!==me)return;var q=1-Math.pow(1-p,3);r.querySelector('.ring').outerHTML=M.ring(from+(1-from)*q,false);});},
  try:function(){job++;back='today';D.app='instagram';D.stopped++;if(D.lift==='instagram')D.lift=null;go('blocked','up');M.raise(true);},
  tab:function(b){job++;var to=b.dataset.to;if(to===cur)return;go(to,cur==='lite'&&to==='liteapps'?'pop':'fade',{focus:'.tab.on'});},
  liteapp:function(b){job++;D.lite.app=b.dataset.app;go('lite','push');},
  part:function(b){var p=b.dataset.part,H=D.lite[D.lite.app];H[p]=H[p]?0:1;go('lite','',{focus:'[data-part="'+p+'"]'});var n=layer.querySelector('[data-part="'+p+'"]');if(!M.still())n.animate([{transform:'scale(.95)'},{transform:'none'}],{duration:220,easing:'ease-out'});},
  liteopen:function(){job++;liteBack='lite';D.dm=false;go('litefeed','up',{show:1});},
  openlite:function(){job++;D.lite.app='instagram';liteBack='home';D.dm=false;M.raise(false);go('litefeed','up',{show:1});},
  dm:function(){job++;D.dm=!D.dm;go('litefeed',D.dm?'push':'pop',{focus:'.nb'});},
  liteclose:function(){job++;if(liteBack==='home'){last='instagram';homeward();}else go('lite','down');},
  reload:function(b){var l=b.closest('.lv');l.classList.remove('load');void l.offsetWidth;l.classList.add('load');},
  tick:function(b){var i=+b.dataset.i;D.ticks[i]=D.ticks[i]?0:1;go('notes','',{focus:'[data-i="'+i+'"]'});},
  'play-object':function(b){if(cur==='glossary'){var t=[].slice.call(b.querySelectorAll('.tb')),k=t.findIndex(function(x){return x.classList.contains('on');});t[k].classList.remove('on');t[(k+1)%t.length].classList.add('on');}
    b.classList.remove('awake');void b.getBoundingClientRect();b.classList.add('awake');clearTimeout(b._t);b._t=setTimeout(function(){b.classList.remove('awake');},2600);}
};
phone.addEventListener('click',function(e){var b=e.target.closest('[data-do]');
  /* the other signs under an app in Lite: the page loads again */
  if(!b&&cur==='litefeed'&&e.target.closest('.nv'))DO.reload(e.target);
  if(b&&phone.contains(b)&&DO[b.dataset.do]){DO[b.dataset.do](b);frame();}});
/* the phone is taller than what is left of some screens: a tap brings the whole of it into view */
function frame(){var over=body.getBoundingClientRect().height-innerHeight;M.show([body],over<140||cur==='water'||cur==='blocked'||cur==='hold');}
/* the rulers in Lite: drag, tap a line, or the arrow keys */
var drag=null;
function rule(e,n){var R=M.RUL[e.dataset.rule];n=Math.max(0,Math.min(R.max/R.step,n));D.limits[D.lite.app][e.dataset.rule]=M.slide(e,n);return n;}
function lines(e){return D.limits[D.lite.app][e.dataset.rule]/M.RUL[e.dataset.rule].step;}
function settle(e,from,to){to=Math.max(0,Math.min(M.RUL[e.dataset.rule].max/M.RUL[e.dataset.rule].step,Math.round(to)));if(M.still()){rule(e,to);return;}M.run(180,function(p){if(!drag)rule(e,from+(to-from)*(1-Math.pow(1-p,3)));});}
phone.addEventListener('pointerdown',function(e){var r=e.target.closest('[data-rule]');if(!r||e.button)return;try{r.setPointerCapture(e.pointerId);}catch(x){}drag={e:r,x:e.clientX,n:lines(r),now:lines(r),gap:M.RUL[r.dataset.rule].gap,k:440/scr.getBoundingClientRect().width,far:false};});
phone.addEventListener('pointermove',function(e){if(!drag)return;var d=(e.clientX-drag.x)*drag.k;if(Math.abs(d)>6)drag.far=true;if(drag.far)drag.now=rule(drag.e,drag.n-d/drag.gap);});
phone.addEventListener('pointerup',function(e){if(!drag)return;var d=drag;drag=null;settle(d.e,d.now,d.far?d.now:d.n+((e.clientX-d.e.getBoundingClientRect().left)*d.k-203)/d.gap);});
phone.addEventListener('pointercancel',function(){if(drag){var d=drag;drag=null;settle(d.e,d.now,d.now);}});
phone.addEventListener('keydown',function(e){var r=e.target.closest('[data-rule]'),s=r&&{ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:6,PageDown:-6,Home:-99,End:99}[e.key];if(!s)return;e.preventDefault();rule(r,Math.round(lines(r))+s);});
phone.addEventListener('scroll',function(e){if(e.target.classList.contains('rol'))e.target.classList.toggle('s',e.target.scrollTop>6);},true);
document.addEventListener('keydown',function(e){keys=true;if(e.key==='Escape'&&cur!=='home'&&cur!=='notification'&&(phone.contains(document.activeElement)||inView)){e.preventDefault();homeward();}},true);
document.addEventListener('pointerdown',function(){keys=false;},true);
phone.addEventListener('contextmenu',function(e){if(!e.target.closest('a'))e.preventDefault();});
phone.addEventListener('dragstart',function(e){e.preventDefault();});

/* ---------- the clock ---------- */
var then=performance.now();
setInterval(function(){
  var n=performance.now(),dt=(n-then)/1000;then=n;if(frozen||document.hidden||dt>3)return;
  if(D.on){sess-=D.open?dt*20:dt;if(sess<=0){D.on=false;D.open=false;if(cur==='today')go('today','fade');}}
  if(D.open){spare-=dt*20;gone+=dt*20;var m=581+Math.floor(gone/60),h=('0'+Math.floor(m/60)%24).slice(-2)+':'+('0'+m%60).slice(-2),st=sb.querySelector('b');if(st.textContent!==h)st.textContent=h;if(spare<=0){shutAgain();return;}}
  var was=D.left;count();
  if(D.left!==was){layer.querySelectorAll('[data-left]').forEach(function(e){e.textContent=D.left;});
    if(cur==='today'&&D.open&&!D.fresh){var r=layer.querySelector('.ring');if(r)r.outerHTML=M.ring(D.f,true);}}
},200);

/* ---------- the guide: one thing moves, never a word ---------- */
var inView=false,timer=0,rounds={},hop=null,hinted=null;
function target(){
  if(held)return null;
  if(cur==='home'||cur==='notification')return D.stopped?['moat',icon('moat')]:['instagram',icon('instagram')];
  if(cur==='blocked')return ['close',layer.querySelector('.cl')];
  if(cur==='today')return ['tile',layer.querySelector('.tile')];
  if(cur==='hold')return ['hold',layer.querySelector('.cir')];
  if(cur==='water'||cur==='feed')return null;
  if(cur==='lite'||cur==='liteapps'||cur==='insights')return ['tab',layer.querySelector('[data-to=today]')];
  if(cur==='litefeed'&&!D.dm&&layer.querySelector('.nb'))return ['plane',layer.querySelector('.nb')];
  return ['bar',phone.querySelector('.hb')];
}
function arm(ms){clearTimeout(timer);timer=setTimeout(round,ms);}
function round(){
  if(document.hidden||!inView||finish||frozen){arm(1200);return;}
  var t=target();if(!t||!t[1])return;
  if(M.still()||(rounds[t[0]]||0)>=3){rest(t);return;}
  rounds[t[0]]=(rounds[t[0]]||0)+1;jump(t);arm(6000);
}
/* two hops, up and down. The round button is pressed instead, so the water in it dips. */
function jump(t){
  var e=t[1],k,ms=1150;
  if(hop)hop.cancel();
  if(t[0]==='instagram'||t[0]==='moat'){var ic=e.querySelector('.ic'),b=e.classList.contains('lift')?'translateY(-9px) scale(1.09)':'none',u='translateY(-25px) scale(1.12)';e.classList.add('lift');D.lift=t[0];b=t[0]==='moat'&&b==='none'?'none':'translateY(-9px) scale(1.09)';
    hop=ic.animate([{transform:b,easing:'cubic-bezier(.2,.7,.4,1)'},{transform:u,offset:.22,easing:'cubic-bezier(.6,0,.8,.4)'},{transform:'translateY(-9px) scale(1.09,1.05)',offset:.44,easing:'cubic-bezier(.2,.7,.4,1)'},{transform:'translateY(-20px) scale(1.11)',offset:.68,easing:'cubic-bezier(.6,0,.8,.4)'},{transform:'translateY(-9px) scale(1.09)'}],{duration:ms});return;}
  if(t[0]==='hold'){var w=e.querySelector('.wt');hop=w.animate([{transform:'none'},{transform:'translateY(58px)',offset:.36},{transform:'none',offset:.5},{transform:'translateY(58px)',offset:.86},{transform:'none'}],{duration:1900,easing:'ease-in-out'});e.animate([{transform:'none'},{transform:'scale(.95)',offset:.12},{transform:'scale(.95)',offset:.36},{transform:'none',offset:.5},{transform:'scale(.95)',offset:.62},{transform:'scale(.95)',offset:.86},{transform:'none'}],{duration:1900,easing:'ease-in-out'});return;}
  k=t[0]==='bar'?-13:-10;
  hop=e.animate([{transform:'none',easing:'cubic-bezier(.2,.7,.4,1)'},{transform:'translateY('+k+'px)',offset:.22,easing:'cubic-bezier(.6,0,.8,.4)'},{transform:'none',offset:.44,easing:'cubic-bezier(.2,.7,.4,1)'},{transform:'translateY('+k*.7+'px)',offset:.68,easing:'cubic-bezier(.6,0,.8,.4)'},{transform:'none'}],{duration:ms});
}
/* after three rounds, or without movement: a still ring round the same thing */
function rest(t){hinted=t[1];if(t[0]==='instagram'||t[0]==='moat'){hinted.classList.add('lift');D.lift=t[0];hinted=hinted.querySelector('.ic');}hinted.classList.add('hint');}
function stopHint(){if(hop){hop.cancel();hop=null;}if(hinted){hinted.classList.remove('hint');hinted=null;}}
/* a tap that hits nothing gets an answer too: the thing that can be used moves */
function nudge(e){var p=cur==='feed'?layer.querySelector('.tl'):e&&e.closest('.find');if(p&&!M.still())p.animate([{transform:'none'},{transform:'scale('+(cur==='feed'?1.14:.92)+')',offset:.35},{transform:'none'}],{duration:320,easing:'ease-in-out'});
  var t=target();if(!t||!t[1]||M.still()){if(t&&t[1])rest(t);return;}stopHint();jump(t);arm(6000);}
['pointerdown','keydown'].forEach(function(k){document.addEventListener(k,function(e){
  if(phone.contains(e.target))frozen=false;
  if(finish&&k==='pointerdown')return;
  if(k==='pointerdown'&&e.target.closest&&e.target.closest('.scr')&&!e.target.closest('button,a,[role=slider]')&&!(cur==='litefeed'&&e.target.closest('.nv'))){nudge(e.target);return;}
  if(hop||hinted)stopHint();arm(4000);});});
if('IntersectionObserver' in window)new IntersectionObserver(function(es){var on=es[0].intersectionRatio>=.45;if(on&&!inView)arm(1200);inView=on;phone.classList.toggle('live',es[0].isIntersecting);},{threshold:[0,.45]}).observe(phone);else inView=true;

/* ---------- start: home, or the screen an address asks for, with the numbers it was drawn with ---------- */
var S=M.state;if(S==='open')S='today';if(S==='messages'){S='litefeed';D.dm=true;}if(!M.SCREENS[S])S='home';
if(M.state){frozen=true;D.stopped=S==='home'?0:3;D.resisted=2;D.unblocks=1;D.focus=5;D.fridge=3;D.days=days(0);D.lift=S==='notification'?null:'instagram';if(S==='notification')D.badge=4;
  var a=new URLSearchParams(location.search).get('app');if(M.PARTS[a])D.app=D.lite.app=a;
  if(M.state==='open'||S==='feed'){D.open=true;spare=287;sess=.805*full;}}
go(S,'');
if(S==='water'||S==='blocked')M.raise(true,true);
clearTimeout(timer);if(inView)arm(1200);
})();
