# mrezajbh.github.io

Personal website of Mohammadreza Jahanbakhsh. Static site on GitHub Pages. Page text is rendered from `assets/js/data.js` and `assets/js/designs.js`, and the same text is also stored in the HTML for search engines (see below).

## Pages
- `index.html`: home: the model plant (live 3D, twelve stops), about, research themes, the process bench (calculators for seven units), selected projects, latest articles and posts, the CAD line-up, contact
- `about.html`, `research.html`, `projects.html`, `publications.html`, `contact.html`. The wall at the top of `research.html` shows one picture for each article, preprint and code release and rearranges them by year, theme or kind (`output()` in `assets/js/site.js`); papers stand in the year they are cited with, code in the year of its first commit.
- `project-<project id>.html`: one page per project, filled from data (`project.html?id=<project id>` forwards to it)
- `literature.html`: three interactive charts of published data (CO₂ plasma results, CO₂-to-methanol catalysts, a year of wind and solar power by the hour), key papers by topic, and open datasets. A visitor can add a result of their own to the first two charts
- `game.html`: "Mill to Molecule", a strategy game on a living 3D map of Denmark from 1850 to 2050, with a chest of twenty letters; `game-book.html`: the technology book, 43 entries on how each plant and choice of the game works; `game-desk.html`: the engineer's desk, eight experiments; `game-lessons.html`: what the games of computer players and of visitors teach (see "The game")
- `cv.html`: the full printable CV (ATS-friendly)
- `designs.html`: the CAD lab, a line-up of all reactor designs at one scale and a card for each
- `design-<design id>.html`: interactive CAD viewer for one design (parts tree, explode, section, X-ray, notes, dimensions, versions); `design.html?id=<design id>` forwards to it
- `posts.html`: the Posts page; `post-<slug>.html`: one page per published post; `feed.xml`: Atom feed of the posts

Grants are shown only on `cv.html`.

## Editing content
All text lives in `assets/js/data.js`. To add a project, copy one object in the `projects` list, give it a new `id`, and fill in:
- `title`, `theme` (plasma, h2, co2, proc, energy, other), `year`, `summary`
- `results`: key figures shown as tiles
- `card` (optional): the bold line on the project card; without it the card shows the first entry of `results`
- `outputs`: `[label, url]` pairs (papers, code)
- `sections`: the detailed write-up, `{h: "Heading", p: ["Paragraph"], l: ["List item"], t: {head: ["", "Column"], rows: [["Row", "Value"]]}, img: "assets/img/file.jpg", cap: "Caption"}`

A new project also needs a picture, see "Pictures".

## CAD designs
Each design is one object in `assets/js/designs.js`: `id`, `nick` (short name for the CAD line-up), `family` (dbd, gad, mw), `title`, `kind`, `short`, `model` (`glb`, optional `glass`/`ghost`/`screen` name patterns, `layers`, `notes` beside the model, preferred `view`, `cut`: the axis of a section through the middle that the viewer opens with, `lift`: parts with a face in the plane of a face of a larger part, drawn a hair in front of it), `facts`, `notes`, `status`, `sources`, `renders`, and optional `versions`, `flow`, `calc`, `videos`, `project`.
Every fact on a design page comes from the design's own files or from the cited papers. Reconstructions of published reactors name their source.

Models: `assets/models/<id>.glb`, converted from the original STEP assemblies with Open CASCADE (part names and colours kept, metres, Y-up), then `gltf-transform dedup` and `gltf-transform meshopt`. Renders and clips from the design packages: `assets/img/cad/<id>/`, `assets/media/`.

"Taken apart": while a visitor scrolls, the page of a design shows the model coming apart, at the end with the names and sizes of its parts. The pictures are rendered from the same CAD (`assets/apart/<id>/`: 36 steps as `<step>-2000.avif`, `<step>-1200.avif` for phones, the two ends also 2880 pixels wide, `end.webp` for browsers without AVIF). `assets/js/apart-data.js` lists the designs that have them, with the places of the names. With reduced motion, without JavaScript, in print and in browsers without AVIF only the last picture is shown.

## Pictures
All pictures are path-traced with Blender Cycles. Browsers load them as AVIF in the width that suits the screen; the WebP file beside them is for browsers without AVIF, and it is the address that search engines read.

