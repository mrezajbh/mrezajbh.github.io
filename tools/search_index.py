#!/usr/bin/env python3
"""Builds assets/data/search.json, the index behind the search box of the site (assets/js/search.js).

The index is made from the pages themselves, as they stand in the repository: every page that sitemap.xml lists is
read, so the index holds nothing that a page does not show. Each page gives one entry with its title, its description
and its text in sections; a section that has an anchor can be opened directly. Two pages are collections, and their
parts become entries of their own: the topics of the literature page (each with its key papers) and the tools of the
Tools page that live on another page. An entry also names the small picture that stands beside it in the results ("p", a
file of assets/img/xs/): the one that the page opens with, the one of the tool's card, or the one of the topic's theme.

Run it after the pages are written (tools/publish_posts.py, and the snapshot of the texts that site.js renders):

    python3 tools/search_index.py            writes the index, prints what it holds
    python3 tools/search_index.py --check    writes nothing; fails when the index on disk is out of date

The translated pages (tools/i18n: the folders da/ and ar/) have an index of their own, <language>/assets/data/search.json.
A page that has no translation stands in it with its English text; the English title of a translated page is searched too.

Only the standard library is used. The output does not depend on the day or the machine: the same pages give the
same file, byte for byte.
"""
import html
import json
import os
import re
import sys
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = "assets/data/search.json"
LANGS = [d for d in ("da", "ar") if os.path.exists(os.path.join(ROOT, "tools/i18n/languages.json")) and os.path.exists(os.path.join(ROOT, d, "index.html"))]
SITE = "https://mrezajbh.dk/"
NAME = "Mohammadreza Jahanbakhsh"

# the kind of a page, by the start of its file name
KINDS = (("project-", "Project"), ("design-", "CAD design"), ("post-", "Post"), ("tool-", "Tool"), ("game", "Game"))
# pages that list what other pages hold: found by title, description and headings; their cards are not read
LISTS = {"index.html", "projects.html", "posts.html", "designs.html", "research.html", "tools.html"}
# the resume repeats the other pages: found by its title only
TITLE_ONLY = {"cv.html"}
# parts of a project or design page that repeat other pages: key papers and data of the literature page, the posts
# about the project and the way to the process bench
SKIP_IDS = {"lib", "relposts", "pg"}
# never text of the page itself: controls, drawings, formulas in MathML, pictures
SKIP_TAGS = {"script", "style", "svg", "canvas", "template", "noscript", "form", "button", "select", "textarea",
             "label", "output", "nav", "picture", "video", "audio", "iframe", "math", "object"}
# visually hidden labels (a hidden heading still names its section), the way back above a title, the label of a
# picture, buttons and rows of buttons, the 3D viewer, "Open" marks of cards and links, citation counts, links to
# free copies
SKIP_CLASSES = {"vh", "trail", "tl-up", "what", "btn", "btns", "v-wrap", "v-hint", "go", "arr", "ct", "oa"}
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
# tags that do not end a line of text; a span or link with a class is a piece of its own (a label, a byline), except
# the class that keeps a word with hyphens on one line
INLINE = {"a", "abbr", "b", "bdi", "cite", "code", "data", "em", "i", "kbd", "mark", "q", "s", "samp", "span", "strong",
          "sub", "sup", "time", "u", "var"}
SAME_LINE = {"nb"}
SPACED = {"small"}               # stays on the line, with a blank before and after (a unit, a byline)
ATTACHED = {"sub", "sup"}        # belongs to the word before it, as the 2 of CO2
HOST = re.compile(r"^(?:[a-z0-9-]+\.)+[a-z]{2,}$")   # a line that is only the host name of an outside link
HEADS = {"h1", "h2", "h3"}
# an h3 opens a section of its own only as the first heading of one of these (a topic, a model, an entry of a list)
H3_HOLDERS = {"section", "article", "li", "details"}


def read(name):
    with open(os.path.join(ROOT, name), encoding="utf-8") as f:
        return f.read()


def clean(s):
    """One line of text: character references resolved, every run of white space one blank. Arabic without the marks for
    short and doubled vowels and letters, which readers seldom type."""
    return re.sub(r"[\u0640\u064b-\u0652\u0670]", "", re.sub(r"\s+", " ", html.unescape(s).replace("\u00a0", " "))).strip()


