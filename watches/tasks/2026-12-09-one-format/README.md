# One format for the article

Started 2026-12-09. The request: `instructions.md`. The options, the
decisions and the steps: `PLAN.md`.

## Runs

- 2026-12-09: step 1, the spike. The post's generator moved from the Part 1
  task's tool into the addon (`addons/article/post.ts`), with the article
  text in HTML (`addons/article/render.ts`, which the preparser uses too); the
  tool's `--dry-run` output for Parts 1 and 2 is byte-identical. A figure's
  alt text is now plain text on the page too (it had the Markdown's marks).
  The dev server's `/article/<n>/?post` shows the part as its post: a copy
  of the site's page of a post (`addons/article/theme/post.html`, its
  styles still online), the post's title and content from the same
  generator, and the deck as a guest that draws each figure into its box.
  The deck's CSS is scoped in dev too (`addons/article/dev-scope.ts`: a
  scoped copy of each of Vite's `<style>` elements, 52 on Part 1). Part 1:
  29 of 29 figures live in Chromium, Firefox and WebKit, the theme's fonts
  and the post's (Manrope; IBM Plex Sans in the content), the paper
  background, "Pause all figures". Part 2: 13 of 13 live in Chromium. In
  dev, every figure is live, with no still: the post shows 8 of Part 2's 13
  as images.
- 2026-12-09: the user's test of the dev post page: after an edit, a box
  showed its still's alt text, a gap and then the live figure (Firefox, Part
  2). Cause: an edit writes the post's HTML again, with new boxes and their
  stills, and the live figures move into them without mounting again, so no
  still was hidden; and the stand-in still was not a valid GIF. Now the page
  hides the stills of the figures that are live each time it finds the
  boxes. Checked by a script that edits `slides.md` under the open page and
  puts it back: in Chromium, Firefox and WebKit, the edit shows in 50–230 ms
  with no reload, and all 13 of Part 2's boxes have their still hidden and
  the live figure filling the box, after the edit and after the revert.
- 2026-12-09: step 2, the site's page offline. `addons/article/theme/fetch.ts`
  copies a published post's page (Part 1's, post 800): its markup with no
  scripts, frames or images, the post's content emptied and its forms
  sending nothing (`post.html`, 20 KB, was 103 KB); its 43 style sheets in
  their order in one file (`site.css`, 371 KB), but the post's own, which
  the content brings; and the 10 files that they load (`assets/`: 8 fonts,
  and Dashicons' EOT and TTF, which browsers do not load). The talk's posts'
  fonts in the site's Font Library are the house theme's Fontsource files,
  byte for byte; they are copied, not shared, so that the copy is the site's.
  With every request to a host but localhost refused: Part 1 in Chromium,
  Firefox and WebKit, and Part 2 in Firefox, make no such request, no font
  fails, all boxes are live (29, 13), the site's title is in Manrope, the
  post's title in Fraunces and its text in IBM Plex Sans; the screenshots
  match the site.
- 2026-12-09: full validation then failed the palette check: the post's rule
  for the pause line's colours, in `addons/article/post.ts` since step 1,
  sets `--palette-*` outside a slide class's rule. At the user's choice, the
  rule went back to the tool, for posts on a deck frozen before 2026-12-09
  only (`PAUSE_COLOURS_FROM`); Part 1 is to be frozen again at step 3, and the
  rule then goes. The dry runs differ from before by that rule only. On the
  dev post page, which runs the current deck, the line and its button keep
  the palette's colours (`#736a60`, `#2a2520`) with no rule.
- 2026-12-09: step 3, the tool in the talk. `wordpress/draft.ts`,
  `freeze-deck.ts`, `mock-post.ts` and `mock-check.ts`, copied from the
  Part 1 task's tools; `draft.ts` reads the palette from the headmatter's
  `addons`, not from a path that names it. Its dry runs for Parts 1 and 2
  were byte-identical to the task tool's. The notes in the tool's header
  moved to `docs/article.md`, "A part as a blog post". Part 1's deck frozen
  again at a57c1911 (`2026-12-09-a57c191190`, 285 files, each checked by
  SHA-256 on the server), and post 800 updated with the user's permission
  (`evidence/update-800.txt`; backup outside the repo). Its content changed
  from the live one by the deck's address, the loader's module preloads
  (from /simplify) and the pause line's colour rule, gone; the text did not
  change. The 29 live stills were downloaded, checked against their hashes
  and used again: nothing was uploaded. The live post in Chromium, Firefox
  and WebKit (`evidence/live-check-800/`): 29 of 29 figures live, the stills
  hidden, a drag turns the watch, "Pause all figures" works, no page error,
  and the pause line in the palette's colours (`#736a60`, button `#2a2520`)
  with no rule.
- 2026-12-09: step 4, the checks on the post. At the user's choice, built
  local posts: `pnpm article:posts DECK` (`wordpress/local-posts.ts`) makes
  the embed build in `DECK/embed/` and writes each part's post into the
  site's copy at `DECK/post/<part>/`, every figure live with no still. Full
  validation runs it after the build (`tools/validate.py`, `post_checks`,
  for a talk with the script), and the phone and private-browsing checks
  read the posts. The checks' file server now serves a folder's
  index.html. Shared now: the loader (`postScript`), the stand-ins for the
  server-drawn blocks and the placeholder still (`addons/article/post.ts`),
  the embed build (`addons/article/embed.ts`, also for the prerender and
  the freeze), the headmatter and palette (`wordpress/talk.ts`). The tool's
  dry runs stayed byte-identical through the move. The phone check found
  the post's contents links too close in Firefox (22 px tall, 23 px apart:
  WCAG 2.5.8), which the deck's own page never showed; the post sets their
  lines 1.6 apart, and the check passes on all three phones. Post 800 has
  the old spacing until its next update. Times: local posts 5.7 s, phone
  7.8 s, private browsing 12.0 s; the chain after the build grew by the
  local posts' 5.7 s. A full run took 88 s with the print check, which ran
  because `art/browser.ts` changed; without it, about 50 s, from about 45 s.
