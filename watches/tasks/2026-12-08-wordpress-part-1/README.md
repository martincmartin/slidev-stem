# Part 1 of the article as a WordPress.com post, with one copy of the deck

Started 2026-12-08. The request: `instructions.md`. The options and the
choices: `PLAN.md`. How the embed build works now:
`../../docs/article.md`, "The figures in another page".

## Files

- `tools/wordpress-draft.ts`: writes a part as a draft post, with a box for
  each live figure and the loader of the embed build. A copy of the Part 2
  task's tool, changed for the embed build. How to run it: its header.
- `tools/mock-post.ts`: a local mock of a post: a published post's page from
  the site, with its content replaced by the draft's, and its scripts
  removed.
- `tools/mock-check.ts`: the mock post in each engine: page errors, what the
  deck put in the page, screenshots, a drag that turns a figure, and a press
  of "Pause all figures".
- `evidence/`: what the runs printed, and the screenshots.

## How to run the mock

```bash
S=<a scratch directory>
curl -s -o $S/post.html https://martincmartin.com/2023/10/17/easy-quantum-entanglement/
uv run ../tools/pages_preview.py watches --article     # at the repo root; serves :8400
node tasks/2026-12-08-wordpress-part-1/tools/wordpress-draft.ts --dry-run --part 1 \
  --deck http://127.0.0.1:8400/slidev-stem/watches/embed/ \
  --stills http://127.0.0.1:8400/slidev-stem/watches/ > $S/content.json
mkdir -p $S/wp && node tasks/2026-12-08-wordpress-part-1/tools/mock-post.ts \
  $S/post.html $S/content.json $S/wp/index.html
python3 -m http.server 8401 --bind 127.0.0.1 --directory $S/wp &
node tasks/2026-12-08-wordpress-part-1/tools/mock-check.ts http://127.0.0.1:8401/ OUT_DIR
```

## Runs

