/* Progress you can see: bubbles that fill like liquid, and a winding trail through the chapters. Look: the end of glass.css. */
var TI = { /* icons for chapters and topic groups, picked by words in the title */
  start: "M6 21V4M6 5h11l-2.500 3.500L17 12H6", build: "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8", type: "M4 12.500V5h7.500l8.500 8.500-7.500 7.500zM8 9h.01",
  calc: "M5 8h6M8 5v6M14 8h5M5 16h6M14 14.500h5M14 18h5", arrow: "M4 6h4v4H4zM10 6h4v4h-4zM16 6h4v4h-4zM6 19v-6M6 13l-2 2M6 13l2 2", fork: "M12 21v-7M12 14L6 8V3M12 14l6-6V3M3.500 5.500L6 3l2.500 2.500M15.500 5.500L18 3l2.500 2.500",
  fn: "M15.500 4.500c-3-.8-4 .5-4.500 3L9 17c-.5 2.500-1.500 3.500-4 3M7 10.500h7.500", cls: "M4 5h16v14H4zM4 10h16M8 14h5", tpl: "M8 4c-3 0-2 4-2 5.500S5 12 3.500 12C5 12 6 13 6 14.500S5 20 8 20M16 4c3 0 2 4 2 5.500s1 2.500 2.500 2.500C19 12 18 13 18 14.500s1 5.500-2 5.500",
  file: "M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h4", mem: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4", speed: "M4 18a8.500 8.500 0 1 1 16 0M12 15l4-5", map: "M4 5h6v6H4zM14 13h6v6h-6zM10 8h7v5M7 11v5h7", done: "M5 12.500l4.500 4.500L19 7.500"
};
function trailIcon(t) {
  var m = [[/first|^start/i, "start"], [/built/i, "build"], [/type/i, "type"], [/express/i, "calc"], [/big-o/i, "speed"], [/array/i, "arrow"], [/control/i, "fork"], [/function/i, "fn"], [/template/i, "tpl"], [/class/i, "cls"], [/file/i, "file"], [/memory/i, "mem"], [/map/i, "map"]];
  for (var i = 0; i < m.length; i++) if (m[i][0].test(t)) return TI[m[i][1]];
  return TI.build;
}
var orbN = 0;
/* A bubble filled up to p (0 to 1). inner is an icon path, or nothing. */
function orb(p, inner, size) {
  var id = "orb" + (++orbN), full = p >= 1, y = full ? -8 : 50 - 46 * p, s = el("span", "orb" + (full ? " full" : p > 0 ? " some" : ""));
  s.style.width = s.style.height = (size || 56) + "px"; s.setAttribute("aria-hidden", "true");
  s.innerHTML = '<svg viewBox="0 0 60 60"><clipPath id="' + id + '"><circle cx="30" cy="30" r="30"/></clipPath><linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--liq1)"/><stop offset=".75" stop-color="var(--liq2)"/></linearGradient><circle class="oback" cx="30" cy="30" r="30"/><g clip-path="url(#' + id + ')">' + (p > 0 ? '<g transform="translate(0 ' + y.toFixed(1) + ')"><path class="owave two" d="M-60 3q15-7 30 0t30 0 30 0 30 0 30 0 30 0V80H-60z"/><path class="owave" fill="url(#' + id + 'g)" d="M-60 4q15 7 30 0t30 0 30 0 30 0 30 0 30 0V80H-60z"/></g>' : "") + '</g>' +
    (full || inner ? '<path class="oic" transform="translate(18 18)" d="' + (full ? TI.done : inner) + '"/>' : "") + '</svg>';
  return s;
}
function share(list) { return list.length ? list.filter(isDone).length / list.length : 0; }
function progressAll() { return share(allLevels()); }
function lessonList(title, list, names, back) {
  clear(); topbar("", back); tabs("levels"); app.appendChild(el("h1", null, title));
  var top = el("div", "bigorb"); top.appendChild(orb(share(list), trailIcon(title), 112)); app.appendChild(top); var sh = el("div", "card"); app.appendChild(sh);
  list.forEach(function (L, i) {
    var b = btn("", "level", function () { introBack = function () { lessonList(title, list, names, back); }; intro(L.id); });
    b.appendChild(orb(isDone(L) ? 1 : 0, null, 28)); b.appendChild(el("span", "ltxt", names ? names[i] : L.t)); if (isDone(L)) b.appendChild(starsEl(S.lv[L.id].stars)); sh.appendChild(b);
  });
}
var introBack = null;
function levelsScreen() {
  clear(); topbar("", home); tabs("levels"); app.appendChild(el("h1", null, "Levels")); app.appendChild(weekCurve());
  if ((S.log[today()] || 0) >= 1 && S.chest !== today()) { var ch = btn("", "back chestbtn", chestScreen); ch.setAttribute("aria-label", "Today's chest"); ch.appendChild(icon("star")); app.firstChild.appendChild(ch); }
  var list = CHAPTERS.filter(function (C) { return (C.levels || []).length; }), box = el("div", "trail"), W = Math.min(app.clientWidth - 32, 520), step = 98, n = list.length, nl = nextLevel();
  function X(i) { return 50 + (W * .13) * (1 + Math.sin(i * 1.15 - .6)); }
  var gap = 0, G = [], last = null; list.forEach(function (C) { var name = C.track || (last ? "Going deeper" : "Start"); if (name !== last) { gap += 44; G.push([name, gap]); last = name; } C._y = gap; });
  function Y(i) { return 44 + i * step + list[i]._y; }
  var track = "", went = "";
  for (var i = 0; i < n - 1; i++) {
    var m = (Y(i) + Y(i + 1)) / 2, d = "M" + X(i).toFixed(1) + " " + Y(i) + "C" + X(i).toFixed(1) + " " + m + " " + X(i + 1).toFixed(1) + " " + m + " " + X(i + 1).toFixed(1) + " " + Y(i + 1), p = share(list[i].levels);
    track += '<path d="' + d + '"/>'; if (p > 0) went += '<path pathLength="100" stroke-dasharray="' + (p * 100).toFixed(1) + ' 200" d="' + d + '"/>';
  }
  box.style.height = Y(n - 1) + 56 + "px";
  box.innerHTML = '<svg aria-hidden="true" width="' + W + '" height="' + (Y(n - 1) + 56) + '"><g class="ttrack">' + track + '</g><g class="twent">' + went + '</g></svg>';
  list.forEach(function (C, k) {
    var p = share(C.levels), b = btn("", "tnode" + (nl && nl.ch === C ? " here" : ""), function () { chapterScreen(C); });
    b.style.top = Y(k) - 36 + "px"; b.style.left = X(k) - 36 + "px"; b.setAttribute("aria-label", C.title + ", " + Math.round(p * 100) + "% done");
    b.appendChild(orb(p, trailIcon(C.title), 64)); b.appendChild(el("strong", null, C.title)); box.appendChild(b);
  });
  list.forEach(function (C, k) { if (k && list[k - 1]._y === C._y) return; var h = el("h2", "gname tname", G.filter(function (g) { return g[1] === C._y; })[0][0]); h.style.top = Y(k) - 76 + "px"; box.appendChild(h); });
  app.appendChild(box);
}
/* A stack of cards you can swipe left or right. The front one goes to the back, so it never ends. A tap or the arrow keys work too. */
function deckEl(cards) {
  var d = el("div", "deck"), busy = false, x0 = null, y0 = 0, dx = 0, drag = false;
  d.tabIndex = 0; d.setAttribute("role", "group"); d.setAttribute("aria-roledescription", "card stack"); d.setAttribute("aria-label", "Flash card and your progress. Swipe for the next card.");
  cards.forEach(function (c) { d.appendChild(c); });
  function place() { cards.forEach(function (c, i) { c.classList.remove("p0", "p1", "p2"); c.classList.add("p" + i); c.setAttribute("aria-hidden", i ? "true" : "false"); }); }
  function next(dir) {
    if (busy) return; busy = true; var c = cards[0];
    c.style.transition = ""; c.style.transform = "translateX(" + dir * 118 + "%) rotate(" + dir * 7 + "deg)";
    setTimeout(function () { cards.push(cards.shift()); c.style.transform = ""; place(); busy = false; }, fxOn() ? 230 : 0);
  }
  function tap() { if (cards[0].go) cards[0].go(); else next(-1); }
  d.addEventListener("pointerdown", function (e) { if (busy) return; x0 = e.clientX; y0 = e.clientY; dx = 0; drag = false; });
  d.addEventListener("pointermove", function (e) {
    if (x0 === null) return; dx = e.clientX - x0;
    if (!drag) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - y0)) return; drag = true; try { d.setPointerCapture(e.pointerId); } catch (x) {} }
    cards[0].style.transition = "none"; cards[0].style.transform = "translateX(" + dx + "px) rotate(" + dx * .03 + "deg)";
  });
  function end(e) {
    if (x0 === null) return; x0 = null; cards[0].style.transition = "";
    if (drag && Math.abs(dx) > 55 && e.type === "pointerup") next(dx < 0 ? -1 : 1);
    else cards[0].style.transform = "";
  }
  /* Taps act on "click", not "pointerup": otherwise the same finger lift also presses a button on the next screen. */
  d.addEventListener("click", function () { if (!drag) tap(); });
  d.addEventListener("pointerup", end); d.addEventListener("pointercancel", end);
  d.addEventListener("keydown", function (e) { if (e.key === "Enter") tap(); else if (e.key === "ArrowRight") next(-1); else if (e.key === "ArrowLeft") next(1); });
  place(); return d;
}
/* The last seven days as a curve of thin lines. Today is solid black, with how much you did on top. */
function weekCurve(high) {
  var v = [], d = [], i, box = el("div", "week"), W = 350, H = high || 74, s = "", N = 78;
  for (i = 6; i >= 0; i--) { var day = addDays(today(), -i); v.push(S.log[day] || 0); d.push("SMTWTFS".charAt(new Date(day + "T12:00:00").getDay())); }
  var top = Math.max(3, Math.max.apply(null, v)), step = W / 7;
  function at(x) { var f = Math.max(0, Math.min(6, x / step - .5)), k = Math.min(5, Math.floor(f)), u = f - k; u = u * u * (3 - 2 * u); return 5 + (H - 5) * (v[k] + (v[k + 1] - v[k]) * u) / top; }
  for (i = 0; i < N; i++) { var x = (i + .5) * W / N; if (x < W - step + 2) s += '<line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + (34 + H) + '" y2="' + (34 + H - at(x)).toFixed(1) + '"/>'; }
  var h = at(W), y = 34 + H - h, cx = W - step / 2;
  s += '<rect x="' + (W - step + 6) + '" y="' + y + '" width="' + (step - 12) + '" height="' + h + '" rx="' + Math.min(6, h / 2) + '"/>';
  if (v[6]) s += '<rect x="' + (cx - 21) + '" y="' + (y - 32) + '" width="42" height="25" rx="12.500"/><text class="tip" x="' + cx + '" y="' + (y - 15) + '">+' + v[6] + '</text>';
  for (i = 0; i < 7; i++) s += '<text' + (i === 6 ? ' class="now"' : "") + ' x="' + (i + .5) * step + '" y="' + (34 + H + 20) + '">' + d[i] + '</text>';
  box.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + (H + 58) + '" role="img" aria-label="Your last seven days. Today: ' + v[6] + '">' + s + '</svg>'; return box;
}
function chapterScreen(C) { lessonList(C.title, C.levels, null, levelsScreen); }
function topicsScreen() {
  clear(); topbar("", home); tabs("home"); app.appendChild(el("h1", null, "Topics"));
  var g = el("div", "orbs");
  TOPICS.forEach(function (t) {
    var rows = t[1].filter(function (x) { return LVL[x[1]]; }), lv = rows.map(function (x) { return LVL[x[1]]; });
    var b = btn("", "orbbtn", function () { lessonList(t[0], lv, rows.map(function (x) { return x[0]; }), topicsScreen); });
    b.appendChild(orb(share(lv), trailIcon(t[0]), 76)); b.appendChild(el("strong", null, t[0])); g.appendChild(b);
  });
  app.appendChild(g);
}