- Every project has its own picture: `assets/img/pj/a/<project id>-<width>.avif` (600, 900, 1200 and 2000 pixels wide, 4:3), `assets/img/pj/<project id>.webp` (1200 × 900), `assets/img/pj/s/<project id>.webp` (600 × 450) and `assets/img/pj/og/<project id>.jpg` (1200 × 630, link previews). `pic()` in `assets/js/site.js` and `photo()` in `tools/publish_posts.py` write the picture tags. Its backdrop has the colour of the project's theme. The project page labels it "Illustration", or "Rendering of my CAD model" where it shows one of the CAD designs. A paper or code release that has no project page, or shares it with another work, has a picture of its own in the same folders (table `OWN` in `assets/js/site.js`); on the project page it stands beside the section or the list of outputs.
- Every project also has a second, wide picture, its scene from close by: `assets/img/pj/n/<project id>-<width>.avif` (700, 1200, 1800 and 2560 pixels wide, 2:1) and `<project id>.webp` (1200 × 600). It stands between the work and the background reading of the project page.
- The main pages have a share picture of their own in `assets/img/og/` (1200 × 630), composed of pictures of the site; sites that preview links show it.
- The Tools page and every tool page have one too: `assets/img/og/tools.jpg` and `assets/img/og/tool-<id>.jpg`. Each is made from the built pages: a chart as the tool page draws it, the title of the page, and the line of checks that the Tools page prints for the tool. Where the chart shows results of others, the picture names them with their licence. `assets/img/og/tool-cards.json` records what each picture shows. `tests/share.test.mjs` (part of `npm test`) fails when a tool page has no picture, when a picture is not 1200 × 630, when a page does not name its picture with a text, when the title or the line of checks has changed since the picture was made, or when a credit is not in `assets/data/LICENSES.md`.
- Every CAD design has a studio rendering of its own geometry: `assets/img/cad/a/<id>-<width>.avif`, `shot/<id>.webp` (1200 × 900), `thumbs/<id>.webp` (800 × 600), `apart/<id>.webp` and `apart/a/<id>-<width>.avif` (taken apart; the card shows it while the pointer is on it) and `og/<id>.jpg`. Cut faces are orange. The close-ups of a design page are `c/<id>-<view>-<width>.avif` (600 to 2000 pixels) and `.webp`, listed with their captions as `details` in `assets/js/designs.js`; a picture may cut or hide parts, and none is added. `assets/img/cad/lineup-<width>.avif` and `.webp` show all designs side by side at one scale.
- The label of a head picture ("Illustration", "Rendering of my CAD model") opens the whole picture full screen; a click there enlarges it to its full size (`openPics()` in `assets/js/site.js`). Without scripts the label is a link to the file.
- The code lists of the Publications and Research pages show the picture of the work or of the project that lists it among its outputs, or a tile with the language.
- `assets/js/pics.js` holds the backdrop colour at the left edge of each picture (`NEAR`: of the close-ups). A page header continues that colour to the left of the picture, and a card shows it until its picture has loaded.
- `posts/pictures.json` names the picture of each post. Below its text a post shows a second one: the wide picture of the same project, or, for a post about a CAD design, the close-up that the file names (`detail`), with the caption of the design page (`close_up()` in `tools/publish_posts.py`).
- `assets/img/tl/<tool id>-<width>.avif` and `<tool id>.webp`: the pictures of the tools on the Tools page (16:10). No card of a group stands alone in a row: the first cards become wide, with the picture beside the text (`.tgrid.rows` in the style sheet). Five tool pages without a calculator picture open with theirs. They are illustrations.
- `assets/img/bench/`: the pictures of the units in the process bench (`<unit>` 2560 pixels wide, `<unit>-s` 1280, `<unit>-m` for phones; `-off` is the unlit unit). `assets/img/bench/run/`: stills of the same units at work with their molecules, at the inputs the bench starts with; project and CAD pages lead to the bench with them. `assets/img/etc/`: single pictures, such as the pipe on the page "Page not found".
- `assets/img/xs/<key>.avif` and `.webp` (336 × 252): the small pictures beside the results of the search box, made from the pictures above. Keys: `pj-<project id>`, `cad-<design id>`, `tl-<tool id>`, `page-<name>`.
- `assets/img/map/`: relief maps of the About page (the route is a layer of its own, `route*-line*`, and is drawn when the map comes on the screen) and of the Contact page, as AVIF in several widths with WebP as fallback. Heights: SRTM and GMTED2010 (U.S. Geological Survey), for Denmark also EU-DEM (produced using Copernicus data and information funded by the European Union), sea depths ETOPO1 (NOAA), exaggerated as the page says. Coastlines: Natural Earth. The places and their positions are in the table `ROUTE` in `assets/js/site.js`.
- `tests/pictures.test.mjs` (part of `npm test`): every file of `assets/` that a page names exists, a picture that is offered in several widths has the widths that the page states, the model of the home page finds its geometry and maps, and a post about a CAD design shows a close-up of that design with the caption of the design page.

