"""Collects new Shorts from the channels in channels.json into library.json.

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
    ("ai", r"\b(ai|a\.i\.|llms?|gpt|chatgpt|claude|gemini|openai|agents?|agentic|rag|neural|transformers?|machine learning|prompts?|mcp|embeddings?|cursor|codex)\b"),
    ("sec", r"\b(hack\w*|security|secure|network\w*|cisco|ccna|deepfake\w*|hashing|phishing|passwords?|passkeys?|vpn|malware|encrypt\w*|firewall|cyber\w*|jwt|oauth|xss|csrf)\b"),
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


def shorts(cid):
    # UUSH + the id without "UC" is the channel's Shorts-only list
    for tries in (2, 1, 0):  # YouTube sometimes answers 404 or 500 for a moment
        try:
            root = ET.fromstring(get("https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH" + cid[2:]))
            break
        except urllib.error.HTTPError as e:
            if not tries:
                if e.code == 404:
                    raise ValueError("this channel has no Shorts list right now")
                raise
            time.sleep(4)
    for e in root.findall("a:entry", NS):
        yield e.findtext("yt:videoId", "", NS), e.findtext("a:title", "", NS), e.findtext("a:published", "", NS)[:10], e.findtext("a:author/a:name", "", NS)


def clean(title):
    t = re.sub(r"(^|\s)#[\w+]+", " ", title)
    return re.sub(r"\s+", " ", t).strip(" -|") [:90] or re.sub(r"[#\s]+", " ", title).strip()[:90]


def topic(title, default):
    return next((c for c, rx in TOPICS if re.search(rx, title, re.I)), default)


def playable(vid):
    """True, False, or None when YouTube did not give a clear answer. Also returns the real title."""
    url = "https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote("https://www.youtube.com/watch?v=" + vid, safe="")
    try:
        return True, json.loads(get(url)).get("title", "")
    except urllib.error.HTTPError as e:
        return (False if e.code in (400, 401, 404) else None), "HTTP %d" % e.code
    except Exception as e:
        return None, type(e).__name__
    finally:
        time.sleep(0.15)


def main():
    old = json.loads(OUT.read_text("utf-8")) if OUT.exists() else {"ids": {}, "blocked": [], "videos": []}
    ids, videos = old["ids"], {v["v"]: v for v in old["videos"]}
    channels, failed = json.loads((ROOT / "channels.json").read_text("utf-8")), 0
    # Follow changes in channels.json: a removed channel takes its videos along, a new topic applies to old videos too
    home = {c["handle"].lstrip("@"): c.get("topic", "code") for c in channels}
    videos = {k: dict(v, c=topic(v["t"], home[v["h"]])) for k, v in videos.items() if v.get("h") in home}
    for ch in channels:
        h, new = ch["handle"].lstrip("@"), 0
        try:
            ids[h] = ids.get(h) or channel_id(h)
            found = list(shorts(ids[h]))
        except Exception as e:
            failed += 1
            print("skipped @%s: %s" % (h, e))
            continue
        for vid, title, day, name in found:
            if not re.fullmatch(r"[\w-]{11}", vid) or vid in videos or SKIP.search(title):
                continue
            ok, _ = playable(vid)
            if ok is False:
                print("  not playable elsewhere:", vid, title)
                continue
            videos[vid] = {"v": vid, "t": clean(title), "c": topic(title, ch.get("topic", "code")), "by": name or h, "h": h, "d": day}
            new += 1
        print("ok      @%s (%s): %d in feed, %d new" % (h, found[0][3] if found else "?", len(found), new))
    keep = {c["handle"].lstrip("@") for c in channels}
    ids = {h: i for h, i in ids.items() if h in keep}

    # The hand-picked videos in videos.js: do they still exist, and may they play here?
    picked = re.findall(r'id: "(y\d+)".*?h: "(.*?)", u: "https://www\.youtube\.com/(?:shorts/|watch\?v=)([\w-]{11})', (ROOT / "videos.js").read_text("utf-8"))
    blocked, unclear = [], 0
    for key, label, vid in picked:
        ok, title = playable(vid)
        if ok is False:
            blocked.append(key)
        if ok is None:
            unclear += 1
            if key in old["blocked"]:
                blocked.append(key)
        print("%-7s %s  %s  =>  %s" % ({True: "plays", False: "BLOCKED", None: "unclear"}[ok], key, label, title))
    if len(blocked) > len(picked) / 2:  # more likely YouTube refusing us than all of them being gone
        print("Too many blocked at once, so the old list stays")
        blocked = old["blocked"]

    rows = sorted(videos.values(), key=lambda v: (v["d"], v["v"]), reverse=True)
    text = '{\n"ids": %s,\n"blocked": %s,\n"videos": [\n%s\n]\n}\n' % (json.dumps(ids), json.dumps(blocked), ",\n".join(json.dumps(v, ensure_ascii=False) for v in rows))
    json.loads(text)
    OUT.write_text(text, "utf-8")
    print("Library: %d videos. Hand-picked: %d play, %d blocked, %d unclear." % (len(rows), len(picked) - len(blocked) - unclear, len(blocked), unclear))
    if channels and failed == len(channels):
        sys.exit("No channel could be read")


if __name__ == "__main__":
    main()
