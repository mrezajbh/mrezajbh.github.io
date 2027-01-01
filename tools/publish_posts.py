#!/usr/bin/env python3
"""Publish the daily posts of mrezajbh.dk.

Reads posts/posts.json and publishes every post whose date has arrived in the
site's time zone. A post's date is start + day - 1, unless the post sets "date".
Nothing is published while "start" is null.

Writes, in the repository root:
  post-<slug>.html  one static page per published post
  posts.html        the post list (<!--posts:list--> markers) and its structured data (<!--posts:ld-->)
  index.html        the "Latest posts" section on the home page (<!--posts:home-->)
  project-<id>.html, design-<id>.html
                    the list of posts about that project or design (<!--posts:rel-->)
  feed.xml          Atom feed of the published posts
  sitemap.xml       post pages added; a file that changed in this run gets today's date

The output depends only on posts.json, the date and the existing pages, so a run
with nothing new changes no file. Every fact in a post comes from posts.json,
which lists the sources of each post. The picture of a post is the picture of
the project or design it is about (posts/pictures.json).

Usage: python3 tools/publish_posts.py [--today YYYY-MM-DD] [--new-urls FILE]
"""
import argparse, datetime as dt, fnmatch, html, json, os, re, sys
from zoneinfo import ZoneInfo

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://mrezajbh.dk/"
NAME = "Mohammadreza Jahanbakhsh"
PERSON = SITE + "#person"
OG_IMG = SITE + "assets/img/photo.jpg"
TYPES = {"article": "Journal article", "preprint": "Preprint", "code": "Code", "design": "CAD design", "project": "Project"}
THEMES = {"plasma": ("Plasma", "var(--t-plasma)"), "h2": ("Hydrogen", "var(--t-h2)"), "co2": ("CO2", "var(--t-co2)"),
          "proc": ("Process and TEA", "var(--t-proc)"), "energy": ("Energy systems", "var(--t-energy)"), "other": ("Other", "var(--t-other)")}
MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
SKIP = {"project.html", "design.html", "404.html"}          # same rule as the prerender step
ORDER = ["index.html", "about.html", "research.html", "projects.html", "publications.html", "literature.html", "posts.html", "designs.html", "cv.html", "contact.html"]
EMPTY_FEED_DATE = "2026-12-19"                               # the day the Posts section was added

esc = lambda s: html.escape(str(s), quote=True)
fmt = lambda d: f"{d.day} {MON[d.month - 1]} {d.year}"


def fail(msg):
    sys.exit("publish_posts: " + msg)


def read(name):
    with open(os.path.join(ROOT, name), encoding="utf-8") as f:
        return f.read()


def write(name, text):
    """Write a file only when its content changes. Returns True when it changed."""
    path = os.path.join(ROOT, name)
    if os.path.exists(path) and read(name) == text:
        return False
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    return True


def between(text, key, new, name):
    a, b = f"<!--posts:{key}-->", f"<!--/posts:{key}-->"
    if text.count(a) != 1 or text.count(b) != 1:
        fail(f"{name} needs exactly one {a} ... {b} pair")
    i, j = text.index(a) + len(a), text.index(b)
    return text[:i] + new + text[j:]


def href(u):
    """Links may be https URLs or pages of this site (file.html, optional #anchor)."""
    if re.fullmatch(r"https://[^\s\"'<>]+", u) or re.fullmatch(r"[a-z0-9-]+\.html(#[A-Za-z0-9_-]+)?", u):
        return esc(u)
    fail("unsupported link: " + u)


def load():
    data = json.loads(read("posts/posts.json"))
    start = data.get("start")
    start = dt.date.fromisoformat(start) if start else None
    seen = set()
    for p in data["posts"]:
        for k in ("day", "slug", "type", "theme", "title", "lead", "sources"):
            if not p.get(k):
                fail(f"post {p.get('slug') or p.get('day')} has no {k}")
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", p["slug"]) or p["slug"] in seen:
            fail("bad or duplicate slug " + p["slug"])
        seen.add(p["slug"])
        if p["type"] not in TYPES or p["theme"] not in THEMES:
            fail("unknown type or theme in " + p["slug"])
        for _, u in p["sources"] + p.get("related", []):
            href(u)
        if p.get("date"):
            p["_date"] = dt.date.fromisoformat(p["date"])
        elif start:
            p["_date"] = start + dt.timedelta(days=int(p["day"]) - 1)
        else:
            p["_date"] = None
    return data["posts"]