class Page(HTMLParser):
    """Reads the text of <main> in sections.

    A section starts at every h2, and at an h3 that can be opened by an anchor. The anchor is the id of the element
    that the heading is the first heading of (a <section id>), or else the heading's own id. When that element ends,
    the text goes on in the section around it.
    """

    def __init__(self, text_too):
        super().__init__(convert_charrefs=True)
        self.text_too = text_too
        self.stack = []          # open elements: [tag, id, seen a heading, skipped, section to return to, classes,
                                 #                 where the text stood when it opened: (section, number of lines)]
        self.skip = 0            # depth inside a skipped element
        self.main = False
        self.sections = [{"anchor": "", "cls": "", "heading": "", "lines": []}]
        self.cur = 0
        self.line = []
        self.head = None         # [tag, pieces] while inside a heading
        self.joint = False       # an inline element has just started or ended: two words may have to be kept apart

    # ---- text ----
    def flush(self):
        t = clean("".join(self.line))
        self.line = []
        if t and self.text_too and not HOST.match(t):
            self.sections[self.cur]["lines"].append(t)

    def handle_data(self, data):
        if not self.main or self.skip:
            return
        buf = self.head[1] if self.head is not None else self.line
        if self.joint and buf and buf[-1] and data:
            a, b = buf[-1][-1], data[0]                     # "<b>Status</b>Research assembly" is two words
            if (a.isalnum() or a in ")]%.,;:!?") and (b.isalnum() or b in "(["):
                buf.append(" ")
        self.joint = False
        buf.append(data)

    # ---- structure ----
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "main":
            self.main = True
        if tag in VOID:
            if tag == "br" and self.main and not self.skip and self.head is None:
                self.flush()
            return
        cls = set((a.get("class") or "").split())
        skipped = bool(self.skip) or tag in SKIP_TAGS or "hidden" in a or a.get("aria-hidden") == "true" \
            or "data-live" in a or "aria-live" in a or a.get("role") in ("status", "toolbar") \
            or a.get("id") in SKIP_IDS or bool(cls & SKIP_CLASSES) and tag not in HEADS
        if self.main and not skipped and self.head is None and not self.same_line(tag, cls):
            self.flush()
        self.stack.append([tag, a.get("id") if tag != "main" else None, False, skipped, None, " ".join(sorted(cls)),
                           (self.cur, len(self.sections[self.cur]["lines"]))])
        if skipped:
            self.skip += 1
            return
        if not self.main:
            return
        self.joint = tag not in ATTACHED and not cls & SAME_LINE
        if self.head is not None:
            if not self.same_line(tag, cls) or tag in SPACED:
                self.head[1].append(" ")
        elif tag in HEADS:
            self.flush()
            self.head = [tag, []]
        elif tag in SPACED:
            self.line.append(" ")
        elif not self.same_line(tag, cls):
            self.flush()

    @staticmethod
    def same_line(tag, cls):
        return tag in INLINE | SPACED and (not cls or bool(cls & SAME_LINE))

    def handle_endtag(self, tag):
        if tag in VOID or not any(el[0] == tag for el in self.stack):
            return
        while self.stack[-1][0] != tag:                     # an end tag that was left out
            self.leave(self.stack.pop())
        el = self.stack.pop()
        if self.head is not None and tag == self.head[0] and not el[3]:
            self.heading(tag, el[1], clean("".join(self.head[1])))
            self.head = None
        self.leave(el)
        if tag == "main":
            self.flush()
            self.main = False

    def leave(self, el):
        tag, _id, _seen, skipped, back, cls, _mark = el
        if skipped:
            self.skip -= 1
            return
        if not self.main:
            return
        same = self.same_line(tag, set(cls.split()))
        self.joint = tag not in ATTACHED and not set(cls.split()) & SAME_LINE
        if self.head is not None:
            if not same or tag in SPACED:
                self.head[1].append(" ")
            return
        if tag in SPACED:
            self.line.append(" ")
        elif not same:
            self.flush()
        if back is not None:                                # the element of an anchored section ends
            self.flush()
            self.cur = back

    def heading(self, tag, own_id, text):
        if tag == "h1":
            self.sections[0]["heading"] = text
            for el in self.stack:
                if el[1]:
                    el[2] = True
            return
        holder = None                                       # the nearest element with an id, if this is its first heading
        for el in reversed(self.stack):
            if el[1]:
                if not el[2] and (tag == "h2" or el[0] in H3_HOLDERS):
                    holder = el
                break
        for el in self.stack:
            if el[1]:
                el[2] = True
        if tag == "h3" and holder is None:                  # a heading inside the section that is open
            if text and self.text_too:
                self.sections[self.cur]["lines"].append(text)
            return
        if tag == "h3" and not self.text_too:
            return
        self.flush()
        new = {"anchor": holder[1] if holder else (own_id or ""), "cls": holder[5] if holder else "", "heading": text, "lines": []}
        if holder is not None:
            holder[4] = self.cur
            at, n = holder[6]                               # what the element said before its heading (a date, a label)
            if at == self.cur:
                new["lines"] = self.sections[at]["lines"][n:]
                del self.sections[at]["lines"][n:]
        self.sections.append(new)
        self.cur = len(self.sections) - 1


