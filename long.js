/* Longer videos: a page of its own, so they never end up in the swipe feed. The list comes from library.json.
   Remembers where you stopped. S.reel.long = { videoId: { t: seconds watched, d: length, done, save } } */
var longCat = "cpp", longMore = 12, longNow = null;
function longMine(id) { var R = reelInit(); if (!R.long) R.long = {}; return id ? R.long[id] || (R.long[id] = {}) : R.long; }
function longMins(s) { var m = Math.max(1, Math.round(s / 60)); return m < 60 ? m + " min" : Math.floor(m / 60) + " h " + ("0" + m % 60).slice(-2); }
function longDate(d) { try { return new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return d; } }
function longLine(v) {
  var m = longMine()[v.v] || {}, left = m.d && m.t && !m.done ? longMins(m.d - m.t) + " left" : m.d ? longMins(m.d) : "";
  return [v.l === "fr" ? v.by + " (FR)" : v.by, v.part ? "part " + v.part : longDate(v.d), m.done ? "watched" : left].filter(Boolean).join(" · ");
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
  longNow = null; clear(); topbar("Longer videos");
  app.appendChild(el("h1", null, "Longer videos"));
  app.appendChild(el("p", "muted", "For when you have time to sit down. Pick one, watch it, stop when you like: your place is kept."));
  var mine = longMine(), every = longEvery(), going = every.filter(function (v) { var m = mine[v.v]; return m && m.t > 20 && !m.done; });
  if (going.length) {
    var g = el("div", "card"); g.appendChild(el("h2", null, "Continue watching")); going.slice(0, 3).forEach(function (v) { g.appendChild(longRow(v)); }); app.appendChild(g);
  }
  var has = {}; LONG.forEach(function (v) { has[v.c] = (has[v.c] || 0) + 1; if (v.l === "fr") has.fr = (has.fr || 0) + 1; });
  var cats = [["cpp", "C++"], ["code", "Coding"], ["ai", "AI"], ["api", "APIs"], ["sec", "Security"], ["gfx", "Graphics"], ["math", "Maths"], ["sci", "Science"], ["news", "Tech news"], ["fr", "En français"]].filter(function (c) { return has[c[0]] > 2; }).concat(SERIES.map(function (s) { return ["s:" + s.name, "Series: " + s.name]; }), [["all", "All"], ["save", "Watch later"]]);
  var chips = el("div", "chips");
  cats.forEach(function (c) { var b = btn(c[1], "chip" + (c[0] === longCat ? " on" : ""), function () { longCat = c[0]; longMore = 12; longScreen(); }); b.setAttribute("aria-pressed", c[0] === longCat ? "true" : "false"); chips.appendChild(b); });
  app.appendChild(chips);
  var ser = SERIES.filter(function (s) { return "s:" + s.name === longCat; })[0];
  var list = ser ? ser.videos : longCat === "save" ? every.filter(function (v) { return (mine[v.v] || {}).save; }) : LONG.filter(function (v) { return longCat === "all" || (longCat === "fr" ? v.l === "fr" : v.c === longCat); });
  var c = el("div", "card"); c.id = "longlist";
  if (ser) c.appendChild(el("p", "muted small", "Watch these in order. " + list.filter(function (v) { return (mine[v.v] || {}).done; }).length + " of " + list.length + " watched."));
  list.slice(0, ser ? 99 : longMore).forEach(function (v) { c.appendChild(longRow(v)); });
  if (!list.length) c.appendChild(el("p", "muted", longCat === "save" ? "Nothing saved. Open a video and tap Watch later." : LONG.length ? "No videos here yet." : "The list could not be loaded. Check your connection and open this page again."));
  app.appendChild(c);
  if (!ser && list.length > longMore) app.appendChild(btn("Show more", "btn ghost", function () { var y = window.scrollY; longMore += 12; longScreen(); window.scrollTo(0, y); }));
}
function longOpen() { longCat = "cpp"; longMore = 12; LIBRARY.then(longScreen); }
function longWatch(v) {
  clear(); topbar("Longer videos", longScreen, "← All videos");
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
  var row = el("div", "row"), later = btn("", "btn ghost", function () { if (m.save) delete m.save; else m.save = 1; save(); draw(); }), done = btn("", "btn ghost", function () { if (m.done) { delete m.done; m.t = 0; } else m.done = 1; markDay(); save(); draw(); });
  function draw() {
    later.textContent = m.save ? "Saved for later ✓" : "Watch later"; later.setAttribute("aria-pressed", m.save ? "true" : "false");
    done.textContent = m.done ? "Watched ✓" : "Mark as watched"; done.setAttribute("aria-pressed", m.done ? "true" : "false"); line.textContent = longLine(v);
  }
  draw(); now.draw = draw; row.appendChild(later); row.appendChild(done); app.appendChild(row);
  var c = el("div", "card"), ta = el("textarea"), msg = el("p", "small"); ta.id = "longnote"; ta.maxLength = 300; ta.placeholder = "One sentence, in your own words"; ta.setAttribute("aria-label", "What you learned"); msg.setAttribute("aria-live", "polite");
  c.appendChild(el("h2", null, "What did you learn?")); c.appendChild(ta);
  c.appendChild(btn("Save my note", "btn", function () {
    var t = ta.value.trim(); if (!t) { ta.focus(); return; }
    S.notes = S.notes || []; S.notes.push({ d: today(), t: t }); if (S.notes.length > 50) S.notes.shift(); S.xp += 5; markDay(); save(); ta.value = ""; msg.textContent = "Saved. +5 points. Your notes are under Passive learning."; floatXP(c, "+5");
  }));
  c.appendChild(msg); app.appendChild(c);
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
