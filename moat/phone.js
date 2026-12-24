/* The usable phone. One screen of 440 x 956 points, the size of the app's own screenshots, scaled by --s.
   Every screen is one function of D, what the visitor has done so far, and returns real markup. act.js decides which one shows. */
(function(){
var M=window.Moat,t=M.t,A='img/apps/',S='';
var at=function(x,y,w,h,more){return 'style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;'+(more||'')+'"';};

/* ---------- parts of iOS ---------- */
function status(){return '<div class="sb"><b>09:41</b><span><svg width="19" height="13" viewBox="0 0 19 13" fill="currentColor"><rect y="8.500" width="3.400" height="4.500" rx="1.100"/><rect x="5.200" y="6" width="3.400" height="7" rx="1.100"/><rect x="10.400" y="3.200" width="3.400" height="9.800" rx="1.100"/><rect x="15.600" width="3.400" height="13" rx="1.100"/></svg><svg width="18" height="13" viewBox="0 0 18 13" fill="none" stroke="currentColor" stroke-width="2.300"><path d="M1.200 4.600A11.200 11.200 0 0 1 16.800 4.600M4 7.700A7.100 7.100 0 0 1 14 7.700"/><path d="M9 12.600L6.400 9.900A3.700 3.700 0 0 1 11.600 9.900Z" fill="currentColor" stroke="none"/></svg><i class="bat">'+G('bolt',10,13)+'</i></span></div>';}
function tabs(on){var k=[['waves','today',25,18.500],['drop','liteapps',17,24],['bars','insights',30,22]];
  return '<nav class="tabs" aria-label="'+t('apps.moat')+'">'+k.map(function(k,i){return '<button class="tab'+(i===on?' on':'')+'" data-do="tab" data-to="'+k[1]+'"'+(i===on?' aria-current="page"':'')+' style="left:'+(4.500+i*93.900)+'px"><span>'+G(k[0],k[2],k[3])+'</span>'+t('tabs.'+k[1])+'</button>';}).join('')+'</nav>';}

/* ---------- home screen ---------- */
var svgFridge='<svg viewBox="0 0 66 66"><defs><linearGradient id="fi" x2="0" y2="1"><stop stop-color="#E9F6FB"/><stop offset="1" stop-color="#A9D6E6"/></linearGradient></defs><rect width="66" height="66" fill="url(#fi)"/><path d="M21 56h4v4h-4zM41 56h4v4h-4z" fill="#0B3442"/><rect x="17" y="8" width="32" height="50" rx="6" fill="#fff"/><path d="M43 8a6 6 0 0 1 6 6V52a6 6 0 0 1-6 6H40V8Z" fill="#D6E8EF"/><path d="M17 26H49" stroke="#0B3442" stroke-width="2.200"/><path d="M23 15v6M23 31v10" stroke="#0B3442" stroke-width="3" stroke-linecap="round"/><rect x="31" y="32" width="9" height="9" rx="1.500" fill="#F4C93B" transform="rotate(7 35 36)"/></svg>';
var svgNotes='<svg viewBox="0 0 66 66"><rect width="66" height="66" fill="#FFFDF6"/><path d="M0 0H66V17H0Z" fill="#F5BE2E"/><path d="M0 17H66" stroke="#D99E12" stroke-width="1.500" stroke-dasharray="2.200 3"/><path d="M14 29.500l3.500 3.500 6-7M14 45.500h9" fill="none" stroke="#C98A00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 30H54M30 46H48" stroke="#C9C4B4" stroke-width="3" stroke-linecap="round"/></svg>';
var svgStakes='<svg viewBox="0 0 66 66"><rect width="66" height="66" fill="#fff"/><circle cx="33" cy="33" r="18" fill="none" stroke="#D9D7CF" stroke-width="7"/><circle cx="33" cy="33" r="18" fill="none" stroke="#2A5AA0" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="58 100" transform="rotate(-90 33 33)"/></svg>';
var img=function(s){return '<img src="'+s+'" alt="">';};
var APPS=[['instagram',img(A+'instagram.jpg')],['tiktok',img(A+'tiktok.jpg')],['youtube',img(A+'youtube.jpg')],['x',img(A+'x.jpg')],
  ['crux',img(S+'crux-favicon.svg'),'crux'],['coach',img(S+'case-coach-favicon.svg'),'full'],['drive',img(S+'drive-favicon.svg'),'full'],['glossary',img(S+'glossary-favicon.svg'),'full'],
  ['matrix',img(S+'matrix-favicon.svg'),'full'],['stakes',svgStakes],['fridge',svgFridge],['notes',svgNotes]];
function wall(){
  var w=440,h=956,o='';
  [[470,15,430,.4,'w1'],[545,19,560,2.300,'w2'],[628,15,480,4.100,'w3'],[706,17,620,.9,'w4'],[794,13,440,3.300,'w5'],[870,9,520,5.200,'w6']].forEach(function(k){
    o+='<path class="'+k[4]+'" d="'+wavePath(w,k[0],k[1],k[2],k[3],h)+'"/>';});
  return '<svg class="wall" viewBox="0 0 440 956" preserveAspectRatio="none" aria-hidden="true"><rect class="w0" width="440" height="956"/><ellipse class="wg" cx="330" cy="40" rx="330" ry="300"/>'+o+'</svg>';
}
function home(D){
  return wall()+'<div class="apps">'+APPS.map(function(a){
    return '<button class="app'+(a[2]?' '+a[2]:'')+(D.lift===a[0]?' lift':'')+'" data-do="app" data-app="'+a[0]+'"><span class="ic">'+a[1]+'</span>'+(a[0]==='instagram'?'<em>'+D.badge+'</em>':'')+'<small>'+(t('apps.'+a[0])||a[0])+'</small></button>';}).join('')+'</div>'+
  '<div class="find"><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"><circle cx="5" cy="5" r="3.800"/><path d="M8 8l3 3"/></svg>'+t('home.search')+'</div>'+
  '<div class="dock"><button class="app'+(D.lift==='moat'?' lift':'')+'" data-do="app" data-app="moat" aria-label="'+(t('apps.moat')||'moat')+'"><span class="ic">'+img(A+'moat.png')+'</span></button></div>';
}

/* ---------- Moat: the ring ---------- */
function ring(f,open){f=Math.max(0,Math.min(.9999,f));
  var R=110,I=66,c='',E=1.5*Math.PI,s=E-f*2*Math.PI,P=function(a,r){return (R+Math.cos(a)*r).toFixed(2)+' '+(R+Math.sin(a)*r).toFixed(2);};
  var big=f>.5?1:0;
  c='M'+P(s,R)+'A110 110 0 '+big+' 1 '+P(E,R)+'L'+P(E,I-1)+'A65 65 0 '+big+' 0 '+P(s,I-1)+'Z';
  function crest(depth,ph,n){var b=I+(R-I)*depth,d='',i,N=150;for(i=0;i<=N;i++){var a=s+.06+(E-s-.12)*i/N;d+=(i?'L':'M')+P(a,b+Math.sin(a*n+ph)*2.2);}return d;}
  var y0=110+22+20.900,y1=110+.56*220,planks='';
  for(var y=y0+9;y<y1-4;y+=7.150)planks+='<path d="M101.200 '+y+'h17.600" stroke="var(--g)" stroke-opacity=".3" stroke-width="1.500"/>';
  return '<svg class="ring" width="220" height="236" viewBox="0 0 220 236" aria-hidden="true"><circle cx="110" cy="110" r="110" fill="var(--mist)"/>'+(f>.02?'<path d="'+c+'" fill="var('+(open?'--acc':'--water')+')"/><path d="'+crest(.38,1.300,17)+'" class="cr" stroke-opacity=".24"/><path d="'+crest(.7,0,13)+'" class="cr" stroke-opacity=".14"/>':'')+'<circle cx="110" cy="110" r="66" fill="var(--g)"/>'+
    (open?'<g class="brg"><rect x="101.200" y="'+y0+'" width="17.600" height="'+(y1-y0)+'" rx="3.200" fill="var(--i)"/>'+planks+'</g>':'')+
    '<path d="'+keepPath(91.300,111.100,37.400,41.800)+'" fill="var(--i)"/></svg>';
}
var note='<path d="M-3.500 6.500V-7L6-9.500V-4.500L-1-2.800" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="-6" cy="6.800" rx="3.700" ry="3.200" fill="currentColor"/>';
function today(D){
  var open=D.open,on=D.on,left=open||on?D.left:'';
  var att=open?
    '<svg class="fig in1" '+at(80,266,56,66)+' viewBox="0 0 56 66"><ellipse cx="28" cy="58" rx="10.500" ry="5" fill="#0B3442" opacity=".08"/><circle cx="28" cy="28" r="22" fill="var(--g)"/><circle cx="28" cy="28" r="19" fill="#0B3442"/><g transform="translate(29 28) rotate(-10) scale(1.050)" color="#25F4EE">'+note+'</g></svg><svg class="fig in2" '+at(207,294,26,30)+' viewBox="0 0 26 30"><ellipse cx="13" cy="15" rx="10.300" ry="12" fill="#0B3442" stroke="#fff" stroke-width="1.500"/><g transform="translate(13.500 15.500) scale(.55)" color="#FE2C55">'+note+'</g></svg>'
    :'<svg class="fig hit1" '+at(26,232,50,74)+' viewBox="0 0 50 74"><path d="M9.500 63C16 68 30 68 40 62" stroke="#0B3442" stroke-opacity=".08" stroke-width="6" fill="none"/><g transform="rotate(-7 24 36)"><rect x="10" y="10" width="28.500" height="52" rx="7" fill="var(--i)"/><path d="M20 28.500V43.500L31 36Z" fill="var(--g)" stroke="var(--g)" stroke-width="2.500" stroke-linejoin="round"/></g></svg>'+
    '<svg class="fig hit2" '+at(268,233,66,70)+' viewBox="0 0 66 70"><circle cx="33" cy="35" r="19" fill="#fff" fill-opacity=".5"/><circle cx="33" cy="35" r="22" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="2.200"/><g transform="rotate(8 33 35)"><rect x="26.500" y="11" width="11.500" height="48" rx="3" fill="url(#ig)" stroke="#fff" stroke-width="2"/><rect x="26.500" y="16" width="11.500" height="36" fill="#fff" opacity=".45"/></g><g fill="var(--water)" stroke="#fff" stroke-width="1.200"><circle cx="30" cy="27" r="4.500"/><circle cx="29" cy="32" r="4.500"/><circle cx="33" cy="34" r="4.500"/></g><defs><linearGradient id="ig" x2="0" y2="1"><stop stop-color="#D6249F"/><stop offset="1" stop-color="#FD7A3C"/></linearGradient></defs></svg>';
  return '<div class="mo'+(D.fresh?' fresh':'')+'">'+(open||!on?'':'<button class="glass w44" '+at(363,62,57,45)+' data-do="try" aria-label="'+t('today.hand')+'">'+G('hand',19,24.500,'wa')+'</button>')+
    '<div class="rg" '+at(110,120,220,236)+'>'+ring(D.f,open)+'<div class="cnt'+(open?' hot':'')+'">'+(left?G('case',16.500,14)+'<span data-left>'+left+'</span>':'')+'</div></div>'+(on||open?att:'')+
    '<button class="tile'+(open?' opened':on?' on':'')+(D.fill?' fill':'')+'" '+at(16,368,408,130)+' data-do="tile" aria-label="'+t('block.name')+', '+t('today.'+(open?'open':on?'shut':'off'))+'"><em class="wf"></em>'+G('case',33,27.800)+(open?'<u data-left>'+left+'</u>':'')+'<b>'+t('block.name')+'</b>'+(open||on?'<i style="width:'+Math.round(D.line)+'px"></i>':'')+'</button>'+
    '<button class="play w44" '+at(184,526,72,72)+' data-do="play" aria-label="'+t('today.play')+'"><svg viewBox="0 0 72 72"><defs><clipPath id="pc"><path clip-rule="evenodd" d="M36 0A36 36 0 1 1 36 72 36 36 0 1 1 36 0ZM36 13.500A22.500 22.500 0 1 0 36 58.500 22.500 22.500 0 1 0 36 13.500Z"/></clipPath></defs><g clip-path="url(#pc)"><rect width="72" height="72" fill="var(--mist)"/><path d="'+wavePath(72,35.500,1.600,72,0,72)+'" fill="var(--water)"/></g><path d="M31.500 28.500V43.500L45 36Z" fill="var(--water)" stroke="var(--water)" stroke-width="2.500" stroke-linejoin="round"/></svg></button>'+
    tabs(0)+'</div>';
}

/* ---------- block screen, hold ---------- */
function blocked(D){var a=D.app;return '<div class="mo shield'+(a==='instagram'?'':' bare')+'"><div class="pit"><svg viewBox="0 0 440 140" preserveAspectRatio="none"><path class="b" d="'+wavePath(440,7,3.500,352,1.300,140)+'"/><path class="f" d="'+wavePath(440,9,3.500,440,.2,140)+'"/></svg></div>'+
  '<div class="sg" '+at(177.500,346,85,72)+'>'+G('case',85,71.600)+'<img src="'+A+a+'.jpg" alt=""></div><h3>'+t('block.name')+'</h3><p>'+t('block.why')+'</p>'+
  '<button class="cl" data-do="close" data-first>'+t('block.close')+'</button>'+(a==='instagram'?'<button class="ol" data-do="openlite">'+G('drop',13,18.500)+t('block.lite')+'</button>':'')+'<button class="ub" data-do="unblock">'+t('block.unblock')+'</button></div>';}
function hold(){return '<div class="mo under"><div class="sheet"><button class="glass w44" '+at(19,20,137,45)+' data-do="stay">'+t('hold.stay')+'</button><b class="st">'+t('block.name')+'</b><span class="sq">'+G('case',43,36.200)+'</span><button class="cir" data-hold data-first aria-label="'+t('hold.label')+'"><svg class="wt" viewBox="0 0 184 214" width="184" height="214" aria-hidden="true"><path class="w2" d="'+wavePath(184,10,5,150,2.200,214)+'"/><path d="'+wavePath(184,14,5,184,.3,214)+'"/></svg>'+G('tap',41,46.700)+'</button><p aria-hidden="true">'+t('hold.label')+'</p></div></div>';}

/* ---------- lite ---------- */
/* which parts of each app Lite can leave out: [key, plain sign, sign with a bar, width, height, width and height with the bar] */
var PARTS={instagram:[['reels','reel','reels',35.500,29.500],['explore','search','explore',28.500,28.500],['stories','ring8','/ring8',29,29],['messages','plane','/plane',30,30.500],['suggested','spark','/spark',28,33]],
  youtube:[['shorts','short','shorts',29,30],['home','home','/home',32,28],['related','stack','/stack',28,30],['comments','bubble','/bubble',30,28]],
  tiktok:[['foryou','fire','flame',30,30],['live','radio','/radio',38,25],['explore','search','explore',28.500,28.500]],
  x:[['foryou','fire','flame',30,30],['explore','search','explore',28.500,28.500],['messages','plane','/plane',30,30.500]]};
M.PARTS=PARTS;
function ht(x,y,key,sign,w,h,on,lab){return '<button class="ht'+(on?' on':'')+'" '+at(x,y,128,91)+' data-do="part" data-part="'+key+'" aria-pressed="'+!!on+'"><span>'+G(sign,w,h)+'</span>'+(lab||t('lite.'+key))+'</button>';}
/* the two rulers slide under a fixed line of water and stop on a line, as in the app */
var RUL={daily:{max:120,step:5,every:6,gap:14,say:function(v){return v?t('lite.min',{n:v}):t('lite.off');}},stop:{max:30,step:1,every:5,gap:16,say:function(v){return v?String(v):t('lite.off');}}};
/* how clear a line or a number is, by its distance from the middle */
function clear(x,word){x=Math.abs(x);return x<1&&!word?0:x>=190?0:x>126?Math.max(word?0:.12,1-(x-126)/(word?64.600:58.300)):1;}
function ruler(k,v){var R=RUL[k],r='';for(var i=0;i<=R.max/R.step;i++){var x=(i-v/R.step)*R.gap,big=i%R.every===0;r+='<i'+(big?' class="m"':'')+' style="left:'+(203+i*R.gap)+'px;opacity:'+clear(x)+'"></i>'+(big?'<small style="left:'+(203+i*R.gap)+'px;opacity:'+clear(x,1)+'">'+R.say(i*R.step)+'</small>':'');}
  return '<div class="ruler" role="slider" tabindex="0" data-rule="'+k+'" aria-label="'+t('lite.'+k)+'" aria-valuemin="0" aria-valuemax="'+R.max+'" aria-valuenow="'+v+'" aria-valuetext="'+R.say(v)+'"><div class="rt" style="transform:translateX('+(-v/R.step*R.gap)+'px)">'+r+'</div><i class="z" style="left:203px"></i></div>';}
/* n: how many lines along it stands; may lie between two while a finger is on it */
M.slide=function(e,n){var R=RUL[e.dataset.rule],v=Math.round(n)*R.step,rt=e.querySelector('.rt'),b=e.parentNode.querySelector('.off');rt.style.transform='translateX('+(-n*R.gap)+'px)';
  [].forEach.call(rt.children,function(c){c.style.opacity=clear(parseFloat(c.style.left)-203-n*R.gap,c.tagName==='SMALL');});
  b.innerHTML=R.say(v);b.classList.toggle('set',v>0);e.setAttribute('aria-valuenow',v);e.setAttribute('aria-valuetext',R.say(v));return v;};
M.RUL=RUL;
function lite(D){var a=D.lite.app,H=D.lite[a],P=PARTS[a],up=P.length>3?0:-104,end=a==='x'?870:1026,V=(D.limits||{})[a]||{daily:0,stop:0};
  return '<div class="mo"><div class="rol"><i class="end" style="top:'+(end+up+110)+'px"></i><button class="glass w44" '+at(19.500,62,45,45)+' data-do="tab" data-to="liteapps" aria-label="'+t('lite.back')+'">'+G('back',11,19)+'</button><b class="st" style="top:73px">'+t('apps.'+a)+'</b><img class="big" src="'+A+a+'.jpg" alt=""><button class="op w44" data-do="liteopen" data-first>'+G('drop',12.500,18)+t('lite.open')+'</button>'+
  '<span class="lab" style="top:316px">'+t('lite.hide')+'</span>'+P.map(function(p,i){return ht(16+140*(i%3),342+104*Math.floor(i/3),p[0],H[p[0]]?p[2]:p[1],p[3],p[4],H[p[0]]);}).join('')+
  '<span class="lab" style="top:'+(562+up)+'px">'+t('lite.options')+'</span>'+ht(16,588+up,'pause','wind',30,26.800,H.pause)+ht(156,588+up,'grey','half',29,29,H.grey)+
  '<span class="lab" style="top:'+(704+up)+'px">'+t('lite.limits')+'</span><div class="card" '+at(16,730+up,408,140)+'><small style="left:16px;top:15px">'+t('lite.daily')+'</small>'+G('glass',13,19.500,'hg')+'<b class="off'+(V.daily?' set':'')+'" style="left:40px;top:42px">'+RUL.daily.say(V.daily)+'</b>'+ruler('daily',V.daily)+'</div>'+
  (a==='x'?'':'<div class="card" '+at(16,886+up,408,140)+'><small class="'+(up?'':'late')+'" style="left:16px;top:15px">'+t('lite.stop')+'</small><svg class="hg" style="left:20px;top:44px" width="21" height="18" viewBox="0 0 21 18"><rect x="1.500" y="1.500" width="18" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2.400"/></svg><b class="off'+(V.stop?' set':'')+'" style="left:40px;top:39px">'+RUL.stop.say(V.stop)+'</b>'+ruler('stop',V.stop)+'</div>')+'</div>'+tabs(1)+'</div>';}
function liteapps(){var L=[['instagram','instagram',['-reels','-explore','ring8','plane','spark']],['youtube','youtube',['-shorts','home','stack','bubble']],['tiktok','tiktok',['-flame','radio','-explore']],['x','x',['-flame','-explore','plane']]];
  var Z={reels:[17,14],shorts:[14,14],stack:[14,15],bubble:[15,14],home:[16,14],radio:[18,12],plane:[14,14],spark:[13,15]};
  return '<div class="mo">'+L.map(function(a,i){return '<button class="la" '+at(i%2?227:16,176+Math.floor(i/2)*176.500,196.500,162)+' data-do="liteapp" data-app="'+a[1]+'"><img src="'+A+a[1]+'.jpg" alt=""><b>'+t('apps.'+a[1])+'</b><span>'+a[2].map(function(k){var o=k[0]==='-',n=o?k.slice(1):k,z=Z[n]||[14,14];return G(n,z[0],z[1],o?'mu':'');}).join('')+'</span></button>';}).join('')+tabs(1)+'</div>';}

/* ---------- insights: one day, the visitor's own ---------- */
function insights(D){var s=D.stopped,r=D.resisted,u=D.unblocks,U=142/Math.max(1,s,u),N=D.days;
  var bars=(s||u)?'<rect x="'+(379-16)+'" y="'+(248.500-s*U)+'" width="13" height="'+s*U+'" class="s"/><rect x="'+(379+3)+'" y="'+(248.500-u*U)+'" width="13" height="'+u*U+'" class="u"/>':'';
  function st(x,y,k,w,h,n,t){return '<div class="stat" '+at(x,y,197.500,72)+'><span>'+G(k,w,h)+'</span><b>'+n+'</b><small>'+t+'</small></div>';}
  return '<div class="mo"><div class="card" '+at(16,176,408,311)+'><b class="n6">'+s+'</b>'+G('hand',20,25.500,'nh d'+String(s).length)+'<svg class="chart" width="408" height="250" viewBox="16 0 408 250">'+bars+'</svg>'+
    '<div class="days">'+N.map(function(d,i){return '<span style="left:'+(44.300+i*53.100-20)+'px">'+d+'</span>';}).join('')+'</div><div class="leg"><i></i>'+t('insights.stopped')+'<i class="u"></i>'+t('insights.unblocked')+'</div></div>'+
    st(16,507,'hand',19.500,25,s,t('insights.stopped'))+st(226,507,'sit',24,21.300,r,t('insights.resisted'))+st(16,592,'unlock',23,22.500,u,t('insights.unblocks'))+st(226,592,'timer',23.500,23.500,D.focus+t('insights.min'),t('insights.focus'))+
    '<div class="row" '+at(16,685,408,67.500)+'>'+G('case',19.500,16.400)+t('block.name')+'<span>'+G('hand',11.500,15)+'<b>'+s+'</b><em>'+G('unlock',13,12.700)+'</em><b>'+u+'</b></span></div>'+tabs(2)+'</div>';}

/* ---------- an app for a moment, and the water ---------- */
/* four small pictures, drawn; the first is the one in Instagram */
var ART=['<svg viewBox="0 0 440 440" preserveAspectRatio="xMidYMid slice"><rect width="440" height="440" fill="#F7C9A0"/><rect y="150" width="440" height="290" fill="#EE9A6B"/><circle cx="300" cy="150" r="58" fill="#FFF1D6"/><path d="M0 220C90 150 150 240 240 190S400 170 440 210V440H0Z" fill="#B4573E"/><path d="M0 300C120 230 220 320 440 260V440H0Z" fill="#6E2F33"/></svg>',
  '<svg viewBox="0 0 440 440" preserveAspectRatio="xMidYMid slice"><rect width="440" height="440" fill="#CFE3EE"/><path d="M0 260L90 150L150 214L250 90L360 230L440 160V440H0Z" fill="#6E93AB"/><path d="M0 330L120 240L220 310L330 236L440 320V440H0Z" fill="#33566B"/><path d="M250 90L286 136L262 146L244 132L222 150L212 137Z" fill="#fff"/></svg>',
  '<svg viewBox="0 0 440 440" preserveAspectRatio="xMidYMid slice"><rect width="440" height="440" fill="#23264A"/><circle cx="120" cy="104" r="34" fill="#F4E3B5"/><path d="M0 440V250H60V200H120V270H170V160H240V240H290V190H350V280H440V440Z" fill="#12132B"/><g fill="#F4C93B"><path d="M80 224h12v14h-12zM190 190h12v14h-12zM212 220h12v14h-12zM312 216h12v14h-12zM190 262h12v14h-12zM30 280h12v14h-12zM372 306h12v14h-12z"/></g></svg>',
  '<svg viewBox="0 0 440 440" preserveAspectRatio="xMidYMid slice"><rect width="440" height="440" fill="#DCEBC9"/><path d="M0 250C100 180 180 280 280 220S400 200 440 230V440H0Z" fill="#7FB069"/><path d="M0 340C130 280 240 360 440 300V440H0Z" fill="#3F7A4B"/><rect x="286" y="150" width="66" height="74" fill="#F6F1E3"/><path d="M276 152L319 112L362 152Z" fill="#B4573E"/></svg>'];
var who=function(i){return M.esc((M.copy.feed&&M.copy.feed.names||[])[i]);};
/* the bar at the bottom of each app: [sign, the part of Lite it belongs to, width, height] */
var NAV={instagram:[['home','',29,25],['search','explore',26,26],['reel','reels',31,26],['plane','messages',27,27],['person','',27,27]],
  tiktok:[['home','',28,24],['search','explore',25,25],['bubble','',27,25],['person','',26,26]],
  youtube:[['home','home',28,24],['short','shorts',24,25],['person','',26,26]],
  x:[['home','',28,24],['search','explore',25,25],['mail','messages',28,23],['person','',26,26]]};
/* o.lite: in Lite's Instagram the paper plane opens the messages, and the house goes back */
function nav(app,H,o){o=o||{};var go=o.lite&&app==='instagram'?(o.dm?'home':'plane'):'';
  return '<div class="nv">'+NAV[app].filter(function(k){return !H[k[1]];}).map(function(k){var g=G(k[0],k[2],k[3]);return k[0]===go?'<button class="nb" data-do="dm" aria-label="'+t(o.dm?'feed.back':'bell.title')+'">'+g+'</button>':g;}).join('')+'</div>';}
M.NAV=NAV;M.nav=nav;
/* o.hide: the parts Lite leaves out; o.end: nothing more loads, so the feed stops above the turning circle. */
var FEED={
  instagram:function(o){var H=o.hide||{},dy=H.stories?-114:0,pic=function(y,h,n){return '<div class="pic" style="top:'+(y+dy)+'px;height:'+h+'px">'+ART[n]+'</div>';},by=function(y,i){return '<div class="who" style="top:'+(y+dy)+'px"><i></i><b>'+who(i)+'</b></div>';};
    var st=[0,1,2,3,4].map(function(n){return '<span><i class="'+(n?'r':'')+'"></i>'+who(n)+'</span>';}).join('');
    return '<div class="ig"><b class="wm">'+t('apps.instagram')+'</b>'+(H.stories?'':'<div class="sty">'+st+'</div>')+by(234,1)+
      (o.lite?pic(282,206,0)+by(498,3)+pic(546,206,3)+(H.suggested?by(762,2)+pic(810,206,1):'<b class="sgt" style="top:'+(768+dy)+'px">'+t('feed.suggested')+'</b><div class="sgs" style="top:'+(800+dy)+'px"><i></i><i></i><i></i></div>'):pic(282,o.end?440:550,0))+
      nav('instagram',H,o)+'</div>';},
  tiktok:function(o){var H=o.hide||{};
    return '<div class="ig tt">'+ART[2]+'<div class="tts">'+(H.live?'':'<span>'+t('feed.live')+'</span>')+(H.explore?'':'<span>'+t('feed.explore')+'</span>')+'<span'+(H.foryou?' class="on"':'')+'>'+t('feed.following')+'</span>'+(H.foryou?'':'<span class="on">'+t('feed.foryou')+'</span>')+'</div>'+
      '<div class="sd"><i></i>'+G('heart',34,31)+G('bubble',32,30)+G('plane',30,30)+'</div><p class="cp"><b>'+who(2)+'</b><i></i><i></i></p>'+nav('tiktok',H,o)+'</div>';},
  youtube:function(o){var H=o.hide||{},card=function(n,w){return '<div class="vc"><div class="th">'+ART[n]+'</div><div class="vl"><i></i><span><u style="width:'+w+'px"></u><u style="width:'+(w-90)+'px"></u></span></div></div>';};
    return '<div class="ig yt"><b class="wm">'+t('apps.youtube')+'</b><div class="fl">'+(H.home?'':card(1,300))+(H.shorts?'':'<div class="shf"><b>'+G('short',17,18)+t('lite.shorts')+'</b><div><i>'+ART[3]+'</i><i>'+ART[2]+'</i><i>'+ART[0]+'</i></div></div>')+(H.related||o.end?'':card(3,260))+(H.comments||o.end?'':'<div class="cm"><b>'+t('lite.comments')+'</b><u></u></div>')+(H.home&&H.shorts&&H.related&&H.comments?'<p class="nil">'+G('search',46,46)+'</p>':'')+'</div>'+nav('youtube',H,o)+'</div>';},
  x:function(o){var H=o.hide||{},post=function(n,w,pic){return '<div class="po"><i></i><span><b>'+who(n)+'</b><u style="width:'+w[0]+'px"></u><u style="width:'+w[1]+'px"></u>'+(pic==null?'':'<em>'+ART[pic]+'</em>')+'</span></div>';};
    return '<div class="ig xx"><b class="wm">'+t('apps.x')+'</b><div class="xt">'+(H.foryou?'':'<span class="on">'+t('feed.foryou')+'</span>')+'<span'+(H.foryou?' class="on"':'')+'>'+t('feed.following')+'</span></div><div class="fl">'+post(3,[320,250])+post(4,[300,180],1)+post(1,[330,120])+'</div>'+nav('x',H,o)+'</div>';}};
M.dark={tiktok:1};
/* open for five minutes: grey, and it never loads further */
function feed(D){var a=D.app;return '<div class="dull">'+FEED[a]({end:1})+'</div>'+(D.left?'<span class="tl'+(a==='tiktok'?' low':'')+'">'+G('drop',11,16)+'<b data-left>'+D.left+'</b></span>':'')+(a==='tiktok'?'':'<i class="spin"></i>');}
var LO=1560;
/* 100 wider than the screen on both sides, because it sways while it rises */
function flood(){var wide=function(y,a,len,ph){return wavePath(640,y,a,len,ph-628.32/len,LO);},front=wide(388,12,372,.3);
  return '<svg class="flood" viewBox="0 0 440 956" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="fl" x2="0" y1="382" y2="956" gradientUnits="userSpaceOnUse"><stop class="f1"/><stop offset=".35" class="f2"/><stop offset="1" class="f3"/></linearGradient></defs><g transform="translate(-100)"><path class="bk" d="'+wide(378,14,300,1.9)+'"/><path d="'+front+'" fill="url(#fl)"/><path d="'+front.replace('M0 '+LO+'L','M').replace('V'+LO+'Z','')+'" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2.500"/></g>'+
  '<g fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".6" stroke-width="1.500"><circle cx="92" cy="566" r="13"/><circle cx="112" cy="520" r="7"/><circle cx="86" cy="480" r="4.500"/><circle cx="330" cy="690" r="17"/><circle cx="352" cy="632" r="9"/><circle cx="338" cy="590" r="5"/><circle cx="214" cy="800" r="9"/><circle cx="226" cy="764" r="5"/></g></svg>';}
function water(D){var f=FEED[D.app]({end:D.dull});return (D.dull?'<div class="dull">'+f+'</div>':f)+flood();}
/* Lite's own window: the site without the parts you switched off */
function litefeed(D){var a=D.lite.app,H=D.lite[a];
  return '<div class="mo lv"><div class="vw'+(H.grey?' gray':'')+'">'+(D.dm&&a==='instagram'&&!H.messages?'<div class="ig dm"><b class="wm">'+t('bell.title')+'</b><ul>'+M.mail()+'</ul>'+nav(a,H,{lite:1,dm:1})+'</div>':FEED[a]({hide:H,lite:1}))+'</div><div class="lb"><button class="x w44" data-do="liteclose" data-first aria-label="'+t('lite.close')+'">'+G('cross',19,19)+'</button><img src="'+A+a+'.jpg" alt=""><button class="r w44" data-do="reload" aria-label="'+t('lite.reload')+'">'+G('again',22,22)+'</button><i class="pg"></i></div>'+
    (H.pause?'<div class="pz"><svg viewBox="0 0 200 200" width="200" height="200" aria-hidden="true"><defs><clipPath id="pzc"><circle cx="100" cy="100" r="100"/></clipPath></defs><circle cx="100" cy="100" r="100" fill="var(--mist)"/><g clip-path="url(#pzc)"><path class="pzw" d="'+wavePath(200,-8,6,200,0,214)+'" fill="var(--water)"/></g><circle cx="100" cy="100" r="60" fill="var(--g)"/></svg>'+G('wind',46,41)+'</div>':'')+'</div>';}

/* ---------- the other apps ---------- */
/* the few words inside those drawings */
function words(s){return s.replace(/\{(day|head|term|also|alias)\}/g,function(m,k){return k==='head'?t('own.term').toUpperCase():t('own.'+k);});}
function linkBtn(c,k){return '<a class="go '+c+'" href="'+c+'.html" aria-label="'+t('own.open')+': '+t('apps.'+k)+'">'+t('own.open')+'</a>';}
/* a thing from the home's bench, alive: it moves a little by itself and does its trick when you touch it */
function thing(k,vb,cls,inner){return '<button class="ob '+cls+'" data-do="play-object" aria-label="'+t('apps.'+k)+'"><svg viewBox="'+vb+'" aria-hidden="true">'+inner+'</svg></button>';}
function crux(){return '<div class="ap cx"><h3>'+t('apps.crux')+'</h3><button class="ob dial" data-do="play-object" aria-label="'+t('apps.crux')+'"><svg class="l" viewBox="0 0 400 400" aria-hidden="true">'+words(BENCH.cruxLight)+'</svg><svg class="d" viewBox="0 0 400 400" aria-hidden="true">'+words(BENCH.cruxDark)+'</svg></button>'+linkBtn('crux','crux')+'</div>';}
function coach(){return '<div class="ap co"><h3>'+t('apps.coach')+'</h3><button class="ob cl2" data-do="play-object" aria-label="'+t('apps.coach')+'"><svg viewBox="-92 -92 184 184" aria-hidden="true"><circle class="r1" r="88" fill="none" stroke="#D9B15C" stroke-width="1.200" opacity=".35"/><circle class="r2" r="80" fill="none" stroke="#D9B15C" stroke-width="2.400"/>'+BENCH.claire+'</svg></button><p class="qu">'+t('own.ask')+'</p>'+
  '<svg class="pap" viewBox="0 0 220 130" aria-hidden="true"><rect x="18" y="16" width="190" height="130" rx="3" fill="#E6DFD0" transform="rotate(4 110 80)"/><rect x="10" y="10" width="196" height="140" rx="3" fill="#F4EFE4"/><g fill="#3F6196"><rect x="46" y="66" width="22" height="42"/><rect x="82" y="48" width="22" height="60"/><rect x="118" y="30" width="22" height="78"/></g><rect x="154" y="80" width="22" height="28" fill="#B7893A"/><path d="M34 108H186" stroke="#1D2026" stroke-width="2.500"/></svg>'+linkBtn('case-coach','coach')+'</div>';}
function drive(){return '<div class="ap ow dr"><h3>'+t('apps.drive')+'</h3>'+thing('drive','-125 -125 250 250','quad',BENCH.drive())+'<p class="ln">'+t('own.drive')+'</p>'+linkBtn('drive','drive')+'</div>';}
function glossary(D){return '<div class="ap ow gl"><h3>'+t('apps.glossary')+'</h3>'+thing('glossary','0 0 236 290','tall',words(BENCH.glossary()))+'<p class="ln">'+t('own.glossary')+'</p>'+linkBtn('glossary','glossary')+'</div>';}
function matrix(){return '<div class="ap ow mx"><h3>'+t('apps.matrix')+'</h3>'+thing('matrix','0 0 300 230','wide',BENCH.matrix())+'<p class="ln">'+t('own.matrix')+'</p>'+linkBtn('matrix','matrix')+'</div>';}
function stakes(){return '<div class="ap ow sk"><h3>'+t('apps.stakes')+'</h3>'+thing('stakes','0 0 100 100','quad',BENCH.stakes())+'<p class="ln">'+t('own.stakes')+'</p></div>';}
function fridge(D){var n=D.fridge;return '<div class="ap fr"><svg class="fri" viewBox="0 0 440 956" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="fa" x2="0" y2="1"><stop stop-color="#FFFFFF"/><stop offset=".5" stop-color="#EAF6FB"/><stop offset="1" stop-color="#CFE6EF"/></linearGradient><radialGradient id="fb" cx=".5" cy="0" r="1"><stop stop-color="#FFF6D8"/><stop offset=".45" stop-color="#FFFBEF" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="fc" x2="1" y2="0"><stop stop-color="#C6DEE8"/><stop offset="1" stop-color="#EDF6FA"/></linearGradient><linearGradient id="fm" x2="1"><stop stop-color="#D79A12"/><stop offset=".28" stop-color="#F6CB45"/><stop offset=".75" stop-color="#EBB325"/><stop offset="1" stop-color="#B97F08"/></linearGradient></defs>'+
  '<rect width="440" height="956" fill="#B9D3DE"/>'+
  /* the inside */
  '<path d="M26 92a26 26 0 0 1 26-26H388a26 26 0 0 1 26 26V824a26 26 0 0 1-26 26H52a26 26 0 0 1-26-26Z" fill="url(#fa)"/><path d="M26 92a26 26 0 0 1 26-26L74 104V812L40 847A26 26 0 0 1 26 824Z" fill="url(#fc)"/><path d="M414 92a26 26 0 0 0-26-26L366 104V812L400 847A26 26 0 0 0 414 824Z" fill="#D5E8F0"/><path d="M52 66H388L366 104H74Z" fill="#DCECF3"/><rect x="74" y="104" width="292" height="708" fill="url(#fb)"/>'+
  '<rect x="176" y="80" width="88" height="13" rx="6.500" fill="#FFE9A8"/><rect x="176" y="80" width="88" height="13" rx="6.500" fill="#FFF8E0" opacity=".7"/>'+
  /* the back wall: ribs */
  '<g stroke="#C9E0EA" stroke-width="1.500" opacity=".7"><path d="M130 120V800M186 120V800M254 120V800M310 120V800"/></g>'+
  /* glass shelves */
  [300,480,640].map(function(y){return '<path d="M74 '+(y-13)+'H366L414 '+(y+6)+'H26Z" fill="#fff" opacity=".55"/><path d="M26 '+(y+6)+'H414V'+(y+13)+'H26Z" fill="#8FC3D6"/><path d="M26 '+(y+6)+'H414" stroke="#fff" stroke-width="1.500"/>';}).join('')+
  /* drawer */
  '<path d="M74 690H366L402 720V822a10 10 0 0 1-10 10H48a10 10 0 0 1-10-10V720Z" fill="#fff" opacity=".62"/><path d="M38 720H402" stroke="#8FC3D6" stroke-width="3"/><rect x="176" y="734" width="88" height="11" rx="5.500" fill="#8FC3D6"/>'+
  /* half a lemon, on the middle shelf */
  '<g transform="translate(150 446)"><ellipse cx="2" cy="36" rx="58" ry="8" fill="#0B4A60" opacity=".16"/><path d="M-52-8C-50 26-24 38 0 38S50 26 52-8Z" fill="#F2C21F"/><path d="M-52-8C-50 26-24 38 0 38C-20 30-36 14-38-6Z" fill="#D9A50C"/><ellipse cy="-10" rx="52" ry="30" fill="#F7D24A"/><ellipse cy="-10" rx="46" ry="25.500" fill="#FFF9DE"/><g fill="#FBE27A" stroke="#FFF9DE" stroke-width="2.600">'+[0,1,2,3,4,5,6,7].map(function(i){var a=i*Math.PI/4+.2,b=a+Math.PI/4,p=function(t,r){return (Math.cos(t)*41*r).toFixed(1)+' '+(-10+Math.sin(t)*22*r).toFixed(1);};return '<path d="M'+p(0,0)+'L'+p(a,1)+'A41 22 0 0 1 '+p(b,1)+'Z"/>';}).join('')+'</g><ellipse cx="0" cy="-10" rx="4" ry="2.500" fill="#FFF9DE"/><path d="M18-22l3 5M-21-4l-4 3" stroke="#E6C04A" stroke-width="3" stroke-linecap="round"/></g>'+
  /* mustard */
  '<g transform="translate(290 384)"><ellipse cx="4" cy="100" rx="42" ry="7" fill="#0B4A60" opacity=".16"/><rect x="-34" y="4" width="68" height="96" rx="13" fill="url(#fm)"/><rect x="-26" y="-20" width="52" height="24" rx="5" fill="#0B3442"/><path d="M-26-10H26" stroke="#F4FAFC" stroke-opacity=".25" stroke-width="1.500"/><rect x="-34" y="32" width="68" height="42" fill="#FFFBEF"/><text y="58.500" text-anchor="middle" font-family="Albert Sans,sans-serif" font-weight="700" font-size="14" fill="#0B3442">'+t('fridge.mustard')+'</text><rect x="-26" y="12" width="7" height="80" rx="3.500" fill="#fff" opacity=".4"/></g>'+
  '</svg><h3>'+t('fridge.title')+'</h3><p class="chk">'+(n<2?t('fridge.once'):n===2?t('fridge.twice'):t('fridge.more',{n:n}))+'</p></div>';}
function notes(D){var ck='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#D99A00"/><path d="M7 12.500l3.500 3.500 6.500-7.500" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>',un='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.800" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.600"/></svg>';
  var li=function(on,i,text){return '<li'+(on?' class="dn"':'')+'><button class="w44" data-do="tick" data-i="'+i+'" role="checkbox" aria-checked="'+!!on+'" aria-label="'+t('notes.'+(i?'two':'one'))+'">'+(on?ck:un)+'</button><span>'+text+'</span></li>';};
  return '<div class="ap nt"><h3>'+t('notes.title')+'</h3><ul>'+li(D.ticks[0],0,t('notes.one')+(D.ticks[0]?'<small>'+t('notes.done')+'</small>':''))+li(D.ticks[1],1,t('notes.two'))+'</ul></div>';}
M.note=function(){return '<button class="note" data-do="note"><img src="'+A+'instagram.jpg" alt=""><span><b>'+t('apps.instagram')+'</b>'+t('home.note')+'</span><small>'+t('home.now')+'</small></button>';};
function notification(D){return home(D)+M.note();}

/* name of a screen: what draws it, and the colour of the status bar on it (w white, k black, '' by theme) */
M.SCREENS={home:[home,'w'],notification:[notification,'w'],water:[water,'k'],blocked:[blocked,'w'],today:[today,''],hold:[hold,''],lite:[lite,''],liteapps:[liteapps,''],litefeed:[litefeed,''],feed:[feed,'k'],insights:[insights,''],
  fridge:[fridge,'k'],notes:[notes,''],crux:[crux,''],coach:[coach,'w'],drive:[drive,''],glossary:[glossary,''],matrix:[matrix,''],stakes:[stakes,'']};
M.ring=ring;
M.body=function(el){el.innerHTML='<div class="body"><i class="k k1"></i><i class="k k2"></i><i class="k k3"></i><i class="k k4"></i><div class="glassy"><div class="scr">'+status()+'<i class="isl"></i></div><i class="sheen"></i></div><button class="hb" data-do="home" aria-label="'+t('home.bar')+'"><i></i></button></div>';};
})();
