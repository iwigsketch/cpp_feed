/* Real short videos for the lazy day feed: a starter set, plus any YouTube, TikTok or Instagram link you paste.
   Players only work on the GitHub Pages copy. Claude's page viewer blocks them, so there each card links out instead.
   To add a video for good, copy a line in CLIPS: id (never reuse one), c (category), h (title), u (link), n (length). */
var CLIPS = [
  { id: "y1", c: "cpp", h: "C++ in 100 Seconds", u: "https://www.youtube.com/watch?v=MNeX4EGtR5Y", n: "3 min" },
  { id: "y2", c: "cpp", h: "Pointers in C++ explained in 60 seconds", u: "https://www.youtube.com/shorts/IomTeuy8-jY", n: "1 min" },
  { id: "y3", c: "cpp", h: "Pointers vs references: 3 key differences", u: "https://www.youtube.com/shorts/p4QJQU91UjY", n: "Short" },
  { id: "y4", c: "cpp", h: "How to fail every C++ interview (shared pointers)", u: "https://www.youtube.com/shorts/H_bURmVv90o", n: "Short" },
  { id: "y5", c: "cpp", h: "C pointers in 60 seconds", u: "https://www.youtube.com/watch?v=aVXZakaeuFo", n: "1 min" },
  { id: "y6", c: "api", h: "What is an API in 60 seconds?", u: "https://www.youtube.com/shorts/mhRGPEG-MJs", n: "1 min" },
  { id: "y7", c: "api", h: "What is a REST API? A real-life example", u: "https://www.youtube.com/shorts/czu0dNhLkDQ", n: "1 min" },
  { id: "y8", c: "api", h: "API methods and status codes in 60 seconds", u: "https://www.youtube.com/shorts/OHh9XTS6dmc", n: "1 min" },
  { id: "y9", c: "sec", h: "API security best practices in 60 seconds", u: "https://www.youtube.com/shorts/EsQKixFYgsA", n: "1 min" },
  { id: "y10", c: "sec", h: "Cybersecurity explained in 60 seconds", u: "https://www.youtube.com/shorts/Zg2MtSoqMXE", n: "1 min" },
  { id: "y11", c: "cpp", h: "Virtual functions, explained on a call", u: "https://www.youtube.com/shorts/-tgVgxvbmq8", n: "Short" },
  { id: "y12", c: "cpp", h: "Runtime polymorphism in C++", u: "https://www.youtube.com/shorts/WEAwSum-zhw", n: "Short" },
  { id: "y13", c: "cpp", h: "Virtual inheritance and the diamond problem", u: "https://www.youtube.com/shorts/8xLd7v3RDuU", n: "Short" },
  { id: "y14", c: "ai", h: "What is an LLM?", u: "https://www.youtube.com/shorts/6Hjge2pWlqE", n: "Short" },
  { id: "y15", c: "ai", h: "LLMs explained fast", u: "https://www.youtube.com/shorts/U51-tAYREQE", n: "Short" },
  { id: "y16", c: "ai", h: "LLM model vs inference engine", u: "https://www.youtube.com/shorts/jnxd-KALn8E", n: "Short" },
  { id: "y17", c: "ai", h: "RAG for AI agents, made simple", u: "https://www.youtube.com/shorts/8kKgZbvDaSI", n: "Short" },
  { id: "y18", c: "ai", h: "RAG with a company policy example", u: "https://www.youtube.com/shorts/9rTUTbSjOyY", n: "Short" },
  { id: "y19", c: "ai", h: "How ChatGPT finds up-to-date answers", u: "https://www.youtube.com/shorts/45DOdywAE_o", n: "Short" },
  { id: "y20", c: "ai", h: "The simplest RAG explanation", u: "https://www.youtube.com/shorts/qxr7ovnDBHg", n: "Short" },
  { id: "y21", c: "code", h: "Big O notation in 60 seconds", u: "https://www.youtube.com/shorts/fSjEVZyNojU", n: "Short" },
  { id: "y22", c: "code", h: "Big O notation for beginners", u: "https://www.youtube.com/shorts/TRX-Me68YCw", n: "Short" },
  { id: "y23", c: "code", h: "Big O with examples", u: "https://www.youtube.com/shorts/Z_sGZEy8Pt8", n: "Short" },
  { id: "y24", c: "code", h: "Stack vs queue, explained visually", u: "https://www.youtube.com/shorts/UVdvEdW6wPQ", n: "Short" },
  { id: "y25", c: "code", h: "Stack vs queue in 25 seconds", u: "https://www.youtube.com/shorts/8tBPTs5GkF4", n: "Short" },
  { id: "y26", c: "code", h: "Git explained in 60 seconds", u: "https://www.youtube.com/shorts/KtBBQxMkDGs", n: "Short" },
  { id: "y27", c: "code", h: "Git fetch vs pull vs merge", u: "https://www.youtube.com/shorts/OMutVY3Q0YQ", n: "Short" },
  { id: "y28", c: "code", h: "Git vs GitHub: not the same thing", u: "https://www.youtube.com/shorts/OjePyjHxJF0", n: "Short" },
  { id: "y29", c: "code", h: "GitHub commands in 60 seconds", u: "https://www.youtube.com/shorts/AaEw4rpKh4Y", n: "Short" },
  { id: "y30", c: "code", h: "Git init, add, commit and push", u: "https://www.youtube.com/shorts/ezzDSACydeY", n: "Short" },
  { id: "y31", c: "code", h: "Git basics with ThePrimeagen", u: "https://www.youtube.com/shorts/KjusL9BBZ7U", n: "Short" },
  { id: "y32", c: "code", h: "The basics of Git with Beau Carnes", u: "https://www.youtube.com/shorts/ZldNCx4AvEM", n: "Short" },
  { id: "y33", c: "sec", h: "How breaches actually happen", u: "https://www.youtube.com/shorts/thvUdVqqn50", n: "Short" },
  { id: "y34", c: "sec", h: "Injection attacks explained", u: "https://www.youtube.com/shorts/_OTJGipxo4k", n: "Short" },
  { id: "y35", c: "sec", h: "How SQL injection works in 50 seconds", u: "https://www.youtube.com/shorts/OYF4JrKFd6s", n: "Short" },
  { id: "y36", c: "sec", h: "SQL injection hacker gets roasted", u: "https://www.youtube.com/shorts/1Vepz1K077A", n: "Short" },
  { id: "y37", c: "sec", h: "What are SQL injection and XSS?", u: "https://www.youtube.com/shorts/bb_qcTNQKPg", n: "Short" },
  { id: "y38", c: "sec", h: "Is SQL injection still a threat?", u: "https://www.youtube.com/shorts/3WrLt0faGrM", n: "Short" },
  { id: "t1", c: "api", h: "API explained", u: "https://www.tiktok.com/@baxate_carter/video/7242787462001528107", n: "" },
  { id: "t2", c: "api", h: "APIs in 30 seconds", u: "https://www.tiktok.com/@tom.developer/video/7455644617841642784", n: "" },
  { id: "t3", c: "code", h: "What is Git?", u: "https://www.tiktok.com/@swerikcodes/video/7474641596386970886", n: "" },
  { id: "t4", c: "code", h: "Git and GitHub for engineers", u: "https://www.tiktok.com/@fronttobackdevelopment/video/7403077947822755104", n: "" },
  { id: "t5", c: "ai", h: "What is an AI model's size?", u: "https://www.tiktok.com/@harpercarrollai/video/7362287490276937003", n: "" },
  { id: "t6", c: "ai", h: "How reasoning models think", u: "https://www.tiktok.com/@harpercarrollai/video/7483160216687676715", n: "" },
  { id: "t7", c: "sec", h: "Security tips from the Cisco office", u: "https://www.tiktok.com/@cisco/video/7425727792228125995", n: "" },
  { id: "t8", c: "sec", h: "How to spot phishing", u: "https://www.tiktok.com/@tiktoktips/video/7675767536016706847", n: "" },
  { id: "t9", c: "sec", h: "SQL injection for beginners", u: "https://www.tiktok.com/@cyberplunder/video/7425662712669080865", n: "" },
  { id: "t10", c: "sec", h: "How two-factor login works", u: "https://www.tiktok.com/@ami.marts/video/7564994591020027191", n: "" },
  { id: "t11", c: "cpp", h: "Python vs Go vs C and C++", u: "https://www.tiktok.com/@itsmarcushutchins/video/7432295798878063914", n: "" },
  { id: "t12", c: "cpp", h: "Why C++ is faster than Python", u: "https://www.tiktok.com/@thesanchezlab/video/7536548725699759382", n: "" },
  { id: "t13", c: "cpp", h: "Python vs C++: a speed test", u: "https://www.tiktok.com/@codewisdom/video/7228561476397681947", n: "" },
  { id: "t14", c: "cpp", h: "The pointer meme (just for fun)", u: "https://www.tiktok.com/@faruktutkus/video/7194158447674264838", n: "" },
  { id: "t15", c: "code", h: "How Microsoft owns the developer experience", u: "https://www.tiktok.com/@youraveragetechbro/video/7191859967606148398", n: "" },
  { id: "t16", c: "code", h: "Should clean code need comments?", u: "https://www.tiktok.com/@youraveragetechbro/video/7526969904537357582", n: "" },
  { id: "t17", c: "code", h: "Tools to build and test an app in a week", u: "https://www.tiktok.com/@youraveragetechbro/video/7255288504001793326", n: "" },
  { id: "t18", c: "ai", h: "How to let AI check its own code", u: "https://www.tiktok.com/@youraveragetechbro/video/7688347599639710989", n: "" },
  { id: "t19", c: "code", h: "Why developers like Macs", u: "https://www.tiktok.com/@youraveragetechbro/video/6943282583346105605", n: "" },
  { id: "t20", c: "code", h: "When a senior reviews a junior's code", u: "https://www.tiktok.com/@misodope/video/7350503316050185502", n: "Just for fun" },
  { id: "t21", c: "code", h: "The code only does what you tell it to do", u: "https://www.tiktok.com/@misodope/video/7142897392021425451", n: "Just for fun" },
  { id: "t22", c: "code", h: "When people watch you code", u: "https://www.tiktok.com/@misodope/video/6876244593868885254", n: "Just for fun" },
  { id: "t23", c: "code", h: "Programmers in the all-hands meeting", u: "https://www.tiktok.com/@misodope/video/7633575550816242958", n: "Just for fun" },
  { id: "t24", c: "code", h: "When the code just does not work", u: "https://www.tiktok.com/@misodope/video/6816488062894312710", n: "Just for fun" }
];
CLIPS.forEach(function (x) { x.clip = true; REELS.push(x); });
REEL_CATS.splice(1, 0, ["clip", "Videos"], ["YouTube", "YouTube"], ["TikTok", "TikTok"], ["Instagram", "Instagram"]);
REEL_NAME.mine = "My videos"; REEL_NAME.math = "Maths"; REEL_NAME.gfx = "Graphics"; REEL_NAME.news = "Tech news"; REEL_NAME.sci = "Science";
REEL_CATS.splice(REEL_CATS.length - 1, 0, ["gfx", "Graphics"], ["math", "Maths"], ["sci", "Science"], ["news", "Tech news"], ["fr", "En français"]);

