# Sakshi Vij · Portfolio

Personal portfolio and blog. Plain HTML, CSS and JavaScript: no build step, no dependencies.

## Structure

```
index.html              home: the interactive map (single screen, side panels)
simple.html             simple version: full-screen pages that snap one at a time on laptops
map.html                old address, redirects to index.html
blog/index.html         list of posts
blog/token-tax.html     "The Hindi tax is real. It's also collapsing."
assets/css/styles.css   palette, type and layout (colours live in :root at the top)
assets/js/main.js       brush-stroke art, token-tax chart, community list, page dots, copy email
.nojekyll               tells GitHub Pages to serve files as-is
```

## Run locally

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Edit

- Pages on the home screen are the `<section class="page">` blocks in `index.html`, in order.
  Each needs an `id` and a `data-label` (the label shows on the dot rail).
- Projects: copy one of the `p-*` sections. Add `flip` to `class="in proj"` to put the figure on the left.
- Smaller projects and ideas: the `.card` and `.idea` blocks.
- Community list and token-tax chart data: arrays in `assets/js/main.js`.
- Colours: `--mustard`, `--teal`, `--coral`, `--blush` and friends at the top of `styles.css`.

## Add a blog post

1. Copy `blog/token-tax.html` to `blog/<slug>.html` and replace the title, date, description and the body inside `<div class="body">`.
2. Add a `.post` card for it in `blog/index.html` (and swap the featured card on the home page if it's the newest).

## Deploy

Vercel: import the repo, Framework Preset "Other", no build command, output directory is the root. `vercel.json` turns on clean URLs (/blog/token-tax instead of /blog/token-tax.html).


GitHub Pages: push this folder to a public repo, then Settings → Pages → deploy from `main`, folder `/ (root)`.
Note: `github.com/sakshivij/sakshivij.github.io` already exists, so publishing at sakshivij.github.io means replacing what's there.

## Content shared by the map and the blog list

`assets/js/content.js` holds POSTS, DRAFTS and PROJECTS. Adding a blog post: write `blog/<slug>.html` and add one entry to POSTS;
it then shows on the blog page and on the map's Blog stop. Adding a project: add one entry to PROJECTS (its tags become filters on the map).

## Map (home page)

`index.html` is the single-screen map: the career line, side routes for projects, writing and recognition, and Contact as the X.
Click a stop to open its card. Stops and card text live in the `stops` array in `assets/js/map.js`; each stop has an
`L` position (wide screens, 1000 × 600) and a `P` position (phones, 600 × 1000). Styles are in `assets/css/map.css`.
