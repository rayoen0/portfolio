/* Moat's own signs, redrawn by hand over the app's screens (none of Apple's symbol files are used).
   Each is a viewBox and the inside of an svg; the colour is currentColor. */
(function(){
var st=function(w){return 'fill="none" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"';};
var n=0;
/* a sign with a bar through it: the bar cuts a gap out of what is behind it */
function struck(box,inner,x1,y1,x2,y2,w,gap){
  return function(){var id='cut'+(++n);return [box,'<mask id="'+id+'" maskUnits="userSpaceOnUse" x="-50" y="-50" width="500" height="500"><rect x="-50" y="-50" width="500" height="500" fill="#fff"/><path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="#000" stroke-width="'+gap+'" stroke-linecap="round"/></mask><g mask="url(#'+id+')">'+inner+'</g><path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" '+st(w)+'/>'];};
}
function star(cx,cy,r){var a=r*.16,b=r*.3;return 'M'+cx+' '+(cy-r)+'C'+(cx+a*.7)+' '+(cy-b)+' '+(cx+b)+' '+(cy-a*.7)+' '+(cx+r)+' '+cy+'C'+(cx+b)+' '+(cy+a*.7)+' '+(cx+a*.7)+' '+(cy+b)+' '+cx+' '+(cy+r)+'C'+(cx-a*.7)+' '+(cy+b)+' '+(cx-b)+' '+(cy+a*.7)+' '+(cx-r)+' '+cy+'C'+(cx-b)+' '+(cy-a*.7)+' '+(cx-a*.7)+' '+(cy-b)+' '+cx+' '+(cy-r)+'Z';}
var spark='<path fill="currentColor" stroke="currentColor" stroke-width="6" stroke-linejoin="round" d="'+star(98,132,60)+star(38,74,28)+star(78,28,17)+'"/>';
var gear=(function(){var t='';for(var i=0;i<8;i++)t+='<rect x="-9" y="-42" width="18" height="20" rx="5" transform="rotate('+i*45+')"/>';return '<g fill="currentColor">'+t+'<path fill-rule="evenodd" d="M0-32A32 32 0 1 1 0 32 32 32 0 1 1 0-32ZM0-14A14 14 0 1 0 0 14 14 14 0 1 0 0-14Z"/></g>';})();
var G={
  case:['0 0 330 278','<g fill="currentColor"><path d="M48 52H282a48 48 0 0 1 48 48v4a48 48 0 0 1-48 48H191V140a14 14 0 0 0-14-14H152a14 14 0 0 0-14 14v12H48a48 48 0 0 1-48-48v-4a48 48 0 0 1 48-48Z"/><path d="M0 159C14 168 30 172 48 172H138v11a14 14 0 0 0 14 14H177a14 14 0 0 0 14-14V172H282C300 172 316 168 330 159V230a48 48 0 0 1-48 48H48a48 48 0 0 1-48-48Z"/><path d="M91 53V38C91 14 105 0 129 0H200C224 0 238 14 238 38V53H211V41C211 30 206 25 195 25H134C123 25 118 30 118 41V53Z"/></g>'],
  hand:['0 0 214 276','<path '+st(22)+' d="M11 175V70a17 17 0 0 1 34 0V135V42a17 17 0 0 1 33 0V130V25a17 17 0 0 1 34 0V127V42a17 17 0 0 1 34 0V165L168 122a17 17 0 0 1 33 12C192 165 184 190 172 208C150 245 120 263 91 263C45 263 11 230 11 175Z"/>'],
  tap:['620 84 346 394','<path '+st(28)+' d="M655 230A78 78 0 1 1 793 180"/><path fill="currentColor" d="M693 184C686 158 723 142 733 166L776 290A7 7 0 0 0 789 288L775 246C780 230 808 228 818 247L826 273A7 7 0 0 0 838 269L831 246C840 230 865 230 873 247L880 266A7 7 0 0 0 892 261L887 240C905 230 925 243 935 268L950 308C970 365 962 425 900 455C835 487 775 475 735 420L672 345C655 320 685 297 706 316L748 362C752 367 759 364 756 357Z"/>'],
  sit:['854 612 266 236','<g fill="currentColor"><circle cx="986" cy="644" r="28"/><path d="M962 683H1012C1019 683 1024 690 1024 700V828H948V700C948 690 953 683 962 683Z"/><circle cx="966" cy="828" r="14"/><circle cx="1007" cy="828" r="14"/></g><path '+st(26)+' d="M869 711L911 754L957 699M1104 711L1062 754L1016 699"/><path '+st(28)+' d="M904 793L985 812L1068 793"/>'],
  unlock:['72 1056 256 250','<path '+st(25)+' d="M210 1167V1122a50.500 50.500 0 0 1 101 0V1153"/><rect x="87" y="1168" width="145" height="121" rx="13" '+st(25)+'/>'],
  timer:['458 1054 254 254','<path '+st(27)+' d="M584 1103V1069A111 111 0 1 1 501 1109"/><path fill="currentColor" d="M530 1133C528 1124 536 1121 543 1125L598 1164A21 21 0 1 1 568 1194Z"/>'],
  ring8:['366 34 184 184','<circle cx="458" cy="126" r="76.500" fill="none" stroke="currentColor" stroke-width="19" stroke-dasharray="48.090 12" stroke-dashoffset="24.045" transform="rotate(-90 458 126)"/>'],
  plane:['668 54 188 190','<path '+st(20)+' d="M838 72L684 131L757 155L778 226ZL757 155"/>'],
  spark:['0 0 170 200',spark],
  wind:['60 328 184 164','<path '+st(13)+' d="M73 380C100 371 130 377 152 377C170 377 170 362 170 358A17 17 0 0 0 136 354M73 413C130 397 160 420 205 420C222 420 232 408 232 396A23 23 0 0 0 186 391M73 444C95 436 125 435 140 436C160 438 170 450 169 464A17 17 0 0 1 135 464"/>'],
  half:['0 0 172 172','<circle cx="86" cy="86" r="76.500" fill="none" stroke="currentColor" stroke-width="19"/><path fill="currentColor" d="M86 4V168A82 82 0 0 1 86 4Z"/>'],
  glass:['704 310 76 114','<path fill="currentColor" fill-rule="evenodd" d="M712 312H771a6 6 0 0 1 6 6V328C777 345 764 354 754 364C751 367 751 370 754 373C764 382 777 392 777 408V416a6 6 0 0 1-6 6H712a6 6 0 0 1-6-6V408C706 392 720 382 730 373C733 370 733 367 730 364C720 354 706 345 706 328V318a6 6 0 0 1 6-6ZM724 340H759C759 346 744 352 744 360V385C744 395 764 402 764 411H719C719 402 738 395 738 385V360C738 352 724 346 724 340Z"/>'],
  waves:['0 0 84 62','<path '+st(5.5)+' d="M3 11C14 11 14 3 24 3S36 11 44 11S54 3 62 3S72 11 81 11M3 34C14 34 14 26 24 26S36 34 44 34S54 26 62 26S72 34 81 34M3 58C14 58 14 50 24 50S36 58 44 58S54 50 62 50S72 58 81 58"/>'],
  drop:['0 0 56 80','<path fill="currentColor" d="M28 0C31 0 33 3 35 6C44 21 56 38 56 52A28 28 0 0 1 0 52C0 38 12 21 21 6C23 3 25 0 28 0Z"/>'],
  bars:['0 0 100 74','<g fill="currentColor"><rect y="23" width="28" height="51" rx="6.500"/><rect x="36" y="11" width="28" height="63" rx="6.500"/><rect x="72" width="28" height="74" rx="6.500"/></g>'],
  gear:['-42 -42 84 84',gear],
  back:['0 0 12 20','<path '+st(2.6)+' d="M10 2L2 10L10 18"/>'],
  bolt:['0 0 12 16','<path fill="currentColor" d="M7.500 0L0 9H5L3.500 16L12 6.500H6.500Z"/>'],
  home:['0 0 66 58','<path '+st(5.6)+' d="M3 30L33 4L63 30M11 26V55H55V26M52 18V8"/><rect x="26" y="34" width="14" height="22" rx="2" fill="currentColor"/>'],
  stack:['0 0 58 62','<rect x="3" y="19" width="52" height="40" rx="8" '+st(5.6)+'/><path '+st(3.6)+' d="M9 10H49M15 3H43"/>'],
  bubble:['0 0 62 58','<path '+st(5.6)+' d="M12 3H50a9 9 0 0 1 9 9V32a9 9 0 0 1-9 9H30L18 54V41H12a9 9 0 0 1-9-9V12a9 9 0 0 1 9-9Z"/><path '+st(4)+' d="M17 17H44M17 27H34"/>'],
  radio:['0 0 74 48','<circle cx="37" cy="24" r="5.500" fill="currentColor"/><path '+st(5.4)+' d="M27 14A15 15 0 0 0 27 34M47 14A15 15 0 0 1 47 34M18 8A24 24 0 0 0 18 40M56 8A24 24 0 0 1 56 40M9 3A33 33 0 0 0 9 45M65 3A33 33 0 0 1 65 45"/>']
};
var GF={
  reels:struck('0 0 342 284','<path '+st(30)+' d="M242 15H50a35 35 0 0 0-35 35V167a33 33 0 0 0 33 33"/><rect x="83" y="78" width="243" height="189" rx="35" '+st(30)+'/><path fill="currentColor" stroke="currentColor" stroke-width="10" stroke-linejoin="round" d="M178 130V216L250 173Z"/>',48,258,289,18,36,84),
  explore:struck('0 0 172 172','<circle cx="71" cy="72" r="59" '+st(19)+'/><path '+st(26)+' d="M122 124L154 156"/>',13,156,157,12,25,46),
  flame:struck('0 0 60 60','<path '+st(5.6)+' d="M22 4C24 14 12 18 9 32A20 20 0 0 0 51 34C52 24 46 18 40 14C40 20 38 22 35 23C34 14 30 7 22 4ZM22 50C16 40 26 38 27 30C36 36 40 42 36 50"/>',6,54,54,6,6.5,16),
  shorts:struck('0 0 58 60','<path '+st(5)+' d="M10 34L30 6M26 54L48 26"/>',4,54,52,6,7,12)
};
/* the same four without the bar, and any other sign with one */
var PLAIN={reel:['0 0 342 284','<path '+st(30)+' d="M242 15H50a35 35 0 0 0-35 35V167a33 33 0 0 0 33 33"/><rect x="83" y="78" width="243" height="189" rx="35" '+st(30)+'/><path fill="currentColor" stroke="currentColor" stroke-width="10" stroke-linejoin="round" d="M178 130V216L250 173Z"/>'],
  search:['0 0 172 172','<circle cx="71" cy="72" r="59" '+st(19)+'/><path '+st(26)+' d="M122 124L154 156"/>'],
  fire:['0 0 60 60','<path '+st(5.6)+' d="M22 4C24 14 12 18 9 32A20 20 0 0 0 51 34C52 24 46 18 40 14C40 20 38 22 35 23C34 14 30 7 22 4ZM22 50C16 40 26 38 27 30C36 36 40 42 36 50"/>'],
  short:['0 0 58 60','<path '+st(5)+' d="M10 34L30 6M26 54L48 26"/>'],
  cross:['0 0 20 20','<path '+st(2.8)+' d="M3 3L17 17M17 3L3 17"/>'],
  again:['0 0 22 22','<path '+st(2.6)+' d="M18.500 11A7.500 7.500 0 1 1 15.800 5.200M16.800 1.500V6H12.300"/>'],
  person:['0 0 24 24','<circle cx="12" cy="8" r="4.600" '+st(2.2)+'/><path '+st(2.2)+' d="M3.500 21.500C4.500 16.500 8 15 12 15S19.500 16.500 20.500 21.500"/>'],
  heart:['0 0 24 22','<path fill="currentColor" d="M12 21C5 15.500 1 11.500 1 7A5.800 5.800 0 0 1 12 4.300A5.800 5.800 0 0 1 23 7C23 11.500 19 15.500 12 21Z"/>'],
  mail:['0 0 24 20','<rect x="1.500" y="1.500" width="21" height="17" rx="3" '+st(2.2)+'/><path '+st(2.2)+' d="M2.500 4L12 11L21.500 4"/>']};
function barred(k){var g=G[k],b=g[0].split(' ').map(Number),m=Math.min(b[2],b[3]);return struck(g[0],g[1],b[0]+b[2]*.08,b[1]+b[3]*.04,b[0]+b[2]*.92,b[1]+b[3]*.96,m*.115,m*.27)();}
window.G=function(k,w,h,cls){var g=k[0]==='/'?barred(k.slice(1)):GF[k]?GF[k]():PLAIN[k]||G[k];return '<svg class="gl'+(cls?' '+cls:'')+'" width="'+w+'" height="'+(h||w)+'" viewBox="'+g[0]+'" aria-hidden="true">'+g[1]+'</svg>';};

/* the keep, as KeepShape in the app: five steps, an arched door */
window.keepPath=function(x,y,w,h){
  var c=w/5,d='M'+x+' '+(y+h)+'V'+y;
  for(var i=0;i<5;i++){d+='L'+(x+i*c)+' '+(i%2?y+h*.16:y)+'H'+(x+(i+1)*c);}
  var dw=w*.32,dh=h*.38,dx=x+w/2-dw/2;
  return d+'V'+(y+h)+'H'+(dx+dw)+'V'+(y+h-dh+dw/2)+'A'+dw/2+' '+dw/2+' 0 0 0 '+dx+' '+(y+h-dh+dw/2)+'V'+(y+h)+'Z';
};
/* a wave surface filled to the bottom: y0 crest line, amp, length, phase */
window.wavePath=function(w,y0,amp,len,ph,bottom){var d='M0 '+bottom,s=Math.max(4,len/28);for(var x=0;x<=w+s;x+=s)d+='L'+x.toFixed(1)+' '+(y0+Math.sin(x/len*6.2832+ph)*amp).toFixed(1);return d+'V'+bottom+'Z';};
})();