- 2026-12-09: post 800 updated live with step 4's contents spacing, at the
  user's request (backup outside the repo). Its content changed by that one
  CSS rule; the 29 stills were the live ones, so nothing was uploaded. In
  Chromium, Firefox and WebKit: 29 of 29 figures live, a drag turns the watch,
  the pause button works, and the contents links are 21.4–22 px tall and
  26.3 px apart on a 390 px phone.
- 2026-12-09, step 5: the deck's site has no article page. `pnpm prerender` is
  now `wordpress/pages.ts`: a page that forwards to the post for each part with
  an `articlePost` (Part 1), and the embed build; it needs no browser, so the
  publish run installs none. The published deck has no article route (only
  dev and the embed build). The stills come from the local posts
  (`wordpress/stills.ts`, `pnpm article`, 2 min 12 s here): the same 43, each
  within 2 CSS px of the old size, and they look the same. `static-page.ts`
  and the old prerender are deleted, and the watchlist's static-page entry
  with them. The embed build no longer has the private song lines (from the
  security review): 0 of the 28 private strings, against 28 in the room's
  build. Validation: talk 27 checks, root 12. `pages_preview.py` (now always
  with the prerender): build and prerender in about 10 s; `/article/` and
  `/article/1/` forward to post 800, `/article/2/` is a 404.
- 2026-12-09, step 6: the deck's own article layout is gone.
  `ArticlePage.vue` (910 lines before) keeps only drawing the figures into a
  post: the embed build, and the dev server's post page, now at
  `/article/<n>/` with no `?post`. Its page mode, the page's CSS and
  `ArticleQuote.vue` are deleted, with the keys only the page read
  (`articleLinked`, `articleAuthorUrl`; removed from `slides.md`'s
  frontmatter). The deck's scoped reset (`p { margin: 0 }`) reached the
  post's pause line once the page's two-class rule was gone, so the post's
  own rule has two classes now. Checked against a baseline of the local
  posts taken before the change: the same geometry in Chromium, Firefox and
  WebKit, wide and on a phone, Parts 1 and 2, and 24 of 24 screenshots
  byte-identical. The dev post page in three engines; an edit of
  `slides.md` shows in 0.07–0.22 s with every box right (restored after).
  The tool's dry run for Part 1 differs only by the pause line's rule and
  CSS comments. Validation: 27 checks. The posts have no list of parts and
  no byline, which the page had.
- 2026-12-09, step 7: `draft.ts` looks up all of a post's stills in the media
  library in one request (`mediaBySlug`, up to 100 names a request), then
  uploads only the missing ones. Checked read-only on the live site: post
  800's 29 names and one made-up name gave the 29 items, with the URLs that
  the post uses, and not the made-up one, in 1.3 s.