# ---------- shared page pieces ----------
# Icons: only formats that Google Search lists for favicons (ICO and PNG; its list has no SVG), each square
# and with a size above 48 px: favicon.ico (16 to 256 px), favicon-192.png and apple-touch-icon.png (180 px).
# Source: developers.google.com/search/docs/appearance/favicon-in-search (read 2026-12-20). Keep these URLs.
def head(title, desc, canon, extra="", og_type="website", img=None, alt=None):
    """img: the page's own preview image (1200 x 630). Without one the portrait is shown in a small card."""
    if img:
        og = (f'<meta property="og:image" content="{img}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
              + (f'<meta property="og:image:alt" content="{esc(alt)}">\n' if alt else "") + '<meta name="twitter:card" content="summary_large_image">')
    else:
        og = f'<meta property="og:image" content="{OG_IMG}">\n<meta name="twitter:card" content="summary">'
    return f'''<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#f3f4f6" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0f1114" media="(prefers-color-scheme: dark)">
<script>(function(d){{d.classList.replace("no-js","js");try{{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")d.dataset.theme=t}}catch(e){{}}}})(document.documentElement)</script>
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{canon}">
<meta property="og:url" content="{canon}">
{versions(canon[len(SITE):] or "index.html")}<meta property="og:site_name" content="{NAME}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:type" content="{og_type}">
{og}
<link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48 64x64 128x128 256x256">
<link rel="icon" href="assets/img/favicon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="alternate" type="application/atom+xml" title="Posts by {NAME}" href="feed.xml">
<link rel="preload" href="assets/fonts/archivo-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css">
<link rel="stylesheet" href="assets/css/portfolio.css">
{extra}</head>
'''


LANGS = ("da", "ar")                                         # the folders with the Danish and the Arabic pages (tools/i18n)
READY = None


def versions(name):
    """The links in the head of a page to its versions in other languages. tools/i18n/languages.json says which pages exist in which language."""
    global READY
    if READY is None:
        READY = json.loads(read("tools/i18n/languages.json")) if os.path.exists(os.path.join(ROOT, "tools", "i18n", "languages.json")) else {}
    have = [x for x in LANGS if any(fnmatch.fnmatchcase(name, p) for p in READY.get(x, []))]
    end = "" if name == "index.html" else name
    rows = [("en", SITE + end)] + [(x, f"{SITE}{x}/{end}") for x in have] + [("x-default", SITE + end)]
    return "".join(f'<link rel="alternate" hreflang="{x}" href="{u}">\n' for x, u in rows) if have else ""


def switch_to(markup, name):
    """A header taken from posts.html: its links to other languages lead to the versions of this page, and its menu marks Posts
    as the place where this page belongs, not as the page itself (the same mark as assets/js/navigation.js sets)."""
    markup = markup.replace('<a href="posts.html" aria-current="page">', '<a href="posts.html" aria-current="location">')
    return re.sub(r'(<a href="(?:\.\./)?(?:(?:da|ar)/)?)[\w-]+\.html(" hreflang=")', lambda m: m[1] + name + m[2], markup)


def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False, indent=1).replace("</", "<\\/") + "</script>\n"


def picture(p):
    """(small, large, caption, link, key in assets/js/pics.js) of a post's picture: its CAD picture, or the picture of the project it is about."""
    global PICTURES
    if PICTURES is None:
        PICTURES = json.loads(read("posts/pictures.json")) if os.path.exists(os.path.join(ROOT, "posts", "pictures.json")) else {}
    m = re.fullmatch(r"assets/img/cad/thumbs/([a-z0-9-]+)\.webp", p.get("image") or "")
    if m:
        big = f"assets/img/cad/shot/{m.group(1)}.webp"
        return p["image"], big if os.path.exists(os.path.join(ROOT, big)) else p["image"], p["image_alt"], p["image_link"], "cad-" + m.group(1)
    pid = PICTURES.get(p["slug"])
    own = isinstance(pid, str)                               # a plain id: the post is about that project; {"picture": id}: only the picture is used
    pid = pid if own or pid is None else pid["picture"]
    if pid and os.path.exists(os.path.join(ROOT, "assets", "img", "pj", pid + ".webp")):
        return f"assets/img/pj/s/{pid}.webp", f"assets/img/pj/{pid}.webp", "Illustration", f"project-{pid}.html" if own else None, pid
    return None


