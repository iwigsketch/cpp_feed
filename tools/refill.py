"""Collects new Shorts and longer videos from the channels in channels.json into library.json.

Uses YouTube's public channel feeds (no key, no account). Each feed lists the newest 15 or so
videos, and library.json keeps the older ones, so the library grows over time.
Also asks YouTube whether each video may play on other sites, and leaves out the ones that may not.
"""
import json, re, sys, time, urllib.error, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "library.json"
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
TOPICS = [  # first match wins, otherwise the channel's own topic
    ("cpp", r"c\+\+|\bcpp\b"),
    ("ai", r"\b(ai|ia|a\.i\.|intelligence artificielle|llms?|gpt|chatgpt|claude|gemini|openai|agents?|agentic|rag|neural|transformers?|machine learning|prompts?|mcp|embeddings?|cursor|codex)\b"),
    ("sec", r"\b(hack\w*|pirat\w*|arnaque\w*|sécurité|mots? de passe|chiffrement|réseaux?|security|secure|network\w*|cisco|ccna|deepfake\w*|hashing|phishing|passwords?|passkeys?|vpn|malware|encrypt\w*|firewall|cyber\w*|jwt|oauth|xss|csrf)\b"),
    ("api", r"\b(apis?|graphql|grpc|https?|webhooks?|websockets?)\b"),
]
SKIP = re.compile(r"\b(giveaway|merch|sponsor(ed)?|discount|black friday)\b", re.I)


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "cpp_feed refill (github.com/iwigsketch/cpp_feed)", "Accept-Language": "en"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read().decode("utf-8", "replace")


def channel_id(handle):
    page = get("https://www.youtube.com/@" + urllib.parse.quote(handle))
    m = re.search(r'"externalId":"(UC[\w-]{22})"', page) or re.search(r'youtube\.com/channel/(UC[\w-]{22})"', page)
    if not m:
        raise ValueError("no channel id on the page")
    return m.group(1)


LISTS = {"shorts": "UUSH", "long": "UULF"}  # + the channel id without "UC" = only its Shorts, or only its longer videos


def feed(playlist):
    for tries in (2, 1, 0):  # YouTube sometimes answers 404 or 500 for a moment
        try:
            root = ET.fromstring(get("https://www.youtube.com/feeds/videos.xml?playlist_id=" + playlist))
            break
        except urllib.error.HTTPError as e:
            if not tries:
                if e.code == 404:
                    raise ValueError("this channel has no such list right now")
                raise
            time.sleep(4)
    return [(e.findtext("yt:videoId", "", NS), e.findtext("a:title", "", NS), e.findtext("a:published", "", NS)[:10], e.findtext("a:author/a:name", "", NS)) for e in root.findall("a:entry", NS)]


def whole_list(playlist, name):
    """Every video of a playlist, up to 100. The feed only knows 15, so this reads the ids from the playlist page.
    Titles come from YouTube's own answer about each video. Videos that are not Shorts are left out."""
    page = get("https://www.youtube.com/playlist?list=" + playlist)
    found = list(dict.fromkeys(re.findall(r'(?:"videoId":"|"contentId":"|/shorts/)([\w-]{11})(?=["\\?&])', page)))
    print("  playlist page: %d videos" % len(found))
    if not found:
        print("  the playlist page gave no videos, using its feed instead")
        return feed(playlist)
    return [(v, None, "", name) for v in found]


