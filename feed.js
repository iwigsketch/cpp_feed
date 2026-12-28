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
  x: "M5 5l14 14M19 5L5 19"
};
function icon(n) { var s = document.createElement("span"); s.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + IC[n] + '"/></svg>'; return s.firstChild; }
function iconBtn(n, text, cls, fn) { var b = btn("", cls || "plain", fn); b.appendChild(icon(n)); if (text) b.appendChild(el("span", null, text)); return b; }
var REEL_DISC = { cpp: "C++", ai: "AI", api: "API", code: "{ }", sec: "SEC", mine: "ME" };
var reelsObs = null, reelsKey = null, reelsCat = "all";

function reelInit() {
  if (!S.reel || typeof S.reel !== "object") S.reel = {};
  S.reel.saved = S.reel.saved || {}; S.reel.seen = S.reel.seen || {}; S.reel.done = S.reel.done || {};
  return S.reel;
}
function reelPool(cat) {
  var R = reelInit();
  return REELS.concat(myClips()).filter(function (r) { return cat === "all" ? true : cat === "saved" ? !!R.saved[r.id] : cat === "vid" ? !!r.v : cat === "clip" ? !!r.clip : r.c === cat; });
}
function reelPick(cat) {
  var R = reelInit(), pool = reelPool(cat);
  if (cat === "saved") return pool;
  /* Unseen cards first, then a random mix, so the feed stays fresh. Animated cards get a small head start. */
  pool.forEach(function (r) { r.j = (R.seen[r.id] || 0) + Math.random() * 0.9 - (r.v || r.clip ? 0.25 : 0) - (r.mine && cat === "clip" ? 1000 : 0); });
  pool.sort(function (a, b) { return a.j - b.j; });
  if (cat === "clip") return pool;
  if (cat !== "all") return pool.slice(0, REEL_BATCH);
  /* Main feed: a real video, then a card, then a video, and so on. */
  var clips = pool.filter(function (r) { return r.clip; }), rest = pool.filter(function (r) { return !r.clip; }), mix = [];
  while (mix.length < REEL_BATCH && (clips.length || rest.length)) mix.push((mix.length % 2 === 0 && clips.length ? clips : rest.length ? rest : clips).shift());
  return mix;
}
function closeReels() {
  var o = document.getElementById("reels"); if (o && o.parentNode) o.parentNode.removeChild(o);
  document.body.style.overflow = "";
  if (reelsKey) { document.removeEventListener("keydown", reelsKey); reelsKey = null; }
  if (reelsObs) { reelsObs.disconnect(); reelsObs = null; }
  save(); home();
}
function reelNext(card) {
  var n = card.nextElementSibling; if (!n) return;
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  n.scrollIntoView({ behavior: fxOn() && !calm ? "smooth" : "auto", block: "start" });
}

/* Panel from the bottom: topics, links, add a video. */
function closeSheet() {
  var s = document.querySelector("#reels .fscrim"); if (!s) return false;
  s.parentNode.removeChild(s); if (s._back && document.body.contains(s._back)) s._back.focus({ preventScroll: true }); return true;
}
function openSheet(title, fill) {
  closeSheet();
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
function addSheet() { openSheet("Add a video", clipAddForm); }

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
  if (i === 0) foot.appendChild(el("p", "muted small", "Swipe up for the next one"));

  var sv = iconBtn("heart", "", "", function () {
    if (R.saved[r.id]) delete R.saved[r.id]; else R.saved[r.id] = 1;
    mark(); save();
  }), st = el("span"); sv.appendChild(st);
  function mark() { var on = !!R.saved[r.id]; sv.className = on ? "on" : ""; st.textContent = on ? "Saved" : "Save"; sv.setAttribute("aria-pressed", on ? "true" : "false"); }
  mark(); rail.appendChild(sv);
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
    reelsKey = function (e) { if (e.key === "Escape" && !closeSheet()) closeReels(); };
    document.addEventListener("keydown", reelsKey);
  }
  if (reelsObs) { reelsObs.disconnect(); reelsObs = null; }
  o.innerHTML = "";
  var list = reelPick(cat), n = list.length;
  var name = cat === "all" ? "Lazy day" : REEL_CATS.filter(function (x) { return x[0] === cat; })[0][1].replace("▶ ", "");
  var top = el("div", "ftop"), count = el("span"); top.appendChild(el("strong", null, name)); top.appendChild(count); o.appendChild(top);
  var sc = el("div", "rscroll"); sc.tabIndex = 0; sc.setAttribute("aria-label", "Cards. Scroll or use the arrow keys."); o.appendChild(sc);
  list.forEach(function (r, i) { sc.appendChild(reelCard(r, i)); });

  var end = el("section", "rcard rend"), em = el("div", "rmain"); end.appendChild(em);
  em.appendChild(el("h2", "rhook", !n ? "Nothing here yet" : cat === "saved" ? "That is all your saved cards" : "That is the end of this batch"));
  em.appendChild(el("p", "rbody", !n ? "Tap the heart on any card and it will wait for you here." : "Stopping is the point. Stand up, drink some water, look out of a window. The cards will be here later."));
  if (!n) em.appendChild(btn("Browse the feed", "btn", function () { openReels("all"); }));
  else {
    em.appendChild(btn("Close the feed", "btn", closeReels));
    if (cat === "clip") em.appendChild(btn("Add your own video", "btn ghost", addSheet));
    else if (cat !== "saved") em.appendChild(btn(REEL_BATCH + " more cards", "btn ghost", function () { openReels(cat); }));
  }
  sc.appendChild(end);

  var bar = el("div", "fbar"), fill = el("i"); bar.appendChild(fill); o.appendChild(bar);
  var nav = document.createElement("nav"); nav.className = "fnav"; nav.setAttribute("aria-label", "Feed");
  [["home", "Home", closeReels], ["grid", "Topics", topicSheet, cat !== "clip" && cat !== "saved"], ["plus", "Add", addSheet], ["play", "Videos", function () { openReels("clip"); }, cat === "clip"], ["heart", "Saved", function () { openReels("saved"); }, cat === "saved"]].forEach(function (x) {
    var b = iconBtn(x[0], x[1], x[0] === "plus" ? "add" : "plain", x[2]); if (x[3]) b.setAttribute("aria-current", "true"); nav.appendChild(b);
  });
  o.appendChild(nav);

  function at(card) {
    var k = Array.prototype.indexOf.call(sc.children, card);
    if (card.dataset.c) o.dataset.c = card.dataset.c;
    count.textContent = n ? (k < n ? k + 1 + " of " + n : "Done") : "";
    fill.style.width = n ? Math.min(100, 100 * (k + 1) / n) + "%" : "0";
  }
  at(sc.firstChild);
  if (window.IntersectionObserver) {
    reelsObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var t = e.target, id = t.dataset.id;
        if (e.isIntersecting) {
          at(t);
          if (id && !t.dataset.seen) { t.dataset.seen = "1"; R.seen[id] = (R.seen[id] || 0) + 1; save(); }
          if (t._play) t._play();
        } else if (t._stop) t._stop();
      });
    }, { root: sc, threshold: 0.5 });
    Array.prototype.forEach.call(sc.children, function (x) { reelsObs.observe(x); });
  }
  sc.focus();
}