PICTURES = None
LAZY, HIGH = ' loading="lazy"', ' fetchpriority="high"'
WIDTHS = (600, 900, 1200, 2000)                              # the AVIF files of a picture: a/<id>-<width>.avif beside its WebP files


def photo(pic, sizes=None, alt="", load=LAZY):
    """The <picture> of a post: AVIF in the width that the screen needs, WebP for older browsers. Without sizes: the small one (thumbnails)."""
    small, big = pic[0], pic[1]
    folder, name = re.match(r"(assets/img/(?:pj|cad))/(?:s|thumbs)/(.+)\.webp$", small).groups()
    a = f"{folder}/a/{name}-"
    z = f' sizes="{sizes}"' if sizes else ""
    files = ", ".join(f"{a}{w}.avif {w}w" for w in WIDTHS) if sizes else f"{a}600.avif"
    source = f'<source type="image/avif" srcset="{files}"{z}>' if os.path.exists(os.path.join(ROOT, a + "600.avif")) else ""
    many = f' srcset="{small} {width(small)}w, {big} {width(big)}w"{z}' if sizes else ""
    size = 'width="1200" height="900"' if sizes else 'width="600" height="450"'
    return f'<picture>{source}<img src="{big if sizes else small}"{many} alt="{alt}" {size}{load} decoding="async"></picture>'


def close_up(p):
    """The second picture of a post, below its text: the scene of the project from close by (assets/img/pj/n), or the close-up of the CAD design
    that posts/pictures.json names ("detail"), with its caption from the design page (assets/js/designs.js)."""
    pic = picture(p)
    if not pic:
        return ""
    if pic[4].startswith("cad-"):
        design, view = pic[4][4:], PICTURES.get(p["slug"], {}).get("detail")
        m = view and re.search(r'^  id: "' + re.escape(design) + r'".*?\["' + re.escape(view) + r'", ("(?:[^"\\]|\\.)*")\]', read("assets/js/designs.js"), re.S | re.M)
        k = re.search(r'"' + re.escape(pic[4]) + r'":\["#\w+","(#\w+)"', read("assets/js/pics.js"))
        base, widths, high, sizes, label, note = f"assets/img/cad/c/{design}-{view}", WIDTHS, 900, "(max-width:760px) 92vw, 700px", "Rendering of my CAD model", m and json.loads(m[1])
    else:
        m = k = re.search(r'\bNEAR=\{[^}]*"' + re.escape(pic[4]) + r'":"(#\w+)"', read("assets/js/pics.js"))
        base, widths, high, sizes, label, note = f"assets/img/pj/n/{pic[4]}", (700, 1200, 1800, 2560), 600, "(max-width:700px) 150vw, 760px", "Illustration, close-up", None
    if not m or not os.path.exists(os.path.join(ROOT, base + ".webp")):
        return ""
    text = esc(f"{label}: {note or p['title']}")
    files = ", ".join(f"{base}-{w}.avif {w}w" for w in widths)
    return (f'<figure class="near{" cad" if note else ""} rv" style="--k:{k[1] if k else "#c9ced4"}"><a href="{base}.webp" data-full="{base}-{widths[-1]}.avif" data-cap="{text}"><picture>'
            f'<source type="image/avif" srcset="{files}" sizes="{sizes}"><img src="{base}.webp" alt="{text}" width="1200" height="{high}" loading="lazy" decoding="async"></picture>'
            f'<span class="what">{label}<span class="vh">: show the whole picture</span>{LARGER}</span></a>'
            + (f"<figcaption>{esc(note)}</figcaption>" if note else "") + "</figure>\n")


