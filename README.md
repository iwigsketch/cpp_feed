# cpp_feed

A phone-friendly C++ learning game with a swipe feed of short videos. No build step.

- `index.html`: the game, and the text cards of the feed (`REELS`)
- `feed.css`: how the feed looks (topic colours are at the top)
- `trail.js`: the Levels trail and the bubbles that show progress
- `scene.js`: the picture on the home screen
- `glass.css`, `glass.js`: the liquid glass look, on top of the other styles. Remove their two lines from `index.html` to switch it off.
- `feed.js`: how the feed works
- `essentials.js`: the C++ basics levels and the topic checklist
- `videos.js`: the real videos and the player. Copy a line in `CLIPS` to add one.
- `long.js`: the page with longer videos
- `progress.js`: moves progress between Safari, the home-screen app and other phones
- `channels.json`: the YouTube channels. `shorts: true` puts their newest Shorts in the feed (a playlist id instead of `true` takes that whole playlist), `long: true` puts their longer videos on the Longer videos page. Topics: `cpp`, `gfx`, `ai`, `api`, `code`, `sec`, `math`, `sci`, `news`, `py`, `algo`, `web`, `game`. `"lang": "fr"` marks French channels
- `library.json`: the videos found so far. Written every morning by `tools/refill.py`, so do not edit it by hand

## Edit from any browser
1. Open this repo and press `.` (or change `github.com` to `github.dev` in the address).
2. Edit a file, then open Source Control on the left, write a message and choose Commit & Push.
3. The site updates about a minute later.

Changed a `.js` or `.css` file? In `index.html`, raise the number after `?v=` in all of those links. Otherwise phones can mix the new page with old saved files.