## Look
`assets/css/site.css` holds the styles of the site, `assets/css/cv.css` the site look of `cv.html` (it prints as a plain CV). The colours are variables at the top of `site.css`, one set for light and one for dark. The visitor's system decides which one is used; the switch in the header overrides it and is remembered in that browser only. Orange is kept for the main button, active marks, links and the cut faces of the CAD. Chemical formulas are written with plain numbers in the data ("CO2"); `formulas()` in `site.js` and in `tools/publish_posts.py` sets the numbers low on the page. While a page is scrolled, the picture of its header moves a little slower than the text (scroll-driven animations at the end of `site.css`; browsers without them and visitors who prefer reduced motion get a still picture).

Fonts, served from `assets/fonts/`: Archivo (text and headings) and STIX Two Text (paper titles and equations), both under the SIL Open Font License 1.1.

## 3D code
- `src/cad.js`: the CAD viewer of the design pages (parts tree, explode, section, X-ray, notes, dimensions); loads the GLB files. While something moves it draws one quick picture per frame. At rest it draws the same view up to 64 times with shifted lights and averages the pictures, which gives soft shadows and smooth edges. The surfaces follow the part names (table `LOOK`): a part that is round about an axis carries the marks of the lathe, the others are milled along their length. Outer edges are rounded in the shading only, never in the model, and the floor mirrors the model softly. Where a section runs through material is counted along every line of sight, so the cut faces stay whole where two parts of the CAD overlap. Faces of two parts in one plane do not flicker through each other: the front of the view stands as far from the eye as the parts allow, the parts named in `lift` are drawn a hair nearer to the eye, and glass gives way to solid parts. Without a graphics unit the viewer takes fewer pictures.
- `src/apart.js`: the "Taken apart" part of the design pages: shows the picture that belongs to the scroll position and draws the lines to the names.
- `src/plant.js`: the model plant on the home page, with twelve stops: views, texts, number pins, the turning rotors, the sea and the moving flow lines. Day and night follow the light or dark look. The sun and the moon throw their shadows in the browser (one shadow map for everything that stands still; the shadows of the turning blades are worked out point by point), and the fine structure of the surfaces (grass, paving, solar cells, gratings, corrugated packing, brushed metal) is drawn by the shader and fades out before it gets finer than the screen. The viewer times its own pictures: on slow graphics it takes simpler shadows, then fewer pixels, and without a graphics unit the model stands still until the visitor presses play. Units 01 (DBD reactor) and 02 (three-pass microwave reactor) are my CAD, unit 09 has the dimensions of the catalyst bed and ring pellet of that CAD. Everything else is illustrative, not to scale and not a real plant layout. The texts come from `assets/js/data.js`, the design files, cited papers, reference data (links in each stop) and stoichiometry.
- `assets/models/plant-2.bin`: the model plant, gzip-compressed: one merged mesh of the buildings and units, and 41 parts that stand on the site more than once (trees, valves, flange joints, solar tables and so on) with their places. The soft light (sky, lamps, light from neighbouring surfaces) is path-traced in Blender for day and for night and stored with it. `assets/img/plant/`: `ground-day.webp` and `ground-night.webp` (light of the ground), `shade.webp` (soft shade under the model), `shore.webp` (distance to the shore, for the waves), and `day` and `night` (AVIF in four widths, WebP in two), the pictures shown until the scene has loaded and where WebGL is not available.

After editing one of the sources, rebuild its bundle:

