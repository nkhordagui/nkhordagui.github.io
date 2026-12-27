# nkhordagui.github.io

Personal website of Nagwa Khordagui, built with [Astro](https://astro.build) and published free on GitHub Pages.
Every push to `main` rebuilds and republishes the site automatically (see `.github/workflows/deploy.yml`).

## Where things live

| To change…                                   | Edit this                          |
|----------------------------------------------|------------------------------------|
| Sidebar: tagline, Now/Training/Fields, toolkit, awards, links | `src/data/profile.ts` |
| A paper, report or work in progress          | `src/content/research/*.md`        |
| Projects                                     | `src/content/projects/*.md`        |
| Blog posts / write-ups                       | `src/content/writing/*.md`         |
| About page (bio, experience, education), Awards page, Continuing education page | `src/data/about.ts` |
| Colors and fonts                             | `src/styles/global.css`            |
| Images, PDFs (e.g. `cv.pdf`)                 | `public/` (served from the site root) |

## Adding something new

1. Copy the matching file from `templates/` into the right `src/content/…` folder.
2. Rename it (lowercase, dashes: `bid-screening.md`) and fill in the fields at the top.
3. Commit. The site updates within a couple of minutes.

- `featured: true` puts an item on the home page.
- `lead: true` (research only, one item) makes it the big card at the top.
- `draft: true` hides an item until it's ready.

## Turning on links that are hidden for now

In `src/data/profile.ts`, fill in `cv`, `email` or `substack` and the button appears.
For a CV, upload `cv.pdf` into `public/` and set `cv: '/cv.pdf'`.

## Previewing on your own computer (optional)

Requires Node.js 22+. In this folder: `npm install`, then `npm run dev`, and open http://localhost:4321.
