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
  more: "M4.5 12a.8.8 0 1 0 1.600 0a.8.8 0 1 0-1.600 0M11.200 12a.8.8 0 1 0 1.600 0a.8.8 0 1 0-1.600 0M17.900 12a.8.8 0 1 0 1.600 0a.8.8 0 1 0-1.600 0",
  film: "M3 6h12v12H3zM15 10.500l6-3.500v10l-6-3.500",
  user: "M12 4.500a4 4 0 1 0 .01 0M4.500 20c.6-4 3.500-6 7.500-6s6.900 2 7.500 6",
  pen: "M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500",
  moon: "M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z",
  sun: "M12 8a4 4 0 1 0 .01 0M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400",
  back: "M14.500 5.500L8 12l6.500 6.500",
  gear: "M4 7h9M17 7h3M4 17h3M11 17h9M15 4.700a2.300 2.300 0 1 0 .01 0M9 14.700a2.300 2.300 0 1 0 .01 0",
  cards: "M8 8h12v12H8zM4 16V4h12",
  check: "M4 6.500l2 2 3.500-3.500M4 16.500l2 2 3.500-3.500M13 7h7M13 17h7",
  ear: "M4 15v-2.500a8 8 0 0 1 16 0V15M4 14.500h3.500V20H4zM16.500 14.500H20V20h-3.500z",
  cap: "M2.500 9.500L12 5l9.500 4.500L12 14zM6.500 11.500V16c2.800 2.700 8.200 2.700 11 0v-4.500",
  list: "M4 6h16M4 12h16M4 18h10",
  redo: "M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500",
  star: "M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z",
  chat: "M4 5h16v11H10l-5 4v-4H4z",
  mute: "M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5",
  sound: "M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"
};
function icon(n) { var s = document.createElement("span"); s.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + IC[n] + '"/></svg>'; return s.firstChild; }
function iconBtn(n, text, cls, fn) { var b = btn("", cls || "plain", fn); b.appendChild(icon(n)); if (text) b.appendChild(el("span", null, text)); return b; }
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
/* Main feed: two videos, then a card. One video is hand-picked (that is where the C++ is), the other comes from your channels, and every second one of those is C++.
   Where videos cannot play (inside Claude), one video, one card. */