- 2026-12-08: the first spike, with the embed build served at its own origin
  (`serve.ts`). Three bugs found and fixed: Slidev's `/` route won over the
  embed's (now a `router.replace` in the setup); the palette read only
  `document.styleSheets`, not the adopted sheets; and the scoper read
  declarations property by property, which loses a shorthand with `var()`
  (the buttons' borders and backgrounds). Then, in Chromium, Firefox and
  WebKit: all 29 figures of Part 1 live in about 1 s, the post's title and
  fonts unchanged, a drag turns the watch, and "Pause all figures" works. The
  figures match the article page's (compared by eye: the Hairspring slide's
  slider and the Escapement slide's "Pause").
- 2026-12-08: the embed build published (commit `9ade8030`, at
  `https://martincmartin.github.io/slidev-stem/watches/embed/`, with
  `access-control-allow-origin: *`). `--create --part 1`: draft 800, 29
  live figures, their stills uploaded to the media library
  (`evidence/create-draft.txt`). WordPress kept the 29 boxes, the box for
  "Pause all figures" and the loader script.
- 2026-12-08: the user's test of draft 800: live figures and turning in
  Firefox on a laptop, and on a Pixel 10 Pro (turning, smooth animation,
  controls). Two faults: no table of contents in either post, and a black box
  around a slider after a click, in Firefox (the theme's focus outline).
  The tool now writes the contents, as the article page has them. Drafts
  800 and 743 updated with it (`evidence/update-*.txt`); Part 2's draft now
  uses the embed build too, in place of iframes: a Part 2 mock passed in the
  three engines first (5 live figures, 8 images, the globe, the voyage's
  steps). The focus fix is in `ArticleFigure.vue`.
- 2026-12-08: at the user's request, an image to draw the eye at each post's
  start: each draft's featured image is now the still of its first figure,
  the watch (800: media 771; 743: media 802). Twenty Twenty-Five's single
  template shows it under the title, at the text's width, cropped to 3:2. No
  published post had a featured image.
- 2026-12-08: at the user's request, the single template put back to the
  theme's (the title, then the featured image); only the blog page has the
  image above the title. The first figure of each part is now its featured
  image, live on the post's own page: the loader makes the theme's featured
  image that figure's box, and the content does not repeat it. Shown
  uncropped there, so the live figure replaces the still with a jump of
  about 36 px (its controls' row), not 260 px. Checked in a mock with a
  featured image in Chromium, Firefox and WebKit (`evidence/hero-*.png`);
  drafts 800 and 743 updated (`evidence/update-*-featured.txt`).
- 2026-12-08: the tool writes WordPress's "More" block after the post's
  first paragraph, at the user's request: the blog page showed each post in
  full. Drafts 800 and 743 updated (`evidence/update-*-more.txt`). A change
  of the site's list templates to excerpts (for all posts) is the user's
  decision: not made.
- 2026-12-08: the posts end with "Source code" (the headmatter's
  `articleSource`) and "Third-party licenses" (the embed build's
  `licenses.txt`), small, as the article page does. Drafts 800 and 743
  updated (`evidence/update-*-colophon.txt`).
- 2026-12-08: the category "STEM Talks" (`stem-talks`) made, at the user's
  request, with drafts 800 and 743 in it in place of Uncategorized.
  `--create` puts a new draft in it.
- 2026-12-08: at the user's request, the talk posts' type is the article's:
  IBM Plex Sans for the text, Fraunces 600 for the title and headings, from
  the site's Font Library (the house theme's Fontsource files); the rest of
  the site keeps Manrope. Drafts 800 and 743 updated
  (`evidence/update-*-fonts.txt`, `evidence/fonts-chromium.png`). The
  plugin Public Post Preview 3.1.2 installed, for a preview link that
  anyone can open; it is turned on per post in the editor only.
- 2026-12-08: at the user's request, the site's four list templates (home,
  index, archive, search) show each post's excerpt and "Continue reading",
  not its content: for all posts, old ones too (the first 55 words, as
  WordPress makes them). The tool sets each post's excerpt to its part's
  `articleDescription`, read from the built page's `<meta name="description">`:
  the automatic one started with the series line. Drafts 800 and 743 updated
  (`evidence/update-*-excerpt.txt`); the blog page:
  `evidence/blog-excerpts.png`. The More block stays in the posts.
- 2026-12-08: the series line ("Springs, Scurvy, and Style · PART 1") is
  gone from the posts, at the user's request: under the post's title it
  read as the title's subtitle. Drafts 800 and 743 updated
  (`evidence/update-*-no-series.txt`).
- 2026-12-08: a fault, found by the user: on the site, no figure was live
  (the featured image was a still). WordPress writes each `&` in a post as
  `&#038;`, also in a script: the loader's `&&` (since the live featured
  image) became a syntax error, so the script never ran. The mock does not
  apply WordPress's filters, so it did not show the fault. The loader now has
  no `&`, and the tool refuses a script with one. Drafts 800 and 743 updated
  (`evidence/update-*-script-fix.txt`); in Chrome, logged in, all 29 figures
  of Part 1 and all 5 of Part 2 live, the featured image too. Draft 800 has
  a public preview link (Public Post Preview).
- 2026-12-08: draft 800, through its public preview link, on an older
  iPhone (the user's friend's), iOS 27.2.1: "it looks good", in the user's
  words, and a drag turns the watch in 3D. An old phone, but a current iOS:
  it does not test an iOS before 16.4 (no adopted style sheets).
- 2026-12-08: the top of the posts, at the user's request (mockup A, with
  changes): the title; the subtitle in italics; a line with "December 8,
  2026, in STEM Talks" (WordPress's Date and Categories blocks, in the
  content) and "Source code" on the right; then the first figure, live.
  The post's style hides the theme's featured image and "Written by" line on
  the talk's posts; no template changes. "Third-party licenses" stays at the
  end. The featured image is still set (the first figure's still), for the
  blog page and link previews; the loader no longer draws into it. Drafts
  800 and 743 updated (`evidence/update-*-top.txt`), checked in Chrome,
  logged in.
- 2026-12-08: phone checks of the mock (Part 1), the user's request. In
  Playwright, WebKit as an iPhone 15 and Chromium as a Pixel 7: 29 of 29
  figures live, nothing scrolls sideways, a touch drag turns the watch
  (`evidence/phones/playwright-iphone-pixel.png`). In the Android emulator
  (`Pixel_7a_API_35`, Chrome 130), cold-booted (its snapshot did not trust
  this computer's adb key), with Chrome's first run turned off for testing
  (`--disable-fre` in `/data/local/tmp/chrome-command-line`, Chrome as the
  debug app: no terms accepted, no Google sign-in): the watch live, and a
  swipe turns it (`evidence/phones/android-emulator-chrome130.png`). No iOS
  Simulator: this computer has the Command Line Tools, not Xcode.
- 2026-12-08: the posts link to WordPress.com only, at the user's request.
  A link to another part goes to that part's post once it is published
  (`PART_POSTS`), and until then the link goes and its text stays; a
  relative link to anything else in the deck stops the tool. Drafts 800 and
  743 updated (`evidence/update-*-links.txt`): neither links to the other
  yet. "Third-party licenses" still points at GitHub Pages, until the
  deck's copy is on WordPress.com; "Source code" stays on GitHub.
- 2026-12-08: the deck frozen on WordPress.com, at the user's request
  (SSH with the user's key, as `martincmartin.wordpress.com@ssh.wp.com`).
  The server refuses rsync, so `tools/freeze-deck.ts` copies a tar stream:
  it builds the embed build from `git archive COMMIT` with its base on the
  site, copies it to `/srv/htdocs/decks/watches/<date>-<hash>/`, compares
  every file's SHA-256 on the server, and refuses a name that is there
  already. First test: the site serves HTML, CSS, JS, woff2, SVG and text
  files from there unchanged, with the right types (the hashed files cached
  a year). Frozen: commit 37c1469470, 285 files, at
  `https://martincmartin.com/decks/watches/2026-12-08-37c1469470/`. The tool
  uses a part's frozen copy (`FROZEN_DECKS`), else GitHub Pages' embed
  build. Draft 800 updated (`evidence/update-800-frozen.txt`); in Chrome,
  logged in: 29 of 29 figures live, 31 files from the frozen copy, none
  from GitHub. "Third-party licenses" is the frozen copy's too.
- 2026-12-08: Part 1 with the deck blocked (the mock, Chromium, every
  request to `/decks/watches/` aborted): the text (69 paragraphs) and all 29
  stills show; no page error; one console error, the loader's own ("the
  article's figures: TypeError: Failed to fetch"). `evidence/deck-blocked.png`
  (the mock's title is its template post's).
- 2026-12-08: Part 1 published by the user, at
  `https://martincmartin.com/2026/12/08/how-a-mechanical-watch-keeps-time/`.
  Logged out: its title, description, preview image and canonical address
  right; the frozen deck; no GitHub link but "Source code"; in the RSS feed.
  `mock-check.ts` on it in Chromium, Firefox and WebKit: 29 of 29 figures
  live, a drag turns the watch, "Pause all figures" works
  (`evidence/live-check/`). The GitHub Pages article for Part 1 names the
  post as the original (`articlePost`, `<link rel="canonical">`).
- 2026-12-08: fixes from the general review, at the user's request. The
  live figures' stills have their size, and all but the first load lazily;
  a still is hidden by `[hidden]`, not by the deck's reset only; alt text is
  plain text (no Markdown marks). The tool refuses to write a post whose
  figures differ from its frozen deck's commit (`figureDrift`), and the deck
  logs an error for a box it has no figure for. `--published` added, and
  the 1Password login removed (the Keychain gives `WP_USER` and
  `WP_APP_PASSWORD`). `freeze-deck.ts` checks the copy before the rename,
  refuses a leftover `.part`, and removes its build directory. Mocks on the
  frozen deck's code and on the new code passed in Chromium, Firefox and
  WebKit (29 of 29 live; a renamed box logs the error and keeps its still).
  The published post 800 updated, with the stills it had (downloaded from
  the media library, so that no still was uploaded again):
  `evidence/update-800-review-fixes.txt`; the live check in the three
  engines: `evidence/live-check-review-fixes/`.
- 2026-12-09: fixes from the code review (`/code-review`), at the user's
  request. The frozen-deck check compares each figure's step captions and
  alt text too (the deck draws both). The post's CSS sets the palette's
  colours for "Pause all figures": the frozen deck sets none there, and the
  line took the blog's colour (the deck now puts the button in a
  `.slidev-layout`). `--dry-run` prints JSON (`{ title, excerpt, content }`),
  which `mock-post.ts` reads: the mock had kept the excerpt's comment. On a
  site without the category, `--create` names it. The commands in "How to
  run the mock" still work: `content.html` now holds the JSON. Mocks on the
  new deck and on the frozen deck's code passed in Chromium, Firefox and
  WebKit, and the pause line's colours are the palette's in both. Post 800
  updated (`evidence/update-800-code-review-fixes.txt`), and checked live in
  the three engines (`evidence/live-check-code-review-fixes/`). The user
  accepted that the deck's `@font-face` rules share the post's font names.
- 2026-12-09: fixes from the simplicity review, at the user's request.
  `serve.ts` removed: `pages_preview.py` serves the embed build with CORS,
  and the mock page needs none (`python3 -m http.server`, in "How to run the
  mock"). `mock-post.ts --featured` removed: the posts hide the theme's
  featured image. `mock-check.ts` starts each engine with the talk's
  `withBrowser`. `wordpress-draft.ts` uses the talk's `escaped`,
  `shownSlides` and `TALK`, and checks its usage in one place. Its
  `--dry-run` output for Parts 1 and 2 is byte-identical before and after.
  To do at Part 1's next freeze: remove the post's rule on
  `[data-article-pause-all]` (the palette's colours), which only the frozen
  deck of 2026-12-08 needs: a newer deck sets them itself.
- 2026-12-09: fixes from `/simplify`, at the user's request. The post's
  loader adds the deck's `modulepreload` links, so the browser fetches the
  deck's modules beside its script, not after it; the deck fetches its style
  sheets while the router loads the page. Posts 800 and 743 get the new
  loader at their next update. `wordpress-draft.ts` takes the frozen deck's
  address from `freeze-deck.ts` (`frozenDeck`, `SITE`), builds each caption
  and paragraph block in one place, and both tools remove their temporary
  directories with `mkdtempDisposable`. The `--dry-run` output differs from
  before only in the loader. The mock passed in Chromium, Firefox and WebKit
  (29 of 29 live, drag, pause); WebKit's warnings about unused preloads went
  from four of the deck's files to one, its script.
- 2026-12-09: the tool fills Jetpack's SEO fields, at the user's request:
  the SEO title is the part's `articleDocumentTitle`, and the SEO
  description its `articleDescription` (REST `meta`:
  `jetpack_seo_html_title`, `advanced_seo_description`). Post 800 had both
  set by hand, to the same values. The excerpt now comes from the same
  section slide (`partSection` in `watch/article-text.ts`), not from the
  built page's HTML; for Parts 1 and 2 the title, excerpt and content of
  `--dry-run` are unchanged.
- 2026-12-09: the post CSS rule for the pause line's colours moved from the
  post's style into a block of its own that `wordpress-draft.ts` adds only for
  a post on a deck frozen before 2026-12-09 (`PAUSE_COLOURS_FROM`): the post's
  generator moved into the talk (`tasks/2026-12-09-one-format/`), where the
  palette check allows `--palette-*` in a slide class's rule only. Part 1's
  dry run keeps the rule; Part 2's, on the current deck, drops it. The to-do
  stands: delete `PAUSE_COLOURS_FROM` when Part 1 gets a new frozen deck.
- 2026-12-09: the tools moved into the talk (`wordpress/`,
  `tasks/2026-12-09-one-format/`): `wordpress/draft.ts`, `freeze-deck.ts`,
  `mock-post.ts`, `mock-check.ts`; this task's copies stay as they were. How
  to run them is now in `docs/article.md`, "A part as a blog post". Part 1's
  deck frozen again, `2026-12-09-a57c191190`, and post 800 updated: the to-do
  is done, and the pause line's colour rule is gone (`PAUSE_COLOURS_FROM`).
- 2026-12-09: correction to the line above: `tools/wordpress-draft.ts` here
  imports the talk's live `addons/article/post.ts` and
  `addons/article/static-page.ts` (since a57c1911), and `static-page.ts` was
  deleted in 8d34479f, so the copy no longer loads. The tool that works is
  the talk's `wordpress/draft.ts` (`tasks/2026-12-09-one-format/`).
- 2026-12-16: Part 2 published by the user, at
  `https://martincmartin.com/2026/12/16/when-watches-meant-life-or-death/`
  (its `articlePost`). Deck frozen at `2026-12-16-2c7a51e16e`, for both
  parts: Part 1's old copy drew five figures otherwise, because the new
  Women's Fashion slides renumbered the Keeps Swinging slide. Draft 743
  published with its PNG still as the featured image (for the email), then
  both posts updated with `--published`: each links to the other, and both
  have the animated SVG. Post 800 kept its uploaded stills (downloaded and
  hash-checked into `dist/` first). Mocks of both parts, and both live
  posts, in Chromium, Firefox and WebKit: every figure live (29 and 5), a
  drag turns the watch, "Pause all figures" works; WebKit too showed the
  Likes iframe's three errors.
- 2026-12-17: post 743 (Part 2) updated with `--published` for the After
  Radium slide, on a new frozen deck, `2026-12-17-d0149dba93`; Part 1 stays
  on `2026-12-16-2c7a51e16e`. Its 13 uploaded stills kept (downloaded and
  hash-checked into `dist/`: the new ones differed only in anti-aliasing and
  the globe's turn); one new still. The live post in Chromium, Firefox and
  WebKit: 5 live figures, a drag turns the watch, "Pause all figures" works,
  no errors. The decks no post used, `2026-12-08-37c1469470`,
  `2026-12-09-a57c191190` and `2026-12-11-5c1164b3f3`, deleted from the
  server (the user's request): the newest was replaced about 18 hours before.
- 2026-12-29: posts 800 and 743 updated with `--published` (the user's
  request), both on the deck frozen at `2026-12-29-5a6d604bcb`: the user's edits
  to the text since, the line on Hackaday and Hacker News, and the pocket watch
  in Longitude From Time. The uploaded stills kept (hash-checked); four new
  ones, for that figure and for Hour Hand's three, whose names changed with the
  slide's clicks. Each new page was first tried at its live address, given to
  the test browser with `page.route`. Both live posts in Chromium, Firefox and
  WebKit: 29 and 5 live figures, a drag turns the watch, "Pause all figures"
  works, and no errors but the Likes iframe's three, now in Firefox too. No post
  uses `2026-12-16-2c7a51e16e` or `2026-12-17-d0149dba93` any more: they can go
  from 2026-12-30.
- 2026-12-29: `figureDrift` now leaves out the handout's settings, and compares
  a slide's `article` settings (a figure's view, controls and speed), which it
  left out before. Against the two decks above, the old rule named 23 and 7
  figures, and the new one 8 and 2.
