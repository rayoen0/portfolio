/* Everything on the page that moves: the water level, the bridge, what floats, sinks, sways and settles.
   One number, level, says how high the water stands (0 as drawn, 1 while an app is being stopped). */
(function(){
var M=window.Moat,root=document.documentElement,$=function(i){return document.getElementById(i);},px=function(n){return n.toFixed(2)+'px';};
var level=0,stop=null,soft=M.curve(.22,.8,.28,1),out=M.curve(.3,.7,.3,1),slack=[];

/* ---------- the water on the page ---------- */
function setLevel(l){
  var L=M.L,u=M.u,s=$('surf'),i;if(!L||!s)return;level=l;
  var span=L.cut-L.hor,B=L.bank;
  s.style.transform=l?'scaleY('+(1+L.rise*l/span).toFixed(5)+')':'';
  $('rings').style.transform=l?'scaleX('+(1+.1*l).toFixed(4)+')':'';
  $('bob').style.transform=l?'translateY('+px(-L.rise*.6*l*u)+')':'';
  if(!B)return;
  /* the wall ends where the water stands, and the small line under the sentence changes colour there */
  var lift=B.rise*l,by=B.base-lift+6,top=B.top-12,x0=M.x0,pts='0 0,'+px((L.W-2*x0)*u)+' 0,'+px((B.x+B.side+4-x0)*u)+' '+px((by-20-top)*u)+','+px((B.x+4-x0)*u)+' '+px((by+4-top)*u);
  for(i=B.x;i>x0-14;i-=14)pts+=','+px((i-x0)*u)+' '+px((by+Math.sin(i/61)*3.2-top)*u);
  $('wall').style.clipPath='polygon('+pts+')';
  $('bankw').style.transform=l?'translateY('+px(-lift*u)+')':'';
  if(slack.length){var line='',y0=slack[1],w=slack[2],xs=slack[0];
    for(i=-10;i<=w+10;i+=10)line+=(line?',':'')+px(i)+' '+px((by+Math.sin((xs+i/u)/61)*3.2)*u-y0);
    var back=line.split(',').reverse().join(',');
    slack[3].style.clipPath='polygon(-10px -40px,'+px(w+10)+' -40px,'+back+')';
    slack[4].style.clipPath='polygon('+line+','+px(w+10)+' 60px,-10px 60px)';}
}
M.raise=function(on,now){var a=level,b=on?1:0;if(stop)stop();stop=null;
  if(now||M.still()||a===b){setLevel(b);return;}
  stop=M.run(on?1300:900,function(p){setLevel(a+(b-a)*(on?soft:out)(p));});};

/* ---------- press and hold ---------- */
/* o.ms to fill, o.set(0..1), o.done(), o.down(true/false), o.idle() false while it cannot be used, o.hit(event) false where a press does not count,
   o.tap() after a press that was too short to be a try */
M.hold=function(el,o){
  var p=0,dir=0,by=null,last=0,on=false;
  function loop(n){if(!on)return;var dt=last?Math.min(60,n-last):0;last=n;p+=dir>0?dt/o.ms:-dt/350;
    if(p>=1){on=false;p=0;dir=0;by=null;o.set(1);if(o.down)o.down(false);o.done();return;}
    if(p<=0&&dir<0){on=false;p=0;o.set(0);return;}
    o.set(p);requestAnimationFrame(loop);}
  function start(k){if(by||(o.idle&&!o.idle()))return;by=k;dir=1;if(o.down)o.down(true);if(!on){on=true;last=0;requestAnimationFrame(loop);}}
  function end(k,off){if(!by||(k&&by!==k))return;by=null;dir=-1;if(o.down)o.down(false);if(k&&!off&&p<.24&&o.tap&&!M.still()){on=false;p=0;o.set(0);o.tap();}}
  el.addEventListener('pointerdown',function(e){if(e.button||(o.hit&&!o.hit(e)))return;try{el.setPointerCapture(e.pointerId);}catch(x){}start('p');});
  el.addEventListener('pointerup',function(){end('p');});el.addEventListener('pointercancel',function(){end('p',true);});
  el.addEventListener('contextmenu',function(e){e.preventDefault();});
  el.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)start('k');}});
  el.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();end('k');}});
  el.addEventListener('blur',function(){end();});
  /* a screen reader presses without holding: then it fills by itself */
  el.addEventListener('click',function(e){if(e.detail===0&&!by)start('auto');});
  document.addEventListener('visibilitychange',function(){if(document.hidden)end();});
};

