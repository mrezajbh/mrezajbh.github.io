# mrezajbh.github.io

Personal website of Mohammadreza Jahanbakhsh. Static site on GitHub Pages, no build step for content.

## Pages
- `index.html`: home with the interactive 3D lab (three.js)
- `about.html`, `research.html`, `projects.html`, `publications.html`, `contact.html`
- `project.html?id=<project id>`: one page per project, filled from data
- `cv.html`: the full printable CV (ATS-friendly)

## Editing content
All text lives in `assets/js/data.js`. To add a project, copy one object in the `projects` list, give it a new `id`, and fill in:
- `title`, `theme` (plasma, h2, co2, proc, energy, other), `year`, `summary`
- `results`: key figures shown as tiles
- `outputs`: `[label, url]` pairs (papers, code)
- `sections`: the detailed write-up, `{h: "Heading", p: ["Paragraph"], img: "assets/img/file.jpg", cap: "Caption"}`
- `model`: 3D model on the project page: `dbd`, `mw`, `pem`, `col` or `none`

## 3D scene
Source is `src/scene.js`. After editing it, rebuild the bundle:

```
npm i esbuild three@0.187.0
npx esbuild src/scene.js --bundle --format=esm --minify --outfile=assets/js/scene.js
```

The 3D models are illustrative, not to scale. three.js is MIT licensed.
