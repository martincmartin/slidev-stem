# Plan: Part 2 of the article as a WordPress.com post

Started 2026-12-08. The request is in `instructions.md`. The code before this
task is commit `e880bdf1`.

## Why WordPress

The article is on GitHub Pages (`../../docs/article.md`). The user wants
comments and trackbacks, which a static page does not have, and the blog at
martincmartin.com already has them.

## What WordPress.com allows (read 2026-12-08)

From WordPress.com's support pages, as read on 2026-12-08; the prices are from
third-party listings, and may be first-year offers:

- **Free plan:** no SVG, no video uploads, and `<iframe>`, `<script>` and
  `<style>` are removed from a post. Stills, the Slideshow block and GIFs work.
- **Personal** (about \$4–5 a month, billed yearly): with "hosting features"
  active (a plugin installed, or the Hosting Dashboard's button), a post keeps
  `<script>` and `<iframe>` (support pages "Add code to your site" and "Custom
  HTML block"); plugins; SFTP; custom CSS; Google Fonts in the Font Library;
  GitHub Deployments. No video uploads.
- **Premium** (about \$8–9): adds MP4 in the Video block. **Business** (about
  \$25–28): VideoPress.
- **GitHub Deployments** copy files to the server (`wp-content/…`). They do not
  touch a post's content, which is in the database.

Checked on the site itself (2026-12-08): its API is at
`https://martincmartin.com/wp-json/`, served by WordPress.com's plugin-enabled
hosting (`x-ac: … _atomic_…`, the `wpcomsh/v1` namespace). The application
password logs in (`GET /wp/v2/users/me`): an administrator with
`unfiltered_html`, so a post that the API writes keeps its iframes and its
script. A WordPress.com account password (from the Two-Step Authentication
page, four groups of four) is refused with `rest_not_logged_in`. The site's
own password (from `wp-admin/authorize-application.php`, six groups of four)
works.

## Options for the figures

1. **Stills, slideshows and GIFs** (free plan). No motion that the reader
   controls, no turning.
2. **Video clips** (Premium). Motion, but no turning, and no steps that the
   reader controls, unless each step is a clip.
3. **The whole Part 2 page in one iframe** (Personal). The least code, and one
   WebGL context. But the post's own text is empty: the WordPress Reader,
   email, search and link previews get none of it.
4. **The text as WordPress blocks, and each live figure an iframe of the
   figure alone, from GitHub Pages** (Personal). The text is the post's. Each
   iframe starts its own copy of the app and its own WebGL context.
5. **One script in the post that draws all the figures on one canvas.** The
   best for the reader, but each figure is a Slidev slide: taking the figures
   out of Slidev is the largest change.

**Chosen: 4**, for Part 2. It keeps the text in WordPress, which is why the
user wants WordPress, and it keeps the motion that the request names. Part 2
has 13 figures, of which only a few move: the rest (photos, cards, a map) are
images in the post, so few iframes are live at once. Part 1 (29 figures, most
of them the 3D watch) needs a limit on live iframes, or option 5: not in this
task.

## What this task makes

1. **A figure-only view of the article page:** `/article/<part>/?figure=<id>`
   shows only that figure, with its controls, sized to the iframe's width, and
   tells its parent window its height (`postMessage`), so that the iframe has
   no scroll bar. In `addons/article/views/ArticlePage.vue`.
2. **A one-off script, `tools/wordpress-draft.ts`:** reads Part 2 as the text
   export does (`markdownPage` in `watch/article-text.ts`), renders it as the
   page does (`MARKDOWN`), and writes it as WordPress blocks:
   - headings, paragraphs, asides, pull quotes and credits;
   - a **live figure** (one that shows the watch, plays, or has steps) as an
     iframe of the figure-only view, at the deck's published address;
   - any other figure as an image: its still from `pnpm article`
     (`dist/article/2/figures/<id>.png`), uploaded to the media library once
     (its name has a hash of its bytes);
   - one script, which sets each iframe's height from its message, and takes
     messages only from the deck's origin.
   - It creates a draft (`--create`) or replaces the content of a post
     (`--post ID`). It never sends a status, so a draft stays a draft.
   - Relative links to a part (`../2/#x`) go to the anchor in the post for
     its own part, and to the GitHub Pages page for another part.
3. **The test:** the draft's preview in Safari, Chrome and Firefox, and on a
   phone. Until the figure-only view is on GitHub Pages (a push to `main`),
   the iframes can point at `tools/pages_preview.py`'s local server, which a
   page on `https://` may load from `http://127.0.0.1` in Chrome and Firefox,
   but not in Safari or on a phone.

## Open questions, for the test

- Does a vertical swipe on a figure scroll the post on a phone, and does a
  sideways drag turn the watch, inside an iframe?
- How long does a figure take to come alive, and how much memory do five
  copies of the app take on a phone?
- What do the WordPress Reader and an email show for a post with iframes? (No
  figure, we expect.)
