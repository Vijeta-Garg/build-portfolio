# Vijeta's Build Portfolio

A one-page gallery of my hackathon builds and research projects, in the same sketchbook style as
[vijeta-garg.github.io](https://vijeta-garg.github.io).

Plain HTML + CSS + JavaScript, hosted on GitHub Pages. No build step.

## Editing

| I want to… | Do this |
|---|---|
| Add a GitHub / demo link to a tile | Fill in `github: ""` or `demo: ""` for that project in `projects.js` |
| Add or change a photo | Put a photo (ideally under 1 MB) in `assets/img/` and set `image: "assets/img/<name>.jpg"` |
| Add a project | Copy one `{ ... }` block in `projects.js` and change the text |
| Change colors / fonts | Top of `style.css` |

Then commit and push; GitHub Pages updates in about a minute.

## One-time setup

Repo **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**, branch `main`, folder `/ (root)`.
