# The site's page of a post

A copy of the page of one post on martincmartin.com, for the dev server's post
page (`../dev-post.ts`, `docs/article.md`, "The post page on the dev server"),
the local posts and the mock post (`wordpress/local-posts.ts`,
`wordpress/mock-post.ts`). `fetch.ts` makes it from the address of a published
post; the address is at the top of `post.html` and `site.css`. Each file but
`fetch.ts` and this README is the site's, and keeps its own licence (`README.md`
at the repo root, "License"). Nothing in the deck's build refers to these files.

- `post.html`: the page's markup, with its viewport but no scripts, frames or
  images, the post's content emptied, and forms that send nothing. The markup is
  WordPress's theme Twenty Twenty-Five and its blocks (GPL-2.0-or-later). The
  site's own text in it (its title, tagline, menus and the titles of its posts)
  is Martin C. Martin's.
- `site.css`: the page's style sheets, in their order in the page, each with its
  source above it: WordPress, the Gutenberg plugin, Twenty Twenty-Five, Jetpack,
  WordPress.com's own plugins and Gravatar Enhanced, all GPL-2.0-or-later; and
  the site's own styles (its Additional CSS and its global styles).
- `assets/`: the files that `site.css` loads.
  - `Manrope-VariableFont_wght.woff2` and `FiraCode-VariableFont_wght.woff2`:
    Twenty Twenty-Five's fonts, under the SIL Open Font License 1.1.
  - `fraunces-latin-600-normal.woff2`, `ibm-plex-sans-latin-*.woff2` and
    `italianno-latin-400-normal.woff2`: the site's Font Library, which holds the
    house theme's Fontsource files (the same bytes), under the SIL Open Font
    License 1.1.
  - `dashicons.eot` and `dashicons.ttf`: WordPress's icon font Dashicons
    (GPL-2.0-or-later). Browsers use its WOFF copy, which is in `site.css`;
    these two stay because the sheet names them.