```
npm i esbuild three@0.187.0
npx esbuild src/cad.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/cad.js
npx esbuild src/plant.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/plant.js
npx esbuild src/apart.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/apart.js
npx esbuild src/world/index.js --bundle --format=esm --minify --target=es2020 --define:DEBUG=false --outfile=assets/js/game/world.js
```

## Process bench
A panel on the home page. A visitor picks a unit, moves the inputs and reads the results, the balance, the reactions, the equations with their current values, and the sources. Each unit also has a page of its own (see "Pages of the units" below).

- `src/bench/models.js`: the calculations, with no page code. `src/bench/nasa7.js`: NASA polynomial coefficients for CO₂, CO, O and O₂, taken from Cantera's `nasa_gas.yaml`.
- `src/bench/units.js`: the seven units (wind and solar to fuel, PEM electrolyzer, PEM fuel cell, microwave plasma, gliding arc, DBD plasma, CO₂ capture). Each unit lists its inputs, result tiles, charts, equations, sources (`src`), limits (`lim`), links to pages of this site (`links`) and my LinkedIn posts on the topic (`posts`).
- `src/bench/stage.js`, `src/bench/scenes.js`: the large picture at the top of each unit with the molecules, electrons and light that move through it. They enter, react and leave at the rates of the calculation (the picture says how many moles one drawn molecule stands for); their size is not to scale.
- `src/bench/ui.js`: tabs, sliders, tiles, the SVG charts (crosshair, keyboard arrows, data table under each chart) and the folding sections. `src/bench/fmt.js`: number formats.

Rule for every unit: each equation and parameter comes from a paper, a reference data set or my own published code, and that source is listed in the unit under "Sources and limits". Inputs that the bench does not predict (for example the conversion inside a gliding arc) are sliders, and the unit says so under "Limits".

Rebuild after editing:

```
npx esbuild src/bench/index.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/bench.js
```

The home page loads `assets/js/bench.js` when the panel comes near the screen. `index.html?unit=<unit id>#bench` opens the panel on one unit (ids: `plant`, `pem`, `fc`, `mw`, `ga`, `dbd`, `cc`). A choice of the unit can follow in the address: `index.html?unit=ga&geo=flat#bench`. In the model plant, "Run the numbers" at a stop opens that stop's unit (table `BENCH` in `src/plant.js`), and "Show in the 3D scene" in the bench goes back to the stop.

### Pages of the units
Each unit has a page of its own, named in the unit as `page`: `tool-wind-solar-fuel.html`, `tool-pem-electrolyzer.html`, `tool-pem-fuel-cell.html`, `tool-microwave-plasma-co2.html`, `tool-gliding-arc-co2.html`, `tool-dbd-plasma-ammonia.html` and `tool-co2-capture-minimum-work.html`.

- The page loads the same bundle. Its root element has `data-solo` and `data-unit`, and `src/bench/index.js` starts the bench there by itself: one unit, no tabs, the name of the unit as the `h1`.
- Every input that is not at its default stands in the address (`tool-pem-fuel-cell.html?j=1.2&T=80`), under the id it has in `units.js`. A number from the address is moved into the range of its slider and onto one of its steps. The address is written when the inputs have rested for a moment, and "Copy link" copies it.
- The page as written holds the picture and the text of the unit, the section "How it is computed" with the equations and their values at the inputs the page opens with, the checks, the limits and the sources, so it reads without JavaScript. When the bench starts, it takes "How it is computed" into its panel, where the values follow the inputs.
- Project and CAD pages lead to the page of their unit with its picture (table `BENCH_OF`, `UNIT_PAGE` and `benchCard()` in `assets/js/site.js`); the planar gliding arcs open with `?geo=flat`.

## Tools
`tools.html` lists every calculator, model and chart of the site by field. Eleven tools have a page of their own (the seven units of the process bench and the four tools below), `tool-<id>.html`, with inputs, key figures, charts with a table under each, the equations, a table of checks, sources and limits. The inputs stand in the address of the page, so a link keeps them.

