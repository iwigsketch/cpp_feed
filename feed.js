/* Lazy day feed: screens and behaviour. Look: feed.css. Real videos: videos.js. Text cards: REELS in index.html. */
var IC = {
  heart: "M12 20.5C5 15.8 3 12.300 3 8.900A4.700 4.700 0 0 1 12 7a4.700 4.700 0 0 1 9 1.900c0 3.400-2 6.900-9 11.600z",
  book: "M12 6.500C10 5 7 4.500 3.500 4.500v13.500c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2V4.500C17 4.500 14 5 12 6.500zM12 6.500V20",
  out: "M9 5H5v14h14v-4M13 5h6v6M19 5l-9 9",
  down: "M12 4v15M5.500 12.500L12 19l6.500-6.500",
  bin: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13",
  home: "M4 11l8-7 8 7v9h-5.500v-5.500h-5V20H4z",
  grid: "M4 4h6.500v6.500H4zM13.500 4H20v6.500h-6.500zM4 13.500h6.500V20H4zM13.500 13.500H20V20h-6.500z",
  plus: "M12 4v16M4 12h16",
  play: "M7 4.500v15l12-7.500z",
  x: "M5 5l14 14M19 5L5 19",
  mute: "M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5",
  sound: "M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"
};
function icon(n) { var s = document.createElement("span"); s.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + IC[n] + '"/></svg>'; return s.firstChild; }
function iconBtn(n, text, cls, fn) { var b = btn("", cls || "plain", fn); b.appendChild(icon(n)); if (text) b.appendChild(el("span", null, text)); return b; }
var REEL_DISC = { cpp: "C++", ai: "AI", api: "API", code: "{ }", sec: "SEC", math: "∑", gfx: "3D", news: "NEW", sci: "SCI", mine: "ME" };
var reelsObs = null, reelsKey = null, reelsCat = "all", feedCur = null;

function reelInit() {
  if (!S.reel || typeof S.reel !== "object") S.reel = {};
  S.reel.saved = S.reel.saved || {}; S.reel.seen = S.reel.seen || {}; S.reel.done = S.reel.done || {};
  return S.reel;
}
function reelPool(cat) {
  var R = reelInit();
  return REELS.concat(myClips()).filter(function (r) { return cat === "all" ? true : cat === "saved" ? !!R.saved[r.id] : cat === "vid" ? !!r.v : cat === "fr" ? r.l === "fr" : cat === "clip" ? !!r.clip : /^[A-Z]/.test(cat) ? !!r.clip && clipParse(r.u).site === cat : r.c === cat; });
}
/* An endless supply: every card once, least seen first, then shuffled again. Videos from the last two weeks get a head start.
   get() is asked again for every round, so videos that arrive later join in. */
function feedBag(get, mineFirst) {
  var R = reelInit(), q = [], last = null, fresh = addDays(today(), -14);
  return function () {
    if (!q.length) {
      var pool = get(); if (!pool.length) return null;
      q = pool.filter(function (r) { return !(CAN_EMBED && R.bad && R.bad[r.id]); });
      if (!q.length) q = pool.slice();
      q.forEach(function (r) { r.j = (R.seen[r.id] || 0) + Math.random() * 0.9 - (r.d > fresh ? 0.5 : 0) - (r.mine && mineFirst ? 1000 : 0); });
      q.sort(function (a, b) { return a.j - b.j; });
      if (q.length > 1 && q[0].id === last) q.push(q.shift());
      mineFirst = false;
    }
    last = q[0].id; return q.shift();
  };
}
/* Main feed: two videos, then a card. One video is hand-picked (that is where the C++ is), the other comes from your channels.
   Where videos cannot play (inside Claude), one video, one card. */
