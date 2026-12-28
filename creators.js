/* People to follow on Instagram, TikTok and YouTube. Their profile shows inside the app with each site's own embed.
   The ones below are there for everyone. Links you add yourself stay in your profile on your device. */
var CREATORS = [{ s: "Instagram", u: "hussain_builds" }];

/* Reads a profile link. Anything after the name, such as tracking codes, is dropped. */
function whoParse(text) {
  var hit = /https?:\/\/[^\s"'<>]+/.exec(text || ""), u, h, m; if (!hit) return null;
  try { u = new URL(hit[0]); } catch (e) { return null; }
  h = u.hostname.replace(/^(www|m)\./, "");
  if (h === "instagram.com" && (m = /^\/([A-Za-z0-9_.]{1,30})\/?(?:(?:reels|embed|tagged)\/?)?$/.exec(u.pathname)) && !/^(p|reel|reels|tv|explore|stories|accounts|direct|about|share)$/i.test(m[1])) return { s: "Instagram", u: m[1].toLowerCase() };
  if (h === "tiktok.com" && (m = /^\/@([\w.]{2,24})\/?$/.exec(u.pathname))) return { s: "TikTok", u: m[1] };
  if (h === "youtube.com" && (m = /^\/(@[\w.-]{3,30}|channel\/UC[\w-]{22})(?:\/(?:shorts|videos|featured|playlists|streams)?)?$/.exec(u.pathname))) return { s: "YouTube", u: m[1] };
  return null;
}
function whoKey(w) { return w.s + " " + w.u.toLowerCase(); }
function whoOk(w) { return !!w && typeof w.u === "string" && ((w.s === "Instagram" && /^[\w.]{1,30}$/.test(w.u)) || (w.s === "TikTok" && /^[\w.]{2,24}$/.test(w.u)) || (w.s === "YouTube" && /^(@[\w.-]{3,30}|channel\/UC[\w-]{22})$/.test(w.u))); }
function whoUrl(w) { return w.s === "Instagram" ? "https://www.instagram.com/" + w.u + "/" : w.s === "TikTok" ? "https://www.tiktok.com/@" + w.u : "https://www.youtube.com/" + w.u; }
function whoName(w) { return w.s === "YouTube" ? (w.u.charAt(0) === "@" ? w.u : "YouTube channel") : "@" + w.u; }
/* What to show inside the app. A YouTube name only works if the daily refill already knows its number. */
function whoFrame(w) {
  if (w.s === "Instagram") return "https://www.instagram.com/" + w.u + "/embed/";
  if (w.s === "TikTok") return "https://www.tiktok.com/embed/@" + w.u;
  var id = /UC[\w-]{22}$/.test(w.u) ? w.u.slice(-24) : Object.keys(LIBIDS).filter(function (k) { return "@" + k.toLowerCase() === w.u.toLowerCase(); }).map(function (k) { return LIBIDS[k]; })[0];
  return id ? "https://www.youtube-nocookie.com/embed/videoseries?list=UU" + id.slice(2) + "&rel=0&playsinline=1" : null;
}
function following() {
  var hide = S.hide || {}, have = {};
  return (S.follow || []).filter(whoOk).concat(CREATORS).filter(function (w) { var k = whoKey(w); if (have[k] || hide[k]) return false; have[k] = 1; return true; });
}
function follow(w) {
  if (!S.follow) S.follow = []; if (S.hide) delete S.hide[whoKey(w)];
  if (!S.follow.some(function (x) { return whoKey(x) === whoKey(w); })) S.follow.unshift({ s: w.s, u: w.u }); save();
}
function unfollow(w) { var k = whoKey(w); S.follow = (S.follow || []).filter(function (x) { return whoKey(x) !== k; }); if (!S.hide) S.hide = {}; S.hide[k] = 1; save(); }

function videoSeg(on) {
  var seg = el("div", "seg");
  [["Long videos", longScreen], ["Creators", creatorsScreen]].forEach(function (x) { var b = btn(x[0], "", x[1]); b.setAttribute("aria-pressed", x[0] === on ? "true" : "false"); seg.appendChild(b); });
  return seg;
}
function whoFace(w, size) { var f = el("span", "face"), b = el("b", null, w.u.replace(/^@|^channel\/UC/, "").charAt(0).toUpperCase()); f.appendChild(orb(0, null, size)); b.style.fontSize = size * .42 + "px"; f.appendChild(b); return f; }
function creatorsScreen() {
  clear(); topbar("", home); tabs("long");
  app.appendChild(el("h1", null, "Videos")); app.appendChild(videoSeg("Creators"));
  var c = el("div", "card"), row = el("div", "addrow"), inp = document.createElement("input"), msg = el("p", "small");
  following().forEach(function (w) {
    var b = btn("", "irow", function () { creatorScreen(w); }), x = el("span", "ltxt"); b.appendChild(whoFace(w, 48));
    x.appendChild(el("strong", null, whoName(w))); x.appendChild(el("small", null, w.s)); b.appendChild(x); c.appendChild(b);
  });
  inp.className = "clipin"; inp.id = "wholink"; inp.placeholder = "Paste a profile link"; inp.setAttribute("aria-label", "Profile link"); inp.autocomplete = "off"; inp.spellcheck = false; inp.inputMode = "url";
  msg.setAttribute("aria-live", "polite");
  function add() { var w = whoParse(inp.value); if (!w) { msg.textContent = "Paste the link of an Instagram, TikTok or YouTube profile."; inp.focus(); return; } follow(w); creatorsScreen(); }
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter") add(); });
  var go = btn("", "back addgo", add); go.setAttribute("aria-label", "Add"); go.appendChild(icon("plus")); row.appendChild(inp); row.appendChild(go); c.appendChild(row); c.appendChild(msg);
  app.appendChild(c);
}
function creatorScreen(w) {
  clear(); topbar("", creatorsScreen); app.appendChild(el("h1", null, whoName(w)));
  var src = CAN_EMBED ? whoFrame(w) : null;
  if (src) {
    var f = document.createElement("iframe"); f.className = "whoframe" + (w.s === "YouTube" ? " wide" : ""); f.src = src; f.title = whoName(w) + " on " + w.s; f.loading = "lazy";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.referrerPolicy = "strict-origin-when-cross-origin"; app.appendChild(f);
  }
  var a = document.createElement("a"); a.className = "btn"; a.href = whoUrl(w); a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "Open " + w.s; app.appendChild(a);
  app.appendChild(btn("Remove", "btn ghost", function () { unfollow(w); creatorsScreen(); }));
}
/* Instagram tells the page how tall its card is */
window.addEventListener("message", function (e) {
  if (e.origin !== "https://www.instagram.com") return; var f = document.querySelector(".whoframe"), d = e.data; if (!f || e.source !== f.contentWindow) return;
  try { if (typeof d === "string") d = JSON.parse(d); } catch (x) { return; }
  var h = d && d.type === "MEASURE" && d.details && +d.details.height; if (h > 200 && h < 1600) f.style.height = Math.ceil(h) + "px";
});