- `src/tools/thermo.js`: NASA polynomials of 15 gases (GRI-Mech 3.0, `gri30.yaml`) and of graphite (`graphite.yaml`), as distributed with Cantera 3.2.0. Reference pressure 1 atm.
- `src/tools/equilibrium.js`: chemical equilibrium of an ideal gas with pure solids by minimising the Gibbs energy, and the standard values of a reaction. No page code, so the tests can load it.
- `src/tools/equilibrium-ui.js`: the page "Reaction equilibrium" with its 12 reaction systems (`SYSTEMS`).
- `src/tools/plant-ui.js`: the page "Ammonia plant explorer". It computes nothing: it shows 24 stored runs of my sizing model (`assets/data/ammonia-plant.json`, and the year of each run in daily sums in `assets/data/ammonia-plant/`). The model is the notebook `Untitled104.ipynb` in `mrezajbh/mrezajbh`. The weather files of Renewables.ninja (CC BY-NC 4.0) are not in this repository.
- `src/tools/cost.js`: the annuity of an investment, the levelized cost of a unit of output, the cost of a product that buys its inputs (`synthesis`), and the chain from a source of electricity through the electrolyzer to the ammonia plant (`chain`). No page code. `src/tools/cost-ui.js`: the page "Levelized cost of electricity, hydrogen and ammonia". Its sliders start at published values in `assets/data/levelized-cost.json`, which `tests/reference/technology_data.py` reads from the PyPSA technology data, version 0.16.0 (doi:10.5281/zenodo.24315236), and from three input files of that release: the two workbooks of data sheets of the Danish Energy Agency and the Eurostat spreadsheet of consumer prices. Each value keeps the source that the data name for it. Wind turbines at sea are built from data sheet 21 and the amounts that the ammonia plant takes in from data sheet 103; the script stops if it cannot reproduce the rows of the cost table for the same plants from these data sheets and the rise of prices. In the address, `t` is the plant (`wind`, `offshore`, `pv`, `pv-tracking`, `electrolysis`, `ammonia`), `y` the year of the cost data, `s` the source of electricity for hydrogen and ammonia, `a=0` leaves out the air separation unit, `g` is an own price of hydrogen, and each slider that was moved keeps its value.
- `src/tools/gas.js`: the properties of six pure gases from their reference equations of state (the Helmholtz energy with its derivatives, written out by hand), and a compressor of several stages with coolers. No page code. `src/tools/gas-ui.js`: the page "Gas compression". The coefficients are in `assets/data/gas-eos.json`, which `tests/reference/coolprop_gases.py` copies from the fluid files of CoolProp 8.1.0 without rounding. The upper temperature of each gas is the one that the paper of its equation states. Oxygen is not offered: its equation is stated valid up to 300 K only.
- `src/tools/ui.js`: what the tool pages share: number formats, form fields, the line chart with guide, tooltip and keyboard arrows (lines that lie on each other at every point, to less than a pixel, are drawn as one striped line in the colours of all of them, and a note under the chart names them), tables (one that is wider than its box takes the keyboard focus and shades the side that hides columns), the link that keeps the inputs, and the CSV download.

Rebuild after editing:

```
npx esbuild src/tools/index.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/tools.js
```

Project pages link to their tools through the table `TOOL_OF` in `assets/js/site.js`. The row of a paper, preprint or code release repeats the first of these tools and the calculator of its project (`toolsOf()`), wherever such a row stands: on `publications.html`, `research.html` and the home page. `publications.html#models` leads to the Tools page and keeps the code that is only for download.

### Checks
Every tool page has a table "Checks": what was compared, with what, and the result as a number. The numbers are not typed by hand.

