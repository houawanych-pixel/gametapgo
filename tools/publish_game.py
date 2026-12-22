"""Publish an approved game submission (a GitHub issue made from .github/ISSUE_TEMPLATE/submit-game.yml).

    python3 tools/publish_game.py ISSUE_NUMBER ISSUE_BODY_FILE

Reads the form, downloads the cover (and the game zip if one was attached), puts the game in games/<id>/ and the cover
in img/<id>.webp, and adds the game to games.json. Prints the new game's id. Exits non-zero with a reason if anything
is wrong (the workflow posts the reason on the issue).
"""
import io, json, os, re, sys, urllib.request, zipfile
from PIL import Image

MAX_ZIP = 25 * 1024 * 1024
MAX_FILES = 3000
OK_EXT = {".html", ".htm", ".js", ".mjs", ".css", ".json", ".wasm", ".pck", ".data", ".png", ".jpg", ".jpeg", ".webp",
          ".gif", ".svg", ".ico", ".mp3", ".ogg", ".wav", ".m4a", ".mp4", ".webm", ".ttf", ".otf", ".woff", ".woff2",
          ".txt", ".xml", ".bin", ".glb", ".gltf", ".atlas", ".fnt", ".map", ".unityweb", ".br", ".gz", ".mem", ".symbols"}
AGES = {"Everyone": (0, "EVERYONE"), "10+": (10, "10+"), "13+": (13, "13+"), "17+ (mature)": (17, "17+ MATURE")}


def fail(msg):
    print(msg)
    sys.exit(1)


def sections(body):
    out, cur = {}, None
    for line in body.splitlines():
        m = re.match(r"^###\s+(.*)$", line)
        if m:
            cur = m.group(1).strip()
            out[cur] = []
        elif cur:
            out[cur].append(line)
    return {k: "\n".join(v).strip() for k, v in out.items()}


def links(text):
    urls = re.findall(r"\((https://[^)\s]+)\)", text) + re.findall(r'src="(https://[^"]+)"', text)
    urls += re.findall(r"(?<![(\"])(https://\S+)", text)
    seen = []
    for u in urls:
        u = u.rstrip(").,")
        if u not in seen: seen.append(u)
    return seen


def get(url, limit):
    req = urllib.request.Request(url, headers={"User-Agent": "gametapgo-publisher"})
    with urllib.request.urlopen(req, timeout=60) as r:
        data = r.read(limit + 1)
    if len(data) > limit: fail("The file at %s is bigger than %d MB." % (url, limit // 1048576))
    return data


def slug(t):
    s = re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")[:40]
    return s or "game"


def main():
    num, body_file = sys.argv[1], sys.argv[2]
    f = sections(open(body_file, encoding="utf-8").read())
    title = f.get("Game title", "").strip()
    tag = f.get("One line about it", "").strip()
    rating = f.get("Who is it for?", "").strip()
    maker = f.get("Made by", "").strip()
    if not title or not tag or rating not in AGES: fail("The form is missing the title, the one-liner or the rating.")
    games = json.load(open("games.json", encoding="utf-8"))
    gid = slug(title)
    if any(g["id"] == gid for g in games): gid = "%s-%s" % (gid, num)
    # the cover
    cov = [u for u in links(f.get("Cover picture", "")) if "user-attachments" in u or re.search(r"\.(png|jpe?g|webp)$", u, re.I)]
    if not cov: fail("No cover picture was attached.")
    im = Image.open(io.BytesIO(get(cov[0], 15 * 1048576))).convert("RGB")
    w, h = im.size
    tw, th = 540, 960   # cut to the phone shape from the middle, then size it
    if w / h > tw / th:
        nw = int(h * tw / th); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w * th / tw); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    im = im.resize((tw, th), Image.LANCZOS)
    os.makedirs("img", exist_ok=True)
    im.save("img/%s.webp" % gid, "WEBP", quality=82)
    # the game: a zip to host here, or a link
    game_links = links(f.get("The game", ""))
    zips = [u for u in game_links if u.lower().endswith(".zip") or "/files/" in u]
    entry = {"id": gid, "title": title[:60], "tag": tag[:140], "age": AGES[rating][0], "rating": AGES[rating][1],
             "img": "img/%s.webp" % gid, "by": maker[:40], "issue": int(num)}
    if zips:
        z = zipfile.ZipFile(io.BytesIO(get(zips[0], MAX_ZIP)))
        names = [n for n in z.namelist() if not n.endswith("/") and not n.startswith("__MACOSX/")]
        if len(names) > MAX_FILES: fail("The zip has too many files (%d)." % len(names))
        idx = [n for n in names if n.split("/")[-1].lower() == "index.html"]
        if not idx: fail("The zip has no index.html.")
        top = min(idx, key=lambda n: n.count("/"))
        root = top[: -len("index.html")]
        dest = os.path.join("games", gid)
        for n in names:
            if not n.startswith(root): continue
            rel = n[len(root):]
            if ".." in rel.split("/") or rel.startswith("/"): fail("The zip has a file outside its folder: %s" % n)
            ext = os.path.splitext(rel)[1].lower()
            if ext not in OK_EXT: fail("The zip has a file type we don't host: %s" % rel)
            out = os.path.join(dest, rel)
            os.makedirs(os.path.dirname(out), exist_ok=True)
            with open(out, "wb") as o: o.write(z.read(n))
        entry["url"] = "games/%s/" % gid
        entry["hosted"] = True
    else:
        web = [u for u in game_links if "user-attachments" not in u]
        if not web: fail("No game zip or game link was found.")
        entry["url"] = web[0]
    games.append(entry)
    json.dump(games, open("games.json", "w", encoding="utf-8"), indent=1)
    open("games.json", "a").write("\n")
    print(gid)


if __name__ == "__main__":
    main()
