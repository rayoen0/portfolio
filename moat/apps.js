/* The other apps on the phone. Each is one screen with one small thing to do in it.
   Same rules as phone.js: a screen is a function of D and returns real markup; what a tap does stands in M.more, below. */
(function(){
var M=window.Moat,t=M.t,esc=M.esc,S=M.SCREENS;
var at=function(x,y,w,h,more){return 'style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;'+(more||'')+'"';};
/* a list from the copy file; a missing one is empty */
function list(k){var o=k.split('.').reduce(function(a,b){return a==null?a:a[b];},M.copy);return Array.isArray(o)?o:[];}
function cell(k,i,j){var r=list(k)[i];return esc(j==null?r:(r||[])[j]);}
M.list=list;
var num=function(n){return String(n).replace(/\B(?=(\d{3})+$)/g,',');};M.num=num;
/* the day n days from today, as a word */
function day(D,n){return new Date(D.date.getFullYear(),D.date.getMonth(),D.date.getDate()+n);}
M.dayName=function(D,n){return list('days')[day(D,n).getDay()]||'';};

/* ---------- icons, drawn in the same hand as Fridge and Notes ---------- */
var V='<svg viewBox="0 0 66 66">',box=function(f){return '<rect width="66" height="66" fill="'+f+'"/>';};
function grad(id,a,b){return '<defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>'+box('url(#'+id+')');}
var cloud='M20 44a9 9 0 0 1-1-17.900A13 13 0 0 1 44 23.500A10.300 10.300 0 0 1 46 44Z';
var I=M.ICON={
  mum:V+grad('i1','#6BE07F','#22A745')+'<path d="M33 15c12.500 0 21 7.300 21 16.600S45.500 48.200 33 48.200c-2.300 0-4.500-.2-6.600-.7C23.500 50 19.500 51.600 15.600 51.800c2-1.900 3.100-4.300 3.300-6.700C14.700 42 12 37.200 12 31.600 12 22.300 20.500 15 33 15Z" fill="#fff"/></svg>',
  mail:V+grad('i2','#4FB4F2','#1668C7')+'<rect x="11" y="18" width="44" height="31" rx="6" fill="#fff"/><path d="M13 21.500L30 36a4.600 4.600 0 0 0 6 0L53 21.500" fill="none" stroke="#1E78D2" stroke-width="2.800" stroke-linecap="round"/></svg>',
  calendar:function(D){return V+box('#fff')+'<text x="33" y="19" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,Roboto,sans-serif" font-weight="600" font-size="11.500" fill="#D4322A">'+esc(M.dayName(D,0).slice(0,3).toUpperCase())+'</text><text x="33" y="53" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,Roboto,sans-serif" font-weight="300" font-size="37" letter-spacing="-1" fill="#0B1C24">'+D.date.getDate()+'</text></svg>';},
  weather:V+grad('i3','#5D7F92','#A3BAC6')+'<path d="'+cloud+'" fill="#fff"/><path d="M23 49l-2.500 6M33 49l-2.500 6M43 49l-2.500 6" stroke="#D3ECF6" stroke-width="3" stroke-linecap="round"/></svg>',
  photos:function(){return V+box('#EDF1F3')+'<g transform="rotate(-9 33 33)"><rect x="12" y="13" width="38" height="38" rx="3" fill="#fff" stroke="#CBD5DA"/></g><g transform="rotate(5 33 33)"><rect x="13" y="12" width="41" height="42" rx="3" fill="#fff" stroke="#CBD5DA"/><svg x="16.500" y="15.500" width="34" height="29" viewBox="0 40 440 375">'+M.ART[0].replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</svg></g></svg>';},
  clock:V+box('#0A0C0E')+'<circle cx="33" cy="33" r="25" fill="#fff"/><g stroke="#0A0C0E" stroke-width="2" stroke-linecap="round"><path d="M33 11.500v3M33 51.500v3M11.500 33h3M51.500 33h3"/></g><path d="M33 33L21.500 28.500M33 33L17.500 41" stroke="#0A0C0E" stroke-width="3.200" stroke-linecap="round"/><path d="M33 33L46 20" stroke="#E8792B" stroke-width="1.600" stroke-linecap="round"/><circle cx="33" cy="33" r="2.400" fill="#E8792B"/></svg>',
  maps:V+box('#EFE8D8')+'<path d="M0 25H27V0M41 66V44H66M41 0V16" fill="none" stroke="#B9AE97" stroke-width="4"/><path d="M15 53V38H47V28" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M15 53V38H47V28" fill="none" stroke="#2A78D6" stroke-width="5.500" stroke-linejoin="round" stroke-linecap="round"/><path d="M47 8a9.500 9.500 0 0 1 9.500 9.500C56.500 24 47 32 47 32s-9.500-8-9.500-14.500A9.500 9.500 0 0 1 47 8Z" fill="#D4322A"/><circle cx="47" cy="17.500" r="3.600" fill="#fff"/><circle cx="15" cy="53" r="5.500" fill="#2A78D6" stroke="#fff" stroke-width="2.500"/></svg>',
  calculator:V+box('#1B1F22')+[0,1,2].map(function(r){return [0,1,2].map(function(c){return '<circle cx="'+(17+c*16)+'" cy="'+(17+r*16)+'" r="6" fill="'+(c===2?'#F2932B':r?'#565D62':'#A4ABB0')+'"/>';}).join('');}).join('')+'</svg>',
  book:V+grad('i4','#F39A3D','#D9691A')+'<path d="M33 19C27 14.500 18 14 10.500 16V48C18 46 27 46.500 33 51C39 46.500 48 46 55.500 48V16C48 14 39 14.500 33 19Z" fill="#fff"/><path d="M33 19V51" stroke="#E0B58F" stroke-width="2"/><path d="M44 14.600V30l3.500-3 3.500 3V15Z" fill="#B4301F"/></svg>',
  memos:V+box('#101315')+'<g stroke-linecap="round" stroke-width="3.200"><path d="M10 30v6M17 25v16M24 18v30M31 27v12" stroke="#FF4B40"/><path d="M38 21v24M45 28v10M52 24v18M58 31v4" stroke="#8C979D"/></g></svg>',
  camera:V+grad('i5','#E9EDEF','#B4BFC5')+'<path d="M24 20l3.500-5h11l3.500 5H50a6 6 0 0 1 6 6V45a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V26a6 6 0 0 1 6-6Z" fill="#23292D"/><circle cx="33" cy="35" r="10.500" fill="none" stroke="#fff" stroke-width="3"/><circle cx="33" cy="35" r="5" fill="#5D7F92"/><circle cx="50" cy="27" r="2" fill="#F4C93B"/></svg>',
  gym:V+box('#17191B')+'<g fill="#CFEA4E"><rect x="21" y="30.500" width="24" height="5"/><rect x="15" y="19" width="7.500" height="28" rx="2.500"/><rect x="43.500" y="19" width="7.500" height="28" rx="2.500"/><rect x="8.500" y="24.500" width="5" height="17" rx="2"/><rect x="52.500" y="24.500" width="5" height="17" rx="2"/></g></svg>',
  folder:function(){return '<svg viewBox="0 0 66 66"><rect width="66" height="66" fill="#CFE4EC" fill-opacity=".42"/>'+[0,1,2,3,4,5,6,7,8].map(function(i){return '<g transform="translate('+(10+i%3*17)+' '+(10+Math.floor(i/3)*17)+')"><rect width="12.500" height="12.500" rx="3" fill="'+TODO[i]+'"/><path d="M3.500 6.500l2.200 2.200 3.600-4.300" fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></g>';}).join('')+'</svg>';},
  calls:V+grad('i6','#74DF7E','#2DB34E')+'<path d="M22.500 14.500l5.200 1.300a2.600 2.600 0 0 1 1.900 2l1.300 6.300a2.600 2.600 0 0 1-.9 2.500l-3.300 2.700a24 24 0 0 0 10 10l2.700-3.300a2.600 2.600 0 0 1 2.500-.9l6.300 1.300a2.600 2.600 0 0 1 2 1.900l1.300 5.200a2.600 2.600 0 0 1-1.900 3.100c-2 .6-4.200.9-6.400.8C29.500 46.800 18 35.300 17.600 22.300c-.1-2.200.2-4.200 1.700-6.200a3 3 0 0 1 3.200-1.600Z" fill="#fff"/></svg>',
  browser:V+box('#F7FAFB')+'<circle cx="33" cy="33" r="22.500" fill="#1E78D2"/><g fill="none" stroke="#fff" stroke-width="2.200"><ellipse cx="33" cy="33" rx="9.500" ry="22"/><path d="M33 11v44M11 33h44M14.500 22.500h37M14.500 43.500h37"/></g></svg>',
  music:V+grad('i7','#F0567A','#B8264F')+'<path d="M26 45V20.500L46 16.500V40" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M26 27.500L46 23.500" stroke="#fff" stroke-width="4"/><ellipse cx="21" cy="45.500" rx="6.500" ry="5" fill="#fff"/><ellipse cx="41" cy="41" rx="6.500" ry="5" fill="#fff"/></svg>',
  waiting:V+box('#8FA3AD')+'<g fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round" opacity=".75"><path d="M40 18l9 9M44.500 22.500L20 47"/></g><rect width="66" height="66" fill="#0B1C24" opacity=".5"/><circle cx="33" cy="33" r="17" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="2.500"/><path d="M33 33V19.500A13.500 13.500 0 0 1 43.900 25.100Z" fill="#fff" fill-opacity=".9"/></svg>'
};
var TODO=['#2A78D6','#D4322A','#27885A','#E8792B','#6A46B8','#0F6F8E','#B8307C','#8A6A12','#3B4A52'];
M.icon=function(a,D){var i=I[a];return typeof i==='function'?i(D):i;};

/* ---------- home: the widgets ---------- */
function wid(a,x,y,w,cls,inner,label){return '<button class="wid '+cls+'" data-do="app" data-app="'+a+'" '+at(x,y,w,168)+'>'+inner+'</button><small class="wl" style="left:'+x+'px;top:'+(y+174)+'px;width:'+w+'px">'+label+'</small>';}
function rings(D,r,w){var c=2*Math.PI,f=Math.min(1,D.metres/10);return '<svg class="rgs" viewBox="-50 -50 100 100" aria-hidden="true"><circle r="'+r+'" fill="none" stroke="var(--water)" stroke-opacity=".22" stroke-width="'+w+'"/><circle data-ring r="'+r+'" fill="none" stroke="var(--water)" stroke-width="'+w+'" stroke-linecap="round" pathLength="100" stroke-dasharray="'+Math.max(.01,f*100)+' 200" transform="rotate(-90)"/><circle r="'+(r-w-2)+'" fill="none" stroke="var(--m)" stroke-opacity=".25" stroke-width="'+w+'"/></svg>';}
var mt=function(n){return t('steps.m',{n:n});};
M.widgets=function(D){
  return wid('weather',35,88,370,'w-we','<b>'+t('weather.city')+'</b><strong>'+t('weather.now')+'</strong><span>'+t('weather.sky')+'<i>'+t('weather.feels')+'</i></span><svg viewBox="0 0 66 66" width="118" height="118" aria-hidden="true"><path d="'+cloud+'" fill="#fff" opacity=".92"/><path d="M23 49l-2.500 6M33 49l-2.500 6M43 49l-2.500 6" stroke="#D3ECF6" stroke-width="3" stroke-linecap="round"/></svg>',t('apps.weather'))+
    wid('calendar',35,305,168,'w-ca','<b>'+esc(M.dayName(D,0))+'</b><strong>'+D.date.getDate()+'</strong><span><i class="a"></i>'+t('calendar.deep')+'</span><span><i class="b"></i>'+t('calendar.gym')+', '+t('calendar.moved',{n:D.cal.moved})+'</span>',t('apps.calendar'))+
    wid('steps',237,305,168,'w-st',rings(D,41,10)+'<span>'+t('steps.thumb')+' <b data-m>'+mt(D.metres.toFixed(1))+'</b></span><span class="lg">'+t('steps.legs')+' <b>'+mt(0)+'</b></span>',t('apps.steps'))+
    wid('photos',35,522,370,'w-ph',M.ART[0]+'<span>'+t('photos.memory')+'<b>'+t('photos.sunset')+'</b></span>',t('apps.photos'));
};
var BAT=[['phone',100],['left',96],['right',3],['you',12]];
var bs={phone:'<rect x="-7" y="-12" width="14" height="24" rx="3.500" fill="none" stroke="currentColor" stroke-width="2.400"/>',left:'<path d="M1-11.500A6.700 6.700 0 0 0-7-5C-7-1.800-4.700.6-1.700 1V9.200a2.700 2.700 0 0 0 5.400 0V-7.500C3.700-9.800 2.700-11.500 1-11.500Z" fill="currentColor"/>',right:'<g transform="scale(-1 1)"><path d="M1-11.500A6.700 6.700 0 0 0-7-5C-7-1.800-4.700.6-1.700 1V9.200a2.700 2.700 0 0 0 5.400 0V-7.500C3.700-9.800 2.700-11.500 1-11.500Z" fill="currentColor"/></g>',you:'<circle cy="-6" r="4.800" fill="none" stroke="currentColor" stroke-width="2.400"/><path d="M-9.500 11C-8.500 4-5 2.500 0 2.500S8.500 4 9.500 11" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>',cup:'<path d="M-9-6H6V3a6 6 0 0 1-6 6H-3A6 6 0 0 1-9 3ZM6-4H8.500a3.400 3.400 0 0 1 0 6.800H6M-5-11v-1.500M0-11v-1.500" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round"/>'};
M.cup=bs;
M.batteries=function(D){return '<div class="wid w-ba" '+at(35,88,370,168)+'>'+BAT.map(function(b){var n=b[0]==='you'?D.you:b[1],in_='<svg viewBox="-34 -34 68 68" width="74" height="74" aria-hidden="true"><circle r="30" fill="none" stroke="currentColor" stroke-opacity=".16" stroke-width="6"/><circle class="lv" r="30" fill="none" stroke="'+(n<20?'#E5392F':'#2FA84F')+'" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="'+n+' 200" transform="rotate(-90)"/><g>'+bs[b[0]]+'</g></svg><b>'+n+'%</b><small>'+t('battery.'+b[0])+'</small>';
    return b[0]==='you'?'<button data-do="coffee" aria-label="'+t('battery.you')+'">'+in_+'</button>':'<span>'+in_+'</span>';}).join('')+'</div><small class="wl" style="left:35px;top:262px;width:370px">'+t('battery.title')+'</small>';};

/* ---------- parts the apps share ---------- */
function back(){return '<button class="glass w44 bk2" '+at(19.500,62,45,45)+' data-do="up" aria-label="'+t('lite.back')+'">'+G('back',11,19)+'</button>';}
function word(a){return '<h3>'+t('apps.'+a)+'</h3>';}

/* ---------- Messages: Mum ---------- */
M.bubble=function(b){return '<p class="bb '+(b[0]?'me':'')+'">'+esc(b[1])+'</p>';};
M.chips=function(D){return list('mum.replies').map(function(r,i){return D.mum.used[i]?'':'<button data-do="reply" data-i="'+i+'">'+esc(r[0])+'</button>';}).join('');};
function mum(D){var o=list('mum.start'),log=o.map(function(s,i){return [i===1?1:0,s];}).concat(D.mum.log);
  return '<div class="ap ms"><div class="mh"><i>'+esc(M.say('mum.name').charAt(0))+'</i><b>'+t('mum.name')+'</b></div><div class="bbs" aria-live="polite">'+log.map(M.bubble).join('')+'</div><div class="chs">'+M.chips(D)+'</div></div>';}

/* ---------- Mail ---------- */
M.mrow=function(r,i,read){return '<li class="'+(read?'seen':'')+'"><button data-do="letter" data-i="'+i+'" aria-expanded="false"><i></i><b>'+esc(r[0])+'</b><small>'+esc(r[3])+'</small><span>'+esc(r[1])+'</span><em>'+esc(r[2])+'</em></button></li>';};
function mail(D){return '<div class="ap ml"><h3>'+t('mail.title')+'</h3><p class="unr">'+t('mail.unread',{n:num(D.mail)})+'</p><button class="all w44" data-do="readall">'+t('mail.all')+'</button><ul>'+(D.inbox?'':list('mail.rows').map(function(r,i){return M.mrow(r,i,D.read[i]);}).join(''))+(D.inbox>1?M.mrow(list('mail.after'),'n',D.read.n):'')+'</ul>'+(D.inbox?'<p class="zero">'+t('mail.zero')+'</p>':'')+'</div>';}

/* ---------- Calendar: the gym moves to tomorrow ---------- */
function calendar(D){var d=day(D,D.cal.day),y=function(h){return 206+(h-9)*60;},hrs='';for(var h=9;h<=19;h++)hrs+='<i style="top:'+y(h)+'px"><small>'+(h<10?'0':'')+h+':00</small></i>';
  return '<div class="ap cal"><p class="dn2">'+esc(d.getDate()+' '+(list('months')[d.getMonth()]||''))+'</p><h3>'+esc(M.dayName(D,D.cal.day))+'</h3><div class="hrs">'+hrs+'</div>'+
    '<div class="ev dw" '+at(74,y(9)+2,346,56)+'><b>'+t('calendar.deep')+'</b></div>'+(D.cal.day?'':'<i class="now" style="top:'+y(9.683)+'px"></i>')+
    '<button class="ev lu" '+at(74,y(12.500)+2,346,56)+' data-do="goto" data-app="fridge"><b>'+t('calendar.lunch')+'</b><span>'+t('calendar.see')+'</span></button>'+
    '<button class="ev gm" '+at(74,y(18)+2,346,56)+' data-do="move" data-first><b>'+t('calendar.gym')+'</b><span>'+t('calendar.moved',{n:D.cal.moved})+'</span></button></div>';}

/* ---------- Weather ---------- */
function weather(D){var r='';for(var i=0;i<46;i++){var x=(i*97)%460,y=(i*61)%330;r+='<path d="M'+x+' '+y+'l-5 17"/>';}
  return '<div class="ap we"><div class="blue"></div><i class="sol"></i><svg class="cls" viewBox="0 0 440 420" aria-hidden="true"><g fill="#fff"><path opacity=".2" d="M-30 120a52 52 0 0 1 60-52 74 74 0 0 1 140-14 60 60 0 0 1 72 66Z"/><path opacity=".16" d="M200 176a46 46 0 0 1 54-46 66 66 0 0 1 124-12 54 54 0 0 1 90 58Z"/></g></svg><svg class="rain" viewBox="0 0 440 660" aria-hidden="true"><g id="rn" stroke="#fff" stroke-opacity=".42" stroke-width="1.800" stroke-linecap="round">'+r+'<g transform="translate(0 330)">'+r+'</g></g></svg>'+
    '<h3>'+t('weather.city')+'</h3><strong>'+t('weather.now')+'</strong><p aria-live="polite">'+t('weather.sky')+'<br>'+t('weather.feels')+'</p><ul>'+list('weather.rows').map(function(k,i){var s=i===1,inn='<b>'+esc(M.dayName(D,i+1).slice(0,3))+'</b><span>'+esc(k[0])+'</span><em>'+esc(k[1])+'</em>';return '<li>'+(s?'<button data-do="sunny" data-first>'+inn+'</button>':inn)+'</li>';}).join('')+'</ul></div>';}

/* ---------- Photos ---------- */
var inner=function(i){return M.ART[i].replace(/^<svg[^>]*>|<\/svg>$/g,'');};
var SPOT=['−2 C14','−3 A02','−1 F31','−2 C15','−4 B08','−2 D14','−3 A20','−1 E07','−2 C41','−5 A01','−3 B22','−2 G14'];
var PIC={
  sunset:function(i){var x=(i*37)%60,y=(i*23)%50,s=330+(i*41)%50;return '<svg viewBox="'+x+' '+y+' '+s+' '+s+'" preserveAspectRatio="xMidYMid slice">'+inner(0)+'</svg>';},
  blurry:function(i){return '<span class="bl b'+i%3+'"><svg viewBox="'+(i*31)%120+' '+(i*47)%120+' 300 300" preserveAspectRatio="xMidYMid slice">'+inner((i+1)%4)+'</svg><i></i></span>';},
  shots:function(i){var k=i%4,b=function(x,y,w,h,f){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+f+'"/>';};
    return '<svg viewBox="0 0 140 140" preserveAspectRatio="xMidYMid slice"><rect width="140" height="140" fill="'+['#E8EEF1','#FFF6DF','#DDE9F7','#F3E7EF'][k]+'"/><rect x="36" y="16" width="68" height="130" rx="10" fill="#fff" stroke="#A9B8BF" stroke-width="2"/>'+
      (k===0?b(44,34,34,13,'#DCE4E8')+b(58,52,38,13,'#0F6F8E')+b(44,70,44,13,'#DCE4E8')+b(70,88,26,13,'#0F6F8E'):k===1?b(44,32,52,36,'#F2B544')+b(44,76,52,6,'#B8AE98')+b(44,87,40,6,'#B8AE98')+b(44,98,48,6,'#B8AE98')+b(44,109,30,6,'#B8AE98'):k===2?b(44,32,52,20,'#2A5AA0')+b(44,60,22,6,'#9FB3CC')+b(74,60,22,6,'#9FB3CC')+'<path d="M48 80v24M52 80v24M57 80v24M60 80v24M66 80v24M70 80v24M76 80v24M81 80v24M84 80v24M90 80v24" stroke="#22303A" stroke-width="2.200"/>':b(44,32,24,24,'#EE9A6B')+b(72,32,24,24,'#EE9A6B')+b(44,60,24,24,'#EE9A6B')+b(72,60,24,24,'#EE9A6B')+b(44,88,24,24,'#EE9A6B')+b(72,88,24,24,'#EE9A6B'))+'</svg>';},
  parking:function(i){var c=['#D9A62E','#3D7FA6','#B4573E','#4E8B62'][i%4];return '<svg viewBox="0 0 140 140" preserveAspectRatio="xMidYMid slice"><rect width="140" height="140" fill="#8D9599"/><path d="M0 104H140V140H0Z" fill="#6B7276"/><path d="M-6 140L22 104M64 140L70 104M150 140L118 104" stroke="#D8DDDF" stroke-width="3"/><rect x="'+(34+i*5%14)+'" y="0" width="66" height="112" fill="#B9C0C3"/><rect x="'+(34+i*5%14)+'" y="28" width="66" height="44" fill="'+c+'"/><text x="'+(67+i*5%14)+'" y="57" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,Roboto,sans-serif" font-weight="700" font-size="17" fill="#fff">'+SPOT[i%12]+'</text></svg>';}
};
M.PIC=PIC;
var ALB=['sunset','blurry','shots','parking'],count=function(D,k){return k==='blurry'?D.blurry:{sunset:47,shots:2418,parking:31}[k];};
function photos(D){return '<div class="ap ph"><h3>'+t('photos.title')+'</h3>'+ALB.map(function(k,i){return '<button class="alb" '+at(24+i%2*203,168+Math.floor(i/2)*262,189,240)+' data-do="album" data-k="'+k+'"><i>'+PIC[k](i===3?0:2)+'</i><b>'+t('photos.'+k)+'</b><small>'+num(count(D,k))+'</small></button>';}).join('')+'</div>';}
function album(D){var o='';for(var i=0;i<18;i++)o+='<i>'+PIC[D.album](i)+'</i>';return '<div class="ap ph al2">'+back()+'<h3>'+t('photos.'+D.album)+'</h3><p>'+num(count(D,D.album))+'</p><div class="gr">'+o+'</div></div>';}

/* ---------- Clock ---------- */
function clock(D){return '<div class="ap ck"><h3>'+t('clock.title')+'</h3><ul>'+list('clock.rows').map(function(r,i){var on=D.alarms[i];return '<li class="'+(on?'':'of')+'"><span><b>'+esc(r[0])+'</b>'+esc(r[1])+'</span><button role="switch" aria-checked="'+!!on+'" aria-label="'+esc(r[0])+'" data-do="alarm" data-i="'+i+'"><i></i></button></li>';}).join('')+'</ul></div>';}

/* ---------- Maps: a flat, from the sofa to the fridge ---------- */
var WAY='M112 628V498H214V300H318V236';
function maps(D){var lab=function(x,y,k,a){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'">'+t('maps.'+k)+'</text>';};
  return '<div class="ap mp"><svg viewBox="0 0 440 956" aria-hidden="true"><rect class="gd" width="440" height="956"/><g class="rm"><path d="M36 128H176V404H36Z"/><path d="M252 128H404V404H252Z"/><path d="M36 452H404V730H36Z"/><path d="M176 128H252V452H176Z"/></g>'+
    '<g class="fu"><rect x="58" y="152" width="96" height="116" rx="8"/><path d="M58 186H154" class="ln2"/><rect x="66" y="158" width="36" height="22" rx="6" class="pi"/><rect x="110" y="158" width="36" height="22" rx="6" class="pi"/><rect x="62" y="632" width="100" height="62" rx="14"/><rect x="72" y="640" width="80" height="34" rx="8" class="pi"/><rect x="280" y="604" width="104" height="54" rx="5"/><circle cx="332" cy="684" r="17"/><rect x="306" y="616" width="52" height="8" rx="3" class="pi"/><rect x="262" y="138" width="30" height="66" rx="4"/><rect x="298" y="138" width="46" height="66" rx="5" class="fg"/><path d="M298 162H344" class="ln2"/><rect x="350" y="138" width="44" height="66" rx="4"/><circle cx="362" cy="160" r="7" class="pi"/><circle cx="382" cy="160" r="7" class="pi"/><circle cx="372" cy="500" r="15"/>'+[0,60,120,180,240,300].map(function(a){return '<ellipse cx="372" cy="487" rx="6.500" ry="13" class="pl" transform="rotate('+a+' 372 500)"/>';}).join('')+'</g>'+
    '<g class="wa2"><path d="M36 128H404V730H36ZM176 128V376M252 128V268M252 330V404H404M36 404H176M36 452H92M136 452H176V404M252 404V452H404"/></g>'+
    '<path d="'+WAY+'" class="r0"/><path id="way" d="'+WAY+'" class="r1"/>'+
    '<g class="lb2">'+lab(106,312,'bed')+lab(112,716,'sofa')+lab(332,586,'desk')+lab(390,262,'fridge','end')+'</g>'+
    '<g transform="translate(318 214)"><path d="M0 0C-9-10-14-16-14-24a14 14 0 0 1 28 0C14-16 9-10 0 0Z" fill="#D4322A" transform="translate(0 -6)"/><circle cy="-30" r="5" fill="#fff"/></g><g id="you" transform="translate(112 628)"><circle r="19" fill="#2A78D6" opacity=".22"/><circle r="9.500" fill="#2A78D6" stroke="#fff" stroke-width="3.500"/></g></svg>'+
    '<div class="mc"><b>'+t('maps.fridge')+'</b><p>'+t('maps.line')+'</p><button data-do="walk" data-first>'+t('maps.go')+'</button></div></div>';}
M.WAY=WAY;

/* ---------- Calculator: it calculates ---------- */
var KEYS=['AC','±','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','='];
function calculator(D){var c=D.calc;return '<div class="ap ca"><p class="ex">'+esc(c.line)+'</p><output class="re" style="font-size:'+(c.show.length>9?56:c.show.length>7?68:84)+'px">'+esc(c.show)+'</output><p class="qp" aria-live="polite">'+t('calculator.'+c.quip)+'</p><div class="kys">'+KEYS.map(function(k){var op='÷×−+='.indexOf(k)>=0;return '<button class="'+(op?'op2':k==='AC'||k==='±'||k==='%'?'fn':'')+(k==='0'?' zz':'')+'" data-do="key" data-k="'+k+'"'+(k==='='?' data-first':'')+'>'+k+'</button>';}).join('')+'</div></div>';}

/* ---------- Book ---------- */
function leaf(D){var n=D.book,p=list('book.pages'),s=p[n-12];return '<small>'+(n===12?t('book.chapter'):'')+'</small><p>'+(s!=null?esc(s):t('book.more',{n:n-13}))+'</p><em>'+n+'</em>';}
M.leaf=leaf;
M.foot=function(D){return t('book.page',{n:D.book})+'<b>'+(D.book===12?t(D.lost?'book.lost':'book.since'):D.book===13?t('book.look'):'')+'</b>';};
function book(D){return '<div class="ap bo"><h3>'+t('book.title')+'</h3><button class="leaf" data-do="turn" data-first aria-label="'+t('book.turn')+'"><span class="und"></span><span class="pg2">'+leaf(D)+'</span></button><p class="pn" aria-live="polite">'+M.foot(D)+'</p></div>';}

/* ---------- Voice memos ---------- */
function wave(i){var o='',n=44;for(var k=0;k<n;k++){var h=i===2?4+((k*7)%9):6+Math.abs(Math.sin(k*(.5+i*.23))*Math.sin(k*.17+i))*34;o+='<rect x="'+k*6+'" y="'+(22-h/2).toFixed(1)+'" width="3" height="'+h.toFixed(1)+'" rx="1.500"/>';}return o;}
function memos(D){return '<div class="ap vo"><h3>'+t('memos.title')+'</h3><ul>'+list('memos.rows').map(function(r,i){return '<li><button data-do="listen" data-i="'+i+'" aria-label="'+t('memos.play')+': '+esc(r[0])+'"><svg class="pb" viewBox="0 0 52 52" width="52" height="52" aria-hidden="true"><circle cx="26" cy="26" r="26" fill="#2A2F33"/><path class="pl2" d="M20.500 16.500V35.500L36.500 26Z" fill="#FF5A4F"/><g class="ps" fill="#FF5A4F"><rect x="18" y="17" width="6" height="18" rx="1.500"/><rect x="28" y="17" width="6" height="18" rx="1.500"/></g></svg></button><b>'+esc(r[0])+'</b><small>'+esc(r[1])+'</small><svg class="wv" viewBox="0 0 264 44" width="264" height="44" aria-hidden="true"><g fill="#59646A">'+wave(i)+'</g><g class="go2" fill="#FF5A4F">'+wave(i)+'</g></svg><p aria-live="polite"></p></li>';}).join('')+'</ul></div>';}

/* ---------- Camera: a thumb is in the way ---------- */
function camera(D){return '<div class="ap cam"><div class="vf"><svg viewBox="0 0 440 440" preserveAspectRatio="xMidYMid slice">'+inner(3)+'</svg><i class="th2"></i></div><button class="last" data-do="album" data-k="blurry" aria-label="'+t('photos.blurry')+'"><i>'+(D.snap==null?'':PIC.blurry(D.snap*4+2))+'</i></button><button class="sh" data-do="snap" data-first aria-label="'+t('camera.take')+'"></button><p class="ct" aria-live="polite">'+(D.snap==null?'':t('camera.saved',{n:num(D.blurry)}))+'</p><i class="fla"></i></div>';}

/* ---------- Gym ---------- */
function gym(){var b='',x=0;[3,2,1,2,4,1,2,3,1,1,3,2,1,4,2,1,1,3,2,2,1,3,1,2,4,1,2,1,3,2].forEach(function(w,i){if(i%2===0)b+='<rect x="'+x*5+'" width="'+w*5+'" height="70"/>';x+=w;});
  return '<div class="ap gy"><h3>'+t('gym.name')+'</h3><div class="mc2"><small>'+t('gym.since')+'</small><strong>1</strong><b>'+t('gym.visit')+'</b><span>'+t('gym.month')+'</span><em>'+t('gym.each')+'</em><svg viewBox="0 0 '+x*5+' 70" preserveAspectRatio="none" aria-hidden="true">'+b+'</svg></div><button data-do="checkin" data-first>'+t('gym.check')+'</button><p aria-live="polite"></p></div>';}

/* ---------- a folder of to-do apps ---------- */
var tick='<svg viewBox="0 0 66 66"><path d="M18 34l10.500 10.500L48.500 22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function folder(D){return M.wall()+'<div class="ap fo"><i class="dim" data-do="home"></i><h3>'+t('apps.folder')+'</h3><div class="fp">'+list('todo.names').map(function(n,i){return '<button class="app" data-do="todo" data-i="'+i+'"'+(i===D.todo?' data-first':'')+'><span class="ic" style="background:'+TODO[i%9]+'">'+tick+'</span><small>'+esc(n)+'</small></button>';}).join('')+'</div></div>';}
function todo(D){var i=D.todo,N=list('todo.names'),end=i>=N.length-1;return '<div class="ap td" style="--tc:'+TODO[i%9]+'">'+back()+'<span class="ti">'+tick+'</span><h3>'+esc(N[i])+'</h3><button class="tk" data-do="did" data-first role="checkbox" aria-checked="false"><i></i><span>'+t(end?'todo.last':'todo.item')+'</span></button></div>';}

/* ---------- Steps ---------- */
function steps(D){return '<div class="ap sp"><h3>'+t('steps.title')+'</h3>'+rings(D,42,9)+'<p><i class="a"></i>'+t('steps.thumb')+'<b data-m>'+mt(D.metres.toFixed(1))+'</b><small>'+t('steps.page')+'</small></p><p><i class="b"></i>'+t('steps.legs')+'<b>'+mt(0)+'</b><small>'+t('steps.asked')+'</small></p><button data-do="goto" data-app="maps" data-first>'+t('steps.walk')+'</button></div>';}

/* ---------- Search ---------- */
function search(D){return M.wall()+'<div class="ap se"><i class="dim" data-do="home"></i><div class="sf">'+G('search',17,17)+t('home.search')+'</div><b class="rc">'+t('search.recent')+'</b><ul>'+list('search.rows').map(function(r,i){return '<li><button data-do="ask" data-i="'+i+'" aria-expanded="false">'+G('again',17,17)+'<span>'+esc(r[0])+'</span></button><p aria-live="polite"></p></li>';}).join('')+'</ul></div>';}

/* ---------- Phone: who called, and what they say when you call back ---------- */
function calls(D){return '<div class="ap cs"><h3>'+t('calls.title')+'</h3><ul>'+list('calls.rows').map(function(r,i){return '<li><button data-do="ring" data-i="'+i+'"'+(i?'':' data-first')+'><b'+(i?'':' class="red2"')+'>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span><em>'+esc(r[2])+'</em></button></li>';}).join('')+'</ul></div>';}
function call(D){var r=list('calls.rows')[D.call]||[''];return '<div class="ap cg"><i>'+esc(String(r[0]).charAt(0))+'</i><h3>'+esc(r[0])+'</h3><p class="cx1">'+t('calls.calling')+'</p><p class="cx2" aria-live="polite"></p><button data-do="up" aria-label="'+t('calls.stop')+'"><svg viewBox="0 0 66 66" width="58" height="58" aria-hidden="true"><path d="M33 26c8.500 0 15.500 2.300 19.500 6 1.300 1.200 1.500 3 1 4.700l-.9 3c-.5 1.500-2 2.300-3.500 2l-6-1.300c-1.300-.3-2.200-1.300-2.300-2.600l-.3-4c-4.800-1.600-10.200-1.600-15 0l-.3 4c-.1 1.300-1 2.300-2.300 2.600l-6 1.300c-1.500.3-3-.5-3.500-2l-.9-3c-.5-1.700-.3-3.500 1-4.700 4-3.700 11-6 19.500-6Z" fill="#fff"/></svg></button></div>';}

/* ---------- Browser: close one, there is always another ---------- */
var FAV=['#D4322A','#E8A12B','#8AA326','#1E78D2','#6A46B8','#0F6F8E','#17191B','#B8307C'];
M.tab=function(i){var T=list('browser.tabs'),n=T.length?i%T.length:0;return '<button class="tb1" data-do="shut" aria-label="'+t('browser.close')+': '+esc(T[n])+'"><i style="background:'+FAV[n%8]+'"></i><b>'+esc(T[n])+'</b><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg><span class="l1"></span><span class="l2"></span><span class="l3"></span></button>';};
function browser(D){var o='';for(var i=0;i<6;i++)o+='<li>'+M.tab(D.tabAt[i])+'</li>';return '<div class="ap br"><h3 aria-live="polite">'+t('browser.title',{n:D.tabs})+'</h3><ul>'+o+'</ul></div>';}

/* ---------- Music ---------- */
M.hms=function(s){var z=function(n){return (n<10?'0':'')+n;};return Math.floor(s/3600)+':'+z(Math.floor(s/60)%60)+':'+z(s%60);};
function music(D){var d='';for(var i=0;i<40;i++){var x=12+(i%8)*42+(i*i*17+i*11)%34,y=Math.floor(i/8)*70+(i*i*29+i*7)%60,h=10+(i*i*5)%28;d+='<path d="M'+x+' '+y+'v'+h+'"/>';}
  return '<div class="ap mu"><div class="cov"><svg viewBox="0 0 356 356" aria-hidden="true"><defs><linearGradient id="mu1" x2="0" y2="1"><stop stop-color="#5E7E90"/><stop offset="1" stop-color="#22404F"/></linearGradient></defs><rect width="356" height="356" fill="url(#mu1)"/><g fill="#F6D88A"><circle cx="76" cy="262" r="26" opacity=".34"/><circle cx="142" cy="286" r="18" opacity=".26"/><circle cx="262" cy="250" r="32" opacity=".3"/><circle cx="310" cy="296" r="20" opacity=".22"/></g><g class="dr1" stroke="#DCEBF2" stroke-opacity=".6" stroke-width="3" stroke-linecap="round">'+d+'<g transform="translate(0 -356)">'+d+'</g></g><path d="M178 0V356M0 170H356" stroke="#F4F7F8" stroke-width="13"/><rect x="6.500" y="6.500" width="343" height="343" fill="none" stroke="#F4F7F8" stroke-width="13"/></svg></div>'+
    '<h4>'+t('music.song')+'</h4><p>'+t('music.by')+'</p><i class="pr"><i style="width:'+(D.song/28800*100).toFixed(2)+'%"></i></i><time>'+M.hms(D.song)+'</time><time class="r">8:00:00</time><button data-do="tune" data-first aria-label="'+t('music.play')+'"><svg viewBox="0 0 52 52" width="78" height="78" aria-hidden="true"><path class="pl2" d="M18 12V40L41 26Z" fill="currentColor"/><g class="ps" fill="currentColor"><rect x="14" y="13" width="8.500" height="26" rx="2"/><rect x="29.500" y="13" width="8.500" height="26" rx="2"/></g></svg></button><p class="ou" aria-live="polite"></p></div>';}

/* name: what draws it, colour of the status bar */
Object.assign(S,{mum:[mum,''],mail:[mail,''],calendar:[calendar,''],weather:[weather,'w'],photos:[photos,''],album:[album,''],clock:[clock,'w'],maps:[maps,''],calculator:[calculator,'w'],book:[book,'k'],memos:[memos,'w'],camera:[camera,'w'],gym:[gym,'w'],folder:[folder,'w'],todo:[todo,''],steps:[steps,''],search:[search,'w'],calls:[calls,''],call:[call,'w'],browser:[browser,''],music:[music,'w']});
/* a screen inside another one: where the way back leads, and which icon it shrinks into */
M.PARENT={album:'photos',todo:'folder',call:'calls'};

/* ---------- what a tap does in them ---------- */
M.more=function(X){
var D=X.D,go=X.go,later=X.later,$=function(s){return X.layer().querySelector(s);},all=function(s){return [].slice.call(X.layer().querySelectorAll(s));},still=M.still;
function shake(e){if(e&&!still())e.animate([{transform:'none'},{transform:'translateX(-7px)'},{transform:'translateX(6px)'},{transform:'translateX(-4px)'},{transform:'none'}],{duration:320});}
function rise(e){if(e&&!still())e.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});}
/* calculator */
function show(n){if(!isFinite(n))return '';var b=Math.abs(n),s=String(+n.toPrecision(9));if(b>=1e10||b&&b<1e-6)s=n.toExponential(4).replace(/\.?0+e/,'e').replace('+','');else if(s.replace('-','').length>10)s=String(+n.toFixed(Math.max(0,9-String(Math.floor(b)).length)));return s.replace('-','−');}
var sum={'+':function(a,b){return a+b;},'−':function(a,b){return a-b;},'×':function(a,b){return a*b;},'÷':function(a,b){return a/b;}};
function val(){return +D.calc.show.replace('−','-').replace(/,/g,'');}
function press(k){var c=D.calc;
  if(/[0-9.]/.test(k)){if(c.fresh){c.show=k==='.'?'0.':k;c.fresh=false;if(!c.op)c.line='';}else if(c.show.replace(/\D/g,'').length<9&&!(k==='.'&&c.show.indexOf('.')>=0))c.show=(c.show==='0'&&k!=='.'?'':c.show)+k;c.quip='none';return;}
  if(k==='AC'){c.show='0';c.line='';c.op=null;c.fresh=true;c.quip='none';return;}
  if(k==='±'){c.show=show(-val());return;}
  if(k==='%'){c.show=show(val()/100);return;}
  var b=val(),bad=false;
  if(c.op&&!c.fresh){var r=sum[c.op](c.a,b);if(k==='=')c.line=c.line+' '+c.show;if(!isFinite(r)){bad=true;r=0;}c.a=r;c.show=show(r);if(k==='=')c.sums++;}
  else{c.a=b;if(k==='='){return;}}
  if(k==='='){c.op=null;c.quip=bad?'zero':/^(80085|58008|5318008)$/.test(c.show)?'rude':c.sums===3?'sums':'none';}
  else{c.op=k;c.line=c.show+' '+k;c.quip=bad?'zero':'none';}
  if(bad)c.op=null;c.fresh=true;}
function reveal(b,i){var p=b.nextElementSibling,r=(list('search.rows')[i]||[])[1];all('.se li').forEach(function(l){l.lastElementChild.innerHTML='';l.firstElementChild.setAttribute('aria-expanded','false');});b.setAttribute('aria-expanded','true');
  if(r==='moat')p.innerHTML='<button class="hit" data-do="app" data-app="moat"><img src="img/apps/moat.png" alt=""><span>'+t('apps.moat')+'<small>'+t('search.hit')+'</small></span></button>';else p.textContent=r;rise(p);}
return {
  /* the way back inside an app */
  up:function(){X.stop();go(M.PARENT[X.cur()]||'home','pop');},
  goto:function(b){var a=b.dataset.app;X.stop();if(a==='fridge')D.fridge++;go(a,'zoom',{at:X.centre(b)});},
  reply:function(b){var i=+b.dataset.i,r=list('mum.replies')[i],B=$('.bbs'),say=[[1,r[0]]].concat(r.slice(1).map(function(x){return [0,x];}));
    D.mum.used[i]=1;if(D.mum.used.filter(Boolean).length>=list('mum.replies').length)say.push([0,M.say('mum.end')]);
    D.mum.log=D.mum.log.concat(say);var had=document.activeElement===b;all('.chs button').forEach(function(x){x.disabled=true;});b.style.visibility='hidden';
    function add(m){var d=document.createElement('div');d.innerHTML=M.bubble(m);var p=d.firstChild;B.appendChild(p);rise(p);B.scrollTop=9999;}
    add(say[0]);var at2=500;say.slice(1).forEach(function(m,k){later(at2,function(){var d=document.createElement('p');d.className='bb ty';d.innerHTML='<i></i><i></i><i></i>';B.appendChild(d);B.scrollTop=9999;});at2+=1000+m[1].length*14;later(at2,function(){var y=B.querySelector('.ty');if(y)y.remove();add(m);});at2+=500;});
    later(at2-400,function(){var c=$('.chs');c.innerHTML=M.chips(D);if(had){var f=c.querySelector('button');if(f)f.focus({preventScroll:true});}});},
  letter:function(b){var i=b.dataset.i,li=b.parentNode,on=li.classList.contains('op3');all('.ml li').forEach(function(l){l.classList.remove('op3');l.firstChild.setAttribute('aria-expanded','false');});
    if(!on){li.classList.add('op3');b.setAttribute('aria-expanded','true');}
    if(!D.read[i]){D.read[i]=1;D.mail--;li.classList.add('seen');$('.unr').textContent=M.say('mail.unread',{n:num(D.mail)});}},
  readall:function(){if(D.inbox){shake($('.all'));return;}D.mail=0;D.inbox=1;D.read={};go('mail','',{focus:'.all'});rise($('.zero'));
    X.after(2600,function(){D.inbox=2;D.mail=1;if(X.cur()!=='mail')return;go('mail','',{focus:'.all'});var r=$('.ml li');if(r&&!still())r.animate([{transform:'translateY(-30px)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.2,1.1,.3,1)'});});},
  move:function(b){X.stop();D.cal.day++;D.cal.moved++;if(still()){go('calendar','fade');return;}b.animate([{transform:'none'},{transform:'translateX(420px)'}],{duration:260,easing:'cubic-bezier(.5,0,.8,.4)',fill:'forwards'});later(200,function(){go('calendar','push');});},
  sunny:function(){var w=$('.we'),say=function(a,b,c){w.querySelector('strong').textContent=M.say('weather.'+a);w.querySelector('p').innerHTML=t('weather.'+b)+'<br>'+t('weather.'+c);};w.classList.add('sun');say('high','sun','quick');clearTimeout(w._t);w._t=setTimeout(function(){w.classList.remove('sun');say('now','sky','feels');},3000);},
  album:function(b){X.stop();D.album=b.dataset.k;go('album',X.cur()==='photos'?'push':'zoom',{at:X.centre(b)});},
  alarm:function(b){var i=+b.dataset.i,li=b.parentNode;D.alarms[i]=D.alarms[i]?0:1;b.setAttribute('aria-checked',!!D.alarms[i]);li.classList.toggle('of',!D.alarms[i]);if(!D.alarms[i]&&li.nextElementSibling&&D.alarms[i+1])shake(li.nextElementSibling.querySelector('b'));},
  walk:function(b){X.stop();b.disabled=true;var w=X.layer().querySelector('#way'),y=X.layer().querySelector('#you'),L=w.getTotalLength(),me=X.layer();function put(p){var q=w.getPointAtLength(L*p);y.setAttribute('transform','translate('+q.x.toFixed(1)+' '+q.y.toFixed(1)+')');w.style.strokeDasharray=L;w.style.strokeDashoffset=-L*p;}
    function there(){if(X.layer()!==me)return;me.querySelector('.mc p').textContent=M.say('maps.there');later(1000,function(){D.fridge++;go('fridge','zoom',{at:[320,170]});});}
    if(still()){put(1);there();return;}M.run(2600,function(p){if(X.layer()===me)put(p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2);},there);},
  key:function(b){press(b.dataset.k);var c=D.calc,r=$('.re');$('.ex').textContent=c.line;r.textContent=c.show;r.style.fontSize=(c.show.length>9?56:c.show.length>7?68:84)+'px';var q=$('.qp'),s=M.say('calculator.'+c.quip);if(q.textContent!==s){q.textContent=s;rise(q);}},
  turn:function(b){var p=b.querySelector('.pg2'),old=p.cloneNode(true);D.book++;D.read12=true;p.innerHTML=M.leaf(D);$('.pn').innerHTML=M.foot(D);
    if(!still()){old.classList.add('fly');b.appendChild(old);old.animate([{transform:'rotateY(0)'},{transform:'rotateY(-178deg)'}],{duration:620,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards'}).onfinish=function(){old.remove();};}
    if(D.book===13)X.after(1900,function(){if(X.cur()==='book')X.note('tiktok');});},
  listen:function(b){var i=+b.dataset.i,li=b.parentNode,on=li.classList.contains('pl3'),r=list('memos.rows')[i]||[];X.stop();all('.vo li').forEach(function(l){l.classList.remove('pl3');l.querySelector('.go2').style.clipPath='';l.lastElementChild.textContent='';});if(on)return;
    li.classList.add('pl3');var g=li.querySelector('.go2'),p=li.lastElementChild,w=String(r[2]||'').split(' '),n=0,ms=still()?600:i===2?5200:3400,me=X.layer(),was=X.mark();
    M.run(ms,function(q){if(X.layer()!==me||X.mark()!==was)return;var part=i===2?.03:1;g.style.clipPath='inset(0 '+(100-q*part*100)+'% 0 0)';var k=Math.min(w.length,Math.ceil(q*w.length*1.15));if(k!==n){n=k;p.textContent=w.slice(0,k).join(' ');}},function(){if(X.layer()===me&&X.mark()===was)li.classList.remove('pl3');});},
  snap:function(){D.blurry++;D.snap=(D.snap==null?0:D.snap+1);$('.last i').innerHTML=PIC.blurry(D.snap*4+2);$('.ct').textContent=M.say('camera.saved',{n:num(D.blurry)});if(still())return;$('.fla').animate([{opacity:.95},{opacity:0}],{duration:360,easing:'ease-out'});$('.last').animate([{transform:'scale(1.25)'},{transform:'none'}],{duration:320,easing:'cubic-bezier(.2,1.2,.4,1)'});},
  checkin:function(b){var p=$('.gy>p');p.textContent=M.say('gym.no');shake(b);rise(p);},
  todo:function(b){X.stop();D.todo=+b.dataset.i;go('todo','zoom',{at:X.centre(b)});},
  did:function(b){if(b.getAttribute('aria-checked')==='true')return;b.setAttribute('aria-checked','true');X.stop();later(still()?500:900,function(){var n=list('todo.names').length;if(D.todo<n-1){D.todo++;go('todo','push');}else{D.todo=0;go('folder','pop');}});},
  ask:function(b){reveal(b,+b.dataset.i);},
  search:function(){X.stop();go('search','fade');},
  ring:function(b){X.stop();D.call=+b.dataset.i;go('call','up');var r=list('calls.rows')[D.call]||[];
    later(1700,function(){$('.cx1').textContent='0:01';var p=$('.cx2');p.textContent=r[3]||'';rise(p);later(2600,function(){$('.cx1').textContent=M.say('calls.over');later(1300,function(){go('calls','down');});});});},
  shut:function(b){var li=b.parentNode,i=all('.br li').indexOf(li);if(li._b)return;li._b=true;D.tabs--;D.tabAt[i]=D.tabNext++;$('.br h3').textContent=M.say('browser.title',{n:D.tabs});var had=document.activeElement===b;
    function next(){li.innerHTML=M.tab(D.tabAt[i]);li._b=false;if(!still())li.firstChild.animate([{transform:'scale(.86)',opacity:0},{transform:'none',opacity:1}],{duration:220,easing:'cubic-bezier(.2,.8,.3,1)'});if(had)li.firstChild.focus({preventScroll:true});}
    if(still())next();else b.animate([{transform:'none',opacity:1},{transform:'scale(.7)',opacity:0}],{duration:170,easing:'ease-in',fill:'forwards'}).onfinish=next;
    X.after(1500,function(){D.tabs++;if(X.cur()==='browser')$('.br h3').textContent=M.say('browser.title',{n:D.tabs});});},
  tune:function(b){var m=$('.mu'),on=!m.classList.contains('pl3'),o=$('.ou');X.stop();m.classList.toggle('pl3',on);b.setAttribute('aria-label',M.say(on?'music.stop':'music.play'));o.textContent=on?M.say('music.line'):'';if(!on)return;rise(o);
    (function tick(){later(1000,function(){D.song++;$('.mu time').textContent=M.hms(D.song);$('.pr i').style.width=(D.song/28800*100).toFixed(2)+'%';tick();});})();},
  /* a coffee helps for a moment */
  coffee:function(b){if(b._on)return;b._on=true;var from=D.you,up=Math.min(88,from+52);D.you=Math.max(1,from-1);var c=b.querySelector('.lv'),g=b.querySelector('g'),n=b.querySelector('b');function put(v){v=Math.round(v);c.setAttribute('stroke-dasharray',v+' 200');c.setAttribute('stroke',v<20?'#E5392F':'#2FA84F');n.textContent=v+'%';}
    g.innerHTML=bs.cup;if(still()){put(up);setTimeout(function(){put(D.you);g.innerHTML=bs.you;b._on=false;},1500);return;}
    M.run(500,function(p){put(from+(up-from)*(1-Math.pow(1-p,3)));},function(){setTimeout(function(){g.innerHTML=bs.you;M.run(2200,function(p){put(up+(D.you-up)*p*p);},function(){b._on=false;});},900);});}
};};
})();