- `tests/checks.mjs` computes them and `npm run checks` stores them in `assets/data/checks.json`, from where the pages take them.
- `npm test` (Node 22, and Python 3 for the check of the search index; no packages needed) fails if a value is over its limit, if the stored file is out of date, if one of the 12 reaction systems does not converge somewhere in its range, if the gas compression gives neither a result nor a reason somewhere in the range of its sliders, or if an input without an answer is accepted. GitHub runs it after every change (`.github/workflows/tests.yml`).
- The checks of the levelized cost use the examples in the documentation of PyPSA, the stored runs of my ammonia model (a linear program in Python with the same cost data), data sheets 21, 86 and 103 of the Danish Energy Agency, and the ammonia chapter of the catalogue of these data sheets (Technology Data – Renewable fuels, version 0014: the electricity of a green ammonia plant in table 1 and the example of the data sheet). For ammonia they also hold the amounts of hydrogen and nitrogen to the stoichiometry of N₂ + 3 H₂ → 2 NH₃, the energy in a tonne of ammonia to the heat of its reaction with oxygen, and the sum of the three steps of every chain to the cost that the page shows.
- `tests/data/equilibrium-cantera.json`: 1,100 reference states computed with Cantera by `tests/reference/cantera_equilibrium.py`. `tests/data/janaf.json`: formation values of five species from the NIST-JANAF tables, with the address of each table.
- `tests/data/gas-coolprop.json`: 728 states, 1,188 compressor stages and 679 whole compressors of the six gases, computed with CoolProp 8.1.0 by `tests/reference/coolprop_gases.py`. The page "Gas compression" evaluates the same equations of state with its own code, so the two must agree to rounding. The least work for hydrogen is also compared with record 9013 of the hydrogen program of the US Department of Energy.
- `tests/data/methanol-limit.json`: 756 equilibrium mixtures of CO₂, H₂, CH₃OH and H₂O, found with the equilibrium solver of Cantera 3.2.0 by `tests/reference/cantera_methanol.py`, which also asserts that the polynomials in `assets/data/co2-methanol.json` are those of Cantera's `nasa_gas.yaml`. The limit of the methanol chart (`assets/js/methanol-limit.js`) solves the law of mass action of one reaction with its own code, so the two must agree to rounding. Two more checks compute the lines of the chart and the limits in the table file again. Before 23 December 2026 the lines had been computed at t + 273 K; at t + 273.15 K they moved by at most 0.06 percentage points.
- The units of the process bench: `tests/data/co2-cantera.json` holds 123 equilibrium states and 300 mixtures with their reaction rates for the microwave plasma unit, computed with Cantera by `tests/reference/cantera_co2.py`; `tests/data/opem-amphlett.json` holds 1,296 states of the fuel cell model, computed with OPEM 1.4 by `tests/reference/opem_amphlett.py`. The other checks of the units compare with published values (named in each check), with constants of CODATA 2018 and with balances that must close.
- The comparison with Cantera found an error on 23 December 2026: the NASA polynomials hold the standard state at 1 atm, and `src/bench/models.js` had used them with pressures in bar. `P0` in that file is the correction.

Rule for every tool: equations and data come from a source that is named on the page, nothing is fitted, and what a tool cannot say stands under "Limits".

## Literature and data
- `assets/js/library.js` (generated): `PAPERS` (DOI, title, authors, journal, year, volume, pages, citations, Creative Commons licence of the published version, free copy), `DATA` (datasets: name, owner, content, terms of use, address, group, article) and `TOPICS` (theme, papers with the most cited first, datasets, projects). Every record and citation count was read from Crossref, and the free copies from OpenAlex, on the day in `AS_OF`. No abstracts are stored.
- `assets/js/literature.js`: the page `literature.html` (tabs of the charts, papers by year, search, theme filter, topics, datasets) and the block "Key papers / Data" of each project page. `literature.html?theme=<theme>`, `?q=<words>`, `?open=1`, `#x-plasma`, `#x-methanol`, `#x-year`, `#<topic id>` and `#d-<dataset id>` lead to a part of it. `?mp=<conversion>_<efficiency>` puts a result of the visitor on the chart of CO₂ plasmas, `?mm=<temperature in °C>_<yield>_<pressure in bar>_<H₂ per CO₂>` on the chart of methanol catalysts. Each theme opens with a picture (`themeHead()` in `assets/js/site.js`, shared with the Research page; the projects whose pictures stand there are in `HEAD`).
- The papers are background reading on the topics of a project, chosen for their fit and their citations. They are not the reference list of the work.
- `assets/js/charts.js`: the three charts. Each loads its file when its tab is first opened: `assets/data/co2-plasma.json` (1,329 results), `co2-methanol.json` (771 results with the thermodynamic limit) and `west-denmark-2025.json` (8,760 hours). The same data as CSV files, and the tables under the charts, are written into the page. Under the first two charts a visitor can type a result of their own (`own` in `scatter`): it is drawn as a diamond among the published results, the page counts how many of the results in view are higher, and the result is kept in the address of the page. Nothing of it is sent anywhere. `assets/js/methanol-limit.js`: the highest yield of methanol at equilibrium for any temperature, pressure and gas mixture, from the NASA polynomials that `co2-methanol.json` holds under `thermo` (the lines of the chart come from the same polynomials). No page code. `src/bench/measured.js`: measured curves and published values that the process bench shows next to its models. Sources, licences and changes: `assets/data/LICENSES.md`.

