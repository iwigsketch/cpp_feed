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
  { id: "y10", c: "sec", h: "Cybersecurity explained in 60 seconds", u: "https://www.youtube.com/shorts/Zg2MtSoqMXE", n: "1 min" }
];
CLIPS.forEach(function (x) { x.clip = true; REELS.push(x); });
REEL_CATS.splice(1, 0, ["clip", "Videos"]);
REEL_NAME.mine = "My videos";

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
    return { site: "YouTube", tall: tall, open: "https://www.youtube.com/" + (tall ? "shorts/" : "watch?v=") + id, thumb: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg", play: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&playsinline=1" };
  }
  if (/(^|\.)tiktok\.com$/.test(h)) {
    m = /\/(?:video|player\/v1)\/(\d{8,})/.exec(u.pathname);
    return { site: "TikTok", tall: true, open: "https://" + u.hostname + u.pathname, play: m ? "https://www.tiktok.com/player/v1/" + m[1] + "?autoplay=1&rel=0&description=1" : null };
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
function clipBody(c, r) {
  var v = clipParse(r.u); if (!v) return;
  c.className += " rclip";
  var box = el("div", "clip" + (v.tall ? " tall" : ""));
  function poster() {
    box.innerHTML = "";
    var canPlay = CAN_EMBED && v.play, p;
    if (canPlay) { p = btn("", "clipgo", play); }
    else { p = document.createElement("a"); p.className = "clipgo"; p.href = v.open; p.target = "_blank"; p.rel = "noopener noreferrer"; }
    if (CAN_EMBED && v.thumb) { var im = document.createElement("img"); im.src = v.thumb; im.alt = ""; im.loading = "lazy"; im.onerror = function () { im.remove(); }; p.appendChild(im); }
    p.appendChild(el("span", "clipbtn", canPlay ? "▶ Play" : "▶ Watch on " + v.site + " ↗"));
    box.appendChild(p);
  }
  function play() {
    var f = document.createElement("iframe"); f.title = r.h; f.src = v.play;
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    box.innerHTML = ""; box.appendChild(f);
  }
  c._stop = function () { if (box.querySelector("iframe")) poster(); };
  poster(); c.appendChild(box);
  var row = el("p", "small clipmeta"), a = document.createElement("a");
  a.href = v.open; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "Open in " + v.site + " ↗";
  row.appendChild(el("span", "muted", (r.n ? r.n + " · " : "") + v.site)); row.appendChild(a);
  if (r.mine) row.appendChild(btn("Remove", "link", function () {
    var R = reelInit(); R.mine = R.mine.filter(function (x) { return x.id !== r.id; }); delete R.saved[r.id]; save(); openReels("clip");
  }));
  c.appendChild(row);
}
/* The "add your own" card, last before the end card in the Videos tab. */
function clipAddCard() {
  var c = el("section", "rcard");
  c.appendChild(el("span", "rtag", "Add your own"));
  c.appendChild(el("h2", "rhook", "Found a good video?"));
  c.appendChild(el("p", "rbody", "In TikTok, Instagram or YouTube, tap Share, then Copy link. Paste it here and it joins your feed."));
  var link = document.createElement("input"), name = document.createElement("input"), msg = el("p", "small");
  link.type = "url"; link.id = "cliplink"; link.placeholder = "Paste the link"; link.setAttribute("aria-label", "Video link"); link.autocomplete = "off";
  name.type = "text"; name.id = "clipname"; name.maxLength = 80; name.placeholder = "What is it about? (optional)"; name.setAttribute("aria-label", "What the video is about");
  link.className = name.className = "clipin"; msg.setAttribute("aria-live", "polite");
  function add(v) {
    var R = reelInit(); myClips();
    R.mine.unshift({ id: "m" + Date.now(), u: v.open, t: name.value.trim() || "My " + v.site + " video" }); save(); openReels("clip");
  }
  c.appendChild(link); c.appendChild(name);
  c.appendChild(btn("Add to my feed", "btn", function () {
    var v = clipParse(link.value);
    if (!v) { msg.textContent = "That does not look like a YouTube, TikTok or Instagram video link."; link.focus(); return; }
    if (v.site !== "TikTok" || v.play) return add(v);
    /* Short TikTok share links hide the video number, so ask TikTok for the full one. */
    msg.textContent = "Looking up the video...";
    fetch("https://www.tiktok.com/oembed?url=" + encodeURIComponent(v.open)).then(function (r) { return r.json(); }).then(function (d) {
      var m = /(?:data-video-id="|\/player\/v1\/|\/video\/)(\d{8,})/.exec(d.html || ""); if (!m) throw 0;
      add({ site: "TikTok", open: "https://www.tiktok.com/@" + (d.author_unique_id || "user") + "/video/" + m[1] });
    }).catch(function () { add(v); });
  }));
  c.appendChild(msg);
  c.appendChild(el("p", "muted small", "Saved on this device only."));
  return c;
}