function feedStream(cat) {
  var k = 0, n = 0, every = CAN_EMBED ? 3 : 2;
  if (cat !== "all") return feedBag(function () { return reelPool(cat); }, cat === "clip");
  function part(test) { return feedBag(function () { return reelPool("all").filter(test); }); }
  /* Wide videos cannot fill a phone, so they stay in the Videos list. */
  var picked = part(function (r) { return r.clip && !r.lib && clipParse(r.u).tall; }), own = part(function (r) { return r.lib && r.c === "cpp"; }), others = part(function (r) { return r.lib && r.c !== "cpp"; }), rest = part(function (r) { return !r.clip; });
  return function () { return ++k % every === 0 ? rest() : (++n % 2 === 0 && (n % 4 === 0 ? own() || others() : others())) || picked(); };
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
  bar = el("div", "fclear"); bar.appendChild(el("p", "small", "Answer " + site + ", then tap Done."));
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
/* The same groups are used in the feed's Topics panel and on the Long videos page. */
var TOPIC_GROUPS = [["Code", ["cpp", "py", "web", "code", "api", "algo"]], ["Create", ["gfx", "game"]], ["Discover", ["ai", "sec", "math", "sci", "news"]]];
function topicSheet() {
  openSheet("Topics", function (sh) {
    [["", ["all", "clip", "vid", "fr"]]].concat(TOPIC_GROUPS, [["From", ["YouTube", "TikTok", "Instagram"]]]).forEach(function (G) {
      var g = el("div", "chips");
      G[1].forEach(function (id) {
        var x = REEL_CATS.filter(function (c) { return c[0] === id; })[0]; if (!x || !reelPool(id).length) return;
        var b = btn(id === "all" ? "Everything" : x[1].replace("▶ ", ""), "chip" + (id === reelsCat ? " on" : ""), function () { openReels(id); });
        b.setAttribute("aria-pressed", id === reelsCat ? "true" : "false"); g.appendChild(b);
      });
      if (!g.firstChild) return;
      if (G[0]) sh.appendChild(el("h3", "gname", G[0])); sh.appendChild(g);
    });
  });
}
/* Everything you rarely need for a card sits behind its ... button. */
function cardSheet(r, c, v) {
  openSheet("This card", function (sh) {
    function out(text, note, url) { var a = document.createElement("a"); a.className = "frow"; a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.appendChild(el("span", null, text)); a.appendChild(el("small", null, note)); sh.appendChild(a); }
    (LINKS[r.id] || []).forEach(function (l) {
      out(l[1], l[0] === "watch" ? "Watch ↗" : "Read ↗", l[2]);
      var yt = l[0] === "watch" && ytPlayer({}, l); if (yt) sh.appendChild(yt);
    });
    if (v) out("Open in " + v.site, "↗", v.open);
    if (c._clear) sh.appendChild(btn("Cookie choices", "frow", function () { closeSheet(); c._clear(); }));
    if (r.mine) sh.appendChild(btn("Remove from my feed", "frow", function () { var R = reelInit(); R.mine = R.mine.filter(function (x) { return x.id !== r.id; }); delete R.saved[r.id]; save(); openReels(reelsCat); }));
  });
}
function addSheet() { openSheet("Add videos or profiles", clipAddForm); }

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
  var v = r.clip ? clipParse(r.u) : null, media = r.clip || r.v;
  c.dataset.id = r.id; c.dataset.c = r.c;
  if (r.clip) { c.className += " rclip"; clipBody(c, main, r, v); }
  else if (r.v) main.appendChild(reelPlayer(c, r));
  else {
    main.appendChild(el("h2", "rhook", r.h));
    if (r.b) { var bt = el("span"); bt.textContent = r.b; brief(main, bt.innerHTML, "rbody"); }
    if (r.code) main.appendChild(el("pre", null, r.code));
    if (r.opts) reelQuiz(c, main, r);
  }
  if (media) foot.appendChild(el("h2", null, r.h.replace(/^Watch: (.)/, function (m, a) { return a.toUpperCase(); })));
  if (r.lib) foot.appendChild(el("p", "small", r.n));
  if (c._clear) {
    var ck = btn("Cookie question", "fck", c._clear); ck._set = function () { ck.hidden = !!(R.asked && R.asked[v.site]); }; ck._set(); foot.appendChild(ck);
  }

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
  if (LINKS[r.id] || v) rail.appendChild(iconBtn("more", "More", "plain", function () { cardSheet(r, c, v); }));
  rail.appendChild(iconBtn("down", "Next", "nextbtn", function () { reelNext(c); }));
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
    em.appendChild(el("h2", "rhook", n ? "That is all" : "Nothing here yet"));
    if (!n) em.appendChild(el("p", "rbody", cat === "saved" ? "Tap a heart to save." : "Paste a video link."));
    if (!n && cat !== "saved") em.appendChild(btn("Add videos", "btn", addSheet));
    em.appendChild(btn("Back to the feed", n || cat === "saved" ? "btn" : "btn ghost", function () { openReels("all"); }));
    put(end);
  }

  var bar = el("div", "fbar"), fill = el("i"); bar.appendChild(fill); o.appendChild(bar);
  var nav = document.createElement("nav"); nav.className = "fnav"; nav.setAttribute("aria-label", "Feed");
  [["home", "Home", closeReels], ["grid", "Topics", topicSheet, cat !== "all" && cat !== "saved"], ["plus", "Add videos", addSheet], ["heart", "Saved", function () { openReels("saved"); }, cat === "saved"]].forEach(function (x) {
    var b = iconBtn(x[0], x[1], "plain", x[2]); if (x[3]) b.setAttribute("aria-current", "true"); nav.appendChild(b);
  });
  o.appendChild(nav); if (window.glassLens) glassLens(nav);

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