def strip(src):
    """The page without scripts, styles and comments, which the parser of some Python versions reads differently."""
    src = re.sub(r"<script\b.*?</script\s*>", "", src, flags=re.S | re.I)
    src = re.sub(r"<style\b.*?</style\s*>", "", src, flags=re.S | re.I)
    return re.sub(r"<!--.*?-->", "", src, flags=re.S)


def meta(src):
    t = re.search(r"<title>(.*?)</title>", src, re.S)
    d = re.search(r'<meta name="description" content="(.*?)"', src, re.S)
    title = clean(t.group(1)) if t else ""
    title = re.sub(r"(?: ·[\u200f ]+(?:" + NAME + r"|CAD[ -]lab|\u0645\u062e\u062a\u0628\u0631 CAD))+$", "", title)
    return title, clean(d.group(1)) if d else ""


def kind(name):
    for start, k in KINDS:
        if name.startswith(start):
            return k
    return "Page"


def sections_of(name, src):
    """The sections of a page that have a heading or text: (anchor, heading, text, class of the anchor's element).
    The lines of a text are joined by a line feed."""
    p = Page(text_too=name not in LISTS)
    p.feed(strip(src))
    p.close()
    return [(s["anchor"], s["heading"], "\n".join(s["lines"]), s["cls"].split()) for s in p.sections
            if s["heading"] or s["lines"]]


def tools_of(src, pages):
    """The tools of the Tools page that live on another page: one entry each, opened by the link of its card."""
    out = []
    for sec in re.finditer(r'<section class="tsec"[^>]*>\s*<h2>(.*?)</h2>(.*?)</section>', src, re.S):
        group = clean(re.sub(r"<[^>]+>", "", sec.group(1)))
        for card in re.finditer(r'<li class="tcard[^"]*"[^>]*>(.*?)</li>', sec.group(2), re.S):
            c = card.group(1)
            m = re.search(r'<h3><a href="([^"]+)">(.*?)</a></h3>', c, re.S)
            if not m:
                sys.exit("search_index: a tool card without a link in tools.html")
            url, name = html.unescape(m.group(1)), clean(re.sub(r"<[^>]+>", "", m.group(2)))
            if re.split(r"[?#]", url)[0] in pages and kind(re.split(r"[?#]", url)[0]) == "Tool" and "#" not in url:
                continue                                    # a tool with a page of its own: the page is the entry
            ps = [clean(re.sub(r"<[^>]+>", "", x)) for x in re.findall(r'<p(?: class="ck")?>(.*?)</p>', c, re.S)]
            what = re.search(r'<p class="k">(.*?)</p>', c, re.S)
            out.append({"u": url, "k": "Tool", "t": name, "c": group, "d": " ".join(x for x in ps if x),
                        "x": clean(re.sub(r"<[^>]+>", "", what.group(1))) if what else "", "s": []})
    return out


# a page without a picture of a project, design or tool in its head: the part of its share picture that stands for it
PAGE_PICTURES = {"index.html": "home", "cv.html": "about"}


def small(kind_, name):
    """The key of a small picture of the search box (assets/img/xs/<key>.avif and .webp), or "" where there is none."""
    key = f"{kind_}-{name}"
    return key if os.path.exists(os.path.join(ROOT, "assets", "img", "xs", key + ".avif")) else ""


