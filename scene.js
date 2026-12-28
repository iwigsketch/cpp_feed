/* The picture at the top of the home screen: a valley at sunset (at night in dark mode) and someone reading in a hammock.
   Drawn for this app. The colours are the --s… variables in glass.css. */
function sceneEl(p) {
  var sun = Math.round(158 - 56 * (p || 0)); /* the sun rises as you finish levels */
  function pine(x, y, h, f) { var w = h * .42; return '<path fill="' + f + '" d="M' + x + ' ' + (y - h) + 'l' + w * .55 + ' ' + h * .42 + 'h' + -w * .22 + 'l' + w * .42 + ' ' + h * .32 + 'h' + -w * .26 + 'l' + w * .4 + ' ' + h * .26 + 'h' + -w * 1.78 + 'l' + w * .4 + ' ' + -h * .26 + 'h' + -w * .26 + 'l' + w * .42 + ' ' + -h * .32 + 'h' + -w * .22 + 'z"/>'; }
  function cloud(x, y, k, o) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + k + ')" opacity="' + o + '" fill="var(--scloud)" d="M4 26c-6 0-6-9 2-10 1-9 13-12 18-5 5-14 27-13 30 1 8-4 17 1 16 8 9-1 11 6 4 6z"/>'; }
  var stars = "", i, sx = [28, 66, 104, 150, 178, 214, 246, 340, 372, 384, 128, 312, 52, 200], sy = [52, 96, 40, 78, 30, 104, 58, 40, 88, 30, 118, 74, 128, 62];
  for (i = 0; i < sx.length; i++) stars += '<circle cx="' + sx[i] + '" cy="' + sy[i] + '" r="' + (i % 3 ? .8 : 1.300) + '"/>';
  var d = document.createElement("div"); d.className = "scene"; d.setAttribute("aria-hidden", "true");
  d.innerHTML = '<svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMax slice"><defs>' +
    '<linearGradient id="ssky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset=".45" stop-color="var(--sky2)"/><stop offset=".78" stop-color="var(--sky3)"/></linearGradient>' +
    '<radialGradient id="shalo"><stop offset="0" stop-color="var(--ssun)" stop-opacity=".75"/><stop offset="1" stop-color="var(--ssun)" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="400" height="330" fill="url(#ssky)"/><g class="sstars" fill="var(--ssun)">' + stars + '</g>' +
    '<circle cx="262" cy="' + sun + '" r="96" fill="url(#shalo)"/><circle cx="262" cy="' + sun + '" r="33" fill="var(--ssun)"/>' +
    '<g class="sclouds">' + cloud(26, 92, 1, .9) + cloud(300, 78, .8, .8) + '</g>' +
    /* far and middle mountains */
    '<path fill="var(--s1)" d="M0 196l38-34 26 18 40-46 34 36 22-14 36 34 44-30 32 24 40-42 34 34 24-16 30 26v60H0z"/>' +
    '<path fill="var(--s1b)" d="M104 134l34 36 8-5 6 23-26-8-10 8zM312 142l34 34 6-4 4 14-28-6-10 6z"/>' +
    '<path fill="var(--s2)" d="M0 214c40-24 78-22 118-4s72 10 104-6 66-22 98-10 56 12 80 2v80H0z"/>' +
    /* river */
    '<path fill="var(--sriver)" d="M236 205c-10 6-30 8-24 16s54 8 50 20-66 14-74 32c-4 10 6 24 12 34h92c-22-12-46-24-34-38 14-16 44-20 36-34-8-12-52-10-56-18-2-5 8-8 14-12z"/>' +
    pine(300, 226, 30, "var(--s3)") + pine(318, 231, 38, "var(--s3)") + pine(338, 228, 28, "var(--s3)") + pine(28, 224, 26, "var(--s3)") + pine(180, 219, 18, "var(--s3)") + pine(192, 221, 23, "var(--s3)") +
    '<path fill="var(--s3)" d="M280 252c30-22 76-30 120-26v104H262c-14-28-10-60 18-78zM0 240c44-12 96-4 138 20 34 20 54 44 58 70H0z"/>' +
    /* cabin with a light on */
    '<path fill="var(--s4)" d="M334 238h40v-22l-20-15-20 15z"/><path fill="var(--sroof)" d="M329 219l25-20 25 20-3 3-22-17-22 17zM364 200h5v10l-5-4z"/><path fill="var(--slamp)" d="M341 222h9v9h-9zM358 222h9v16h-9z"/>' +
    /* two trees and the hammock */
    '<path fill="var(--sground)" d="M0 268c50-14 120-6 172 24 22 12 34 26 38 38H0z"/><g fill="var(--s4)"><path d="M33 274c4-34 3-60 0-84h9c-2 26-1 52 3 84zM142 284c2-30 1-52-3-76h8c0 24 2 46 6 78z"/>' +
    '<path d="M4 176c-4-20 14-32 28-28 8-18 34-14 38 2 16 0 22 18 12 28 2 14-16 20-26 14-10 8-26 6-30-2-10 2-20-4-22-14zM112 196c-2-16 10-26 22-23 7-13 27-10 30 3 13 1 17 15 9 23 0 11-14 16-22 11-9 6-20 4-23-3-8 1-15-4-16-11z"/></g>' +
    '<path fill="none" stroke="var(--shammock)" stroke-width="1.500" d="M39 226l20 13M144 232l-18 11"/>' +
    '<path fill="var(--sskin)" d="M61 233a6.500 6.500 0 1 1 12 3l-4 5-7-2z"/><path fill="var(--shair)" d="M60 235c-3-8 4-14 11-11-5 1-5 4-6 7-1 2-3 2-5 4z"/>' +
    '<path fill="var(--sshirt)" d="M66 238c8 0 18 6 26 9l-4 8H64z"/><path fill="var(--spants)" d="M88 247c8-2 12-12 17-12s6 9 18 9l-1 5c-10 0-13-2-16-6-4 5-8 12-16 13z"/>' +
    '<path fill="none" stroke="var(--sskin)" stroke-width="3" stroke-linecap="round" d="M74 243l10-1 4-7"/><path fill="var(--sbook)" d="M82 226l8 2 7-3 1 10-8 3-8-2z"/>' +
    '<path fill="var(--shammock)" d="M57 238c14 6 50 14 71 4-6 16-20 24-37 23-17 0-29-10-34-27z"/><path fill="none" stroke="var(--s4)" stroke-opacity=".28" stroke-width="2" d="M64 247c18 9 42 11 58 3M71 256c13 6 29 7 42 2"/>' +
    '<g class="sclouds" fill="none" stroke="var(--s4)" stroke-width="1.500" stroke-linecap="round" opacity=".7"><path d="M196 112q5-5 8 0q4-5 8 0M214 124q3-4 6 0q3-4 6 0"/></g></svg>';
  return d;
}
