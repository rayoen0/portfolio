/* case coach: the interview room, the desk under it and the seven drills. Plain script, no library. */
(function(){
"use strict";
var root = document.documentElement;
var $ = function(id){ return document.getElementById(id); };
var all = function(sel, el){ return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
var state = null;
try { state = new URLSearchParams(location.search).get("state"); } catch (e) {}
/* a page opened on a state, or with reduced motion, shows end states */
var live = !calm && state === null;

/* ---------- words: the copy file wins, the page's own text is the fallback ---------- */
var words = (window.COPY || {}).coach || {};
function word(path){
  var o = words, p = path.split(".");
  for (var i = 0; i < p.length; i++) { if (o == null) return null; o = o[p[i]]; }
  return typeof o === "string" ? o : null;
}
all("[data-c]").forEach(function(el){ var w = word(el.dataset.c); if (w !== null) el.textContent = w; });
all("[data-c-label]").forEach(function(el){ var w = word(el.dataset.cLabel); if (w) el.setAttribute("aria-label", w); });
if (word("title")) document.title = word("title");

/* ---------- the room ---------- */
var room = $("room"), pres = $("pres"), what = $("what"), q = $("q"), go = $("go"), time = $("time");
var line1 = q.querySelector("i"), line2 = q.querySelector("span");
function turn(id){ return all("p", $(id)).map(function(p){ return p.textContent; }); }
/* clock: seconds into the interview when the page opens on that turn; gain: how loud the ring stands */
var TURN = {
  asking:    { text: [what.textContent, line1.textContent, line2.textContent, go.textContent], face: "speaking", look: "", clock: 255, gain: 1 },
  listening: { text: turn("listening"), face: "listening", look: "", clock: 271, gain: .5 },
  next:      { text: turn("next"), face: "speaking", look: "desk", clock: 292, gain: 1 }
};
var now = "asking", clock = 255, shown = -1;

/* the ring: 120 ticks, two a second. The white one stands on the second of the clock, the length follows the voice */
var NS = "http://www.w3.org/2000/svg", ticks = $("ticks");
var SIN = [], COS = [], LINE = [], white = null;
for (var i = 0; i < 120; i++) {
  var l = document.createElementNS(NS, "line"); SIN.push(Math.sin(i / 60 * Math.PI)); COS.push(-Math.cos(i / 60 * Math.PI));
  l.setAttribute("x1", (SIN[i] * 87).toFixed(2)); l.setAttribute("y1", (COS[i] * 87).toFixed(2)); l.setAttribute("vector-effect", "non-scaling-stroke");
  LINE.push(ticks.appendChild(l));
}
var shift = 0, voice = 0, talk = 0; /* shift: how far the pattern has travelled; voice: loudness; talk: 0 at rest, 1 while somebody speaks */
function ring(){
  var gain = TURN[now].gain, sec = Math.floor(clock) % 60 * 2;
  for (var i = 0; i < 120; i++) {
    var a = i / 60 * Math.PI;
    var rest = Math.abs(Math.sin(a * 3 + .6) * Math.sin(a * 7 + 1.1) * .7 + Math.sin(a * 13 + 2) * .3), v = rest;
    if (talk > 0) {
      var said = Math.abs(Math.sin(a * 3 + .6 + shift) * Math.sin(a * 7 + 1.1 - shift * 1.6) * .7 + Math.sin(a * 13 + 2 + shift * .8) * .3) * (.12 + voice * 1.5);
      v = rest + (said - rest) * talk;
    }
    var end = 91.5 + v * gain * 9;
    LINE[i].setAttribute("x2", (SIN[i] * end).toFixed(2)); LINE[i].setAttribute("y2", (COS[i] * end).toFixed(2));
  }
  if (white !== LINE[sec]) { if (white) white.removeAttribute("class"); white = LINE[sec]; white.setAttribute("class", "sec"); }
  pres.style.setProperty("--mouth", (2 + (1 + voice * 1.7 - 2) * talk).toFixed(2));
}
function showClock(){
  var s = Math.min(Math.floor(clock), 3599); if (s === shown) return; shown = s;
  time.textContent = ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + s % 60).slice(-2);
}

/* one loop, and it only turns while the room can be seen */
var speakUntil = 0, t = 0, last = 0, frame = 0, inView = true, hopAt = 0, hops = 0, touched = false;
function speak(text, wait){ var n = text.split(/\s+/).length; speakUntil = t + wait + n / 2.6; }
function tick(ms){
  frame = 0; if (!live || !inView || document.hidden) return;
  var dt = Math.max(0, Math.min(.1, (ms - last) / 1000 || 0)); last = ms; t += dt; clock += dt;
  var on = t < speakUntil && t > .38;
  talk += ((on ? 1 : 0) - talk) * Math.min(1, dt * (on ? 9 : 5)); if (!on && talk < .01) talk = 0;
  var loud = Math.max(0, Math.abs(Math.sin(t * 8.7) * Math.sin(t * 2.9 + 1)) * .95 - (Math.sin(t * 1.3) > .85 ? .6 : 0));
  voice += (loud - voice) * Math.min(1, dt / .07); shift += dt * 1.1;
  showClock(); ring();
  /* she has asked and nothing happened: the button hops, three times at most, and never after the first touch */
  if (!touched && now === "asking" && hops < 3 && t > speakUntil + 2.5 && t > hopAt) { hops++; hopAt = t + 6; replay(go, "hop"); }
  frame = requestAnimationFrame(tick);
}
function wake(){ if (live && !frame && inView && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); } }
document.addEventListener("visibilitychange", wake);
new IntersectionObserver(function(e){ inView = e[e.length - 1].isIntersecting; room.classList.toggle("away", !inView); wake(); }).observe(room);
["pointerdown", "keydown", "wheel", "touchstart"].forEach(function(n){ addEventListener(n, function(){ touched = true; go.classList.remove("hop"); }, { passive: true, once: true }); });
function replay(el, cls){ el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

function enter(id){
  var s = TURN[id]; now = id;
  room.dataset.state = id; pres.dataset.state = s.face; pres.dataset.look = s.look;
  what.textContent = s.text[0]; line1.textContent = s.text[1]; line2.textContent = s.text[2]; go.textContent = s.text[3];
  if (live) { replay(room, "swap"); speak(s.text[1] + " " + s.text[2], 0); wake(); }
  else { clock = s.clock; showClock(); ring(); }
  low();
}
/* in a low window the button lies below the edge: the room only starts to sink once the button has been in sight */
var over = 0;
function low(){
  var y = go.offsetHeight; for (var o = go; o; o = o.offsetParent) y += o.offsetTop;
  over = Math.max(0, y + 20 - innerHeight); if (over) over += 60; room.style.setProperty("--over", over + "px");
}
addEventListener("resize", low); low();
/* somebody uses a page that was opened on a state: from here on it moves again */
function start(){ if (calm || live) return; live = true; root.classList.remove("still"); wake(); }

go.addEventListener("click", function(){
  start();
  if (now === "asking") enter("listening");
  else if (now === "listening") enter("next");
  else { bring($("exhibit")); $("exhibit").focus({ preventScroll: true }); }
});
/* the desk slides over the room: a button reached with Tab comes back into sight */
go.addEventListener("focus", function(){ if (Math.abs(scrollY - over) > 60 && go.matches(":focus-visible")) scrollTo({ top: over, behavior: calm ? "auto" : "smooth" }); });
/* scrolls to where a thing will lie, not to where its movement has it now: in the middle, or its top when the window is lower than the thing */
function bring(el, ifNeeded){
  /* between 1200 and 1439 px the desk is drawn smaller (zoom), so lengths on it are scaled to the window */
  var desk = el.closest(".stage"), box = desk.getBoundingClientRect(), z = box.height / desk.offsetHeight, y = 0, h = el.offsetHeight * z;
  for (var o = el; o && o !== desk; o = o.offsetParent) y += o.offsetTop;
  y = box.top + scrollY + y * z;
  var free = innerHeight - h, to = y - (free > 24 ? free / 2 : 12);
  if (!ifNeeded || y < scrollY || y + h > scrollY + innerHeight) scrollTo({ top: to, behavior: calm ? "auto" : "smooth" });
}

/* browsers without scroll timelines get the same half-speed room from a scroll listener */
if (!calm && !(window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()"))) {
  var due = false;
  addEventListener("scroll", function(){
    if (due) return; due = true;
    requestAnimationFrame(function(){ due = false; var p = live ? Math.max(0, Math.min(1, (scrollY - over) / (innerHeight * .6))) : 0; room.style.transform = p ? "translateY(" + (p * 30).toFixed(2) + "vh)" : ""; room.style.opacity = 1 - p * .7; });
  }, { passive: true });
}

/* ---------- the desk: each thing moves once, when it comes into sight ---------- */
function once(el, margin, fn){
  var o = new IntersectionObserver(function(e){ if (e[e.length - 1].isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: margin });
  o.observe(el);
}
var below = function(el){ return el.getBoundingClientRect().top > innerHeight; };
var way = false, sheet = $("exhibit"), drag = document.querySelector(".push"), notes = $("notes"), pack = $("pack");
if (live && "IntersectionObserver" in window && sheet.animate) {
  if (below(sheet)) {
    drag.style.opacity = sheet.style.opacity = 0;
    once(sheet, "0px 0px -18% 0px", function(){
      /* she pushes the sheet over the far edge of the desk; what is still beyond the edge stays hidden.
         Place and cut are set in the same frame, or the cut edge would trail behind the sheet */
      var top0 = sheet.offsetTop, from = top0 + sheet.offsetHeight, m = new DOMMatrix(getComputedStyle(sheet).transform), rest = Math.atan2(m.b, m.a) * 180 / Math.PI, t0 = performance.now();
      (function slide(ms){
        var p = way ? 1 : Math.max(0, Math.min(1, (ms - t0) / 520)), e = 1 - Math.pow(1 - p, 3.4), y = from * (e - 1);
        sheet.style.transform = p < 1 ? "translateY(" + y.toFixed(1) + "px) rotate(" + (2 + (rest - 2) * e).toFixed(2) + "deg)" : "";
        sheet.style.clipPath = p < 1 ? "inset(" + (-top0 - y).toFixed(1) + "px -160px -160px -160px)" : "";
        if (p < 1) requestAnimationFrame(slide);
      })(t0);
      drag.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 480, fill: "backwards" });
      drag.style.opacity = sheet.style.opacity = "";
    });
  }
  if (below(notes)) {
    notes.classList.add("wait");
    once(notes.querySelector(".fix"), "0px 0px -18% 0px", function(){ notes.classList.remove("wait"); notes.classList.add("go"); });
  }
  if (below(pack)) {
    pack.classList.add("shut");
    /* in the column on a phone the six lie above Maths, so they have to be out before Maths comes up */
    var fan = function(){ if (!pack.classList.contains("shut")) return; pack.classList.remove("shut"); pack.classList.add("open"); setTimeout(function(){ pack.classList.remove("open"); }, 700); };
    once(pack, matchMedia("(min-width:1200px)").matches ? "0px 0px -30% 0px" : "0px 0px -42% 0px", fan);
    /* somebody who comes with Tab gets the pack open and in sight before the first card has the focus ring */
    pack.addEventListener("focusin", function(e){ if (pack.classList.contains("shut") && e.target.matches(":focus-visible")) { fan(); bring(wide.matches ? $(open) : e.target.closest(".card"), true); } });
  }
  addEventListener("beforeprint", function(){ way = true; sheet.style.transform = sheet.style.clipPath = ""; drag.style.opacity = sheet.style.opacity = ""; notes.classList.remove("wait"); pack.classList.remove("shut"); });
}

/* ---------- the pack: the open card lies on top; every other card keeps its own place, and Maths fills the empty one ---------- */
var ORDER = ["framework", "sizing", "charts", "maths", "exhibits", "synthesis", "fit"];
var HOME = { framework: 0, sizing: 1, charts: 2, exhibits: 3, synthesis: 4, fit: 5 };
/* the six places: turn in the fan, depth, then turn and offset in the column on a phone */
var PLACE = [[-28.2, 1, 1.6, -6], [-18.6, 2, -1.4, 7], [-9.4, 3, 1.1, -4], [7.8, 3, -1, 6], [17.2, 2, 1.3, -7], [26.2, 1, -1.7, 5]];
/* on a phone the approved column keeps Maths, the open card, last; the others stay in their own places */
var open = "maths", wide = matchMedia("(min-width:1200px)"), EASE = "cubic-bezier(.16,1,.3,1)";
function place(){
  ORDER.forEach(function(k){
    var c = $(k), b = c.querySelector(".t button"), on = k === open, n = HOME[k === "maths" ? open : k], p = on ? [-1.2, 9, -.8, 0] : PLACE[n];
    c.classList.toggle("top", on); c.classList.toggle("left", !on && n < 3); c.classList.toggle("right", !on && n > 2);
    c.style.setProperty("--r", p[0] + "deg"); c.style.setProperty("--z", p[1]);
    c.style.setProperty("--rp", p[2] + "deg"); c.style.setProperty("--xp", p[3] + "px");
    c.style.setProperty("--d", n < 3 ? 2 - n : n - 3); c.style.setProperty("--d2", n);
    c.style.order = on ? 9 : n; c.classList.toggle("first", !on && n === 0);
    b.setAttribute("aria-expanded", String(on));
    if (on) b.setAttribute("aria-disabled", "true"); else b.removeAttribute("aria-disabled");
  });
}
var came = "", quiet = 0, cover = 0, px = 0, py = 0;
function pull(id){
  if (id === open || !$(id)) return;
  start();
  var was = open, move = !calm && !!pack.animate, old = {}, cards = ORDER.map($);
  pack.classList.remove("shut", "open");
  if (move) cards.forEach(function(c){ var s = getComputedStyle(c); old[c.id] = [c.getBoundingClientRect().top, parseFloat(c.style.getPropertyValue("--r")), s.zIndex]; });
  cards.forEach(function(c){ c.classList.remove("play", "leaving"); c.getAnimations && c.getAnimations().forEach(function(a){ if (!(window.CSSTransition && a instanceof CSSTransition)) a.cancel(); }); });
  open = id; place(); came = id === "maths" ? was : "maths"; quiet = performance.now() + 800;
  var c = $(id), b = $(was);
  if (move) {
    if (wide.matches) {
      /* the card that goes down keeps its text until the new one lies over it */
      b.classList.add("leaving"); clearTimeout(cover); cover = setTimeout(function(){
        b.classList.remove("leaving");
        [b.querySelector(".sketch"), b.querySelector(".t button")].forEach(function(x){ x.animate([{ opacity: 0 }, { opacity: 1 }], 160); });
      }, 340);
      var a = old[id][1], z = +old[id][2] || 1;
      c.animate([
        { transform: "translateY(26px) rotate(" + a + "deg)", zIndex: z, easing: "cubic-bezier(.3,.6,.4,1)" },
        { transform: "translateY(12px) rotate(" + (a * .62 - .5) + "deg) translateY(-150px)", zIndex: z, offset: .42, easing: "cubic-bezier(.3,0,.2,1)" },
        { transform: "translateY(11px) rotate(" + (a * .58 - .5) + "deg) translateY(-150px)", zIndex: 9, offset: .43, easing: "cubic-bezier(.3,0,.2,1)" },
        { transform: "rotate(-1.2deg)", zIndex: 9 }
      ], { duration: 560 });
      b.animate([{ transform: "translateY(-26px) rotate(-1.2deg)", zIndex: 8 }, { transform: "rotate(" + b.style.getPropertyValue("--r") + ")", zIndex: 8, offset: .8 }, { transform: "rotate(" + b.style.getPropertyValue("--r") + ")", zIndex: b.style.getPropertyValue("--z") }], { duration: 560, easing: EASE });
    } else {
      cards.forEach(function(x){
        var dy = old[x.id][0] - x.getBoundingClientRect().top; if (Math.abs(dy) < 1) return;
        x.animate({ translate: ["0 " + dy.toFixed(1) + "px", "0 0"] }, { duration: 460, easing: EASE });
      });
    }
    if (id !== "maths") c.classList.add("play");
  }
  /* the open card has to be seen in full, or from its top when the window is shorter than the card */
  bring(c, true);
}
ORDER.forEach(function(k){ $(k).querySelector(".t button").addEventListener("click", function(e){
  /* the second half of a double click falls on the card that has just come to lie there: it is not a new choice */
  if (e.detail && Math.abs(e.clientX - px) < 40 && Math.abs(e.clientY - py) < 40 && (e.detail > 1 || k === came) && performance.now() < quiet) return;
  px = e.clientX; py = e.clientY; pull(k);
}); });
place();

/* ---------- the one sum the visitor answers ---------- */
var form = $("maths"), input = $("ans"), field = $("field"), err = $("err"), check = $("check"), label = all("span", check);
var wrong = $("wrong"), right = $("right"), almost = $("almost"), other = $("other"), again = false;
/* 7.2, 7,2, €7.2m, 7.2 million euros, 7200k, 7200000, 7 200 000 and 7,200,000 are the same answer; NaN when it is no number */
function number(v){
  v = v.toLowerCase().replace(/[€\s\u00a0\u202f']/g, "").replace(/(euros?|eur)\.?$/, "").replace(/^eur/, "").replace(/(million|mln|mio|mn|m)\.?$/, "");
  var k = /\d(k|thousand)$/.test(v); if (k) v = v.replace(/(k|thousand)$/, "").replace(/[.,](?=\d{3}$)/, "");
  if (/^-?\d{1,3}([.,]\d{3}){2,}$/.test(v)) v = v.replace(/[.,]/g, "");
  v = v.replace(",", ".");
  return /^-?(\d+\.?\d*|\.\d+)$/.test(v) ? parseFloat(v) * (k ? 1000 : 1) : NaN;
}
function clean(){
  wrong.hidden = right.hidden = err.hidden = true; field.className = "field"; input.readOnly = false; input.removeAttribute("aria-invalid");
  check.hidden = false; again = false; label[0].hidden = false; label[1].hidden = true;
}
function mark(){
  clean(); var n = number(input.value);
  if (isNaN(n) && !/\d/.test(input.value)) { err.hidden = false; field.className = "field bad"; input.setAttribute("aria-invalid", "true"); return false; }
  if (Math.abs(n - 7.2) < .001 || n === 7200000) { right.hidden = false; field.className = "field ok"; input.readOnly = true; check.hidden = true; return true; }
  almost.hidden = !(n === 4.8 || n === 4800000); other.hidden = !almost.hidden; wrong.hidden = false;
  field.className = "field bad"; input.setAttribute("aria-invalid", "true"); again = true; label[0].hidden = true; label[1].hidden = false;
  return true;
}
form.addEventListener("submit", function(e){
  e.preventDefault(); start();
  if (again) { clean(); input.value = ""; input.focus(); return; }
  if (!mark()) input.focus(); else if (check.hidden) input.focus({ preventScroll: true });
});
input.addEventListener("input", function(){ if (!input.readOnly) clean(); });

$("redo").addEventListener("click", function(e){
  e.preventDefault(); start(); if (open !== "maths") pull("maths");
  clean(); input.value = ""; bring(form);
  /* a keyboard on a phone would cover the sum, so only a mouse or keyboard lands in the field */
  if (matchMedia("(pointer:fine)").matches) input.focus({ preventScroll: true }); else form.focus({ preventScroll: true });
});

/* ---------- open on the state in the address ---------- */
var TYPED = { "drill-wrong": "4.8", "drill-right": "7.2", "drill-empty": "" };
if (state === null || !TURN[state]) { if (live) { showClock(); ring(); speak(TURN.asking.text[1] + " " + TURN.asking.text[2], .4); wake(); } else enter("asking"); }
else enter(state);
if (state in TYPED) { input.value = TYPED[state]; mark(); form.scrollIntoView({ block: "center", behavior: "instant" }); }
else if (state && state.indexOf("drill-") === 0 && PLACE && ORDER.indexOf(state.slice(6)) > -1) { open = state.slice(6); place(); $(open).scrollIntoView({ block: "center", behavior: "instant" }); }
if (root.classList.contains("enter")) setTimeout(function(){ root.classList.remove("enter"); }, 1300);
})();
