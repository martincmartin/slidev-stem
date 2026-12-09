# Plan: Part 1 in a WordPress post, with one copy of the deck

Started 2026-12-08. The request: `instructions.md`. The code before this task
is commit `1475a3e5`.

## The problem

Part 2's post (`../2026-12-08-wordpress-article/`) has an iframe for each live
figure. Each iframe runs its own copy of the deck: Vue, Slidev, the watch and a
WebGL context. Part 1 has about 29 figures, most of them the 3D watch.
Browsers keep about 16 WebGL contexts on a page, and a phone runs short of
memory long before 29 copies.

The article page on GitHub Pages has one copy of the deck, one renderer and one
WebGL context for all its figures (`../../docs/article.md`, "How the code is
split"). This task puts that one copy into the WordPress post.

## Options

1. **An iframe for each figure, with a live window.** The post's script loads
   only the iframes near the screen, and unloads the others. Isolation is
   free. Each figure starts a copy of the deck as it comes near, behind its
   still. The fallback, if option 4 gets too complicated.
4. **One copy of the deck in the post (chosen).** The post loads the deck's
   code once. The deck draws each figure into its box in the post, with
   Vue's `Teleport`. One app, one renderer, one context, one start-up.

Option 4 needs what an iframe gives for free. Each item below is a sub-choice.

### A. The build

The deck on GitHub Pages uses the browser's address for its routes
(`createWebHistory`), and its base is a path (`/slidev-stem/watches/`). In the
post, the address is the post's, and a path is on martincmartin.com.

- **A second build for the post (chosen):** `ARTICLE_EMBED=1 slidev build
  --base <absolute URL>`. The addon's Vite config then sets Slidev's memory
  router (`__SLIDEV_MEMORY_ROUTE__`, which ignores the address), and one CSS
  file (`cssCodeSplit: false`). Its files are on GitHub Pages too, beside the
  deck.
- One build with an absolute base: vue-router takes the base as a path, and
  `https://…` does not start the page's path, so the deck's own routes would
  break (`normalizeBase` in vue-router 5.6.0).

### B. CSS

The deck's CSS styles `html`, `body` and every element (UnoCSS's reset). The
post's theme styles every element too.

- **Scope the deck's CSS to its boxes (chosen first):** every rule applies
  only inside an element with the class `watches-embed`. A rule on `html`,
  `:root` or `body` keeps only the properties that are inherited, on the box:
  the others styled the page's own box. Done at start-up, by the browser's own
  CSS parser (CSSOM), so no dependency. The theme can still style the
  figures' contents: to be measured.
- A Shadow DOM for each figure: isolation both ways. But the talk's code
  finds the figure's parts with `document.querySelector`
  (`watch/slide-state.ts`, 7 places) and probes the palette on `body`
  (`watch/palette.ts`), and a font's `@font-face` is ignored in a shadow root
  in some browsers. More changes to the talk's code. The fallback for B.

### C. Loading

- **A loader in the post (chosen):** a short script fetches the embed
  build's `index.html`, and imports its module script. The post does not
  name the build's hashed files, so a new build needs no new post.
- The hashed file names written into the post: the post breaks at each build
  until it is written again.

### D. Writing the page's head

Slidev's head manager (unhead) writes the page's `<title>` and `<html>`
attributes. In the post they are WordPress's. The embed build stops unhead's
writes (its `dom:beforeRender` hook).

## Abort criteria

Go to option 1 if, after the first spike:

- the theme's CSS breaks the figures in ways that scoping cannot fix, and a
  Shadow DOM needs large changes to the talk's code; or
- the deck's code needs changes in more than a few places outside the
  article addon; or
- a figure does not work in one of the three engines, for a reason that the
  iframe does not have.

## The test

A local mock of the post: the HTML of a published post of the site, with its
content replaced by the part's blocks, served from one origin, and the embed
build from another. Then a draft on martincmartin.com, in Safari, Chrome and
Firefox, and on a phone.

## Before Part 1 is published (decided 2026-12-08)

- **Links between parts are written into the posts,** not fetched when the
  page loads. A post links to each part already out, and to the next part
  once it is. Publishing a part: first update the parts already out (the
  tool's `--published` flag, to be added, used only at the user's request),
  then the user publishes the new part. The user accepts dead links for a
  few minutes in either order: readers come when a post is shared.
- **The posts link to WordPress.com only (decided 2026-12-08):** a link to
  another part goes to its post once it is published; until then the link
  goes and its words stay. So Part 1 launches with no links to other parts.
- **Each launch freezes the deck on the site (decided 2026-12-08):** a part's
  post uses a copy of the embed build on WordPress.com, at
  `/decks/watches/<date>-<hash>/`, copied over SSH (`tools/freeze-deck.ts`):
  the figures depend on neither GitHub nor later pushes to main.
- **A soft launch is a preview link (decided 2026-12-08):** Public Post
  Preview gives anyone with the link a draft, with no email and no RSS; at
  the real launch the link goes on to the published post.
- Still to do: the GitHub Pages article pointing to the posts
  (`rel=canonical`).
- Later: one layout (WordPress's) for the dev server too; then the deck's
  files on WordPress.com, before a launch with heavy traffic.
- **One layout works offline (decided 2026-12-08):** the dev server's
  article (`localhost:3030/article/<n>`) shows the post's layout with a copy
  of the site's styles in the repo, so the user can write the article with
  no internet. The copy: the theme's and the block library's CSS, the site's
  global styles (its colours, its spacing, the Font Library's `@font-face`
  rules), and the font files: Manrope (the theme's), IBM Plex Sans and
  Fraunces (the house theme's already), Italianno (the talk's already). A
  script refreshes the copy from the live site. Twenty Twenty-Five and its
  CSS are GPL-2.0-or-later and Manrope is OFL-1.1: their directory gets a
  README with the licences (`../../README.md`, "License"). The slides never
  load any of it.