var LONG = [], SERIES = [];
/* library.json: new Shorts, and longer videos for long.js, from the channels in channels.json, collected every morning by tools/refill.py. */
function libraryAdd(lib) {
  var gone = {}, have = {}, R = reelInit();
  (lib.blocked || []).forEach(function (id) { if (!R.saved[id]) gone[id] = 1; });
  for (var i = REELS.length - 1; i >= 0; i--) if (gone[REELS[i].id]) REELS.splice(i, 1);
  REELS.forEach(function (r) { have[r.id] = 1; if (r.clip) have[clipParse(r.u).id] = 1; });
  (lib.videos || []).forEach(function (v) {
    if (!/^[\w-]{11}$/.test(v.v) || have[v.v] || !REEL_NAME[v.c]) return;
    have[v.v] = 1;
    REELS.push({ id: "l-" + v.v, c: v.c, h: String(v.t), u: "https://www.youtube.com/shorts/" + v.v, n: String(v.by), d: v.d, l: v.l, clip: true, lib: true });
  });
  function fine(v) { return /^[\w-]{11}$/.test(v.v) && !!REEL_NAME[v.c]; }
  LONG = (lib.long || []).filter(fine);
  SERIES = (lib.series || []).map(function (s) { return { name: String(s.name), list: String(s.list), videos: s.videos.filter(fine).map(function (v, i) { v.part = i + 1; return v; }) }; });
}
var LIBRARY = fetch("library.json", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(libraryAdd).catch(function () {});

/* Turns a link into something playable, or null if it is not a video link we know. */
function clipParse(text) {
  var hit = /https?:\/\/[^\s"'<>]+/.exec(text || ""), u, h, m;
  if (!hit) return null;
  try { u = new URL(hit[0]); } catch (e) { return null; }
  h = u.hostname.replace(/^(www|m)\./, "");
  if (h === "youtu.be" || h === "youtube.com" || h === "youtube-nocookie.com") {
    m = h === "youtu.be" ? /^\/([\w-]{11})/.exec(u.pathname) : /^\/(?:shorts|embed|live)\/([\w-]{11})/.exec(u.pathname);
    var id = m ? m[1] : u.searchParams.get("v");
    if (!/^[\w-]{11}$/.test(id || "")) return null;
    var tall = u.pathname.indexOf("/shorts/") === 0;
    return { site: "YouTube", id: id, tall: tall, open: "https://www.youtube.com/" + (tall ? "shorts/" : "watch?v=") + id, thumb: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg", play: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&mute=1&controls=0&rel=0&playsinline=1&enablejsapi=1&origin=" + encodeURIComponent(location.origin) };
  }
  if (/(^|\.)tiktok\.com$/.test(h)) {
    m = /\/(?:video|player\/v1)\/(\d{8,})/.exec(u.pathname);
    return { site: "TikTok", tall: true, open: "https://" + u.hostname + u.pathname, play: m ? "https://www.tiktok.com/player/v1/" + m[1] + "?autoplay=1&muted=1&loop=1&rel=0&description=0&music_info=0" : null };
  }
  if (h === "instagram.com") {
    m = /\/(?:reel|reels|p|tv)\/([\w-]+)/.exec(u.pathname);
    return m ? { site: "Instagram", tall: true, open: "https://www.instagram.com/reel/" + m[1] + "/", play: "https://www.instagram.com/reel/" + m[1] + "/embed/" } : null;
  }
  return null;
}
function myClips() {
  var R = reelInit(); if (!R.mine) R.mine = [];
  return R.mine.map(function (x) { return { id: x.id, c: "mine", h: x.t, u: x.u, clip: true, mine: true }; });
}
/* Videos play by themselves when their card is on screen, like Reels. Phones only allow that without sound,
   so the first one starts muted. After you tap Sound, the next ones keep it. */
var soundBlocked = false;

/* One YouTube player for the whole feed. It moves from card to card instead of being rebuilt,
   so videos start faster and an iPhone does not forget that you turned the sound on. */
var YTP = { layer: null, f: null, ok: false, cur: null, len: 0 };
function ytSend(func, args) { if (YTP.f && YTP.f.contentWindow) YTP.f.contentWindow.postMessage(JSON.stringify({ event: "command", func: func, args: args || [] }), "*"); }
function ytPlace() {
  if (!YTP.cur || !YTP.layer) return;
  /* The layer covers the space for the video, and cuts off what sticks out. The player inside fills it. */
  var sc = YTP.layer.parentNode, a = sc.getBoundingClientRect(), m = YTP.cur.box.parentNode.getBoundingClientRect(), b = YTP.cur.box.getBoundingClientRect(), s = YTP.layer.style;
  s.left = m.left - a.left + "px"; s.top = m.top - a.top + sc.scrollTop + "px"; s.width = m.width + "px"; s.height = m.height + "px";
  if (YTP.f) { s = YTP.f.style; s.left = b.left - m.left + "px"; s.top = b.top - m.top + "px"; s.width = b.width + "px"; s.height = b.height + "px"; }
}
function ytHeard(e) {
  if (!YTP.f || e.source !== YTP.f.contentWindow) return;
  var d = e.data, x, cur = YTP.cur;
  if (typeof d === "string") { try { d = JSON.parse(d); } catch (err) { return; } }
  if (!d) return;
  YTP.ok = true; if (!cur) return; x = d.info;
  if (d.event === "onError") cur.on.fail();
  else if (d.event === "onStateChange") cur.on.state(x);
  else if (x && typeof x === "object") {
    if (typeof x.playerState === "number") cur.on.state(x.playerState);
    if (x.duration) YTP.len = x.duration;
    if (x.currentTime != null && YTP.len) feedBar(cur.c, x.currentTime / YTP.len);
  }
}
function ytShow(c, box, v, title, on) {
  YTP.cur = { c: c, box: box, on: on }; YTP.len = 0;
  if (!YTP.layer || !document.body.contains(YTP.layer)) {
    YTP.layer = el("div", "ytlayer"); document.querySelector("#reels .rscroll").appendChild(YTP.layer); YTP.f = null; YTP.ok = false;
  }
  ytPlace(); YTP.layer.className = "ytlayer on";
  if (YTP.f) { YTP.f.title = title; YTP.layer.className = "ytlayer on wait"; ytSend("loadVideoById", [v.id]); return; }
  var f = YTP.f = document.createElement("iframe"), n = 0; f.title = title; f.src = v.play;
  f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
  f.referrerPolicy = "strict-origin-when-cross-origin";
  YTP.layer.appendChild(f); ytPlace();
  (function hello() {
    if (YTP.f !== f || n++ > 60) return;
    if (YTP.ok) { ytSend("addEventListener", ["onStateChange"]); ytSend("addEventListener", ["onError"]); return; }
    if (f.contentWindow) f.contentWindow.postMessage(JSON.stringify({ event: "listening", id: "feed", channel: "widget" }), "*");
    setTimeout(hello, 250);
  })();
}
function ytHide(c) { if (YTP.cur && YTP.cur.c === c) { ytSend("pauseVideo"); YTP.cur = null; YTP.layer.className = "ytlayer"; } }
window.addEventListener("message", ytHeard);
window.addEventListener("resize", ytPlace);

function clipBody(c, main, r, v) {
  var box = el("div", "clip" + (v.tall ? " tall" : "")), R = reelInit(), yt = v.site === "YouTube", talks = v.site !== "Instagram";
  var f = null, on = false, playing = false, held = false, muted = true, tried = 0, timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function send(cmd) {
    if (yt) ytSend(cmd);
    else if (f && f.contentWindow && talks) f.contentWindow.postMessage({ type: cmd === "playVideo" ? "play" : cmd === "pauseVideo" ? "pause" : cmd, "x-tiktok-player": true }, "*");
  }
  function hands(x) { if (x) box.classList.remove("busy"); if (yt) { if (on && YTP.layer) YTP.layer.classList.toggle("hands", x); } else box.classList.toggle("hands", x); }
  function poster(note) {
    box.innerHTML = ""; box.classList.remove("hands");
    var canPlay = CAN_EMBED && v.play && !note, p;
    if (canPlay) { p = btn("", "clipgo", start); p.setAttribute("aria-label", "Play: " + r.h); }
    else { p = document.createElement("a"); p.className = "clipgo"; p.href = v.open; p.target = "_blank"; p.rel = "noopener noreferrer"; }
    if (CAN_EMBED && v.thumb) { var im = document.createElement("img"); im.src = v.thumb; im.alt = ""; im.onerror = function () { im.remove(); }; p.appendChild(im); }
    p.appendChild(icon("play"));
    if (!canPlay) p.appendChild(el("span", null, note || "Opens " + v.site));
    box.appendChild(p);
  }
  function sound(x) { muted = !x; if (x) tried = Date.now(); send(x ? "unMute" : "mute"); }
  function state(n) {
    if (!on) return;
    if (n === 1) {
      if (yt) YTP.layer.classList.remove("wait");
      if (!playing) { playing = true; hands(false); if (R.sound && !soundBlocked && muted) sound(true); }
      held = false;
    } else if (n === 0) { send("playVideo"); if (yt) ytSend("seekTo", [0, true]); }
    else if (n === 2 && !held && tried && Date.now() - tried < 1500) {
      /* The phone paused the video because of the sound: go on without it, and let a tap reach the player's own sound button. */
      tried = 0; soundBlocked = true; muted = true; send("mute"); send("playVideo"); hands(true); if (c._mark) c._mark();
    }
  }
  /* The owner does not allow playing it here, or it was removed: say so, and leave it out from now on. */
  function fail() { if (!R.bad) R.bad = {}; if (!r.mine) R.bad[r.id] = 1; save(); stop(); poster("Only plays on " + v.site); }
  function heard(e) {
    if (!f || e.source !== f.contentWindow || !e.data) return;
    var d = e.data;
    if (d.type === "onStateChange") state(d.value);
    else if (d.type === "onCurrentTime" && d.value) feedBar(c, d.value.currentTime / d.value.duration);
    else if (d.type === "onPlayerError" || d.type === "onError") fail();
  }
  function start() {
    if (on) return; on = true; box.classList.add("busy");
    if (yt) ytShow(c, box, v, r.h, { state: state, fail: fail });
    else {
      f = document.createElement("iframe"); f.title = r.h; f.src = v.play;
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      window.addEventListener("message", heard); box.appendChild(f);
    }
    /* Not playing by itself? Then taps go straight to the player, so its own play button works. */
    if (!talks) hands(true); else later(function () { if (!playing) { if (yt) YTP.layer.classList.remove("wait"); hands(true); } }, 4000);
  }
  function stop() {
    timers.forEach(clearTimeout); timers = []; if (!on) return;
    if (yt) ytHide(c); else { window.removeEventListener("message", heard); f = null; poster(); }
    box.classList.remove("busy"); on = playing = held = false; muted = true; tried = 0;
  }
  /* While it plays, swipes scroll the feed and a tap pauses or plays. */
  box.addEventListener("click", function (e) {
    if (!on || !playing) return;
    e.preventDefault(); held = !held; send(held ? "pauseVideo" : "playVideo");
  });
  if (CAN_EMBED && v.play) {
    c._play = function () { if (!on) later(start, 200); };
    if (talks) c._sound = function (x) { if (on) sound(x); };
    if (v.id) { var bk = document.createElement("img"); bk.className = "clipback"; bk.alt = ""; bk.src = "https://i.ytimg.com/vi/" + v.id + "/default.jpg"; bk.onerror = function () { bk.remove(); }; c.appendChild(bk); }
  }
  c._stop = function () { feedClear(null); stop(); };
  /* TikTok and Instagram show their own cookie question inside their player, and this page cannot see or answer it.
     This clears everything away and lets taps reach the player, so you can choose. */
  if (CAN_EMBED && v.play && !yt) c._clear = function () { if (!on) start(); feedClear(c, v.site); };
  poster(R.bad && R.bad[r.id] && CAN_EMBED ? "Only plays on " + v.site : ""); main.appendChild(box);
}
/* The form behind the + button. */
function clipAddForm(c) {
  c.appendChild(el("p", null, "In TikTok, Instagram or YouTube, tap Share, then Copy link, and paste it here. You can paste many links at once."));
  var link = el("textarea", "clipin"), name = document.createElement("input"), msg = el("p", "small");
  link.id = "cliplink"; link.placeholder = "Paste one or more links"; link.setAttribute("aria-label", "Video links"); link.autocomplete = "off"; link.spellcheck = false;
  name.type = "text"; name.id = "clipname"; name.className = "clipin"; name.maxLength = 80; name.placeholder = "What is it about? (optional)"; name.setAttribute("aria-label", "What the video is about");
  msg.setAttribute("aria-live", "polite");
  /* Short TikTok share links hide the video number, so ask TikTok for the full one. */
  function full(v) {
    if (v.site !== "TikTok" || v.play) return Promise.resolve(v.open);
    return fetch("https://www.tiktok.com/oembed?url=" + encodeURIComponent(v.open)).then(function (r) { return r.json(); }).then(function (d) {
      var m = /(?:data-video-id="|\/player\/v1\/|\/video\/)(\d{8,})/.exec(d.html || "");
      return m ? "https://www.tiktok.com/@" + (d.author_unique_id || "user") + "/video/" + m[1] : v.open;
    }).catch(function () { return v.open; });
  }
  c.appendChild(link); c.appendChild(name);
  c.appendChild(btn("Add to my feed", "btn", function () {
    var found = (link.value.match(/https?:\/\/[^\s"'<>]+/g) || []).map(clipParse).filter(Boolean);
    if (!found.length) { msg.textContent = "That does not look like a YouTube, TikTok or Instagram video link."; link.focus(); return; }
    msg.textContent = "Adding...";
    Promise.all(found.map(full)).then(function (urls) {
      var R = reelInit(), t = name.value.trim(); myClips();
      urls.forEach(function (u, i) {
        if (R.mine.some(function (x) { return x.u === u; })) return;
        R.mine.unshift({ id: "m" + Date.now() + "-" + i, u: u, t: t || "My " + found[i].site + " video" });
      });
      save(); openReels("clip");
    });
  }));
  c.appendChild(msg);
  c.appendChild(el("p", "muted small", "Saved on this device. Move my progress, on the home screen, takes them along."));
}