LARGER = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.6 2.5h3.9v3.9M13.5 2.5 9.4 6.6M6.4 13.5H2.5V9.6M2.5 13.5l4.1-4.1"/></svg>'


def see_all(pic, title):
    """The label of the picture in a header: site.js opens the whole picture full screen; without scripts the link opens the file."""
    label = pic[2] if pic[2] == "Illustration" else "Rendering of my CAD model"
    folder, name = re.match(r"(assets/img/(?:pj|cad))/(?:s|thumbs)/(.+)\.webp$", pic[0]).groups()
    return (f'<a class="what" href="{pic[1]}" data-full="{folder}/a/{name}-{WIDTHS[-1]}.avif" data-cap="{esc(label + ": " + title)}">{label}'
            f'<span class="vh">: show the whole picture</span>{LARGER}</a>')


def whole(title):
    """A title in which a short word with hyphens stays on one line (class nb, wide screens only), an article with its noun and a number with its unit."""
    t = re.sub(r"[\w₂]+(?:-[\w₂]+)+", lambda m: f'<span class="nb">{m[0]}</span>' if len(m[0]) <= 18 else m[0], esc(title))
    t = re.sub(r"\b(an?|the) ", "\\1\u00a0", t, flags=re.I)
    return re.sub(r"(\d) (?=(?:GHz|L/min|kW|MW|kPa|bar|°C)(?!\w))", "\\1\u00a0", t)


FORMULA = re.compile(r"\b(CO|CeO|HCO|CH|CuCl|NH|H|O|N)([2-4])(?=O?(?!\w))")


def formulas(markup):
    """Chemical formulas with the number set low. The text itself stays "CO2" for search and copying; the same rule is in site.js."""
    return re.sub(r"<(script|style|svg|code|pre|sub)\b.*?</\1>|<[^>]+>|[^<]+",
                  lambda m: m[0] if m[0][0] == "<" else FORMULA.sub(r"\1<sub>\2</sub>", m[0]), markup, flags=re.S)


def shades(key):
    """The backdrop colours of a picture, as the style of the header that continues them."""
    m = re.search(r'"' + re.escape(key) + r'":\["(#\w+)","(#\w+)","(#\w+)"\]', read("assets/js/pics.js"))
    return f' style="--k0:{m[1]};--k1:{m[2]};--k2:{m[3]}"' if m else ""


def width(path):
    """The width of a WebP picture in pixels, read from its header."""
    with open(os.path.join(ROOT, path), "rb") as f:
        h = f.read(30)
    kind = h[12:16]
    if kind == b"VP8X":
        return 1 + int.from_bytes(h[24:27], "little")
    if kind == b"VP8L":
        return 1 + (int.from_bytes(h[21:25], "little") & 0x3FFF)
    return int.from_bytes(h[26:28], "little") & 0x3FFF


def card(p, lead=None):
    """A post in a list. In the list of all posts (lead given) the first one is shown large; site.js moves that place when a filter is set."""
    t, c = THEMES[p["theme"]]
    pic = picture(p)
    shot = f' <span class="pic">{photo(pic, "(max-width:860px) 92vw, (max-width:1380px) 53vw, 716px" if lead else "(max-width:735px) 92vw, (max-width:1125px) 46vw, 410px", load="" if lead else LAZY)}</span>\n' if pic else ""
    return formulas(f'<a class="pcard rv{" lead" if lead else ""}" href="post-{p["slug"]}.html" data-type="{p["type"]}" style="--c:{c}">\n{shot}'
            f' <span class="tag"><i></i><span>{TYPES[p["type"]]} · <time datetime="{p["_date"].isoformat()}">{fmt(p["_date"])}</time></span></span>\n'
            f' <h3>{whole(p["title"])}</h3><p>{esc(p["lead"])}</p></a>\n')


KINDS = (("article", "Journal articles"), ("preprint", "Preprints"), ("code", "Code"), ("design", "CAD designs"), ("project", "Projects"))


def chips(pub):
    """The filter above the list of posts, with the number of posts of each type. site.js gives the buttons their work; without scripts they are hidden."""
    n = {k: sum(p["type"] == k for p in pub) for k, _ in KINDS}
    row = [("all", "All", len(pub))] + [(k, t, n[k]) for k, t in KINDS if n[k]]
    return "".join(f'<button class="chip" type="button" data-t="{k}" aria-pressed="{str(k == "all").lower()}">{t} <small>{c}</small></button>' for k, t, c in row) if len(pub) > 1 else ""


