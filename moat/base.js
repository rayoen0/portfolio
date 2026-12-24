/* What the other scripts share: words, movement on or off, and two small helpers. */
(function(){
var M=window.Moat=window.Moat||{},q=new URLSearchParams(location.search);
M.copy=(window.COPY&&window.COPY.moat)||{};
M.esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
/* a sentence from the copy file; an entry that is missing gives nothing, never an error */
M.say=function(k,v){var o=k.split('.').reduce(function(a,b){return a==null?a:a[b];},M.copy);if(typeof o!=='string')return '';return o.replace(/\{(\w+)\}/g,function(m,n){return v&&v[n]!=null?v[n]:'';});};
M.t=function(k,v){return M.esc(M.say(k,v));};
var rm=matchMedia('(prefers-reduced-motion:reduce)');
M.still=function(){return rm.matches;};
M.state=q.get('state');M.bridgeDown=q.get('bridge')==='down';
/* a cubic-bezier curve as a function of 0..1 */
M.curve=function(a,b,c,d){var X=function(t){return 3*(1-t)*(1-t)*t*a+3*(1-t)*t*t*c+t*t*t;},Y=function(t){return 3*(1-t)*(1-t)*t*b+3*(1-t)*t*t*d+t*t*t;};
  return function(x){if(x<=0)return 0;if(x>=1)return 1;var l=0,h=1,t=x;for(var i=0;i<18;i++){if(X(t)<x)l=t;else h=t;t=(l+h)/2;}return Y(t);};};
/* run f(0..1) for ms; gives back a function that stops it */
M.run=function(ms,f,end){var t0=0,on=true;function go(n){if(!on)return;if(!t0)t0=n;var p=Math.min(1,(n-t0)/ms);f(p);if(p<1)requestAnimationFrame(go);else{on=false;if(end)end();}}requestAnimationFrame(go);return function(){on=false;};};
document.querySelectorAll('[data-copy]').forEach(function(e){var s=M.say(e.dataset.copy);if(s)e.textContent=s;});
document.querySelectorAll('[data-copy-aria]').forEach(function(e){var s=M.say(e.dataset.copyAria);if(s)e.setAttribute('aria-label',s);});
document.addEventListener('visibilitychange',function(){document.documentElement.classList.toggle('asleep',document.hidden);});
})();
