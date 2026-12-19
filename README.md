# mrezajbh.github.io

Personal website of Mohammadreza Jahanbakhsh. Static site on GitHub Pages, no build step for content.

## Pages
- `index.html`: home with the interactive 3D lab (three.js)
- `about.html`, `research.html`, `projects.html`, `publications.html`, `contact.html`
- `project.html?id=<project id>`: one page per project, filled from data
- `cv.html`: the full printable CV (ATS-friendly)
- `designs.html`: the CAD lab, a gallery of reactor designs
- `design.html?id=<design id>`: interactive CAD viewer for one design (parts tree, explode, section, X-ray, notes, dimensions, versions)

## Editing content
All text lives in `assets/js/data.js`. To add a project, copy one object in the `projects` list, give it a new `id`, and fill in:
- `title`, `theme` (plasma, h2, co2, proc, energy, other), `year`, `summary`
- `results`: key figures shown as tiles
- `outputs`: `[label, url]` pairs (papers, code)
- `sections`: the detailed write-up, `{h: "Heading", p: ["Paragraph"], img: "assets/img/file.jpg", cap: "Caption"}`
- `model`: illustrative 3D model on the project page: `dbd`, `mw`, `pem`, `col` or `none` (a project linked from a design's `project` field shows that real CAD instead)

## CAD designs
Each design is one object in `assets/js/designs.js`: `id`, `nick` (short name for the home lab), `family` (dbd, gad, mw), `title`, `kind`, `short`, `model` (`glb`, `lite`, optional `glass`/`ghost`/`screen` name patterns, `layers`, pinned `notes`, preferred `view`), `facts`, `notes`, `status`, `sources`, `renders`, and optional `versions`, `flow`, `calc`, `videos`, `project`.
Every fact on a design page comes from the design's own files or from the cited papers. Reconstructions of published reactors name their source.

Models: `assets/models/<id>.glb` (viewer) and `assets/models/lite/<id>.glb` (home lab), converted from the original STEP assemblies with Open CASCADE (part names and colours kept, metres, Y-up), then `gltf-transform dedup` and `gltf-transform meshopt`. Card images: `assets/img/cad/thumbs/<id>.webp` (800 × 600, rendered with the viewer). Renders and clips from the design packages: `assets/img/cad/<id>/`, `assets/media/`.

## 3D code
- `src/cad.js`: CAD viewer, design page tools and the home page carousel (loads the GLB files)
- `src/proc3d.js`: illustrative procedural models for project pages without CAD (not to scale)

After editing either, rebuild its bundle:

```
npm i esbuild three@0.187.0
npx esbuild src/cad.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/cad.js
npx esbuild src/proc3d.js --bundle --format=esm --minify --target=es2020 --outfile=assets/js/proc3d.js
```

three.js is MIT licensed.