def src_item(label, u):
    doi = re.match(r"https://doi\.org/(.+)$", u)
    tail = f' <span class="muted">doi:{esc(doi.group(1))}</span>' if doi else ""
    return f'<li><a href="{href(u)}">{esc(label)}</a>{tail}</li>'


# A key figure is one line of text. Its number is shown large, with the unit small beside it; the wording never changes.
UNIT = (r"%|×|-year|(?: (?:wt%|°C|times|kg/s|kg/kWh|kg/h|kg|€/MWh|\$/kg|USD/ton|M\$|kJ/kg|kWh|kW|MWh|MW|GHz|W cm⁻²|mol cm⁻² s⁻¹|"
        r"mol CO2/mol amine|mmol/g|µs|µm|mL|mm|cm|L|K)(?![\w/]))")
NUM = re.compile(r"((?:OD|ID) \d+ / (?:OD|ID) \d+|\d+ (?:OD|ID) / [\d.]+ (?:OD|ID)|(?<![\w.–-])[+>≈Ø]?\d(?:[\d,.]*\d)?(?:–\d(?:[\d,.]*\d)?)?"
                 r"(?: × 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+|(?: × Ø?\d(?:[\d.]*\d)?)+)?)(" + UNIT + ")?")
NAMED = re.compile(r"(?:Version|Python|ExerPy|CC0|Fuels) $")   # the number after these belongs to a name: a version, a volume
LEAD = ["95.8%"]                                               # the figure to show large where it is not the first number of the line


def figure(x):
    at = next((x.index(w) for w in LEAD if w in x), x.rfind(": ") + 2 if ": " in x else 0)
    m = NUM.search(x, at)
    if not m or NAMED.search(x[:m.start()]):
        return f"<span>{esc(x)}</span>"
    num, unit, before, after = m[1], m[2] or "", x[:m.start()].strip(), x[m.end():]
    stop = re.match("[,:;]?", after)[0]
    after, small, low = after[len(stop):].strip(), unit.strip() if unit.startswith(" ") else "", len(num + unit) > 19   # low: a long unit stands below the number
    low = low and bool(small)
    return ((f"<span>{esc(before)} </span>" if before else "")
            + f"<strong>{esc(num)}" + ("" if low else f" <small>{esc(small + stop)}</small>" if small else esc(unit + stop)) + "</strong>"
            + (f"<span> {f'<b>{esc(small + stop)}</b> ' if low else ''}{esc(after)}</span>" if after or low else ""))


def preview_image(p):
    """The 1200 x 630 preview image of the design or project that the post is about (og/<id>.jpg), if it exists."""
    pic = picture(p)
    if pic:
        folder, pid = ("cad", os.path.basename(pic[0])[:-5]) if pic[0].startswith("assets/img/cad/") else ("pj", os.path.basename(pic[0])[:-5])
        if os.path.exists(os.path.join(ROOT, "assets", "img", folder, "og", pid + ".jpg")):
            return f"{SITE}assets/img/{folder}/og/{pid}.jpg"
    return None