def is_short(vid):
    """YouTube sends /shorts/ID on to /watch when the video is not a Short."""
    req = urllib.request.Request("https://www.youtube.com/shorts/" + vid, method="HEAD", headers={"User-Agent": "cpp_feed refill (github.com/iwigsketch/cpp_feed)"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return "/watch" not in r.geturl()
    except Exception:
        return True


def shorten(t, most=90):
    """Drop a trailing speaker or conference part, then cut at a whole word."""
    t = re.sub(r"\s+-\s+[^-]{2,60}\s+-\s+(CppCon|C\+\+Now|C\+\+ ?on ?Sea|Meeting C\+\+|ACCU)[^-]*$", "", t, flags=re.I)
    if len(t) <= most:
        return t
    return t[:most - 1].rsplit(" ", 1)[0].rstrip(" -|,:;(&") + "…"


def clean(title):
    t = re.sub(r"(^|\s)#[\w+]+", " ", title)
    t = re.sub(r"^C\+\+ Weekly - Ep\.? \d+ - ", "", t)
    t = re.sub(r"\s*\[[^\]]*\b(Lesson|Ep\.?|Episode) \d+\]\s*$", "", t)  # "Rule of Three [C++ Shorts Lesson 40]"
    full = re.sub(r"\s+", " ", t).strip(" -|") or re.sub(r"[#\s]+", " ", title).strip()
    return shorten(full)


def topic(title, default, lang="en"):
    if default not in ("code", "math", "api"):  # these channels stick to one subject
        return default
    if lang == "fr":  # "j'ai" is not about AI
        title = re.sub(r"\bai\b", "", title)
    return next((c for c, rx in TOPICS if re.search(rx, title, re.I)), default)


AUTHOR = {}  # who made each video, filled by playable()


def playable(vid):
    """True, False, or None when YouTube did not give a clear answer. Also returns the real title."""
    url = "https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote("https://www.youtube.com/watch?v=" + vid, safe="")
    try:
        about = json.loads(get(url))
        AUTHOR[vid] = about.get("author_name", "")
        return True, about.get("title", "")
    except urllib.error.HTTPError as e:
        return (False if e.code in (400, 401, 404) else None), "HTTP %d" % e.code
    except Exception as e:
        return None, type(e).__name__
    finally:
        time.sleep(0.15)


def main():
    old = json.loads(OUT.read_text("utf-8")) if OUT.exists() else {}
    channels, read = json.loads((ROOT / "channels.json").read_text("utf-8")), 0
    # Follow changes in channels.json: a removed channel takes its videos along, a new topic applies to old videos too
    home = {c["handle"].lstrip("@"): c for c in channels if "handle" in c}
    ids = {h: i for h, i in old.get("ids", {}).items() if h in home}
    lib = {}
    for kind, key in (("shorts", "videos"), ("long", "long")):
        lib[kind] = {v["v"]: dict(v, by=v["by"].replace(" With Jason Turner", ""), t=shorten(clean(v["t"]), 89), c=topic(v["t"], home[v["h"]].get("topic", "code"), home[v["h"]].get("lang", "en")), l=home[v["h"]].get("lang", "en")) for v in old.get(key, []) if home.get(v["h"], {}).get(kind)}
    for h, ch in home.items():
        for kind in LISTS:
            if not ch.get(kind):
                continue
            videos, new = lib[kind], 0
            try:
                ids[h] = ch.get("id") or ids.get(h) or channel_id(h)
                own = isinstance(ch[kind], str)  # a playlist id instead of true: take that whole playlist
                found = whole_list(ch[kind], ch.get("name", h)) if own else feed(LISTS[kind] + ids[h][2:])
            except Exception as e:
                print("skipped @%s %s: %s" % (h, kind, e))
                continue
            read += 1
            for vid, title, day, name in found:
                if not re.fullmatch(r"[\w-]{11}", vid) or vid in videos or SKIP.search(title or ""):
                    continue
                ok, real = playable(vid)
                if ok is False or (title is None and not ok):  # no title yet: try again tomorrow
                    print("  not playable elsewhere:", vid, title or real)
                    continue
                if title is None and AUTHOR.get(vid) != name:
                    print("  someone else's:", vid, real, "/", AUTHOR.get(vid))
                    continue
                title = title or real
                if own and kind == "shorts" and not is_short(vid):
                    print("  not a Short:", vid, title)
                    continue
                if own:
                    print("  added", vid, title)
                videos[vid] = {"v": vid, "t": clean(title), "c": topic(title, ch.get("topic", "code"), ch.get("lang", "en")), "by": (name or h).replace(" With Jason Turner", ""), "h": h, "d": day, "l": ch.get("lang", "en")}
                new += 1
            print("ok      @%s %s (%s): %d in feed, %d new, latest %s" % (h, kind, found[0][3] if found else "?", len(found), new, max([f[2] for f in found], default="none")))

    # Series: a playlist, kept in its own order. A feed holds 15 videos at most.
    series = []
    for c in (c for c in channels if "playlist" in c):
        s = next((dict(x) for x in old.get("series", []) if x["list"] == c["playlist"]), {"list": c["playlist"], "videos": []})
        s["name"], known = c["series"], {v["v"] for v in s["videos"]}
        try:
            found = feed(c["playlist"])
            read += 1
            s["videos"] = [{"v": v, "t": re.sub(r"\s*\|\s*Chapter \d+.*", "", clean(t)), "c": c.get("topic", "code"), "by": n, "d": d} for v, t, d, n in found if re.fullmatch(r"[\w-]{11}", v) and (v in known or playable(v)[0] is not False)]
            print("ok      series %s (%s): %d videos, from '%s' to '%s'" % (c["series"], found[0][3], len(s["videos"]), found[0][1], found[-1][1]))
        except Exception as e:
            print("skipped series %s: %s" % (c["series"], e))
        if s["videos"]:
            series.append(s)

    # The hand-picked videos in videos.js: do they still exist, and may they play here?
    picked = re.findall(r'id: "(y\d+)".*?h: "(.*?)", u: "https://www\.youtube\.com/(?:shorts/|watch\?v=)([\w-]{11})', (ROOT / "videos.js").read_text("utf-8"))
    blocked, unclear = [], 0
    for key, label, vid in picked:
        ok, title = playable(vid)
        if ok is False:
            blocked.append(key)
        if ok is None:
            unclear += 1
            if key in old.get("blocked", []):
                blocked.append(key)
        print("%-7s %s  %s  =>  %s" % ({True: "plays", False: "BLOCKED", None: "unclear"}[ok], key, label, title))
    if len(blocked) > len(picked) / 2:  # more likely YouTube refusing us than all of them being gone
        print("Too many blocked at once, so the old list stays")
        blocked = old.get("blocked", [])

    # Keep the file small enough for a phone: the newest 40 of each channel (whole playlists stay whole)
    for kind in lib:
        count, keep = {}, {}
        for v in sorted(lib[kind].values(), key=lambda v: (v["d"], v["v"]), reverse=True):
            count[v["h"]] = count.get(v["h"], 0) + 1
            if count[v["h"]] <= 40 or isinstance(home[v["h"]].get(kind), str):
                keep[v["v"]] = v
        lib[kind] = keep

    def rows(kind):
        return ",\n".join(json.dumps(v, ensure_ascii=False) for v in sorted(lib[kind].values(), key=lambda v: (v["d"], v["v"]), reverse=True))
    text = '{\n"ids": %s,\n"blocked": %s,\n"videos": [\n%s\n],\n"long": [\n%s\n],\n"series": %s\n}\n' % (json.dumps(ids), json.dumps(blocked), rows("shorts"), rows("long"), json.dumps(series, ensure_ascii=False))
    json.loads(text)
    OUT.write_text(text, "utf-8")
    print("Library: %d Shorts, %d longer videos. Hand-picked: %d play, %d blocked, %d unclear." % (len(lib["shorts"]), len(lib["long"]), len(picked) - len(blocked) - unclear, len(blocked), unclear))
    if channels and not read:
        sys.exit("No channel could be read")


if __name__ == "__main__":
    main()