- 2026-12-09: not done, by the user's choice: a figure that measures its own
  width. After step 6 the post's box is the only source of a figure's width
  (one size watcher in `ArticlePage.vue`), so moving the watcher into
  `ArticleFigure.vue` would move about 30 lines and add the risk of a blank
  first frame, a resize loop and changed stills, for no second mechanism
  removed. The one-format plan is otherwise done.
- 2026-12-09: fixes from the general review of `e5ee6076..aca667f6`. The dev
  post page undoes what it changed when Vue's hot update starts it again (an
  edit of `post.ts` or `ArticlePage.vue`): before, the post showed twice and
  old styles won. The deck's scoped copies in dev are adopted style sheets,
  after the site's and the post's, as in the post. Checked in Chromium,
  Firefox and WebKit on a dev server: after an edit of `post.ts`, of the
  page's CSS, and the revert, one post and one copy for each deck style,
  each change shown; the dev page's geometry matches the earlier one. The
  local post wait moved into `art/browser.ts` (validation's reuse key covers
  it), and fails at the first page error. `post.test.ts` tests the post's
  generator. The dev page takes the palette's colours from the tool's own
  reader (`addons/article/talk.ts`, through the addon's Vite config), not a
  probe of its own. `mock-post.ts` puts the draft into the copy of the
  site's page with `postPage`, as the local posts are made: no `curl` of a
  live post. Checked end to end, across origins, in three engines: 29 of 29
  figures live, drag and pause, no errors.
- 2026-12-09: fixes from a code review (`/code-review e5ee6076..main`):
  - the copy of the site's page lost its `<meta name="viewport">` (step 4), so
    the phone check laid the posts out 980 px wide in Chromium and WebKit, and
    tested a phone layout only in Firefox. `fetch.ts` keeps it now, and the
    phone check passes in all three engines;
  - the publish run installs Chromium again for a prerender that does not say
    it needs no browser (`"prerenderBrowser": false`): a tag from before step 5
    needs one;
  - the dev page fits the pull quotes with the post's own code
    (`FIT_QUOTES` in `post.ts`), after the site's styles have loaded; it scrolls
    to the address's fragment, and says so for a part that the talk does not
    have;
  - the posts' links to other parts come from `articlePost`, the one record;
    `PART_POSTS` in `draft.ts` is gone. Part 1's dry run is byte-identical;
    Part 2's links to Part 1's post, as the site's lookup did;
  - the embed build goes where a relative `--out` names, from the caller's
    directory; a post that fails is a problem of its phone, not the end of the
    check; the privacy check asks for the local posts first.
  - Not changed: the review's finding that a57c1911 broke the rule that a
    task's copies stay as they were. The tool lived in
    `tasks/2026-12-08-wordpress-part-1/tools/` until step 3 moved it, and no
    commit after that changed the copy.
- 2026-12-09: fixes from the simplicity review (`e5ee6076..3c3ce3e1`): the
  site page's stand-ins for the date and category are drawn by `postPage`
  and the dev page, not by each caller; the dead `ink` colour, the figure's
  dead margin and `clear`, and `routeOfFigure` are gone; `embedBeside`,
  `postSettings` and `stillsPath` each hold what two scripts wrote;
  `FIGURE_HEIGHT_SHARE` and `PUBLISHED_DECK` are in `post.ts`, for the live
  figures, the stills' CSS and the dev page's link to the licences (the dev
  server has no `licenses.txt`). By the user's choice, the text export follows
  the post: no series line, no "PART N:" in its headings. Checked: the dry
  runs and local posts differ only in a CSS comment, the stills are
  pixel-identical, and the local posts' geometry and 24 screenshots, in three
  engines, wide and phone, are byte-identical.
- 2026-12-09: fixes from a second simplicity review (`e5ee6076..332fd493`):
  the pull quotes' fit is a typed function, `fitQuotes` in `post.ts`, in
  place of the string `FIT_QUOTES`; the dev page calls it, and the post's
  script has its source (types stripped by Node). `postContent` takes the part,
  the deck and the embed build, and makes the page's address and the licences'
  link itself. The dev page takes `articleSource` with the colours
  (`ARTICLE_POST_SETTINGS`), and the embed build leaves out the post's
  generator. Validation runs print before the local posts, so that its key has
  none. Checked: Part 1's dry run differs only in the script's quote fit.