def post_page(p, older, newer, hdr, ftr):
    url = f"{SITE}post-{p['slug']}.html"
    t, c = THEMES[p["theme"]]
    d = p["_date"].isoformat()
    img = preview_image(p)
    obj = {"@context": "https://schema.org", "@type": "BlogPosting", "headline": p["title"], "description": p["lead"],
           "datePublished": d, "dateModified": d, "url": url, "mainEntityOfPage": url, "image": img or OG_IMG,
           "author": {"@type": "Person", "@id": PERSON, "name": NAME, "url": SITE},
           "publisher": {"@type": "Person", "@id": PERSON, "name": NAME},
           "isPartOf": {"@type": "Blog", "@id": SITE + "posts.html#blog", "name": "Posts", "url": SITE + "posts.html"},
           "articleSection": TYPES[p["type"]], "about": t,
           "citation": [{"@type": "CreativeWork", "name": l, "url": u if u.startswith("https://") else SITE + u} for l, u in p["sources"]]}
    trail = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Posts", "item": SITE + "posts.html"},
        {"@type": "ListItem", "position": 2, "name": p["title"]}]}
    extra = f'<meta property="article:published_time" content="{d}">\n' + ld([obj, trail])
    out = [head(f"{p['title']} · {NAME}", p["lead"], url, extra, "article", img, (picture(p) or [None] * 3)[2])]
    pic = picture(p)
    cad = bool(pic) and pic[4].startswith("cad-")
    dark = not cad or pic[4] == "cad-tubular-dbd"             # that design stands on a blue backdrop, the others in the light studio
    text = (f'<p class="trail"><a href="posts.html">Posts</a><span aria-hidden="true">/</span><span>{TYPES[p["type"]]}</span></p>\n'
            f' <h1>{whole(p["title"])}</h1>\n <p class="lede">{esc(p["lead"])}</p>\n'
            f' <p class="pmeta"><time datetime="{d}">{fmt(p["_date"])}</time><span class="tag"><i></i><span>{esc(t)}</span></span></p>\n')
    out.append(f'<body data-page="post" data-id="{p["slug"]}">\n<a class="skip" href="#main">Skip to content</a>\n'
               f'<header class="hdr{" over" if pic else ""}{"" if dark else " ink"}" id="hdr">{switch_to(hdr, f"post-{p['slug']}.html")}</header>\n<main id="main">\n<article class="post" style="--c:{c}">\n')
    if pic:                                                   # the picture fills the header, its backdrop runs on behind the title
        more = (f' <div class="btns"><a class="btn{" pri" if cad else ""}" href="{href(pic[3])}">'
                f'{"Open it in 3D" if pic[3].startswith("design-") else "Open the project page"}</a></div>\n') if pic[3] else ""
        out.append(f'<header class="band{" d-hd" if cad else ""}{" dk" if cad and dark else ""} post-hd"{shades(pic[4])}>\n'
                   f'<div class="shot">{photo(pic, "(max-width:860px) 100vw, (max-width:1185px) 86vw, (max-width:1535px) 1014px, (max-width:1788px) 66vw, 1180px", esc(pic[2] if pic[2] != "Illustration" else "Illustration: " + p["title"]), HIGH)}</div>\n'
                   f'<div class="wrap in"><div class="txt">\n {text}{more}</div>{see_all(pic, p["title"])}</div></header>\n')
    else:
        out.append(f'<header class="page-hd post-hd"><div class="wrap">\n {text}</div></header>\n')
    out.append('<div class="wrap sec post-body">\n')
    out.append('<div class="post-in">\n')
    if p.get("body"):
        out.append('<div class="prose">' + "".join(f"<p>{esc(x)}</p>" for x in p["body"]) + "</div>\n")
    out.append(close_up(p))
    if p.get("points"):
        out.append(f'<aside class="post-kf" aria-labelledby="kf-h"><h2 class="h-s" id="kf-h">{esc(p.get("points_title") or "Key figures")}</h2>\n<ul class="figs">'
                   + "".join(f"<li>{figure(x)}</li>" for x in p["points"]) + "</ul></aside>\n")
    if p.get("lit"):
        out.append('<div class="pbox lit"><b>From the literature</b>' + "".join(f"<p>{esc(x)}</p>" for x in p["lit"])
                   + '<p class="pbox-n">Sources are listed below.</p></div>\n')
    if p.get("math"):
        out.append('<div class="pbox math"><b>The math</b><ul>' + "".join(f"<li>{esc(x)}</li>" for x in p["math"])
                   + '</ul><p class="pbox-n">Worked from the numbers and formulas in the sources of this post.</p></div>\n')
    if p.get("note"):
        out.append(f'<p class="status"><b>Status and limits</b>{esc(p["note"])}</p>\n')
    out.append('<h2 class="h-s">Sources</h2>\n<ol class="srcs">' + "".join(src_item(l, u) for l, u in p["sources"]) + "</ol>\n")
    if p.get("related"):
        out.append('<h2 class="h-s">On this site</h2>\n<ul class="outs">'
                   + "".join(f'<li><a href="{href(u)}"><span>{esc(l)}</span><span>Open</span></a></li>' for l, u in p["related"]) + "</ul>\n")
    thumb = lambda q: (lambda k: f'<span class="pic">{photo(k)}</span>' if k else "")(picture(q))
    nav = []
    if older:
        nav.append(f'<a href="post-{older["slug"]}.html">{thumb(older)}<span><small>Older post</small><b>{esc(older["title"])}</b></span></a>')
    else:
        nav.append('<a class="plain" href="posts.html"><span><small>All posts</small><b>Posts</b></span></a>')
    if newer:
        nav.append(f'<a href="post-{newer["slug"]}.html">{thumb(newer)}<span><small>Newer post</small><b>{esc(newer["title"])}</b></span></a>')
    else:
        nav.append('<a class="plain" href="posts.html"><span><small>All posts</small><b>Posts</b></span></a>')
    out.append('</div>\n<nav class="pager" aria-label="More posts">' + "".join(nav) + "</nav>\n</div>\n</article>\n</main>\n")
    out.append(f'<footer class="ftr" id="ftr">{ftr}</footer>\n<script type="module" src="assets/js/site.js"></script>\n</body>\n</html>\n')
    return out[0] + formulas("".join(out[1:]))