function feedStream(cat) {
  var k = 0, n = 0, every = CAN_EMBED ? 3 : 2;
  if (cat !== "all") return feedBag(function () { return reelPool(cat); }, cat === "clip");
  function part(test) { return feedBag(function () { return reelPool("all").filter(test); }); }
  /* Wide videos cannot fill a phone, so they stay in the Videos list. */
  var picked = part(function (r) { return r.clip && !r.lib && clipParse(r.u).tall; }), channels = part(function (r) { return r.lib; }), rest = part(function (r) { return !r.clip; });
  return function () { return ++k % every === 0 ? rest() : (++n % 2 === 0 && channels()) || picked(); };
}
/* The thin line above the bottom bar follows the video or animation. */
function feedBar(card, part) {
  var i = document.querySelector("#reels .fbar i");
  if (i && card === feedCur) i.style.width = Math.max(0, Math.min(1, part || 0)) * 100 + "%";
}
function closeReels() {
  var o = document.getElementById("reels"); if (o && o.parentNode) o.parentNode.removeChild(o);
  document.body.style.overflow = ""; if (feedCur && feedCur._stop) feedCur._stop(); feedCur = null;
  if (reelsKey) { document.removeEventListener("keydown", reelsKey); reelsKey = null; }
  if (reelsObs) { reelsObs.disconnect(); reelsObs = null; }
  save(); home();
}
/* Clear view: only the player, whole and tappable, plus a Done button. feedClear(null) goes back. */
function feedClear(card, site) {
  var o = document.getElementById("reels"); if (!o) return;
  var bar = o.querySelector(".fclear");
  if (!card) { if (bar) { o.removeChild(bar); o.classList.remove("clear"); } return; }
  if (bar) return;
  var R = reelInit(); if (!R.asked) R.asked = {};
  bar = el("div", "fclear"); bar.appendChild(el("p", "small", "Cookie question? Answer " + site + " below, then tap Done."));
  var done = btn("Done", "btn", function () { R.asked[site] = 1; save(); feedClear(null); if (card._mark) card._mark(); });
  bar.appendChild(done); o.appendChild(bar); o.classList.add("clear"); done.focus({ preventScroll: true });
}
function reelNext(card) {
  var n = card.nextElementSibling; if (!n) return;
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  n.scrollIntoView({ behavior: fxOn() && !calm ? "smooth" : "auto", block: "start" });
}

/* Panel from the bottom: topics, links, add a video. */
function closeSheet() {
  var s = document.querySelector("#reels .fscrim"); if (!s) return false;
  s.parentNode.removeChild(s); if (s._back && document.body.contains(s._back)) s._back.focus({ preventScroll: true });
  if (feedCur && feedCur._play) feedCur._play(); return true;
}
function openSheet(title, fill) {
  closeSheet(); if (feedCur && feedCur._stop) feedCur._stop();
  var sc = el("div", "fscrim"), sh = el("div", "fsheet"), hd = el("div", "fhead"), h = el("h2", null, title);
  sc._back = document.activeElement;
  sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true"); sh.setAttribute("aria-label", title);
  var x = iconBtn("x", "", "plain", closeSheet); x.setAttribute("aria-label", "Close panel");
  h.tabIndex = -1; hd.appendChild(h); hd.appendChild(x); sh.appendChild(hd); fill(sh);
  sc.addEventListener("click", function (e) { if (e.target === sc) closeSheet(); });
  sc.appendChild(sh); document.getElementById("reels").appendChild(sc); h.focus();
}
function topicSheet() {
  openSheet("Pick a topic", function (sh) {
    REEL_CATS.forEach(function (x) {
      var b = btn("", "frow", function () { openReels(x[0]); });
      b.appendChild(el("span", null, x[0] === "all" ? "Everything" : x[1].replace("▶ ", ""))); b.appendChild(el("small", null, reelPool(x[0]).length + " cards"));
      if (x[0] === reelsCat) b.setAttribute("aria-current", "true");
      sh.appendChild(b);
    });
    if (window.longOpen) { var lg = btn("", "frow", function () { closeReels(); longOpen(); }); lg.appendChild(el("span", null, "Longer videos")); lg.appendChild(el("small", null, "own page →")); sh.appendChild(lg); }
  });
}
function linkSheet(r) {
  openSheet("Go deeper", function (sh) {
    LINKS[r.id].forEach(function (l) {
      var a = document.createElement("a"); a.className = "frow"; a.href = l[2]; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.appendChild(el("span", null, l[1])); a.appendChild(el("small", null, l[0] === "watch" ? "Watch ↗" : "Read ↗")); sh.appendChild(a);
      var yt = l[0] === "watch" && ytPlayer({}, l); if (yt) sh.appendChild(yt);
    });
  });
}
function addSheet() { openSheet("Add videos", clipAddForm); }