def theme_picture(src, anchor):
    """The key of the picture of the theme that a topic of the literature page stands under."""
    m = re.findall(r'<img [^>]*src="(?:\.\./)?assets/img/pj/([a-z0-9-]+)\.webp"', src[:src.index(f' id="{anchor}"')])
    return small("pj", m[-1]) if m else ""


def picture_of(name, src, tools):
    """The key of the picture that a page opens with. A tool has the one of its card on the Tools page."""
    if name in tools:
        return tools[name]
    if kind(name) in ("Page", "Game"):
        return small("page", PAGE_PICTURES.get(name, name[:-5]))
    m = re.search(r'<img [^>]*src="(?:\.\./)?assets/img/(pj|cad/shot)/([a-z0-9-]+)\.webp"', src[src.find("<main"):])
    return small(m.group(1)[:3].rstrip("/"), m.group(2)) if m else ""


def build(lang=""):
    listed = [u for u in re.findall(r"<loc>" + re.escape(SITE) + r"([^<]*)</loc>", read("sitemap.xml"))]
    here = {l: [u[len(l) + 1:] or "index.html" for u in listed if u.startswith(l + "/")] for l in LANGS}
    names = [u or "index.html" for u in listed if not any(u.startswith(l + "/") for l in LANGS)]
    if not names:
        sys.exit("search_index: sitemap.xml lists no pages")
    pages, own = set(names), set(here.get(lang, names))
    entries, extra = [], []
    tools = {html.unescape(u): small("tl", i) for i, u in re.findall(r'<li class="tcard.*?src="assets/img/tl/([a-z0-9-]+)\.webp".*?<h3><a href="([^"]+)"', read("tools.html"), re.S)}
    for name in names:
        up = "" if name in own else "../"                          # a page without a translation is the English one
        src = read((lang + "/" if lang and name in own else "") + name)
        title, desc = meta(src)
        if not title:
            sys.exit(f"search_index: {name} has no title")
        english = {"x": meta(read(name))[0]} if lang and name in own else {}
        secs = []
        for anchor, heading, text, cls in [] if name in TITLE_ONLY else sections_of(name, src):
            if name == "literature.html" and "tp" in cls and anchor:   # every topic with its papers is an entry of its own
                extra.append({"u": up + name + "#" + anchor, "k": "Papers", "t": heading, "d": "", "p": theme_picture(src, anchor), "s": [["", "", text]]})
            else:
                secs.append([anchor, "" if not secs and heading == title else heading, text])
        entries.append({"u": up + ("./" if name == "index.html" else name), "k": kind(name), "t": title,
                        "d": "" if name in TITLE_ONLY else desc, **english, "p": picture_of(name, src, tools), "s": secs})
        if name == "tools.html":
            extra += [{**e, "u": ("" if (re.split(r"[?#]", e["u"])[0].replace("./", "") or "index.html") in own else "../") + e["u"], "p": tools.get(e["u"], "")} for e in tools_of(strip(src), pages)]
    return {"about": "Index of the search box of mrezajbh.dk, written by tools/search_index.py from the pages in sitemap.xml.",
            "entries": entries + extra}


def main():
    for lang in ["", *LANGS]:
        one(lang)


def one(lang):
    data, out = build(lang), (lang + "/" if lang else "") + OUT
    text = json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n"
    path = os.path.join(ROOT, out)
    old = None
    if os.path.exists(path):
        with open(path, encoding="utf-8") as f:
            old = f.read()
    n = {}
    for e in data["entries"]:
        n[e["k"]] = n.get(e["k"], 0) + 1
    what = ", ".join(f"{v} {k}" for k, v in sorted(n.items()))
    if "--check" in sys.argv[1:]:
        if old != text:
            sys.exit(f"search_index: {out} is out of date; run python3 tools/search_index.py")
        print(f"{out} is up to date ({what})")
        return
    if old != text:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8", newline="\n") as f:
            f.write(text)
    print(f"{out}: {len(data['entries'])} entries ({what}), {len(text.encode('utf-8'))} bytes" + ("" if old != text else ", unchanged"))


if __name__ == "__main__":
    main()