def feed(pub):
    upd = (pub[0]["_date"].isoformat() if pub else EMPTY_FEED_DATE) + "T00:00:00Z"
    x = ['<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom">\n',
         f" <title>Posts · {NAME}</title>\n <subtitle>Posts on papers, preprints, code and reactor designs. Every number comes from the sources listed in the post.</subtitle>\n",
         f' <link rel="self" type="application/atom+xml" href="{SITE}feed.xml"/>\n <link rel="alternate" type="text/html" href="{SITE}posts.html"/>\n',
         f" <id>{SITE}posts.html</id>\n <updated>{upd}</updated>\n <author><name>{NAME}</name><uri>{SITE}</uri></author>\n"]
    for p in pub:
        u, d = f"{SITE}post-{p['slug']}.html", p["_date"].isoformat() + "T00:00:00Z"
        body = "".join(f"<p>{esc(b)}</p>" for b in p.get("body", []))
        if p.get("points"):
            body += "<ul>" + "".join(f"<li>{esc(b)}</li>" for b in p["points"]) + "</ul>"
        body += "<p>Sources: " + "; ".join(f'<a href="{esc(u2 if u2.startswith("https://") else SITE + u2)}">{esc(l)}</a>' for l, u2 in p["sources"]) + "</p>"
        x.append(f' <entry>\n  <title>{esc(p["title"])}</title>\n  <link rel="alternate" type="text/html" href="{u}"/>\n  <id>{u}</id>\n'
                 f"  <published>{d}</published>\n  <updated>{d}</updated>\n  <category term=\"{TYPES[p['type']]}\"/>\n"
                 f"  <summary>{esc(p['lead'])}</summary>\n  <content type=\"html\">{esc(body)}</content>\n </entry>\n")
    x.append("</feed>\n")
    return "".join(x)


def is_page(f):
    return f.endswith(".html") and f not in SKIP and not re.fullmatch(r"google[0-9a-f]+\.html", f)


