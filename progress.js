/* Moving progress between places: Safari, the home-screen app, the Claude version, another phone.
   Each of them keeps its own storage, so progress travels as a code, or inside the page address. */
var STANDALONE = navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}

function b64(bytes) { var s = ""; for (var i = 0; i < bytes.length; i += 8192) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
function unb64(t) { var s = atob(t.replace(/-/g, "+").replace(/_/g, "/")), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
async function squeeze(bytes, how) { var s = new Blob([bytes]).stream().pipeThrough(how === "in" ? new CompressionStream("gzip") : new DecompressionStream("gzip")); return new Uint8Array(await new Response(s).arrayBuffer()); }
async function progressCode() {
  var raw = new TextEncoder().encode(JSON.stringify(S));
  if (window.CompressionStream) { try { return "z." + b64(await squeeze(raw, "in")); } catch (e) {} }
  return "p." + b64(raw);
}
async function progressRead(text) {
  var m = /(?:^|[#=\s])([zp])\.([\w-]{8,})/.exec(String(text || "").trim()); if (!m) return null;
  try {
    var b = unb64(m[2]); if (m[1] === "z") b = await squeeze(b, "out");
    var d = JSON.parse(new TextDecoder().decode(b));
    return d && typeof d === "object" && !Array.isArray(d) && typeof d.xp === "number" ? d : null;
  } catch (e) { return null; }
}
/* Joins two sets of progress and keeps the best of both, so nothing is ever lost. */
function progressMerge(d) {
  function obj(x) { return x && typeof x === "object" && !Array.isArray(x) ? x : {}; }
  function num(x) { return typeof x === "number" && isFinite(x) ? x : 0; }
  S.xp = Math.max(num(S.xp), num(d.xp)); S.seen = true;
  var lv = obj(d.lv); Object.keys(lv).forEach(function (k) { if (!LVL[k]) return; var a = S.lv[k] || {}, b = obj(lv[k]); S.lv[k] = { done: !!(a.done || b.done), stars: Math.min(3, Math.max(num(a.stars), num(b.stars))) }; });
  var q = obj(d.q); Object.keys(q).forEach(function (k) { var b = obj(q[k]), a = S.q[k]; if (ALLQ[k] && /^\d{4}-\d\d-\d\d$/.test(b.d) && (!a || num(b.b) > num(a.b))) S.q[k] = { b: Math.min(6, num(b.b)), d: b.d }; });
  (Array.isArray(d.days) ? d.days : []).forEach(function (x) { if (/^\d{4}-\d\d-\d\d$/.test(x) && S.days.indexOf(x) < 0) S.days.push(x); });
  ["log", "feedN"].forEach(function (n) { var b = obj(d[n]); Object.keys(b).forEach(function (k) { S[n][k] = Math.max(num(S[n][k]), num(b[k])); }); });
  if (d.course) { if (!S.course) S.course = {}; Object.keys(obj(d.course)).forEach(function (k) { if (d.course[k]) S.course[k] = true; }); }
  if (Array.isArray(d.notes)) { S.notes = S.notes || []; d.notes.forEach(function (x) { if (x && typeof x.t === "string" && !S.notes.some(function (y) { return y.t === x.t; })) S.notes.push({ d: String(x.d).slice(0, 10), t: x.t.slice(0, 300) }); }); }
  (Array.isArray(d.follow) ? d.follow : []).slice().reverse().forEach(function (w) { if (whoOk(w) && !(S.hide && S.hide[whoKey(w)])) follow(w); });
  var R = reelInit(), r = obj(d.reel);
  ["saved", "done"].forEach(function (n) { Object.keys(obj(r[n])).forEach(function (k) { R[n][k] = 1; }); });
  Object.keys(obj(r.seen)).forEach(function (k) { R.seen[k] = Math.max(num(R.seen[k]), num(r.seen[k])); });
  var lo = obj(r.long); if (Object.keys(lo).length && !R.long) R.long = {};
  Object.keys(lo).forEach(function (k) { if (!/^[\w-]{11}$/.test(k)) return; var b = obj(lo[k]), a = R.long[k] || (R.long[k] = {}); a.t = Math.max(num(a.t), num(b.t)); a.d = num(b.d) || num(a.d); if (b.done) a.done = 1; if (b.save) a.save = 1; });
  if (Array.isArray(r.mine)) { R.mine = R.mine || []; r.mine.forEach(function (x) { if (x && typeof x.u === "string" && clipParse(x.u) && !R.mine.some(function (y) { return y.u === x.u; })) R.mine.push({ id: String(x.id), u: x.u, t: String(x.t).slice(0, 80) }); }); }
  save();
}
function progressScreen() {
  clear(); topbar("", moreScreen);
  app.appendChild(el("h1", null, "Move my progress"));
  if (CAN_EMBED && !STANDALONE) {
    var a = el("div", "card"), am = el("p", "small");
    a.appendChild(el("h2", null, "Put the app on your home screen"));
    a.appendChild(el("p", null, "1. Delete the old icon."));
    a.appendChild(el("p", null, "2. Tap Pack."));
    a.appendChild(btn("Pack", "btn", async function () { history.replaceState(null, "", location.pathname + "#p=" + await progressCode()); am.textContent = "Packed. Now do step 3 without leaving this page."; }));
    a.appendChild(el("p", null, "3. In Safari: Share, then Add to Home Screen."));
    am.setAttribute("aria-live", "polite"); a.appendChild(am); app.appendChild(a);
  }
  var c = el("div", "card"), cm = el("p", "small"), out = el("textarea"); out.readOnly = true; out.hidden = true; out.id = "progout"; out.setAttribute("aria-label", "Your progress code");
  c.appendChild(el("h2", null, "Copy progress from here"));
  c.appendChild(btn("Copy my progress", "btn", async function () {
    var code = await progressCode();
    try { await navigator.clipboard.writeText(code); cm.textContent = "Copied. Open the other place and paste it there."; }
    catch (e) { out.hidden = false; out.value = code; out.select(); cm.textContent = "Select all of this text and copy it."; }
  }));
  cm.setAttribute("aria-live", "polite"); c.appendChild(cm); c.appendChild(out); app.appendChild(c);
  var p = el("div", "card"), pm = el("p", "small"), inp = el("textarea"); inp.id = "progin"; inp.placeholder = "Paste the code here"; inp.setAttribute("aria-label", "Progress code");
  p.appendChild(el("h2", null, "Bring progress here")); p.appendChild(inp);
  p.appendChild(btn("Add this progress", "btn", async function () {
    var d = await progressRead(inp.value);
    if (!d) { pm.textContent = "That is not a complete progress code. Copy it again and paste all of it."; return; }
    progressMerge(d); inp.value = ""; pm.textContent = "Done. You have " + S.xp + " points and " + allLevels().filter(isDone).length + " levels finished here.";
  }));
  pm.setAttribute("aria-live", "polite"); p.appendChild(pm);
  app.appendChild(p);
}
/* A new icon opens with the packed progress in its address. It only ever adds, so an old address does no harm. */
(async function () {
  if (location.hash.indexOf("#p=") === 0) {
    /* The icon keeps this address for ever, so add it once only. Otherwise it would also land in the next person's profile. */
    var code = location.hash.slice(3), mark = code.length + "." + code.slice(-24), old = null; try { old = localStorage.getItem("cpp-packed"); } catch (e) {}
    var d = old === mark ? null : await progressRead(code);
    if (d) { progressMerge(d); try { localStorage.setItem("cpp-packed", mark); } catch (e) {} }
    if (STANDALONE) history.replaceState(null, "", location.pathname);
  }
  if (!document.getElementById("reels")) home();
})();
