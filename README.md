# mrezajbh.github.io

Personal website of Mohammadreza Jahanbakhsh. Static site on GitHub Pages. Page text is rendered from `assets/js/data.js` and `assets/js/designs.js`, and the same text is also stored in the HTML for search engines (see below).

## Pages
- `index.html`: home: the 3D lab, the process bench (calculators for seven units), intro, research themes, selected projects, latest articles, a link to the CAD lab
- `about.html`, `research.html`, `projects.html`, `publications.html`, `contact.html`
- `project-<project id>.html`: one page per project, filled from data (`project.html?id=<project id>` forwards to it)
- `cv.html`: the full printable CV (ATS-friendly)
- `designs.html`: the CAD lab, a 3D carousel and a gallery of reactor designs
- `design-<design id>.html`: interactive CAD viewer for one design (parts tree, explode, section, X-ray, notes, dimensions, versions); `design.html?id=<design id>` forwards to it
- `posts.html`: the Posts page; `post-<slug>.html`: one page per published post; `feed.xml`: Atom feed of the posts

Grants are shown only on `cv.html`.

## Editing content
All text lives in `assets/js/data.js`. To add a project, copy one object in the `projects` list, give it a new `id`, and fill in:
- `title`, `theme` (plasma, h2, co2, proc, energy, other), `year`, `summary`
- `results`: key figures shown as tiles
- `outputs`: `[label, url]` pairs (papers, code)
- `sections`: the detailed write-up, `{h: "Heading", p: ["Paragraph"], img: "assets/img/file.jpg", cap: "Caption"}`
- `model`: illustrative 3D model on the project page: `dbd`, `mw`, `pem`, `col` or `none` (a project linked from a design's `project` field shows that real CAD instead)

## CAD designs
Each design is one object in `assets/js/designs.js`: `id`, `nick` (short name for the CAD lab carousel), `family` (dbd, gad, mw), `title`, `kind`, `short`, `model` (`glb`, `lite`, optional `glass`/`ghost`/`screen` name patterns, `layers`, pinned `notes`, preferred `view`), `facts`, `notes`, `status`, `sources`, `renders`, and optional `versions`, `flow`, `calc`, `videos`, `project`.
Every fact on a design page comes from the design's own files or from the cited papers. Reconstructions of published reactors name their source.

Models: `assets/models/<id>.glb` (viewer) and `assets/models/lite/<id>.glb` (CAD lab carousel), converted from the original STEP assemblies with Open CASCADE (part names and colours kept, metres, Y-up), then `gltf-transform dedup` and `gltf-transform meshopt`. Card images: `assets/img/cad/thumbs/<id>.webp` (800 × 600, rendered with the viewer). Renders and clips from the design packages: `assets/img/cad/<id>/`, `assets/media/`.

## 3D code
- `src/cad.js`: CAD viewer, design page tools and the CAD lab carousel (loads the GLB files)
- `src/proc3d.js`: illustrative procedural models for project pages without CAD (not to scale)
- `src/lab.js`: the 3D lab at the top of the home page, with twelve stops. Units 01 (DBD reactor) and 02 (microwave reactor) load my CAD: `assets/models/lite/tubular-dbd-ports.glb` and `assets/models/hero/three-pass-mw.glb` (the lite three-pass model without the representative catalyst pellets and the flow-region volumes, so it loads faster). Unit 09 is a hologram of the catalyst bed and ring pellet of the three-pass microwave reactor, with dimensions from that CAD. The other units, benches and pipes are illustrative, not to scale. The unit texts come from `assets/js/data.js`, the design files, cited papers and reference data (links in each unit) and stoichiometry.
- `src/site.js`: the plant site under and around the units (bundled into `assets/js/lab.js`): the platform (concrete slab with joints, plinths, walkways, trench covers, railing, stairs, light masts), the flow lines in the floor (electricity, water, hydrogen, CO₂, products) and the yard (ring road, substation, water intake, product storage with a loading bay, stop 11). Illustrative, not to scale, not a real plant layout.
- `src/world.js`: the Power-to-X landscape around the site (bundled into `assets/js/lab.js`): offshore and onshore wind with an offshore substation, solar fields, wave buoys and attenuators, the electrified farm (07), the plasma water plant (08), roads, and the power, water and ammonia lines that end at the site's substation, water intake and product storage. Stop 12 is an overview of the whole site with a legend of the line colours. All of it is illustrative, not to scale.

After editing any of them, rebuild its bundle:

```
npm i esbuild three@0.187.0
npx esbuild src/cad.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/cad.js
npx esbuild src/proc3d.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/proc3d.js
npx esbuild src/lab.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/lab.js
```

## Process bench
The panel under the 3D lab on the home page. A visitor picks a unit, moves the inputs and reads the results, the balance, the reactions, the equations with their current values, and the sources.

- `src/bench/models.js`: the calculations, with no page code. `src/bench/nasa7.js`: NASA polynomial coefficients for CO₂, CO, O and O₂, taken from Cantera's `nasa_gas.yaml`.
- `src/bench/units.js`: the seven units (wind and solar to fuel, PEM electrolyzer, PEM fuel cell, microwave plasma, gliding arc, DBD plasma, CO₂ capture). Each unit lists its inputs, result tiles, charts, equations, sources (`src`), limits (`lim`), links to pages of this site (`links`) and my LinkedIn posts on the topic (`posts`).
- `src/bench/ui.js`: tabs, sliders, tiles, the SVG charts (crosshair, keyboard arrows, data table under each chart) and the folding sections. `src/bench/fmt.js`: number formats.

Rule for every unit: each equation and parameter comes from a paper, a reference data set or my own published code, and that source is listed in the unit under "Sources and limits". Inputs that the bench does not predict (for example the conversion inside a gliding arc) are sliders, and the unit says so under "Limits".

Rebuild after editing:

```
npx esbuild src/bench/index.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/bench.js
```

The home page loads `assets/js/bench.js` when the panel comes near the screen. `index.html?unit=<unit id>#bench` opens the panel on one unit (ids: `plant`, `pem`, `fc`, `mw`, `ga`, `dbd`, `cc`); project and CAD pages link to their unit this way (table `BENCH_OF` in `assets/js/site.js`). In the 3D lab, "Run the numbers" in a stop's panel opens that stop's unit (table `BENCH` in `src/lab.js`), and "Show in the 3D scene" in the bench flies back to the stop.

## Posts
Posts are written in `posts/posts.json`. Each post has a `day` number, a type (`article`, `preprint`, `code`, `design`, `project`), a theme, its text, key figures, optional `math` (arithmetic on the numbers in the sources), optional `lit` (facts quoted from cited papers), and its `sources` as `[label, url]` pairs. Every number in a post comes from the sources listed with it.

`tools/publish_posts.py` publishes every post whose date has arrived in Copenhagen time. A post's date is `start + day - 1`, or its own `date`; nothing is published while `start` is `null`. It writes the post pages, the list in `posts.html`, the "Latest posts" section of `index.html` (between `<!--posts:...-->` markers), `feed.xml` and `sitemap.xml`. A run with nothing new changes no file. Removing a post from `posts.json` takes its page off the site at the next run.

`.github/workflows/daily-posts.yml` runs the publisher every morning at 05:37 UTC, once more at 07:23 UTC as a backup (GitHub can delay or drop a scheduled run), and whenever `posts.json` or the publisher changes on `main`. When there is something new it commits the pages, asks GitHub Pages for a build (commits pushed with the workflow token do not start one by themselves), waits for it, then notifies IndexNow. GitHub turns off scheduled workflows in a public repository after 60 days without activity; it can be turned back on in the Actions tab.

To preview: `python3 tools/publish_posts.py --today 2027-01-31` publishes as if it were that date (do not commit the result).

## Search engines
- Every project and design has its own static page with a unique title, description and canonical URL.
- The text that `assets/js/site.js` renders is also stored in each HTML file between `<!--pre-->` and `<!--/pre-->`, so crawlers that do not run JavaScript can read it. Browsers replace it with the live render. After editing `data.js` or `designs.js`, regenerate the pages and refresh these snapshots before publishing, so both stay the same.
- `index.html` carries schema.org `WebSite` and `ProfilePage` (Person) data, and `publications.html` a `ScholarlyArticle` list with DOIs.
- `robots.txt` allows all crawlers and points to `sitemap.xml`, which lists every page with its last change date. The 32-character `.txt` file at the root is the IndexNow key.
- `favicon.ico` and `assets/img/favicon-192.png` are the icons search engines can read (Google Search does not list SVG among its favicon formats).

three.js is MIT licensed.