## The game
`game.html` runs in the browser alone. All rules are in `assets/js/game/`, without page code, so that Node plays the same game:
- `data.js`: the numbers (people, needs, greenhouse gases, prices, plants, farms, the 13 areas, wind, sun, use and price of power of 2025 every three hours). Every number has a source on the page.
- `engine.js`: `start()`, `step(state, plan)` for one decade, `result(state)`. It counts the energy, the money and all greenhouse gases of a decade, and the warming they would cause if the whole world lived that way. There is no chance in it: the same plans give the same game.
- `policy.js`: the plan of the real Denmark for each decade (`history`) and the adviser. `code.js`: a game as a short text (the version of the rules, then four characters for each choice), checked when it is read. Texts of the first edition are read too and played with the rules of today. `names.js`, `news.js`: words, and what really happened in each decade.
- `shares.js`: how far each choice went in a game, by era or by decade. The end of a game and the program that learns use the same file. `strips.js` shows these shares beside those of the best game.
- `story.js`: the twenty letters of the chest, one for each decade: the thing (picture in `assets/img/game/chest`), the text, three or four choices and what each one fixes in the plan, and the true facts with their sources. The family is invented, the page says so.
- `council.js`: the three advisers. Each one searches for a plan by playing the decade and the next one in the engine and changing one thing at a time; `guide.js` holds the first try, taken from the best games of the computer players. `ask.js` runs the search in workers (`council-worker.js`), or in short pieces on the page.
- `ui.js`: opens the game over the whole window, follows the clicks and plays. `state.js`: what is played and planned. `views.js`: what the panel shows. `stage.js`: the map and the names of the towns; it loads the living 3D map (`world.js`, built from `src/world`) or, where the browser cannot draw it, the still map (`flat.js`, `map.js`). `look.js` says what of a game the 3D map shows.
- `charts.js`, `icons.js`, `fmt.js`, `store.js`: charts, icons, numbers, and the storage. `store.js` keeps an unfinished game in the browser and sends a finished one only when the visitor presses "Save my game".
- `how.js`: "How it works" in the game: takes an entry out of the page `game-book.html` and shows it over the map, so that each text stands in one place only. `book.js`: the list of entries on that page. `desk.js`, built from `src/desk`: the eight experiments, on `game-desk.html` and in the game; `src/desk/math.js` holds the equations without page code:

```
npx esbuild src/desk/index.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/game/desk.js
```

`assets/models/denmark-2.bin` holds the 3D map (relief, coast, roads, places, 98 small models, gzip-compressed), `assets/img/game/world` its colours. They come from the same open data as the still map.

Saved games go to a Cloud Firestore database in the Netherlands: a time, a version and the text of the game, no name. Its rules let anyone add and read games, but not change or delete one. The pages never read the database.

`tools/game/` learns from games: `features.mjs` (what a game chose in each era, from `shares.js`), `trees.mjs` (boosted decision trees and the worth of a choice), `lessons.mjs` (the numbers that the page shows), `random.mjs` (games by chance). `node tools/game/learn.mjs` reads the saved games, plays each one again as a check and writes `assets/data/game-players.json`; `--csv <file>` also writes a table of all choices, for other models. The workflow "What the games teach" runs it once a day. `assets/data/game-lessons.json` holds the findings from the games of the computer players.

Checks: `tests/game-checks.mjs` (the numbers on the page: CO₂ and all greenhouse gases of the real path against the statistics, power balance, replay; `tests/data/game-denmark.json` holds the statistics) and `tests/game.test.mjs`; `tests/desk-checks.mjs` (the experiments of the desk against known results) and `tests/book.test.mjs` (every plant and technology of the game has its entry, every experiment starts unsolved and can be solved). Map data, sources and licences: `game.html#sources` and `assets/data/LICENSES.md`.

## Posts
Posts are written in `posts/posts.json`. Each post has a `day` number, a type (`article`, `preprint`, `code`, `design`, `project`), a theme, its text, key figures, optional `math` (arithmetic on the numbers in the sources), optional `lit` (facts quoted from cited papers), and its `sources` as `[label, url]` pairs. Every number in a post comes from the sources listed with it.

