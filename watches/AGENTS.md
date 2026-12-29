# Springs, Scurvy, and Style: How Mechanical Watches Work, Meant Life or Death, and Look Good

The house rules for every STEM talk are in `../AGENTS.md` and `../docs/`. This
talk's own docs are in `docs/`.

This talk has two destinations, and the docs explain both: the talk, in the
room, and the article, on the web (`/article/<part>/`, `docs/article.md`), with
the handout, a PDF for the same readers, also on the web at a secret address
(`docs/handout.md`). Who reads each, and who writes the speaker notes and the
article text: `../AGENTS.md`, "Two destinations: the room and the web".

**Length: 45 minutes, and then 15 minutes of questions,** for Lectures On Tap.
This replaces the 15–20 minutes of `../AGENTS.md` for this talk.

## Docs: read before you act

Before you…

- add or change a slide, review its text, or give the user a fact for one (a
  number, a date, a cause): `docs/slide-patterns.md`.
- change the watch (`watch/`, `art/`, its frontmatter, `global-bottom.vue`), the
  Keeps Swinging slide's arrows (`components/PushArrows.vue`) or the diving
  board: `docs/watch.md`, and `../docs/webgl.md` for `webgl/`.
- add a layer that `global-bottom.vue` draws, or a kind of state to one:
  `docs/watch.md`, "A new layer".
- change the globe, a story map or its marks (`globe/`, `watch/art.ts`,
  `art/earth-data.ts`, `art/fetch-earth.sh`, `components/StoryMaps.vue`,
  `components/MapLabel.vue`, the globe's frontmatter, `globeLeg`, `globeMarks`):
  `docs/globe.md`, and `../docs/webgl.md`.
- change a slide's article text (only when the user asks), its `articleTitle`, a
  page's `articleSubtitle`, `articleDocumentTitle`, `articleDescription` or
  `articlePost`, or a photo's credit, add a part, hide a slide from the article
  or make it an appendix (`articleHidden`, `articleAppendix`), or change the
  article (`addons/article/`, `components/FigureLayer.vue`, `watch/article.ts`),
  build it, write a part as a blog post or freeze its deck (`wordpress/`),
  change its featured image (`wordpress/featured.ts`, `webgl/svg.ts`), test on
  the live site (martincmartin.com), export its text, count its words, or change
  how a part prints: `docs/article.md`, and `../docs/export.md`.
- change a slide's handout text (only when the user asks), mark a slide
  `handoutHidden`, `handoutReplaces` or `handoutPages`, check or make a handout,
  put it on the web or take it off (`wordpress/handout-site.ts`), see who opened
  it there (`wordpress/handout_log.py`, `wordpress/log_token.py`), export its
  text or count its words, describe a drawing for the export (`[visual: …]`), or
  add a chart or a scale with numbers: `docs/handout.md`, and
  `../docs/export.md`.
- change the handout's tool, or move the talk to a newer version of it:
  `../docs/talks.md`, "The shared Slidev tools".
- change a drawing, or claim that one is legible: `docs/measurements.md`,
  `../docs/legibility.md`.
- choose what the next slide says: `docs/rough-slides.md`.
- simplify, refactor or speed up the talk's code, or review it for any of these:
  `docs/cleanups.md`.
- update packages or remove a dependency override: `docs/packages.md`, and
  `../docs/talks.md`.
- sort a correction, or tag the talk: `docs/watchlist.md`, with the
  `learn-from-corrections` skill.
- give the talk or rehearse it, or add something to check before it (a private
  picture, a clip, a key for the speaker): `docs/author-todo-day-of-talk.md`,
  and `../docs/talks.md`, "Give a talk".
