/* one front page: a moving picture, and real words that ride along with the things in it */
const HREF={moat:'../moat.html',crux:'../crux.html',coach:'../case-coach.html',drive:'../drive.html',glossary:'../glossary.html',matrix:'../matrix.html'};
function frontPage(which,o){
 const $=s=>document.querySelector(s),root=document.documentElement,FPS=20,N=120;
 const frame=$('#frame'),stage=$('#stage'),film=$('#film'),still=$('#still'),pause=$('#pause'); const calm=matchMedia('(prefers-reduced-motion: reduce)');
 $('h1').textContent=WORDS.name; $('#made').textContent=WORDS.made; $('#line').innerHTML=WORDS.line.map(x=>'<span>'+x+'</span>').join(' ');
 let now='',at=-1,want=!calm.matches,tags=[];
 /* words and clickable things for the picture in use */
 function dress(kind){now=kind; root.classList.toggle('phone',kind==='phone'); at=-1; stage.querySelectorAll('.tag,.hit').forEach(e=>e.remove()); film.classList.remove('on'); still.src='media/'+which+'-'+kind+'.jpg'; film.src='media/'+which+'-'+kind+'.mp4'; if(want) play();
  const P=PLACES[kind],[w,h]=kind==='phone'?[390,844]:[1440,900]; const key=k=>({moat:'keep',matrix:'first'}[k] in P)?{moat:'keep',matrix:'first'}[k]:k;
  tags=Object.keys(o.place[kind]).map(k=>{const [side,dx=0,dy=0,say]=o.place[kind][k],[name,line]=WORDS.apps[k],open=HREF[k]; const a=document.createElement(open?'a':'p'); if(open)a.href=open; const l=say===undefined?line:say; a.className='tag '+side+' '+k+(['moat','crux','coach'].includes(k)?' main':''); a.innerHTML='<b>'+name+'</b>'+(l?' <i>'+l+'</i>':'');
   let hit=null; if(open){hit=document.createElement('a'); hit.className='hit'; hit.href=open; hit.tabIndex=-1; hit.setAttribute('aria-hidden','true'); hit.onmouseenter=()=>a.classList.add('over'); hit.onmouseleave=()=>a.classList.remove('over');}
   const own=(o.body&&o.body[kind]||{})[k]; const body=!own?P[k]:typeof own==='string'?P[own]:(P[k]||P[key(k)]).map(b=>b.map((v,i)=>own[i]===null?v:own[i]));
   return {a,hit,side,dx,dy,box:P[key(k)],body,least:(o.least&&o.least[kind]||{})[k]||0};});
  /* the keyboard follows the eye: from the top, row by row */
  const row=t=>t.side==='at'?t.dy/h:(t.box[0][1]+t.box[0][3])/2,col=t=>t.side==='at'?t.dx/w:(t.box[0][0]+t.box[0][2])/2; tags.sort((p,q)=>Math.round(row(p)*6)-Math.round(row(q)*6)||col(p)-col(q));
  /* the largest thing lies at the bottom, so that a small one in front of it can still be hit */
  const size=t=>{const b=t.body[0];return (b[2]-b[0])*(b[3]-b[1]);}; tags.filter(t=>t.hit).sort((p,q)=>size(q)-size(p)).forEach(t=>stage.append(t.hit)); tags.forEach(t=>stage.append(t.a)); tags.w=w; tags.h=h; }
 function place(i){ if(i===at)return; at=i; const w=tags.w,h=tags.h; for(const t of tags){const b=t.box[i],x0=b[0]*w,y0=b[1]*h,x1=b[2]*w,y1=b[3]*h,cx=(x0+x1)/2,cy=(y0+y1)/2,s=t.side; const x=s==='at'?0:s==='r'?x1+10:s==='l'?x0-10:cx, y=s==='at'?0:s==='b'?y1+8:s==='t'?y0-8:cy; const c={r:'0,-50%',l:'-100%,-50%',b:'-50%,0',t:'-50%,-100%',c:'-50%,-50%',at:'0,0'}[s]; /* a name never sinks below the edge of the picture, however high the wave */
   const th=t.a.offsetHeight,up={r:.5,l:.5,b:0,t:1,c:.5,at:0}[s]*th; let ty=y+t.dy; if(t.least)ty=Math.max(ty,t.least+up); ty=Math.min(ty,tags.low-6-(o.room?o.room[now]:0)-th+up);
   t.a.style.transform=`translate(${(x+t.dx).toFixed(2)}px,${ty.toFixed(2)}px) translate(${c})`;
   if(t.hit){let q=t.body[i]; /* the stars are too thin to hit */ if(q[2]-q[0]<.02){const m=(q[0]+q[2])/2,r=w<h?.22:.1;q=[m-r,q[1],m+r,q[3]];} t.hit.style.cssText=`left:${q[0]*w}px;top:${q[1]*h}px;width:${(q[2]-q[0])*w}px;height:${(q[3]-q[1])*h}px`;}} }
 /* the stage fills the window; at most a small strip falls off, beyond that the page scrolls */
 function fit(){const W=root.clientWidth,H=innerHeight-48,kind=W/H>=1.2&&W>=700?'computer':'phone'; if(kind!==now)dress(kind); const [w,h]=kind==='phone'?[390,844]:[1440,900],cut=o.cut[kind]; const room=kind==='phone'&&W>=600?Math.min(W,H*w/h*1.12):W; const s=Math.min(Math.max(room/w,H/h),room/(w*(kind==='phone'?.97:.97))); const fh=Math.max(Math.min(H,h*s),h*s*(1-cut)); frame.style.width=room+'px'; frame.style.height=fh+'px'; stage.style.width=w+'px'; stage.style.height=h+'px'; stage.style.transform=`translate(${(room-w*s)/2}px,${-(h*s-fh)*o.from[kind]}px) scale(${s})`; const top=(h*s-fh)*o.from[kind]/s; tags.low=top+fh/s; stage.style.setProperty('--low',(h-tags.low).toFixed(1)+'px'); const i=at<0?0:at; at=-1; place(i); }
 const tick=()=>place(Math.round(film.currentTime*FPS)%N);
 if('requestVideoFrameCallback' in HTMLVideoElement.prototype){const f=(_,m)=>{place(Math.round(m.mediaTime*FPS)%N);film.requestVideoFrameCallback(f);};film.requestVideoFrameCallback(f);} else {const f=()=>{if(!film.paused)tick();requestAnimationFrame(f);};requestAnimationFrame(f);}
 function show(){const run=!film.paused; pause.classList.toggle('off',!run); pause.setAttribute('aria-label',run?WORDS.pause:WORDS.play);}
 function play(){film.muted=true; const p=film.play(); if(p)p.catch(()=>show());}
 film.addEventListener('playing',()=>{pause.hidden=false;film.classList.add('on');show();}); film.addEventListener('pause',()=>{show();tick();}); film.addEventListener('error',()=>{film.classList.remove('on');pause.hidden=true;});
 pause.onclick=()=>{want=film.paused; want?play():film.pause();};
 document.addEventListener('visibilitychange',()=>{document.hidden?film.pause():want&&play();});
 calm.addEventListener('change',e=>{want=!e.matches; want?play():film.pause();});
 addEventListener('resize',fit); fit(); show(); if(document.fonts)document.fonts.ready.then(fit);
}
