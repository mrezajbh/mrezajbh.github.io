# mrezajbh.github.io

Personal website of Mohammadreza Jahanbakhsh. Static site on GitHub Pages. Page text is rendered from `assets/js/data.js` and `assets/js/designs.js`, and the same text is also stored in the HTML for search engines (see below).

## Pages
- `index.html` opens with a ten-chapter 3D tour of the Power-to-X plant. The homepage also includes the profile and CAD gallery, selected projects, research search, twelve research stops in the same model, a process bench with seven calculators, latest articles and posts, the CAD line-up and contact details.
- `about.html`, `research.html`, `projects.html`, `publications.html`, `contact.html`. The wall at the top of `research.html` shows one picture for each article, preprint and code release and rearranges them by year, theme or kind (`output()` in `assets/js/site.js`); papers stand in the year they are cited with, code in the year of its first commit.
- `project-<project id>.html`: one page per project, filled from data (`project.html?id=<project id>` forwards to it)
- `literature.html`: three interactive charts of published data (CO₂ plasma results, CO₂-to-methanol catalysts, a year of wind and solar power by the hour), key papers by topic, and open datasets. A visitor can add a result of their own to the first two charts
- `game.html`: "Mill to Molecule", a strategy game on a living 3D map of Denmark from 1850 to 2050: pieces are dragged onto the map, builders are sent to the towns, three agents play beside the visitor or play on by themselves, layers colour the map by one number, a technology tree shows what leads to what; with a chest of twenty letters, in fourteen worlds, four of them from research papers, and five questions of science; `game-book.html`: the technology book, 45 entries on how each plant and choice of the game works; `game-desk.html`: the engineer's desk, eight experiments; `game-theory.html`: the theory behind the game, with twenty machines against the limits of nature, electrons in a plasma, the climate experiment of 2008 to play, and the numbers of a game opened equation by equation; `game-lessons.html`: what the games of computer players and of visitors teach (see "The game")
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
### Homepage CAD gallery
Below the [plant tour](#power-to-x-plant-tour), `#profile` contains a gallery of eight CAD assemblies. The MRGAP plasmatron is the first image and link in `#assembly`. The other seven designs stay in `template#plates` until requested. `assets/js/studio.js` supports swipes, arrow keys and buttons. It updates the caption from the localized image description and changes the viewer link only after the new image decodes.

Direct links to `#viewer` skip the scroll animation above the CAD viewer. In `src/apart.js`, the full frame sequence loads when the visitor scrolls back to it. Visits from the top of a design page still preload the frames as the section approaches.

If the external page builder regenerates the pre-gallery layout, run `node tools/studio/restore.mjs` **before committing**, while the local Git `HEAD` still has the redesigned homepages. This optional command checks all three language versions and restores the known older layout to the current design. It preserves new posts, profile links and unrelated page content. It stops before writing if it encounters unfamiliar layout changes. After a restore, run `node tools/i18n/pages.mjs`, `python3 tools/search_index.py` and `npm test`. The normal daily posts job already preserves the gallery.

To reproduce the images, run the following from the root of a Git checkout. The renderer uses Blender Cycles via Python and defaults to NVIDIA OptiX. Set `DEVICE=NONE` for CPU rendering. The source meshes come from the same GLB files as the viewers. The studio finish and exploded spacing are illustrative. Selected covers, internal volumes and supports are hidden to reveal the parts. Geometry, scale relationships within the parts and the interactive models are unchanged.

```sh
npm install --no-save --no-package-lock --prefix tools/studio meshoptimizer@1.3.0 @napi-rs/canvas@1.2.1 wawoff2@2.0.1
node tools/studio/unpack.mjs
uv run --python 3.13 --no-project --with bpy==5.3.1 --with numpy --with Pillow tools/studio/render.py
node tools/studio/share.mjs
```

By default the renderer writes eight 2400 × 1800 transparent PNG masters to `.git/studio/` and 960 and 1920 pixel WebP versions to `assets/img/studio/`. Pass a design id to render just one assembly. The gallery serves the WebP versions. The final command uses the MRGAP master and the site's Archivo font to draw the 1200 × 630 link preview shared by the three homepages. The gallery icons are from Lucide 0.468.0, with the license in the sprite.

### Other images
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
`assets/css/portfolio.css` is loaded after the base style sheet and shared across languages. It controls the navigation, CAD gallery, directory and detail layouts and research and lab features. The screen styles of the standalone CV live in `assets/css/cv.css`. The print layout is independent.

The shared screen styles scale page titles, section spacing and previews with the viewport. The category menu in `assets/js/navigation.js` highlights the parent directory on detail pages. Use the arrow keys to move through a group and Escape to close it. On phones, the project and post lists offer the same categories and result counts in a selector. The tool finder keeps the full subject titles in its search index.

The homepage has an **On this page** index after the profile. `assets/js/reading.js` links to the existing sections in page order, adding stable anchors where none exist. Links to the sections below the lab stay in place as the calculator loads, until the reader starts navigating. The index collapses on small screens.

`assets/css/site.css` holds the styles of the site, `assets/css/cv.css` the site look of `cv.html` (it prints as a plain CV). The colours are variables at the top of `site.css`, one set for light and one for dark. The visitor's system decides which one is used; the switch in the header overrides it and is remembered in that browser only. Orange is kept for the main button, active marks, links and the cut faces of the CAD. Chemical formulas are written with plain numbers in the data ("CO2"); `formulas()` in `site.js` and in `tools/publish_posts.py` sets the numbers low on the page. While a page is scrolled, the picture of its header moves a little slower than the text (scroll-driven animations at the end of `site.css`; browsers without them and visitors who prefer reduced motion get a still picture).

Fonts, served from `assets/fonts/`: Archivo (text and headings) and STIX Two Text (paper titles and equations), both under the SIL Open Font License 1.1.

## Power-to-X plant tour

The homepage opens at `#plant-story`. Scrolling forward or back moves the camera through one WebGL model. The same geometry stays in place as the camera travels from the turbines to the server racks, up to the roof and out to the harbour. Drag to rotate the model. **Skip tour** moves directly to the profile and CAD gallery.

Choose a chapter with the buttons or use the left and right arrow keys while the tour has focus. Small screens have a scene picker. Selecting a chapter updates the address so the view can be bookmarked. With reduced motion enabled, visitors select chapters manually. The older `#plant-tour` link still opens the overview.

| Chapter | Homepage bookmark | Blender view |
| --- | --- | --- |
| Overview | `#plant-story` | `coast` |
| Offshore wind | `#plant-wind` | `wind` |
| Solar power | `#plant-solar` | `solar` |
| Battery stations | `#plant-batteries` | `storage` |
| Data center | `#plant-datacenter` | `datacenter` |
| Rooftop cooling | `#plant-cooling` | `cooling` |
| Operators | `#plant-operators` | `crew` |
| Road transport | `#plant-transport` | `road` |
| Ammonia shipping | `#plant-shipping` | `port` |
| Ship-to-ship bunkering | `#plant-bunkering` | `bunkering` |

`assets/js/plant-story.js` handles bookmarks, the chapter controls and the English, Danish and Arabic captions. The opening headline and description come from the localized homepage. The camera route and interpolation live in `assets/js/plant-tour.js`. Keep the route, bookmarks and captions in the same order. `assets/css/plant-story.css` controls the sticky frame and scroll distance.

`watchPlant` in `assets/js/studio.js` loads the viewer once. The opening tour borrows `#stage` and returns it to `#hero` when the tour leaves the screen. The twelve research stops there include equipment details, references and links to the process bench. A calculator can request a stop before the viewer finishes loading.

### Blender fallback illustrations

When Data Saver is on or the 3D model cannot load, the overview keeps the 800-pixel campus preview. Choosing a later chapter loads its 960-pixel Blender illustration on demand. The research stops remain available as text. Separate scenes show battery storage, the server hall, rooftop dry coolers, the export berth and bunkering.

To reproduce the ten 3840 × 2160 images in a Git checkout, use Python 3.13 with `bpy==5.3.1`, NumPy and Pillow. Run these commands from the repository root.

```sh
python tools/plant/blender/resources.py
python tools/plant/blender/validate.py
python tools/plant/blender/render.py
python tools/plant/blender/encode.py
```

Only the first command needs a network connection. It verifies the CC0 skies and asphalt maps against the file sizes and digests in the script. Use `--check` to verify cached files offline. The Cycles renderer defaults to OptiX. Set `DEVICE=NONE` for CPU rendering or `BLEND=1` to save six packed Blender files during a full run. To rebuild individual views, append their Blender names from the table to both the render and encode commands.

The downloaded maps and PNG masters stay in `.git/studio/blender/`. The encoder writes 960, 1600 and 2400 pixel WebPs under `assets/img/plant/story/` with a limit of 670,000 bytes per file. The illustrated tour requests the 960 pixel version for the selected chapter.

### Transparent day and night posters

The research viewer uses transparent posters while the model loads. The local WebGL renderer uses the five camera positions in `chapters` in `assets/js/plant-tour.js` and renders each in daylight and at night. The ten scrolling views use the separate `route` array.

To reproduce the pictures, install the Node dependencies listed under 3D code and a Python environment with Pillow including AVIF and WebP support. From the repository root, run `python tools/plant/server.py` and open [the local renderer](http://127.0.0.1:8248/render.html) in a browser with WebGL 2. Choose **Render all 10** to write the 4000 × 2800 PNG files to `.git/studio/plant-plates/`. For a quick preview, append `?width=800` to the address. Previews are saved separately.

When the batch finishes, stop the server with Ctrl+C. Run `python tools/plant/encode.py` and review the files in `.git/studio/plant-plates/export/` before copying them into `assets/img/plant/`.

The small opening preview uses the first position of the scrolling camera. In the [local campus renderer](http://127.0.0.1:8248/render.html?width=2000&campus=1), select **Render day**. Then run `python tools/plant/encode.py --campus --webp-quality 85` and copy `campus-day-800.webp` from the export directory into `assets/img/plant/`.

## 3D code
- `src/cad.js`: the CAD viewer of the design pages (parts tree, explode, section, X-ray, notes, dimensions); loads the GLB files. While something moves it draws one quick picture per frame. At rest it draws the same view up to 64 times with shifted lights and averages the pictures, which gives soft shadows and smooth edges. The surfaces follow the part names (table `LOOK`): a part that is round about an axis carries the marks of the lathe, the others are milled along their length. Outer edges are rounded in the shading only, never in the model, and the floor mirrors the model softly. Where a section runs through material is counted along every line of sight, so the cut faces stay whole where two parts of the CAD overlap. Faces of two parts in one plane do not flicker through each other: the front of the view stands as far from the eye as the parts allow, the parts named in `lift` are drawn a hair nearer to the eye, and glass gives way to solid parts. Without a graphics unit the viewer takes fewer pictures.
- `src/apart.js`: the "Taken apart" part of the design pages: shows the picture that belongs to the scroll position and draws the lines to the names.
- `src/plant.js` loads the plant, mounts the viewer and defines the twelve research stops. The site theme controls day and night. Shaders draw the rotors, sea, flow lines, shadows and fine surface detail. The viewer measures frame times and can simplify shadows, reduce resolution or pause motion on slow devices. Units 01 and 02 use my DBD and microwave reactor CAD. Unit 09 uses the CAD dimensions for the catalyst bed and ring pellet. The remaining layout is an illustration with no common physical scale. The stop texts draw on `assets/js/data.js`, design files, cited papers, linked reference data and stoichiometry.
- `assets/models/plant-2.bin` contains the original buildings, 41 reusable parts, their placements and day and night lighting baked in Blender. The ground lighting, soft shade, shore distance maps and transparent posters live in `assets/img/plant/`.
- `src/plant-campus.js` adds the site extension, rooftop coolers and harbour water in the same coordinate system. It batches geometry from `src/plant-storage.js` for the battery stations, `src/plant-compute.js` for the server hall and `src/plant-harbor.js` for the export terminal and bunkering vessels. These modules share the plant's materials, lighting and shadow pass.
- The two operators in `src/plant-crew.js` come from the posed Blender figures. With the Blender dependencies above, run `python -B tools/plant/blender/crew_web.py` before bundling if the poses change.

### Build the three plant bundles

Run the following from the repository root after changing any plant source or its translations. The first build checks all three languages in memory. Add `--write` to update `assets/js/plant.js`, `da/assets/js/plant.js` and `ar/assets/js/plant.js` together.

```sh
npm install --no-save --no-package-lock esbuild@0.28.2 three@0.187.0
node tools/plant/build.mjs
node tools/plant/build.mjs --write
node --test tests/plant-*.test.mjs tests/studio.test.mjs
```

For an isolated installation, pass `--node-modules=PATH` to the build script with the directory containing both dependencies. The script translates stop data and controls from `tools/i18n/memory/` before bundling, keeps station keys and shared assets intact and stops if a required translation is missing. When introducing a new control, update the label list in `tools/plant/build.mjs` as well as the translation memory.

### Other 3D bundles

With the same dependencies installed, rebuild the affected source using its command below.

```
npx esbuild src/cad.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/cad.js
npx esbuild src/apart.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/apart.js
npx esbuild src/world/index.js --bundle --format=esm --minify --target=es2020 --define:DEBUG=false --outfile=assets/js/game/world.js
node tools/game/world-links.mjs --write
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
Open [Mill to Molecule](game.html) for a regular game. During real-time play press **B** or choose **Town planner** on the map. Rank towns by delay, construction cost or emissions, order work, invite towns and check on crews. **More ways to play** on the opening screen holds the other modes.

On the 3D map, press **V** or choose **Visit sites** during real-time play, including the campaign. The game clock pauses while you choose a place. Active jobs appear first. Use the arrows to switch towns, then choose a market, street, harbour, district or plant. **Street level** opens at eye height. Select **From above** before choosing a place for a wider view. Scroll or pinch to zoom. Drag to move, and Shift-drag or twist with two fingers to turn. At street level you turn in place. The free camera can pass through scenery.

The scenes are illustrations. A blue outline marks planned equipment. Crews and municipal projects determine how much of a new structure is visible. Extra capacity can share a site, and households can receive upgrades inside existing buildings. Workers, cargo and vehicles illustrate the activity of the era. They do not measure throughput or add costs. The 2D chart stays available when WebGL is unavailable.

[Power the coast](game.html#campaign) is a separate, single-session campaign. Build offshore wind or solar power, then choose between electrifying heat and transport and supplying ships with ammonia. A forecast includes pending orders. Only completed work counts at the deadlines. The dates, targets and rewards are game rules. Leaving the campaign discards its progress and preserves the regular save.

The interface lives in `launch.js`, `dispatch.js` and `campaign-view.js`. The campaign rules live in `campaign.js`. The three languages share the 3D world from `src/world`. Browsers without WebGL use the interactive chart in `flat.js`. Rebuild the language entry points with the world bundle as shown above.

The shared `site-visit.js` maps the locations supplied by `src/world/buildings.js` to the camera. The model kit expands its element indices in memory for the extra geometry. `industry.js`, `streets.js`, `transit.js` and `shipping.js` add close-up scenes. The game clock drives construction, and the renderer's visual clock drives motion.

The street camera and the transition back to the map live in `src/world/foot.js`. Close views add details from `architecture.js`, `people.js` and `coachwork.js`. The renderer combines the packed models with material tags in `finish.js` and local colour, surface relief and sky textures in `assets/img/game/world`. The map can still draw while those files load. Rebuilding the world bundle uses the committed WebPs. To regenerate only the images, see the input list and command in `tools/game/surface-atlas.mjs`.

`game.html` runs in the browser alone. All rules are in `assets/js/game/`, without page code, so that Node plays the same game:
- `data.js`: the numbers (people, needs, greenhouse gases, prices, plants, farms, the 13 areas, wind, sun, use and price of power of 2025 every three hours). Every number has a source on the page.
- `engine.js`: `start()`, `step(state, plan)` for one decade, `result(state)`. It counts the energy, the money and all greenhouse gases of a decade, and the warming they would cause if the whole world lived that way. There is no chance in it: the same plans give the same game.
- `policy.js`: the plan of the real Denmark for each decade (`history`) and the adviser. `code.js`: a game as a short text (the version of the rules, the number of the world, then four characters for each choice), checked when it is read. Texts of the first edition are read too and played with the rules of today. `names.js`, `news.js`: words, and what really happened in each decade.
- `shares.js`: how far each choice went in a game, by era or by decade. The end of a game and the program that learns use the same file. `strips.js` shows these shares beside those of the best game.
- `story.js`: the twenty letters of the chest, one for each decade: the thing (picture in `assets/img/game/chest`), the text, three or four choices and what each one fixes in the plan, and the true facts with their sources. The family is invented, the page says so.
- `worlds.js`: the fourteen worlds. Each one changes some numbers of `data.js`, most of them from the 1970s on; `engine.js` plays all of them with the same rules, and the plain world gives the same numbers as before. `other.js`: what the letters say in the other worlds.
- Four worlds come from research papers, and what they need beyond other numbers stands in `G.learn`, `G.pace`, `G.less` and `G.chill`, which `engine.js` reads (in all other worlds these are not there): "Learning by doing" (Wright's law with the values of Glenk, Meier and Reichelstein 2021: a price falls with what is built), "The speed limit" (Cherp and others 2021: wind and sun grow no faster than in the fastest country), "Enough" (the Danish part of the CLEVER scenario, Wiese and others 2024) and "The current stops" (the climate model of van Westen and Baatsen 2025, with long winters on the 3D map: `src/world/season.js`).
- `trials.js`: the stress test, which plays the last decade of a game again in 256 years, made of eight things that really happened (`trial-worker.js` runs it away from the page). `follow.js`: the warming when only Denmark, the Nordic countries, the European Union, the OECD or everyone live as in a game; `follow-data.js` holds the people and emissions of these groups.
- `council.js`: the three advisers. Each one searches for a plan by playing the decade and the next one in the engine and changing one thing at a time; `guide.js` holds the first try, taken from the best games of the computer players. `ask.js` runs the search in workers (`council-worker.js`), or in short pieces on the page.
- Playing on the map: `pieces.js` holds the pieces of the build bar, how large one is, where it can stand and why; `dock.js` the bar itself, with dragging by mouse and finger, by two taps or with the keys; what is planned already can be carried on to another town or off the plan in the same way. `agents.js`: what the agents think: the three advisers make single moves and play a race of their own, the mayors ask for what their town needs, the foreman sends idle builders (`agents-worker.js` runs it away from the page, `think.js` asks). `mates.js`: how the agents carry their pieces to the map and what they say. They are search programs in the browser, no language models. `pilot.js`: an agent that plays on by itself, decade after decade, until the visitor takes over ("Let it play", and "Watch" on the first page); its decades begin with "~" in the text of the game. `layers.js`: the layers of the map, eight numbers of the thirteen areas, all from the rules and with the plan that is on the map. While a report is open, `ui.js` and `views.js` can show the Denmark of an agent in the race, or the real one, in place of the visitor's: the map, the bar and what was built.
- The persons: `cast.js` puts their pictures on the page (`assets/img/game/cast`). `actor.js` moves them as 3D figures: it unpacks a file of `assets/img/game/actors` (points, two bones for each point, six mouths, hands), works out the bones of a pose (`poses.js`) and draws the figure; `act.js` does that in all places of the page where a person speaks or stands (it measures what the figures cost, and on a slow device it goes back to the pictures), and the 3D map uses the same figures. `folk.bin` holds the sixteen people of the streets. All of them are invented, and a program has modelled them. Without WebGL, or when a visitor wants less motion, the pictures stay.
- `plasma.js`: three plants in which electricity breaks molecules. The arc of Birkeland and Eyde makes nitrogen fertiliser from air, methane plasma makes hydrogen and solid carbon from biogas, CO₂ plasma makes CO for the fuel plants. `PAPER` holds the numbers as the papers print them, the lines below turn them into the units of `data.js` and join them to its tables; the rules stand in `engine.js`. The new kinds stand at the end of every list, so older games keep their text and their numbers. `assets/data/game-plasma.json` holds the best game that a search found with these plants and without them, for the same time. `tests/plasma.test.mjs` compares the plants with the papers, plays both games, and works out again what the missions say.
- `tree.js`: the technology tree. Its lanes are a list; what a technology needs, what needs it and which pieces it opens is read from the rules.
- The builders: `crew` in a plan says how many crews work in each of the 13 towns (13 in all, at most 3 in one). With c crews the new things of a town are ready after 1/c of the decade. Without `crew` every town has one, and all numbers are those of the rules without builders.
- The game by the clock: `live.js` holds its rules (towns that join, crews and their ways, money, library, treasures of the land, gifts of the council) and hands the engine one plan at the end of every ten years, with the time at which each thing stood (such a decade begins with "r" in the text of the game). `land.js`: the thirteen treasures of the land, each with its source, and the kind of work that each makes faster. `begin.js`: how it starts. `marks.js`: the fourteen landmarks, the points, and beside which town the figure of a landmark stands. `rivals.js`: the three agents, who play the same game ahead of the visitor (`rivals-worker.js` runs it away from the page). `hud.js` writes the bars and windows, `play.js` runs the game on the page, `street.js` is the near view of a town with its sign, `troupe.js` shows the persons of the player on the map, `assets/css/live.css` is its style sheet. `team.js`: the rules of the player's team, which walks from town to town, meets the moments and wins hearts. `moments.js`: 47 real events of the Danish energy history, each with its year, the nearest town and its source (their pictures in `assets/img/game/moments` are illustrations). `party.js` puts both on the page: the faces at the edge, the window of a moment, the album, the hearts, and what somebody in the street says (each line follows from the state of the game). `sound.js` makes the sounds with the Web Audio of the browser: tones and noise, no files, off until the visitor switches them on. The way of playing follows Rise of Nations (Big Huge Games, 2003). A low window (a phone on its side) has a layout of its own: `play.js` sets the class `lie`, and its rules stand near the end of `live.css`.
- The missions: `missions.js` holds the twelve missions, the three with plasma and the five questions of science as data (the decade in which each begins, who asks and what they say, the aim and how it is measured, the years for the stars, the hints, and the real event beside it with its source), and `quest.js` what one sees of them: the list, the words of the one who asks, the strip that shows how far one is, and the end with its stars. A mission is a game by the clock that begins with the real Denmark of its year (`live.js` counts a year with everything that stands today). `game.html#mission-<id>` opens one of them. `tests/missions.test.mjs` plays the twelve and the three with plasma, only with the pieces of the build bar and only as the hints say, and wins each with three stars. The questions of science are missions in the worlds from the papers, and one with the three steps of the climate law: `gauge.js` holds the numbers of the papers, the row of instruments that follows the running game, and the window with the law, the chart, the table and the sources; `tests/questions.test.mjs` plays the five and compares the laws with the papers.
- The laboratory: `lab/` holds thirteen experiments. `bench.js`: what can be moved, how the machine answers from moment to moment, and when a star is won, for the water wheel, the steam engine, the wind turbine, the power grid, the ammonia reactor and the electrolysis stack; their equations, every constant with its source, stand in `physics.js`. `e-farm.js` (wakes in a wind farm), `e-torch.js` (carbon dioxide in a plasma torch), `e-sun.js` (solar cell with one or two layers) and `e-pile.js` (the first Danish reactor) hold rules and equations of four more; `tests/lab2.test.mjs` compares them with PyWake, Cantera and printed values. Three are about plasma: `e-arc.js` (air in the electric arc of Birkeland and Eyde, 1905), `e-silent.js` (ozone from the silent discharge) and `e-star.js` (a pulse of fusion in the ring of ITER); `tests/lab3.test.mjs` compares them with Cantera, with Birkeland's own measurements, with the measured points of two laboratories and with the design table of ITER. `words.js`, `words2.js`: the texts and their sources; `m-*.js`: the machines, drawn by `rig.js` from the parts in `parts.js`; `plan.js`: the wind farm as a flat picture for browsers without WebGL; `plot.js`: the small charts; `calls.js`: when the engineer calls in the game by the clock; `lab.js`: the shelf and the window. `assets/css/lab.css` is loaded with it.
- The Earth: `climate.js` is the climate model FaIR written again for the browser (500 sets of numbers in `assets/data/game-climate.json`), `earth.js` the window and `globe.js` its globe. `sea.js` lifts the sea on the map, `storms.js` holds the storm floods that were measured, `flood.js` is "Defend the coast".
- The control room: `week.js` holds the rules (the hours of 2025 from `assets/data/game-hours.json`, one lever for electrolysers and power stations, cables with a limit, the bill of a week, the autopilot, and the best that anybody could do who knew every hour), `lands.js` the countries that can be steered (what `engine.js` has at the end of a decade), `control.js` the window with the wave of the hours. `engine.js` shows the power balance of a decade to `week.js` through the hook `bad.peek`, which changes no number.
- `src/world`: the living map. `index.js`: the scene, the camera and what moves; `shaders.js`: land, sea, towns and roads; `town.js`: the streets and houses of a town; `folk.js`: where the people of a town walk and stand; `drive.js`: the vehicles in the streets, by the way the town travels in the game, and how they keep to their lanes, wait and let people pass; `port.js`: the harbours, what lies on the quay in each time and in each game, which ships sail when, and who works there; `season.js`: the seasons, one round while ten years pass; `crowd.js`: how the people, the builders and the persons of the game are drawn; `realm.js`: the border of the game by the clock; `old.js`: the drawings on the sea of the old map, which covers what does not belong to the player yet; `things.js`: vehicles and the figures of the landmarks, made in the browser with the small kit of blocks, round bodies and tubes in `kit.js`.
- `ui.js`: opens the game over the whole window, follows the clicks and plays. `state.js`: what is played and planned. `views.js`: what the panel shows. `stage.js`: the map and the names of the towns; it loads the living 3D map (`world.js`, built from `src/world`) or, where the browser cannot draw it, the still map (`flat.js`, `map.js`). `look.js` says what of a game the 3D map shows.
- `charts.js`, `icons.js`, `fmt.js`, `store.js`: charts, icons, numbers, and the storage. `store.js` keeps an unfinished game in the browser and sends a finished one only when the visitor presses "Save my game".
- `after.js`: "Can Denmark save itself?" and the stress test at the end of a game. `worldpage.js`: the gallery of the worlds and the page of one world (`game.html#world-<id>`). `board.js`: up to four games side by side. `card.js`: the postcard of a finished game, drawn on a canvas in the browser.
- `how.js`: "How it works" in the game: takes an entry out of the page `game-book.html` and shows it over the map, so that each text stands in one place only. `book.js`: the list of entries on that page. `desk.js`, built from `src/desk`: the eight experiments, on `game-desk.html` and in the game; `src/desk/math.js` holds the equations without page code:
- `assets/js/theory/`, the page `game-theory.html`: `page.js` loads each part when it comes near and keeps what is set in the address. `race.js` and `heat.js` (numbers in `limits.js` and `gibbs.js`): how near machines come to the limit of nature, and how much of the energy of a reaction can be heat. `chamber.js`: electrons in nitrogen, air and oxygen; `electron.js` solves the Boltzmann equation in two terms and follows single electrons with dice. `six.js` (rules and computer players in `dilemma.js`): the climate experiment of Milinski and others. `open.js`: a result of a game, opened equation by equation; `tree.js` takes the engine apart and computes every step again. Cross sections of the electrons: `assets/data/electrons.json`; tables of the page: `assets/data/theory.json`

```
npx esbuild src/desk/index.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/game/desk.js
```

`assets/models/denmark-2.bin` holds the 3D map (relief, coast, roads, places, 98 small models, gzip-compressed), `assets/img/game/world` its colours. They come from the same open data as the still map. `assets/img/game/ways*` and `crews*` (small pictures of the choices, the builders, the cables and the steps of growth) and `assets/img/game/worlds` (the ten worlds under glass) are illustrations.

Saved games go to a Cloud Firestore database in the Netherlands: a time, a version and the text of the game, no name. Its rules let anyone add and read games, but not change or delete one. The pages never read the database.

`tools/game/` learns from games: `features.mjs` (what a game chose in each era, from `shares.js`), `trees.mjs` (boosted decision trees and the worth of a choice), `lessons.mjs` (the numbers that the page shows), `random.mjs` (games by chance). `node tools/game/learn.mjs` reads the saved games, plays each one again as a check and writes `assets/data/game-players.json`; `--csv <file>` also writes a table of all choices, for other models. The workflow "What the games teach" runs it once a day. `assets/data/game-lessons.json` holds the findings from the games of the computer players, `assets/data/game-worlds.json` their best game in each of the fourteen worlds, `assets/data/game-robust.json` the one plan that does well in the first ten, what becomes of it in the four that came later, and what a reserve for bad years costs. Games of visitors in other worlds are counted apart. Decades that an agent or the real Denmark has played ("~") are no choices of the visitor: a game with fewer than half of its decades played by the visitor, counted from the first own one, is left out (`aided`).

Checks: `tests/game-checks.mjs` (the numbers on the page: CO₂ and all greenhouse gases of the real path against the statistics, power balance, replay; `tests/data/game-denmark.json` holds the statistics) and `tests/game.test.mjs`; `tests/live.test.mjs` (the game by the clock: joining towns, crews, library, treasures and gifts, landmarks and their figures, a saved game, the rivals); `tests/team.test.mjs` (the moments with their sources and pictures, the ways of the team, hearts, and that a visit makes no money out of nothing); `tests/sound.test.mjs` (the sounds are off until somebody switches them on, short and soft); `tests/play.test.mjs` (the crews, every piece of the build bar, planned pieces that move, the technology tree, the moves of the agents, the race and its visits, the layers of the map, the agent that plays on by itself); `tests/worlds.test.mjs` (the fourteen worlds, the stress test, who follows); `tests/card.test.mjs` (the postcard); `tests/robust.test.mjs` (the one plan for ten worlds, the same plan in the four that came later, and the reserve); `tests/desk-checks.mjs` (the experiments of the desk against known results), `tests/theory-checks.mjs` and `tests/theory.test.mjs` (the page of the theory: electrons against measured speeds and a second program, the equations against the engine, the dilemma against the experiment; `tests/data/electrons.json` holds the values of the second program) and `tests/book.test.mjs` (every plant and technology of the game has its entry, every experiment starts unsolved and can be solved). Map data, sources and licences: `game.html#sources` and `assets/data/LICENSES.md`.

## Posts
Posts are written in `posts/posts.json`. Each post has a `day` number, a type (`article`, `preprint`, `code`, `design`, `project`), a theme, its text, key figures, optional `math` (arithmetic on the numbers in the sources), optional `lit` (facts quoted from cited papers), and its `sources` as `[label, url]` pairs. Every number in a post comes from the sources listed with it.

The newest post is shown large in the list. The page of a post opens with the picture of its project or design (`posts/pictures.json`), whose backdrop continues behind the title. The key figures (`points`) stand beside the text with the number shown large; `figure()` in the publisher picks that number and leaves the wording as it is.

`tools/publish_posts.py` publishes every post whose date has arrived in Copenhagen time. A post's date is `start + day - 1`, or its own `date`; nothing is published while `start` is `null`. It writes the post pages, the list in `posts.html`, the "Latest posts" section of `index.html` (between `<!--posts:...-->` markers), `feed.xml` and `sitemap.xml`. A run with nothing new changes no file. Removing a post from `posts.json` takes its page off the site at the next run.

`.github/workflows/daily-posts.yml` runs the publisher every morning at 05:37 UTC, once more at 07:23 UTC as a backup (GitHub can delay or drop a scheduled run), and whenever `posts.json` or the publisher changes on `main`. When there is something new it commits the pages, asks GitHub Pages for a build (commits pushed with the workflow token do not start one by themselves), waits for it, then notifies IndexNow. GitHub turns off scheduled workflows in a public repository after 60 days without activity; it can be turned back on in the Actions tab.

To preview: `python3 tools/publish_posts.py --today 2027-01-31` publishes as if it were that date (do not commit the result).

## Finding and sharing work

The homepage links to the live counts of projects, journal articles, preprints and code releases in the site data. On long pages, the section menu reuses headings and existing anchors. On the Contact page, each research topic has its own editable message. Drafts stay in memory while the page is open.

- Use the address bar to share a filtered directory. For example, `projects.html?theme=plasma&code=1&view=list` lists plasma projects with linked code, `posts.html?q=microwave` searches posts and `tools.html#find?q=plasma&type=calculator` narrows the tools. Related tools on a calculator page are loaded from the local directory when opened.
- On Publications, select records individually or select all visible results, then change filters to add more. BibTeX and RIS contain the checked records. Clear the selection to export the current filter again. Copy list link shares the filter. Individual selections stay in the tab.
- The game guide links to the existing game, reference pages and working paper. The world and strategy controls on `game-results/` filter the published table without changing saved games or the simulation.

The corresponding modules load from `assets/js/navigation.js` and `assets/js/portfolio.js`. The standalone working paper loads `game-guide.js` directly. Shared styles and scripts for these features are listed in `tools/i18n/own.txt`.

## Search

Choose a category to browse all entries in it, or type to rank the matches. `assets/js/search-scope.js` resolves each result relative to the language of the active search module. The index explicitly names any fallback to an English page.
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