/* ---------- the drawbridge ---------- */
var bridge=0,moving=null,busy=false,home=[432,669];
function drawBridge(p,q){bridge=p;var g=$('bridge');if(!g)return;g.innerHTML=M.bridge(p,q);$('keep').classList.toggle('down',p>.5);}
function guest(x,y,s,o){var g=$('guest');if(g){g.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+s.toFixed(3)+')');g.style.opacity=o;}}
function fall(t){return t<.68?Math.pow(t/.68,2.1):1-.075*Math.sin(Math.PI*(t-.68)/.32);}
/* from the bank over the planks into the gate: four hops, smaller as it gets further away */
var way=[[432,669],[330,668],[300,622],[300,578],[300,536]];
function walk(t){var n=way.length-1,i=Math.min(n-1,Math.floor(t*n)),r=t*n-i,a=way[i],b=way[i+1],s=1-.42*t;return [a[0]+(b[0]-a[0])*r,a[1]+(b[1]-a[1])*r-Math.sin(Math.PI*r)*20*s,s,t>.84?Math.max(0,(1-t)/.16):1];}
var GIVE=.07,tease=null;
/* while you hold, the bridge already gives a little */
function pull(p){bar(p);drawBridge(GIVE*p,0);}
function bar(p){var c=$('cross');c.style.setProperty('--p',p.toFixed(4));}
function lower(){if(busy)return;busy=true;$('cross').classList.add('open');tell('bridge.down');M.show([$('keep').firstElementChild,$('cross')]);
  if(M.still()){drawBridge(1,1);guest(300,536,.58,0);bar(1);setTimeout(lift,8000);return;}
  moving=M.run(800,function(t){drawBridge(Math.min(1,Math.max(GIVE,fall(t))),Math.min(1,out(t/.375)));},function(){drawBridge(1,1);
    moving=M.run(900,function(t){guest.apply(0,walk(t));},function(){
      moving=M.run(7000,function(t){bar(1-t);},lift);});});}
/* the time is up: back out it goes, and the bridge with it */
function lift(){tell('bridge.up');
  if(M.still()){drawBridge(0,0);guest(home[0],home[1],1,1);bar(0);done();return;}
  bar(0);moving=M.run(620,function(t){guest.apply(0,walk(1-t));},function(){guest(home[0],home[1],1,1);
    moving=M.run(900,function(t){var e=t<.5?2*t*t:1-2*(1-t)*(1-t);drawBridge(1-e,1-Math.min(1,Math.max(0,(t-.7)/.3)));},function(){drawBridge(0,0);done();});});}
function done(){busy=false;$('cross').classList.remove('open');}
function tell(k){var s=M.say(k);if(s)$('say').textContent=s;}
var PULL={ms:1500,set:pull,idle:function(){return !busy&&bridge<.5;},down:function(on){if(on&&tease){tease();tease=null;}$('cross').classList.toggle('held',on);},done:lower,
  /* a tap: the bar fills a little by itself and runs back, so you see there is more to it */
  tap:function(){if(tease)tease();$('cross').classList.add('held');tease=M.run(1000,function(t){pull(.42*Math.sin(Math.PI*Math.min(1,t)));},function(){tease=null;pull(0);$('cross').classList.remove('held');});}};
M.hold($('cross'),PULL);
/* the bridge itself can be held as well; the button is the one for the keyboard */
M.hold($('keep'),Object.assign({},PULL,{hit:function(e){return !!e.target.closest('svg');},
  tap:function(){var r=$('cross').getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)M.show([$('keep').firstElementChild,$('cross')]);PULL.tap();}}));