def sitemap(changed, dates, today):
    old = dict(re.findall(r"<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>", read("sitemap.xml"))) if os.path.exists(os.path.join(ROOT, "sitemap.xml")) else {}
    pages = sorted(f for f in os.listdir(ROOT) if is_page(f))
    lst = [f for f in ORDER if f in pages] + [f for f in pages if f not in ORDER]
    loc = lambda f: SITE if f == "index.html" else SITE + f
    lm = lambda f: today if f in changed else old.get(loc(f)) or dates.get(f) or today
    rows = "\n".join(f"  <url><loc>{loc(f)}</loc><lastmod>{lm(f)}</lastmod></url>" for f in lst)
    return write("sitemap.xml", f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{rows}\n</urlset>\n')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--today", help="publish as if today were this date (YYYY-MM-DD)")
    ap.add_argument("--new-urls", help="write the URLs of pages created or changed in this run to this file")
    a = ap.parse_args()
    posts = load()
    tz = ZoneInfo(json.loads(read("posts/posts.json")).get("timezone") or "Europe/Copenhagen")
    today = dt.date.fromisoformat(a.today) if a.today else dt.datetime.now(tz).date()
    pub = sorted((p for p in posts if p["_date"] and p["_date"] <= today), key=lambda p: (p["_date"], p["day"]), reverse=True)

    lst = read("posts.html")
    m1 = re.search(r'<header class="hdr" id="hdr">(.*?)</header>', lst, re.S)
    m2 = re.search(r'<footer class="ftr" id="ftr">(.*?)</footer>', lst, re.S)
    if not (m1 and m2):
        fail("posts.html has no header or footer container")
    hdr, ftr = m1.group(1), m2.group(1)

    changed, dates = set(), {}
    keep = set()
    for i, p in enumerate(pub):
        name = f"post-{p['slug']}.html"
        keep.add(name)
        dates[name] = p["_date"].isoformat()
        older = pub[i + 1] if i + 1 < len(pub) else None
        newer = pub[i - 1] if i > 0 else None
        if write(name, post_page(p, older, newer, hdr, ftr)):
            changed.add(name)
    for f in sorted(os.listdir(ROOT)):                       # a post taken out of posts.json is taken off the site
        if f.startswith("post-") and f.endswith(".html") and f not in keep:
            os.remove(os.path.join(ROOT, f))
            changed.add(f)

    blog = {"@context": "https://schema.org", "@type": "Blog", "@id": SITE + "posts.html#blog", "name": f"Posts by {NAME}", "url": SITE + "posts.html",
            "author": {"@type": "Person", "@id": PERSON, "name": NAME},
            "blogPost": [{"@type": "BlogPosting", "headline": p["title"], "datePublished": p["_date"].isoformat(), "url": f"{SITE}post-{p['slug']}.html"} for p in pub]}
    items = "\n" + "".join(card(p, i == 0) for i, p in enumerate(pub)) if pub else '<p class="muted">No posts yet.</p>'
    lst = between(lst, "list", items, "posts.html")
    lst = between(lst, "filter", chips(pub), "posts.html")
    lst = between(lst, "ld", "\n" + ld(blog), "posts.html")
    if write("posts.html", lst):
        changed.add("posts.html")

    home = read("index.html")
    sec = ""
    if pub:
        sec = ('<section class="sec tight"><div class="wrap">\n <div class="sec-hd"><h2>Latest posts</h2>'
               '<a class="btn" href="posts.html">All posts</a></div>\n <div class="plist">\n' + "".join(card(p) for p in pub[:3]) + " </div>\n</div></section>")
    if write("index.html", between(home, "home", sec, "index.html")):
        changed.add("index.html")

    # A project or design page lists the posts about it, between the posts:rel markers that the page generator writes.
    for f in sorted(os.listdir(ROOT)):
        if not re.fullmatch(r"(project|design)-[a-z0-9-]+\.html", f):
            continue
        text = read(f)
        if "<!--posts:rel-->" not in text:
            continue
        mine = [p for p in pub if any(u.split("#")[0] == f for _, u in p.get("related", []))]
        block = ""
        if mine:
            block = (f'\n<section class="sect"><h2>Posts about this {"project" if f.startswith("project-") else "design"}</h2>\n<div><ul class="outs">'
                     + "".join(f'<li><a href="post-{p["slug"]}.html"><span>{esc(p["title"])}</span><span>Read the post</span></a></li>' for p in mine) + "</ul></div></section>\n")
        if write(f, between(text, "rel", block, f)):
            changed.add(f)

    write("feed.xml", feed(pub))
    sitemap(changed, dates, today.isoformat())

    if a.new_urls:
        urls = [SITE if f == "index.html" else SITE + f for f in sorted(changed) if os.path.exists(os.path.join(ROOT, f))]
        with open(a.new_urls, "w", encoding="utf-8") as f:
            f.write("".join(u + "\n" for u in urls))
    print(f"{today}: {len(pub)} of {len(posts)} posts published; changed: {', '.join(sorted(changed)) or 'nothing'}")


if __name__ == "__main__":
    main()
