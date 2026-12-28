/* Longer videos: a page of its own, so they never end up in the swipe feed. The list comes from library.json.
   Remembers where you stopped. S.reel.long = { videoId: { t: seconds watched, d: length, done, save } } */
var longCat = "cpp", longMore = 12, longNow = null;
function longMine(id) { var R = reelInit(); if (!R.long) R.long = {}; return id ? R.long[id] || (R.long[id] = {}) : R.long; }
function longMins(s) { var m = Math.max(1, Math.round(s / 60)); return m < 60 ? m + " min" : Math.floor(m / 60) + " h " + ("0" + m % 60).slice(-2); }
function longLine(v) {
  var m = longMine()[v.v] || {}, left = m.d && m.t && !m.done ? longMins(m.d - m.t) + " left" : m.d ? longMins(m.d) : "";
  return [v.by, m.done ? "watched" : left].filter(Boolean).join(" · ");
}
function longRow(v) {
  var m = longMine()[v.v] || {}, a = CAN_EMBED ? btn("", "lvid", function () { longWatch(v); }) : document.createElement("a");
  if (!CAN_EMBED) { a.className = "lvid"; a.href = "https://www.youtube.com/watch?v=" + v.v; a.target = "_blank"; a.rel = "noopener noreferrer"; }
  else {
    var p = el("span", "lpic"), im = document.createElement("img"); im.src = "https://i.ytimg.com/vi/" + v.v + "/mqdefault.jpg"; im.alt = ""; im.loading = "lazy"; im.onerror = function () { im.remove(); }; p.appendChild(im);
    if (m.d && m.t) { var b = el("i"); b.style.width = (m.done ? 100 : Math.min(100, 100 * m.t / m.d)) + "%"; p.appendChild(b); }
    a.appendChild(p);
  }
  var x = el("span", "ltxt"); x.appendChild(el("strong", null, v.t)); x.appendChild(el("small", null, longLine(v) + (CAN_EMBED ? "" : " ↗"))); a.appendChild(x);
  return a;
}
/* Series first, so a video that is in both counts as part of its series. */
function longEvery() { var have = {}, out = []; SERIES.forEach(function (s) { out = out.concat(s.videos); }); return out.concat(LONG).filter(function (v) { if (have[v.v]) return false; have[v.v] = 1; return true; }); }
function longScreen() {
  longNow = null; clear(); topbar("", home, "← Home"); tabs("long");
  app.appendChild(el("h1", null, "Videos")); app.appendChild(videoSeg("Long videos"));
  var mine = longMine(), every = longEvery(), going = every.filter(function (v) { var m = mine[v.v]; return m && m.t > 20 && !m.done; });
  if (going.length) {
    var g = el("div", "card"); g.appendChild(el("h2", null, "Continue watching")); going.slice(0, 3).forEach(function (v) { g.appendChild(longRow(v)); }); app.appendChild(g);
  }
  var has = {}; LONG.forEach(function (v) { has[v.c] = (has[v.c] || 0) + 1; if (v.l === "fr") has.fr = (has.fr || 0) + 1; });
  var cats = [["cpp", "C++"], ["code", "Coding"], ["ai", "AI"], ["api", "APIs"], ["sec", "Security"], ["py", "Python"], ["algo", "Algorithms"], ["web", "Web"], ["game", "Game dev"], ["gfx", "Graphics"], ["math", "Maths"], ["sci", "Science"], ["news", "Tech news"], ["fr", "En français"]].filter(function (c) { return has[c[0]] > 2; }).concat(SERIES.map(function (s) { return ["s:" + s.name, "Series: " + s.name]; }), [["all", "All"], ["save", "Watch later"]]);
  var pick = document.createElement("select"); pick.id = "longpick"; pick.className = "clipin"; pick.setAttribute("aria-label", "Topic");
  function put(name, ids) {
    var found = cats.filter(function (c) { return ids.indexOf(c[0]) >= 0; }); if (!found.length) return;
    var g = document.createElement("optgroup"); g.label = name;
    found.forEach(function (c) { var o = el("option", null, c[1]); o.value = c[0]; o.selected = c[0] === longCat; g.appendChild(o); }); pick.appendChild(g);
  }
  var used = []; TOPIC_GROUPS.forEach(function (G) { put(G[0], G[1]); used = used.concat(G[1]); });
  put("More", cats.map(function (c) { return c[0]; }).filter(function (id) { return used.indexOf(id) < 0; }));
  pick.addEventListener("change", function () { longCat = pick.value; longMore = 12; longScreen(); }); app.appendChild(pick);
  var ser = SERIES.filter(function (s) { return "s:" + s.name === longCat; })[0];
  var list = ser ? ser.videos : longCat === "save" ? every.filter(function (v) { return (mine[v.v] || {}).save; }) : LONG.filter(function (v) { return longCat === "all" || (longCat === "fr" ? v.l === "fr" : v.c === longCat); });
  var c = el("div", "card"); c.id = "longlist";
  list.slice(0, ser ? 99 : longMore).forEach(function (v) { c.appendChild(longRow(v)); });
  if (!list.length) c.appendChild(el("p", "muted", longCat === "save" ? "Nothing saved. Open a video and tap Watch later." : LONG.length ? "No videos here yet." : "The list could not be loaded. Check your connection and open this page again."));
  app.appendChild(c);
  if (!ser && list.length > longMore) c.appendChild(btn("Show more", "btn ghost", function () { var y = window.scrollY; longMore += 12; longScreen(); window.scrollTo(0, y); }));
}
function longOpen() { longCat = "cpp"; longMore = 12; LIBRARY.then(longScreen); }
function longWatch(v) {
  clear(); topbar("", longScreen, "← Back");
  var m = longMine(v.v), box = el("div", "lplay"), f = document.createElement("iframe"), from = m.t && !m.done ? Math.max(0, Math.floor(m.t) - 3) : 0;
  f.title = v.t; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin";
  f.src = "https://www.youtube-nocookie.com/embed/" + v.v + "?rel=0&playsinline=1&enablejsapi=1&start=" + from + "&origin=" + encodeURIComponent(location.origin);
  box.appendChild(f); app.appendChild(box);
  app.appendChild(el("h1", "ltitle", v.t));
  var line = el("p", "muted", longLine(v)); app.appendChild(line);
  longNow = { f: f, m: m, v: v, line: line, saved: 0 };
  var now = longNow, n = 0;
  (function hello() {
    if (longNow !== now || now.ok || n++ > 80) return;
    if (f.contentWindow) f.contentWindow.postMessage(JSON.stringify({ event: "listening", id: "long", channel: "widget" }), "*");
    setTimeout(hello, 250);
  })();
  var row = el("div", "ltools"), later = btn("", "link", function () { if (m.save) delete m.save; else m.save = 1; save(); draw(); }), done = btn("", "link", function () { if (m.done) { delete m.done; m.t = 0; } else m.done = 1; markDay(); save(); draw(); });
  function draw() {
    later.textContent = m.save ? "✓ Watch later" : "Watch later"; later.setAttribute("aria-pressed", m.save ? "true" : "false");
    done.textContent = m.done ? "✓ Watched" : "Mark watched"; done.setAttribute("aria-pressed", m.done ? "true" : "false"); line.textContent = longLine(v);
  }
  draw(); now.draw = draw; row.appendChild(later); row.appendChild(done); row.appendChild(btn("Note", "link", function () { var c = document.getElementById("longcard"); c.hidden = !c.hidden; if (!c.hidden) c.querySelector("textarea").focus(); })); app.appendChild(row);
  var c = el("div", "card"), ta = el("textarea"), msg = el("p", "small"); ta.id = "longnote"; ta.maxLength = 300; ta.placeholder = "What did you learn?"; ta.setAttribute("aria-label", "What you learned"); msg.setAttribute("aria-live", "polite");
  c.appendChild(ta); c.hidden = true;
  c.appendChild(btn("Save", "btn", function () {
    var t = ta.value.trim(); if (!t) { ta.focus(); return; }
    S.notes = S.notes || []; S.notes.push({ d: today(), t: t }); if (S.notes.length > 50) S.notes.shift(); S.xp += 5; markDay(); save(); ta.value = ""; msg.textContent = "Saved under More, Podcasts and notes."; floatXP(c, "+5");
  }));
  c.id = "longcard"; c.appendChild(msg); app.appendChild(c);
  var sr = v.part && SERIES.filter(function (s) { return s.videos.indexOf(v) >= 0; })[0], nx = sr && sr.videos[v.part];
  if (nx) app.appendChild(btn("Next: " + nx.t, "btn ghost", function () { longWatch(nx); }));
  var a = document.createElement("a"); a.className = "lout"; a.href = "https://www.youtube.com/watch?v=" + v.v; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "Open in YouTube ↗"; app.appendChild(a);
}
/* The player reports its time: remember it every few seconds. */
window.addEventListener("message", function (e) {
  var n = longNow; if (!n || !document.body.contains(n.f) || e.source !== n.f.contentWindow) return;
  var d = e.data; if (typeof d === "string") { try { d = JSON.parse(d); } catch (x) { return; } }
  if (!d) return; n.ok = true;
  var i = d.info; if (!i || typeof i !== "object") return;
  if (i.duration > 0) { if (n.m.d !== Math.round(i.duration)) { n.m.d = Math.round(i.duration); n.draw(); } }
  if (i.playerState === 0 && n.m.t) { if (!n.m.done) { n.m.done = 1; save(); n.draw(); } }
  else if (i.currentTime > 5 && Math.abs(i.currentTime - (n.m.t || 0)) > 4) {
    n.m.t = Math.round(i.currentTime); if (n.m.d && n.m.t > n.m.d * 0.95) n.m.done = 1;
    save(); n.draw();
  }
});
if (!document.getElementById("reels")) home();