/* what floats or has sunk can be pushed: it dips and comes back */
document.addEventListener('pointerdown',function(e){var i=e.target.closest&&e.target.closest('#sink .it .ic,#silt .dg .ic,#bob .ride');if(!i||M.still())return;
  (i.classList.contains('ride')?[].slice.call(i.closest('svg').querySelectorAll('.ride')):[i]).forEach(function(x){x.animate([{transform:'none',easing:'cubic-bezier(.2,.7,.4,1)'},{transform:'translateY(16px) rotate(5deg)',offset:.2,easing:'ease-in-out'},{transform:'translateY(-7px) rotate(-3deg)',offset:.52,easing:'ease-in-out'},{transform:'translateY(3px) rotate(1deg)',offset:.78,easing:'ease-in-out'},{transform:'none'}],{duration:1100,composite:'add'});});});

/* ---------- into view, after something the visitor did ---------- */
/* low: when it does not fit, its lower edge is what counts */
M.show=function(es,low){var t=1e9,b=-1e9,v=innerHeight;es.forEach(function(e){var r=e.getBoundingClientRect();t=Math.min(t,r.top);b=Math.max(b,r.bottom);});
  var gap=Math.max(6,Math.min(16,(v-b+t)/2)),d=b-t+12<=v||low?(b>v-gap?b-v+gap:t<gap&&b-t+12<=v?t-gap:0):0;
  if(Math.abs(d)>2)scrollBy({top:d,behavior:M.still()?'auto':'smooth'});};

/* ---------- on screen, and only then ---------- */
/* its: what sinks with the scroll. areas: what may only move while it can be seen. y in units of the picture. */
var its=[],areas=[],landed=false,tick=false;
function look(){tick=false;
  var vh=innerHeight,y=scrollY,u=M.u,calm=M.still();
  areas.forEach(function(a){var on=a.b*u>y-40&&a.a*u<y+vh+40;if(on!==a.on){a.on=on;a.e.classList.toggle('live',on);}});
  its.forEach(function(i){var c=(i.y*u-y)/vh,d=calm?0:Math.max(-.5,Math.min(.5,.5-c))*i.far;if(Math.abs(d-i.t)<.05)return;i.t=d;i.e.style.transform=d?'translateY('+px(d)+')':'';});
  var s=$('silt');if(!landed&&s.classList.contains('wait')&&(M.L.floor[0][1]-M.L.H*.012)*u<y+vh*.9){landed=true;s.classList.remove('wait');s.classList.add('land');}}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(look);}},{passive:true});

/* scene.js calls this each time it has drawn */
M.drawn=function(){
  var L=M.L,u=M.u,s=document.querySelector('.says small'),r=s.getBoundingClientRect(),pr=$('pic').getBoundingClientRect(),a=s.children;
  $('surf').style.transformOrigin='50% '+((L.cut-L.hor)/(L.cut+14-L.hor)*100).toFixed(3)+'%';
  $('rings').style.transformOrigin=px((L.phone[0]+L.phone[2]/2-M.x0)*u)+' 50%';
  slack=L.bank?[(r.left-pr.left)/u+M.x0,r.top-pr.top,r.width,a[0],a[1]]:[];
  if(!L.bank){a[0].style.clipPath='';a[1].style.clipPath='';}
  setLevel(level);
  if(!busy){var d=M.bridgeDown?1:0;drawBridge(d,d);guest(home[0],home[1],1,1);}else{drawBridge(bridge>.5?1:0,bridge>.5?1:0);}
  bar(+$('cross').style.getPropertyValue('--p')||0);
  var list=function(q){return [].slice.call(document.querySelectorAll(q));};
  its=list('#sink .it').map(function(e){return {e:e,y:+e.dataset.y,far:+e.dataset.far,t:0};});
  areas=list('#bob svg').map(function(e,i){var b=L.bobs[i];return {e:e,a:b[2]-b[3],b:b[2]+b[3]};}).concat(its.map(function(i){return {e:i.e,a:i.y-(M.small?190:420),b:i.y+(M.small?90:190)};}),list('#silt .dg').map(function(e,i){var d=L.dug[i];return {e:e,a:d[2]-d[3]*1.6,b:d[2]+d[3]};}));
  var bell=L.rope[1];areas.push({e:$('bell'),a:bell-20,b:bell+(M.small?520:820)});
  var silt=$('silt');if(!landed&&!M.still()&&(L.floor[0][1]-L.H*.012)*u>scrollY+innerHeight*.9)silt.classList.add('wait');
  look();
};
M.draw();
})();
