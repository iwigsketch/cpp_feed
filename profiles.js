/* Profiles: several people on one device, each with their own progress. No accounts: names and progress stay in this browser. */
function saveProfiles() { try { localStorage.setItem("cpp-profiles", JSON.stringify(PROFILES)); } catch (e) {} }
function profileShare(p) {
  var d = p.id === PROFILES.cur ? S : readStored(keyOf(p.id)), lv = (d && d.lv) || {}, all = allLevels();
  return all.filter(function (L) { return lv[L.id] && lv[L.id].done; }).length / all.length;
}
function profileName(p) { return p.name || "Me"; }
/* A bubble with the first letter, filled up as far as this person got. */
function faceEl(p, size) {
  var f = el("span", "face"), o = orb(profileShare(p), p.name ? null : IC.user, size), full = o.classList.contains("full");
  o.style.filter = "hue-rotate(" + [0, 200, 95, 290, 150, 45, 245, 120][p.c % 8] + "deg)"; f.appendChild(o);
  if (p.name && !full) { var b = el("b", null, Array.from(p.name)[0].toUpperCase()); b.style.fontSize = size * .42 + "px"; f.appendChild(b); }
  return f;
}
function switchProfile(id) {
  save(); readProfiles(); PROFILES.cur = id; saveProfiles(); loadState(id);
  introBack = null; reelsCat = "all"; longCat = "cpp"; setTheme(); document.body.className = fxOn() ? "fx" : ""; home();
}
function profilesScreen() {
  clear(); topbar("", home); tabs("home"); app.appendChild(el("h1", null, "Profiles"));
  var cur = PROFILES.cur; readProfiles(); if (PROFILES.list.some(function (p) { return p.id === cur; })) PROFILES.cur = cur;
  var ed = btn("", "back", function () { profileEdit(PROFILES.list.filter(function (p) { return p.id === PROFILES.cur; })[0]); }); ed.setAttribute("aria-label", "Edit this profile"); ed.appendChild(icon("pen")); app.firstChild.appendChild(ed);
  var g = el("div", "orbs faces");
  PROFILES.list.forEach(function (p) {
    var on = p.id === PROFILES.cur, b = btn("", "orbbtn" + (on ? " on" : ""), function () { if (on) home(); else switchProfile(p.id); });
    if (on) b.setAttribute("aria-current", "true"); b.appendChild(faceEl(p, 92)); b.appendChild(el("strong", null, profileName(p))); g.appendChild(b);
  });
  if (PROFILES.list.length < 8) { var a = btn("", "orbbtn", function () { profileEdit(null); }); a.appendChild(orb(0, IC.plus, 92)); a.appendChild(el("strong", null, "Add")); g.appendChild(a); }
  app.appendChild(g);
}
/* p is the profile to change, or null for a new one */
function profileEdit(p) {
  clear(); topbar("", profilesScreen); app.appendChild(el("h1", null, p ? "Edit profile" : "New profile"));
  var c = el("div", "card"), inp = document.createElement("input"); inp.className = "clipin"; inp.id = "profname"; inp.maxLength = 16; inp.placeholder = "Name"; inp.setAttribute("aria-label", "Name"); inp.autocomplete = "off"; inp.value = p ? p.name : "";
  function done() {
    var name = inp.value.trim(); if (!name) { inp.focus(); return; }
    var cur = PROFILES.cur, theme = S.theme; save(); readProfiles(); PROFILES.cur = cur;
    if (p) { PROFILES.list.forEach(function (x) { if (x.id === p.id) x.name = name; }); saveProfiles(); profilesScreen(); return; }
    var used = PROFILES.list.map(function (x) { return x.c; }), col = 0; while (used.indexOf(col) >= 0 && col < 7) col++;
    var id = "p" + Date.now().toString(36); PROFILES.list.push({ id: id, name: name, c: col }); saveProfiles(); switchProfile(id);
    if (theme) { S.theme = theme; save(); setTheme(); home(); }
  }
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter") done(); });
  c.appendChild(inp); c.appendChild(btn(p ? "Save" : "Add", "btn", done));
  if (p && PROFILES.list.length > 1) {
    var del = btn("Delete profile", "btn ghost", function () {
      if (!del.dataset.sure) { del.dataset.sure = "1"; del.textContent = "Tap again to delete " + profileName(p) + " and all progress"; return; }
      readProfiles(); PROFILES.list = PROFILES.list.filter(function (x) { return x.id !== p.id; }); var next = PROFILES.list[0].id; PROFILES.cur = next; saveProfiles(); loadState(next);
      try { localStorage.removeItem(keyOf(p.id)); } catch (e) {}
      setTheme(); document.body.className = fxOn() ? "fx" : ""; profilesScreen();
    });
    c.appendChild(del);
  }
  app.appendChild(c); if (!p) inp.focus();
}