The newest post is shown large in the list. The page of a post opens with the picture of its project or design (`posts/pictures.json`), whose backdrop continues behind the title. The key figures (`points`) stand beside the text with the number shown large; `figure()` in the publisher picks that number and leaves the wording as it is.

`tools/publish_posts.py` publishes every post whose date has arrived in Copenhagen time. A post's date is `start + day - 1`, or its own `date`; nothing is published while `start` is `null`. It writes the post pages, the list in `posts.html`, the "Latest posts" section of `index.html` (between `<!--posts:...-->` markers), `feed.xml` and `sitemap.xml`. A run with nothing new changes no file. Removing a post from `posts.json` takes its page off the site at the next run.

`.github/workflows/daily-posts.yml` runs the publisher every morning at 05:37 UTC, once more at 07:23 UTC as a backup (GitHub can delay or drop a scheduled run), and whenever `posts.json` or the publisher changes on `main`. When there is something new it commits the pages, asks GitHub Pages for a build (commits pushed with the workflow token do not start one by themselves), waits for it, then notifies IndexNow. GitHub turns off scheduled workflows in a public repository after 60 days without activity; it can be turned back on in the Actions tab.

To preview: `python3 tools/publish_posts.py --today 2027-01-31` publishes as if it were that date (do not commit the result).

## Search
The magnifier in the header, the key `/` and Ctrl+K open a search of the whole site. It runs in the browser: nothing that is typed leaves it, and no service outside the site is used.

- `tools/search_index.py` writes the index, `assets/data/search.json`, from the pages themselves: every page that `sitemap.xml` lists, with its title, its description and its text in sections. The index holds nothing that a page does not show. Each topic of the literature page (with its key papers) and each tool of the Tools page that lives on another page is an entry of its own. Pages that only list other pages (home, projects, posts, CAD lab, research, tools) are found by title, description and headings, and the resume by its title. Run it after the pages and their snapshots are written; `--check` fails when the index is out of date. The daily post job runs it too, so a new post is found from its first day. An entry also names the small picture that stands beside it (`p`, a file of `assets/img/xs/`): the one that its page opens with, for a topic the one of its theme.
- `assets/js/search.js`: the matching (`plain`, `find`, `piece`, `quote`; no browser needed) and the dialog. Text is compared in lower case without marks; CO₂ is found as `co2`, a `z` counts as an `s` (electrolyser, electrolyzer), a plural also finds its singular, and `2.45` or `1,134` is one word. A word is found at the start of a word only. Every word of the query must be found in an entry; where no entry holds all of them, those that hold some are shown and the dialog says so. A word counts most in the title, then in a heading, the description and the text; pages of my own work come before lists of papers.
- A result opens the section that holds the words: by its anchor where the section has one, and with a text fragment (`#:~:text=`), which lets the browser scroll to the words and mark them. A browser without text fragments opens the anchor or the page.
- `assets/css/search.css` is loaded with the index when the search is first opened. On `cv.html`, which has its own style sheet, the dialog brings its own colours.
- `tests/search.test.mjs` (part of `npm test`): the index is the one the pages give today, every entry opens a file and every anchor an id that exists, every entry has its small picture, the comparison of words behaves as described, and known queries find their page first.

## Search engines
- Every project and design has its own static page with a unique title, description and canonical URL.
- The text that `assets/js/site.js` renders is also stored in each HTML file between `<!--pre-->` and `<!--/pre-->`, so crawlers that do not run JavaScript can read it. Browsers replace it with the live render. After editing `data.js` or `designs.js`, regenerate the pages and refresh these snapshots before publishing, so both stay the same.
- `index.html` carries schema.org `WebSite` and `ProfilePage` (Person) data, and `publications.html` a `ScholarlyArticle` list with DOIs.
- `robots.txt` allows all crawlers and points to `sitemap.xml`, which lists every page with its last change date. The 32-character `.txt` file at the root is the IndexNow key.
- `favicon.ico` and `assets/img/favicon-192.png` are the icons search engines can read (Google Search does not list SVG among its favicon formats).

## Licences
Measured data and published results from other sources keep the licence of their owner: see `assets/data/LICENSES.md`. three.js is MIT licensed. The two font families are under the SIL Open Font License 1.1 (texts in `assets/fonts/`).
