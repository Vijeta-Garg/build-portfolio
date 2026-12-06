# Vijeta's Build Portfolio

A gallery of my hackathon builds and research projects, in the same sketchbook style as
[vijeta-garg.github.io](https://vijeta-garg.github.io). Clicking a tile opens that project's own page.

Plain HTML + CSS + JavaScript, hosted on GitHub Pages. No build step.

## Files

| File | What it is |
|---|---|
| `projects.js` | **All the content**: every project, its text, photos, links, plus my LinkedIn/email |
| `index.html` | The home page (tile grid) |
| `project.html` | The page each tile opens (`project.html?id=<project id>`) |
| `site.js` | Renders the pages from `projects.js` (no need to edit) |
| `style.css` | Colors and fonts at the top |
| `assets/img/<project>/01.jpg, 02.jpg …` | Photos for each project |
| `assets/video/` | Videos |

## Editing

- **Add a GitHub / demo link:** add `{ label: "GitHub", url: "https://..." }` to that project's `links: []` in `projects.js`.
- **Add photos:** put them in `assets/img/<project>/` named `01.jpg`, `02.jpg`, … (ideally under 1 MB each),
  then set `gallery: { folder: "assets/img/<project>", count: <how many> }` and `image:` (the tile photo).
- **Reorder tiles:** move the `{ ... }` blocks in `projects.js`.
- **Add a project:** copy a `{ ... }` block and give it a new `id`.

Then commit and push; GitHub Pages updates in about a minute.

## One-time setup

Repo **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**, branch `main`, folder `/ (root)`.