function reelQuiz(c, main, r) {
  var R = reelInit(), box = el("div", "opts"), fb = el("div"), btns = [];
  fb.setAttribute("aria-live", "polite");
  r.opts.forEach(function (t, k) {
    var b = btn(t, "opt", function () {
      btns.forEach(function (x) { x.disabled = true; });
      var ok = k === r.a;
      b.className = "opt " + (ok ? "right hit" : "wrong");
      if (!ok) btns[r.a].className = "opt right";
      fb.className = "fb " + (ok ? "good" : "bad");
      fb.appendChild(el("strong", null, ok ? "Yes." : "Not quite."));
      fb.appendChild(el("p", null, r.why));
      if (ok && !R.done[r.id]) { R.done[r.id] = 1; S.xp += 1; floatXP(c, "+1"); }
      logToday(); save();
    });
    btns.push(b); box.appendChild(b);
  });
  main.appendChild(box); main.appendChild(fb);
}
function reelCard(r, i) {
  var R = reelInit(), c = el("section", "rcard"), main = el("div", "rmain"), foot = el("div", "rfoot"), rail = el("div", "rail");
  var v = r.clip ? clipParse(r.u) : null, media = r.clip || r.v, kind = r.clip ? (r.n ? r.n + " · " : "") + v.site : r.v ? "Animated" : r.opts ? "Quick question" : "Quick read";
  c.dataset.id = r.id; c.dataset.c = r.c;
  if (r.clip) { c.className += " rclip"; clipBody(c, main, r, v); }
  else if (r.v) main.appendChild(reelPlayer(c, r));
  else {
    main.appendChild(el("h2", "rhook", r.h));
    if (r.b) main.appendChild(el("p", "rbody", r.b));
    if (r.code) main.appendChild(el("pre", null, r.code));
    if (r.opts) reelQuiz(c, main, r);
  }
  var who = el("div", "rwho"), nm = el("span", null, REEL_NAME[r.c] + " "); nm.appendChild(el("small", null, kind));
  who.appendChild(el("span", "rdisc", REEL_DISC[r.c])); who.lastChild.setAttribute("aria-hidden", "true"); who.appendChild(nm); foot.appendChild(who);
  if (media) foot.appendChild(el("h2", null, r.h.replace(/^Watch: (.)/, function (m, a) { return a.toUpperCase(); })));
  if (c._clear) {
    var ck = btn("", "fck", c._clear); ck._set = function () { ck.textContent = R.asked && R.asked[v.site] ? "Cookies" : v.site + " asks about cookies: answer"; }; ck._set(); foot.appendChild(ck);
  }
  if (i === 0) foot.appendChild(el("p", "muted small", "Swipe up for the next one"));

  var sv = iconBtn("heart", "", "", function () {
    if (R.saved[r.id]) delete R.saved[r.id]; else R.saved[r.id] = 1;
    mark(); save();
  }), st = el("span"); sv.appendChild(st);
  function mark() { var on = !!R.saved[r.id]; sv.className = on ? "on" : ""; st.textContent = on ? "Saved" : "Save"; sv.setAttribute("aria-pressed", on ? "true" : "false"); }
  mark(); rail.appendChild(sv);
  c._mark = function () { mark(); if (snd) snd._set(); if (ck) ck._set(); };
  var snd = null;
  if (c._sound) {
    snd = iconBtn("mute", "", "", function () { R.sound = soundBlocked || !R.sound; soundBlocked = false; save(); snd._set(); c._sound(R.sound); });
    snd._set = function () { snd.innerHTML = ""; snd.appendChild(icon(R.sound && !soundBlocked ? "sound" : "mute")); snd.appendChild(el("span", null, R.sound && !soundBlocked ? "Sound on" : "Sound")); snd.setAttribute("aria-pressed", R.sound && !soundBlocked ? "true" : "false"); };
    snd._set(); rail.appendChild(snd);
  }
  if (LINKS[r.id]) rail.appendChild(iconBtn("book", LINKS[r.id].length > 1 ? LINKS[r.id].length + " links" : "1 link", "plain", function () { linkSheet(r); }));
  if (v) { var a = document.createElement("a"); a.href = v.open; a.target = "_blank"; a.rel = "noopener noreferrer"; a.appendChild(icon("out")); a.appendChild(el("span", null, "Open")); a.setAttribute("aria-label", "Open in " + v.site); rail.appendChild(a); }
  if (r.mine) rail.appendChild(iconBtn("bin", "Remove", "plain", function () { R.mine = R.mine.filter(function (x) { return x.id !== r.id; }); delete R.saved[r.id]; save(); openReels(reelsCat); }));
  rail.appendChild(iconBtn("down", "Next", "plain", function () { reelNext(c); }));
  c.appendChild(main); c.appendChild(foot); c.appendChild(rail);
  return c;
}
function openReels(cat) {
  reelsCat = cat = cat || "all"; var R = reelInit(), o = document.getElementById("reels");
  if (!o) {
    o = el("div", "reels"); o.id = "reels"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "Lazy day feed");
    document.body.appendChild(o); document.body.style.overflow = "hidden";
    reelsKey = function (e) { if (e.key !== "Escape") return; if (document.querySelector("#reels.clear")) feedClear(null); else if (!closeSheet()) closeReels(); };
    document.addEventListener("keydown", reelsKey);
  }
  if (reelsObs) { reelsObs.disconnect(); reelsObs = null; }
  /* Keep the scrolling area when switching topic, so the video player and its sound survive. */
  var sc = o.querySelector(".rscroll"), cards = function () { return sc.querySelectorAll(".rcard"); };
  Array.prototype.slice.call(o.children).forEach(function (x) { if (x !== sc) o.removeChild(x); });
  if (sc) { Array.prototype.slice.call(cards()).forEach(function (x) { sc.removeChild(x); }); sc.scrollTop = 0; }
  else { sc = el("div", "rscroll"); sc.tabIndex = 0; sc.setAttribute("aria-label", "Cards. Scroll or use the arrow keys."); o.appendChild(sc); }
  function put(x) { sc.insertBefore(x, sc.querySelector(".ytlayer")); if (reelsObs) reelsObs.observe(x); }
  if (feedCur && feedCur._stop) feedCur._stop(); feedCur = null;
  var n = reelPool(cat).length, endless = n > 0 && cat !== "saved";
  var name = cat === "all" ? "Lazy day" : REEL_CATS.filter(function (x) { return x[0] === cat; })[0][1].replace("▶ ", "");
  var count = el("span");
  if (!endless) { var top = el("div", "ftop"); top.appendChild(el("strong", null, name)); top.appendChild(count); o.insertBefore(top, sc); }
  var next = endless ? feedStream(cat) : null, made = 0;
  function more(k) { while (k-- > 0) put(reelCard(next(), made++)); }
  if (endless) more(8);
  else reelPool(cat).forEach(function (r) { put(reelCard(r, made++)); });

  if (!endless) {
    var end = el("section", "rcard rend"), em = el("div", "rmain"); end.appendChild(em);
    em.appendChild(el("h2", "rhook", n ? "That is all your saved cards" : "Nothing here yet"));
    if (!n) em.appendChild(el("p", "rbody", cat === "saved" ? "Tap the heart on any card and it will wait for you here." : "Paste links to videos you like, and they play here one after the other."));
    if (!n && cat !== "saved") em.appendChild(btn("Add videos", "btn", addSheet));
    em.appendChild(btn("Back to the feed", n || cat === "saved" ? "btn" : "btn ghost", function () { openReels("all"); }));
    put(end);
  }

  var bar = el("div", "fbar"), fill = el("i"); bar.appendChild(fill); o.appendChild(bar);
  var nav = document.createElement("nav"); nav.className = "fnav"; nav.setAttribute("aria-label", "Feed");
  [["home", "Home", closeReels], ["grid", cat === "all" || cat === "clip" || cat === "saved" ? "Topics" : name, topicSheet, cat !== "clip" && cat !== "saved"], ["plus", "Add", addSheet], ["play", "Videos", function () { openReels("clip"); }, cat === "clip"], ["heart", "Saved", function () { openReels("saved"); }, cat === "saved"]].forEach(function (x) {
    var b = iconBtn(x[0], x[1], x[0] === "plus" ? "add" : "plain", x[2]); if (x[3]) b.setAttribute("aria-current", "true"); nav.appendChild(b);
  });
  o.appendChild(nav);

  function at(card) {
    var all = cards(), k = Array.prototype.indexOf.call(all, card);
    feedCur = card; feedBar(card, 0);
    if (card.dataset.c) o.dataset.c = card.dataset.c;
    o.classList.toggle("film", card.classList.contains("rclip"));
    if (card._mark) card._mark();
    if (!endless) count.textContent = k < n ? k + 1 + " of " + n : "";
    if (endless && k > all.length - 5) more(6);
  }
  at(cards()[0]);
  if (window.IntersectionObserver) {
    reelsObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var t = e.target, id = t.dataset.id;
        if (e.isIntersecting) {
          at(t);
          if (id && !t.dataset.seen) { t.dataset.seen = "1"; R.seen[id] = (R.seen[id] || 0) + 1; save(); }
          if (t._play && !o.querySelector(".fscrim")) t._play();
        } else if (t._stop) t._stop();
      });
    }, { root: sc, threshold: 0.6 });
    Array.prototype.forEach.call(cards(), function (x) { reelsObs.observe(x); });
  }
  sc.focus();
}
