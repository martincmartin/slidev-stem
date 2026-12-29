# The article: the talk as a web page

**Covers:** the article at `/article/1`, `/article/2` and so on: the talk for
people who did not see it, for readers on the web (a blog post, for example on
Hacker News), as a page for each part, of article text with live figures between
the paragraphs, in the style of Bartosz Ciechanowski's "Mechanical Watch". The
pages, the keys that place a slide on them, and what each page loads; the
article text, its markers, and how it places the figures; asides; pull quotes; a
slide's title for the article; what a figure shows, and why; the sliders, the
buttons, the playing figure, and Part 2's story figures; how a page is checked
on a phone; how the code is split between the addon and the talk; how a reader
turns a figure of the watch; a part's figures in another page, with one copy of
the deck (the embed build); the part as its blog post, on the dev server; how a
part becomes a WordPress post, and its frozen deck; its featured image, an
animated SVG; tests on the live site; its stills; what the deck's own site has
of it; how to export its text, and count its words; how a reader prints a part.
**Read before** you review a slide's article text, or change it (only when the
user asks), add a click to a slide that has article text, add a part or a slide
for every page, give a slide a title for the article, change `addons/article/`,
the figure layer (`components/FigureLayer.vue`, `webgl/shared.ts`,
`watch/article.ts`) or the phone check (`art/phone-check.ts`, `art/phone.ts`),
or build the article, write a part as a blog post or freeze its deck
(`wordpress/`), change its featured image (`wordpress/featured.ts`), test on the
live site, export its text or count its words, or change how a part prints.
**Tasks:**
[`tasks/2026-10-03-narrated-export/`](../../tasks/2026-10-03-narrated-export/README.md)
(the forms, the measurements, and the page's design in its `page-design.md`),
[`tasks/2026-10-22-article-prerender-speed/`](../tasks/2026-10-22-article-prerender-speed/PLAN.md)
(why the prerender was slow),
[`tasks/2026-10-25-paused-figure-steps/`](../tasks/2026-10-25-paused-figure-steps/PLAN.md)
(steps in a paused figure, and the figure's own time),
[`tasks/2026-10-27-firefox-figure-copies/`](../tasks/2026-10-27-firefox-figure-copies/PLAN.md)
(the figures' sheets and crops: a blink and a slow spring in Firefox for
Android),
[`tasks/2026-11-20-article-parts/`](../tasks/2026-11-20-article-parts/PLAN.md)
(a page for each part, and what each page loads),
[`tasks/2026-11-20-article-turning/`](../tasks/2026-11-20-article-turning/PLAN.md)
(turning a figure: the rotation, the limit, the traps),
[`tasks/2026-12-08-wordpress-article/`](../tasks/2026-12-08-wordpress-article/PLAN.md)
(Part 2 as a WordPress post, with an iframe for each figure: tried, then
replaced by the embed build),
[`tasks/2026-12-08-wordpress-part-1/`](../tasks/2026-12-08-wordpress-part-1/PLAN.md)
(Part 1 as a WordPress post, with one copy of the deck: the embed build),
[`tasks/2026-12-09-one-format/`](../tasks/2026-12-09-one-format/PLAN.md) (one
layout for the article, the blog post's),
[`tasks/2026-10-10-svg-watch/`](../tasks/2026-10-10-svg-watch/PLAN.md) (the
featured image as an animated SVG),
[`tasks/2026-12-11-article-print/`](../tasks/2026-12-11-article-print/PLAN.md)
(a part on paper: the faults, the fix and the prints).

## The pages

**Each part of the talk is a page**, at `article/<part>/`: a section slide
starts a part, and its page holds the slides up to the next section
(`articlePages` in `addons/article/plan.ts`). The slides before the first
section, the cover, are on page 1. `/article` goes to `/article/1/`. Why: one
page for the whole talk was too long, and each page loads only what its figures
need (the task's `PLAN.md`). The pages are on the dev server and in the embed
build only (`addons/article/setup/routes.ts`): readers get each part as its blog
post ("A part as a blog post"), and the deck's published site has no article
page ("The deck's site").

**A page's address ends with a slash** (`/article/2/`), as the address that
forwards to its post on the deck's site does (`article/2/index.html`). The
router sends `/article/2` to `/article/2/`, with its query and its `#anchor`
(`addons/article/setup/routes.ts`). **In the article text, link to a part as
`../2/`**, and to a place in it as `../2/#anchor`. The post's generator
(`withLinks` in `addons/article/post.ts`) resolves a relative link against the
part's address, `article/<part>/`: a link into the same part becomes an anchor
in the post, a link to another part goes to its post, and a link to anything
else is an error. A test checks that each relative link goes to a part's page,
and that its `#anchor` names a heading or a figure there
(`watch/article.test.ts`).

- **A page's title is its part's**: the section slide's title in the article
  (its `articleTitle`, or its own), as the post's title. The browser's tab and a
  link's preview use this title by default. Set `articleDocumentTitle` on the
  section to give them a different title (Jetpack's SEO title, "A part as a blog
  post"). Under it is the section's `articleSubtitle`, if it has one. The
  section has no heading of its own on its page. Why: a reader follows a link
  for the part, so its title identifies the page. A page with no section has the
  cover's title.
- **A page after the first** does not start with the cover's article text or
  figure. Its section slide gets no figure by default, as on any page: its
  article text's `[figure: …]` gives it one. The Part 2 section shows the watch
  so, centred (`article: 0: view: centred cover`).
- **Part 3 has no article**: its slides have no article text, and it gets no
  post. Its readers get the handout (`handout.md`), the short form. Its page on
  the dev server and its local post are empty, with no text and no figures, and
  `wordpress/stills.ts` takes no stills of it. The backup slide after it, How
  the Hairspring Keeps Swinging, is still on Part 1's page, as its appendix.
- **A slide with `articleHidden: true`** is in the talk, but on no page: the
  Questions slide. The article has no list of credits: each photo's credit is
  under its figure ("A photo's credit", below), so each page has the credits of
  its own photos. A figure does not show the credit that is on the photo in the
  talk (`components/CornerCredit.vue`).
- **A slide with `articleAppendix: 1`** is at the end of Part 1's page, as an
  appendix, and not where it is in the talk: a backup slide for questions that
  belongs with that part (the How the Hairspring Keeps Swinging slide). Its
  heading is "Appendix: " and its title, in the page, its contents and the text
  export. Several appendices keep the talk's order. A part's number that the
  talk does not have stops the page with an error.
- **A section's `articleDescription`** is its page's description: what a link's
  preview (Slack, Mastodon, a chat) and a search engine show under the title.
  One or two sentences, in quotes; the spell check reads it. It is the post's
  excerpt ("A part as a blog post", below).
- **A section's `articlePost`** is the address of its part's post on the blog,
  once the part is published there (`tasks/2026-12-08-wordpress-part-1/`). The
  deck's site then forwards the part's address to the post, and other posts link
  to it ("The deck's site"). It is the one record of which part has a post: the
  dev server's post page, `wordpress/draft.ts` and `wordpress/pages.ts` read it.
  An absolute http(s) address, in quotes; add it right after the post goes live,
  then update the other parts' posts, so that they link to it.
- **A part links to another only in its article text** (`../2/`), and the link
  is left out, with its text, until that part has an `articlePost` ("A part as a
  blog post"). The post has no list of parts.
- **"Source code" and "Third-party licenses".** The first, on the post's date
  line, goes to the headmatter's `articleSource`, the talk's directory on
  GitHub; the second, last and small, to the embed build's `licenses.txt`
  (`../docs/talks.md`, "Publish a talk"). A reader of Hacker News looks for the
  code; the browser's developer tools show it too, from the source maps.

## What a reader gets

Each part is its blog post, in one layout, the post's (`addons/article/post.ts`;
the [task](../tasks/2026-12-09-one-format/PLAN.md)):

- The part's title, its subtitle, a line with the date, the category and "Source
  code", the first figure, and "Pause all figures". It does not call the figures
  slides: a reader may not know the talk. Keep this one button even if a
  figure's own pause goes: WCAG 2.2.2 ("Pause, Stop, Hide") asks for a way to
  pause motion that starts by itself and lasts more than 5 s, and the stills
  script pauses the post with it ("The stills").
- A table of contents: the page's part (its section slide) and each slide's
  title, or its title for the article ("A title for the article", below).
- Under a slide's heading, its history line, if it has one
  ([slide-patterns.md](slide-patterns.md), "The history line").
- For each slide, its article text, its asides (each beside its paragraph, in
  the right margin, on a window at least 1,280 px wide, and after it on a
  narrower one: "An aside", below), its pull quotes and its figures.
- **A figure is the slide itself, live**, at one click: the WebGL watch, the
  diving board, the labels. It runs while it is on the screen. Near the screen,
  it gets one picture, so that it is not blank when it comes on.
- Some figures have controls: steps (‹ ›), a slider, a button, an action (a
  button that does the same at each press), or a tour that plays by itself, with
  captions. A figure that moves by itself, or plays, has a pause button; a still
  one has none (`still` in `addons/article/figure.ts`).
- A figure of the watch turns when the reader drags it ("Turning a figure",
  below).
- **A copy of the page is its prose**: the headings, the article text, the
  asides, the pull quotes and the captions. A figure's words (its labels, the
  diving board's sentence also where it has faded out, its controls) and the
  "Pause all figures" button cannot be selected (`user-select: none` in
  `ArticleFigure.vue` and `ArticlePage.vue`). So a reader can paste the page
  into a spell checker, or quote it.

`pnpm dev` prints the article's URL after Slidev's own list and its shortcuts
(`vite.config.ts`, with the talk's other pages): the post page on the dev server
("The post page on the dev server"). Slidev has no hook to add a URL to its
list.

The post works on a desktop and on a phone ("On a phone", below).

## The article text

**The article text is for readers on the web, not for the room.** Nobody reads
it aloud, and it does not mention the room, the venue or its city. It is the
user's to write: change it only when the user asks
([`../../AGENTS.md`](../../AGENTS.md), "Two destinations: the room and the
web"). To review it, use the `public-writing` skill.

The article text is an HTML comment, `<!-- article ... -->`, **before** the
slide's speaker notes. So the article text shows neither in the presenter view
nor on the slide (the `slidev-practices` skill, "Speaker notes"). The notes stay
as they are: the cues for the speaker. `watch/article.test.ts` fails if a
slide's last comment is its article text.

The article text is Markdown, written for readers: no stage directions ("the
camera zooms out"). Prettier wraps it, and the notes, at the print width
([export.md](../../docs/export.md), "Rules that hold now"); a marker can move
within its paragraph, and is still found there. `[click]` markers split it into
parts, as in the notes. A part goes with its click: it picks the figure that
stands beside it. A part need not exist for every click, and a part may hold
several paragraphs.

```md
<!-- article
The balance swings back and forth, but the hands must turn one way only.
[nofigure]

[click]

[figure: The escape wheel alone, spinning freely.]

Start with the _escape wheel_. ...

> [!aside] Why a jewel?
> ...
-->

<!--
The speaker's cues, as before.
-->
```

| Marker               | Meaning                                                                                                                                                                                                                          |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[click]`            | the next click; `[click:2]` two clicks                                                                                                                                                                                           |
| `[figure]`           | a figure of the part's click goes here; it replaces the part's default figure, or adds one                                                                                                                                       |
| `[figure: alt text]` | the same, with alt text for the figure                                                                                                                                                                                           |
| `[figure 3]`         | a figure of click 3, here; it replaces the default figure of click 3                                                                                                                                                             |
| `[figure 2-3]`       | one figure with steps, from click 2 to click 3; it replaces the defaults in its range                                                                                                                                            |
| `[figure 0-8 play]`  | a figure that plays its steps by itself; the text after it, and the parts said at its clicks, are its captions                                                                                                                   |
| `[endcaptions]`      | in the part of a playing figure's last step: the captions end there, and the text after it is prose, after the figure. Not an oversight: a `[click]` past the slide's last click would claim a click that the talk does not have |
| `[nofigure]`         | no figure for the part's click, even by default                                                                                                                                                                                  |
| `> [!aside] Title`   | a quote block that starts so is an aside, for the paragraph before it; put the `IF ASKED` material here                                                                                                                          |
| `> [!credit]`        | a quote block that starts so is a photo's credit: small, under the figure before it                                                                                                                                              |
| `> [!quote classes]` | a quote block that starts so is a pull quote, a line for each line; the classes are the talk's, and optional                                                                                                                     |

Case does not matter, in a marker or in the comment's first word: `[Figure 4]`
is `[figure 4]`, and `<!-- Article` is `<!-- article`, because a reader sees
them as the same. The article, the spelling check and Prettier all take any
case. Write them in lower case, as above; Prettier writes the comment's first
word so. A bracket that starts with a marker's word but is not a marker, such as
`[click 2]` or `[figure two]`, is an error (`MARKER_WORD` in
`addons/article/comment.ts`): as prose, it would lose its figure with no error.

**Every figure has alt text.** A screen reader gets only that, and so does a
chatbot that reads the article as text. It says what the picture shows that the
prose beside it does not: the most important thing that a reader sees in it. It
describes only the picture, not its controls: the page shows them, a screen
reader names them, and the text export lists them. A default figure has no
marker, so give it one where it shows: `[figure: …]` at the start of its click's
part, or `[figure 6: …]`, with its click, for a click that has no part of its
own. `watch/article.test.ts` fails on a figure with no alt text.

**The post for a screen reader** (`addons/article/post.ts`,
`components/ArticleFigure.vue`):

- A slide's heading is an `<h2>` under the post's `<h1>`, or an `<h3>` under a
  part's `<h2>` on a page with more than one part: the levels go down one at a
  time.
- A caption is read out when the reader steps to it, but not while a figure
  plays by itself (`aria-live` off), as for a carousel that rotates.
- A slider is named by its label, and says its value as "40%, from Rest to
  Wound" (`aria-valuetext`); its end words are hidden from it.
- A play or pause button says what a press does ("Play", "Pause"), and has no
  `aria-pressed`. Not an oversight: with both, a screen reader says "Play,
  pressed", and the reader cannot tell whether the figure plays.

**Name a new term in italics where you introduce it** (`_impulse jewel_`), as a
textbook does, and again where you remind the reader of it. When to remind, and
which name to use, are in the `public-writing` skill, "Technical terms"
([agent-house](https://github.com/martincmartin/agent-house/blob/main/user/skills/public-writing/SKILL.md)).
The figure beside it marks the part (below). Not an oversight: coloured part
names, as on Bartosz's page, do not fit the house look. The theme allows one
accent on a slide, and the art has one "look here" colour, so two parts in one
figure could not have two colours ([`theme.md`](../../docs/theme.md)).

The markdown is rendered with `markdown-exit`, the library that Slidev renders
notes with, but with its typographer: smart quotes, and `--` as an en dash
(`MARKDOWN` in `addons/article/comment.ts`). Slidev's notes have no typographer,
so the presenter view shows `--` as written. A table is Markdown. There is no
math yet: write "seven and a half times eight is sixty".

### An aside

**An aside goes with one paragraph: the one right before it in its slide.** So
write it just after that paragraph. A window at least 1,280 px wide shows the
aside beside its paragraph, in the right margin. A narrower window and the text
export show it where it is written, after the paragraph. So the article text
shows an aside where a narrow window does. A paragraph here is one block of
Markdown: a paragraph, a table or a list (`paragraphs` in
`addons/article/comment.ts`). The page model gives each paragraph its asides
(`withAsides` in `addons/article/plan.ts`), so the page and the text export
agree. Two asides after one paragraph both go with it. An aside with no
paragraph right before it in its slide is an error: first in its slide, or after
a figure, a pull quote or a credit, it could not show where it is written.

**In the page's HTML, the aside comes before its paragraph**, although the
article text writes it after. Not an oversight: on a wide window the aside
floats into the margin, and a float can only go down the page. So to float
beside its paragraph, it must come first. On a narrow window, CSS shows the
paragraph first (`order`, in `postStyle`, `addons/article/post.ts`). But a
screen reader, the Tab key and a copy of the page follow the page's order, so
they get the aside first.

### A pull quote

**Words that are the picture are a pull quote, not a figure.** A quote block
that starts `> [!quote]` is one: each line after it is a line of the quote, in
large type, centered (`addons/article/post.ts`). The names after the marker are
the talk's CSS classes for it: `> [!quote script-1714]` gives the Isaac Newton
slide's quote the slide's script (`style.css`, "THE 1714 SCRIPT"). A quote with
no class is in the text's font, at twice its size. Give the click whose figure
the quote replaces a `[nofigure]`. A pull quote is prose: a reader can select
and copy it, and a screen reader reads its words, with no alt text.

**A pull quote is as wide as a figure, wider than the text.** Not an oversight.
A column of text is narrow so that the eye, back at the left, finds the next
line and does not land on the wrong one. A pull quote's type is large and its
lines far apart, so even a line as wide as a figure has few words (Newton's
longest has 53 characters), and the next line is easy to find.

**Each line stays one line.** A line of the quote is a line of the original, and
a break in it would read as one. So where the widest line does not fit, the
quote's type shrinks until it does (`postScript` in `addons/article/post.ts`).
Without JavaScript, a line that does not fit wraps.

**Italics in a pull quote are its accent.** Write the words that the quote is
for in italics (`> _such a Watch hath not yet been made._`), and the page shows
them in the accent, not slanted: the slide's punchline, marked as the slide
marks it. A script is already slanted, so a slant would only fake a second style
of it. All the lines show at once, so the accent, not a dim, marks the
punchline.

### A photo's credit

**A photo that the talk did not make has its credit under its figure:** a
`> [!credit]` block right after the figure's marker, or first in the part whose
default figure it is. The page shows it small and centred under the figure; the
text export, as a line that starts "**Credit:**". Write who made the photo,
when, and its licence, with a link to its source: the source and the licence are
also in the README of the photo's directory
([`../../README.md`](../../README.md), "License").

### A title for the article

**A slide can have a title in the article that is not its title on the screen**:
`articleTitle` in its frontmatter. The page uses it for the slide's heading, its
line in the table of contents and its heading's fragment, and the text export
uses it too (`slideInput` in `addons/article/plan.ts`). Use it where the slide's
title is for the room, not for a reader. For a section, it sets the page title
("The pages", above). Quote the value, as for the history line: a value that is
not text is an error (`frontmatterText` in `addons/article/frontmatter.ts`), and
the spelling check reads it (`ignoreRegExpList` in `../cspell.json`).

**`articleTitle: false` gives a slide no heading in the article**: no line in
the table of contents, and its text goes on under the heading before it. Use it
for a slide whose content belongs in the section before it, where a heading
would split one thought (the How Accurate Did the Watch Need to Be? slide, under
Longitude From Time). A cover or a section must have its title: `false` on one
is an error (`articleTitleOf` in `addons/article/plan.ts`). The text export's
`--section` still finds the slide by its title on the slide, and gives its text
with no heading; `--list-sections` marks it "(no heading in the article)".

## Which clicks get a figure

**By default, the end of each build-up.** A slide's clicks make runs. A run ends
where the next click moves the camera, makes a piece go, or changes the diving
board's place. Within a run, a click only adds pieces, changes text, or changes
the motion (a rest, a spin, "tick" and "tock"). The last click of each run gets
a figure: it shows all that the run built. A slide with no watch and no board is
one run, so its figure shows all its text but its title. `defaultFigures` in
`watch/article.ts`. A section slide gets no figure: it is a heading. A slide's
first default figure is dropped if it shows the same picture as the figure
before it, on the slide before.

A default figure goes at the start of the part said from its click, or at the
end of the part before it. The markers above override the default.

Why: this is the rule "when clicks only reveal text, show the last one", for
pieces too. In Part 1 it gives 30 figures. "A figure for each change of the
picture" gave 43 (the task's `page-design.md`, "Which clicks become figures").
On 2026-10-13, the article text's 19 markers (13 figures and 6 `[nofigure]`)
bring Part 1 to 20 figures; most of the figure markers only move a figure to its
sentence and give it alt text.

## What a figure shows

**A figure of a picture shows the picture and its labels, not the slide's
text.** The prose says what the slide's sentences said. The figure is cropped to
the picture's box (`pictureBox` in `watch/article.ts`: the shown pieces' extents
as the view shows them, and the diving board where it shows), widened to hold
its labels. A label is an element with the class `in-figure` (`WatchCallout` has
it); every other element of the slide is hidden. A label is measured by what it
draws: a callout's leader is an `<svg>` of 1 px at the slide's corner, so the
crop measures its shapes, not the `<svg>`. The crop is 1.65 times larger on a
phone than the whole slide would be.

**A figure of a slide with no picture is the whole slide, with its text but not
its title or subtitle** (`pictureBox` gives `null`; `ArticleFigure.vue`). The
article's heading just above the figure says the title, so the figure would only
repeat it, and the subtitle belongs to the title. They take no room, and the
rest of the layout fills the figure: the Longitude Prize slide's two cards are
in its middle.

**A slide with no watch can mark its picture `in-figure`**, where the words
beside the picture only repeat the prose. Its figure is then of that picture:
cropped to the `in-figure` elements, as measured on the page, with the slide's
text hidden (`ArticleFigure.vue`). The John Harrison slide marks its painting
so, and the Waltham Watch Company, Lip, Dip, Paint and Radium Girls slides their
photos.

**The figures of one slide that share a camera share a crop** (`frameKey` in
`watch/article.ts`, `cropGroups` in `addons/article/plan.ts`): the box over all
their pictures and all their labels. The diving board's picture counts as part
of the camera: the Hairspring slide's hairspring, its board over the pool and
its curl are three pictures, so only the curl's figure keeps the room that the
curl rises into. The board over the pool is cropped at the top of its swing, and
the watch that it covers is not part of its picture. After the curl, the board's
picture has gone, and its sentence is a label that the figure measures (it is
`in-figure` while the board shows). In a figure of one step, a part of a label
that does not show (opacity 0: the words that the edit writes in, before it)
takes no room. So a piece keeps its place and size from one figure to the next,
as on the slide, and the reader sees that it is the same piece with new ones
beside it. An earlier figure keeps empty room for what comes later. A figure
after the camera moves (the Gear Train slide's big wheel) gets a crop of its
own.

**Where the slide's top or bottom cuts the watch, the crop centres it.** A watch
that the slide's bottom cuts sits below the title's space, which the figure does
not show. So the crop cuts its other side too, until the pieces that the view
fits (`artView`) are in its middle, but never into those pieces. The Gear Train
slide's case then shows as much strap above as below. Not across: there, what
the slide cuts is the case beside the train, and the figure keeps it.

**A figure of the globe is cropped to its disc** (`ballBox`): the ball of a view
of a ball (`View.ball`), not a box around it, whose corners would show it wider.
A story map fills the slide, so its figure is the whole slide, with its labels
but not its title or its punchline's screen. A label with the class
`figure-only` shows in a figure but not in the talk (`style.css`, "FIGURE
ONLY"): on the hidden slide of Cape Noir, "400 miles" names the gap in the
figure, where the speaker's punchline does not. Its voyage and its marks are
those of the figure's click ([globe.md](globe.md), "The marks"). The wind's
gusts loop while the figure plays (the production task's
[`PLAN.md`](../tasks/2026-10-31-part-2-production/PLAN.md), section 7,
"Decisions"). Paused, also from the start for a reader who asks for reduced
motion, they stand, drawn, as in a still. A figure of the globe with no wind has
no pause button: nothing in it moves by itself.

A slide with no watch and no board, and nothing `in-figure`, is its own figure:
the whole slide, with its text, at its last click.

**A figure does not flash, it marks.** A flash points at a part at the moment
the speaker names it, and a reader's eyes are on the words, not on the figure,
at a moment that nobody knows. So a figure draws the pieces that its run
flashed, up to its click, in the flash's colours, for as long as it shows: a
steady flash, a _mark_ in [`theme.md`](../../docs/theme.md)'s words
(`figureMarks`). Not when the mark would be everything that shows: then it marks
nothing.

**In a figure, nothing dims** (`style.css`): the reader's focus is the paragraph
beside the figure, not the newest label.

**A step in a figure moves as the talk does.** A figure with steps, or a playing
figure, steps forward and back with the talk's moves: the fades, the camera, and
the flash on a step forward (the reader asked for the step, and is looking at
the figure). A step starts from whatever shows, also in the middle of a move. A
step to a click that is not a neighbour moves too, forward or back by the
clicks' order, with the later click's camera move (`moveTo` in
`components/FigureLayer.vue`). Not as in the talk, where it is a jump: there, a
jump goes to another place in the talk, and here the reader asks to see that
click.

**A paused figure's time stands, but its controls still work.** A figure runs on
its own time (`addons/article/clock.ts`), which stands while it is paused. A
step in a paused figure plays its move from the picture that shows, then the
figure stands again: its time runs to the end of the step's change
(`busyUntil`). The figure draws that exact endpoint before it stops, so a count
includes its last day. Manual pauses keep their last picture.
`pnpm art:privacy DECK` checks a paused voyage step in Part 2's local post ("The
local posts"), in all three engines, with canvas pixel reads blocked. A slider's
change shows at once; a let-go of the `twist` slider swings the hairspring back
to rest, where it stands. **For a reader who asks for reduced motion, a step in
a paused figure is a jump**: the new click at once, with no move and no flash.
That reader starts with every figure paused (`ArticlePage.vue`), and WCAG 2.3.3
("Animation from Interactions") asks that a reader can turn off the motion that
a control starts. The options are in
[the task](../tasks/2026-10-25-paused-figure-steps/PLAN.md).

### A slide's `article` settings

A slide can change a figure in its frontmatter, keyed by the figure's click.
`watch/article.ts` checks the keys, and `watch/article.test.ts` checks that each
piece exists.

```yaml
article:
  3:
    slider: curl # a slider that holds the board at a point of its curl
    mark: [impulse jewel] # the pieces marked, in place of the default
  4:
    button: release # a button that plays the step from click 3 to click 4
  5:
    mark: false # no mark
```

| Key       | Values                                                                                                                                                                                                                                                                                         |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mark`    | a list of pieces, or `false`                                                                                                                                                                                                                                                                   |
| `slider`  | `curl`: the diving board's curl, to the hairspring at rest (the Hairspring slide); `twist`: the hairspring's wind from rest, and a swing from there when the reader lets go (the Hairspring slide); `wind`: the Mainspring slide's story, from the bare spring through the key's turns         |
| `button`  | the figure shows the click before its own; the button plays the step to its own click. Only in a figure of that click alone: a figure with steps has none. Its words: `release`, the Mainspring slide's release; `run down`, its time-lapse; `slow motion`, a step of the Keeps Swinging slide |
| `action`  | a button that does the same at each press: `rock`, the fork that a hand holds rocks once (the Escapement slide)                                                                                                                                                                                |
| `speedUp` | a button that runs the whole mechanism this much faster, in step (`watchLapse`'s scale): `120` runs an hour in 30 s. An even whole number above 1                                                                                                                                              |
| `view`    | the figure's camera, in place of the slide's, with the values of `artView`: a named view, or the pieces that a fitted view fits                                                                                                                                                                |

**Use `view` when the slide cuts the picture across, or cuts the fitted
pieces.** The crop stops at the slide's edge, so there the watch shows cut and
off centre in the figure. A view that puts the whole picture inside the slide
makes the crop centre it. The cover's slide puts the watch partly past the right
edge, beside the title. Its figure uses `view: centred cover`: the cover's view,
moved so that the watch is in the slide's middle, so it shows as much of the
strap as the talk does.

## The sliders, the buttons and the playing figure

A story animation that the talk plays at a click is under the reader's control
in a figure. **A slider scrubs it**, as on Bartosz's pages: the board holds the
SVG's time that the slider gives (`DivingBoard.vue`'s `scrub`), and the
mainspring's clock holds a time on its line (`MainspringClock.hold`,
`WatchModel.scrub`).

**The `wind` slider winds at an even rate.** The key shows the whole time, at
both ends too, with no fade, and the spring's wind follows the slider, with no
rests and no ease at each third of a turn (`windSliderTime`). In the talk, the
rests show a hand that stops turning the key. On the slider, the reader's hand
turns it, and a pause that the reader did not make looks like a fault.

**The twist is a slider that the reader lets go.** The Hairspring slide's curl
and its edit are one click in the talk, but two figures in the article: the
`curl` slider curls the board into the hairspring at rest, and the next figure
shows the edited sentence and gives the hairspring a twist. The `twist` slider
holds the balance at an angle, up to its amplitude (`WatchModel.twist`). When
the reader lets go of the thumb, the hairspring swings from that angle, with no
friction, and the thumb follows it back to rest, in a quarter of its period: the
reader can catch it and wind it again. A slider's `release`
(`addons/article/figure.ts`) tells the talk that the reader let go. A slider is
a long track with a large thumb in the accent, with what it does written above
it. Not an oversight: a story is not looped, as a GIF would be. A loop pulls the
eye from the text, as the old `<blink>` did. The article text invites the reader
to drag the slider instead.

**The release is a button, not a slider.** The Mainspring slide's story has two
figures: the `wind` slider winds the spring, and the next figure shows it wound,
with a button. Press it, and the figure steps to its own click, as the talk
does: the stud flashes and goes, and the spring uncoils. The reader watches a
thing happen, so it plays at the talk's speed; a slider would let the reader
drag the uncoil instead of seeing the fling. A second press puts the wound
spring back at once, as a step back in the talk does. The button is a
`FigureButton` (`addons/article/figure.ts`): it says what it does, and what a
second press does. The Mainspring slide's last figure plays its time-lapse with
a button too (`run down`): "Speed up: 6 hours in 6 seconds", as the speed-up
buttons below say their speed. It is not a `speedUp`: the time-lapse lets the
spring down and stops the watch, so it plays once, as the talk's step does, and
a second press winds the spring again ("Start again").

**A figure with steps has no button** (`stepSettings` in `watch/article.ts`).
Its steps already play each change, as the talk's clicks do, so a button would
be a second way to play a step: it shows the click before the step until a
press, and a step forward then skips the move. A `button` is for a figure of its
click alone, and the tests fail on a `button` that no such figure shows
(`watch/article.test.ts`).

**The Keeps Swinging slide's slow motion is a button, then steps.** The figure
of the unlock starts at the stop before, with a button (`slow motion`): "Play,
50× slower". A press plays the talk's step, so the reader sees which push wins
and which way the parts go ([watch.md](watch.md#the-keeps-swinging-slide)). The
figure of the cross, the impulse and the drop (`[figure 3-6: …]`) starts at the
unlock's stop, and each step forward plays the next phase at 1/50 and stops, as
a video that pauses itself. A step back cuts to the stop, because slow motion's
time only runs forward. At a stop the figure is still, so it has no pause
button. The arrows are a layer of the watch, and follow its time: they change as
the parts touch and part.

**An action is a button that does the same at each press** (`action`). The
Escapement slide's clicks 3 to 5 rock the fork that a hand holds, one rock at a
click ([watch.md](watch.md#the-fork-rocked-by-hand)). Three figures of one
picture would only differ in the fork's bank, so the figure of click 2 has a
button instead: "Rock the fork". Each press rocks it once, as a click does, and
a press does not undo the one before: the escape wheel only turns forward. A
press while a rock runs ends that rock at once, then rocks. For a reader who
asks for reduced motion, a press is a jump, as a step is. The button is a
`FigureAction` (`addons/article/figure.ts`), with its words in `ACTION_WORDS`
(`watch/article.ts`).

**A speed-up is a button** (`speedUp`), for a part too slow to see move: at real
speed, the center wheel's rim moves about 0.17 px a second, and the hour hand's
about 0.015. The Gear Train slide's figures of the center wheel and the minute
hand run an hour in 30 s (120×); the Hour Hand slide's run 12 hours in 30 s
(1440×). That is the Whole Watch slide's rule: the slowest part that the figure
is about turns once in 30 s. The whole mechanism runs at the speed-up, in step,
as at the Whole Watch slide's stops (what moves faster than a frame blurs), and
it eases up and back down. The figure starts at real speed, so the reader sees
the true tick first. The button says the speed in words, as the talk's "6 hours
in 6 seconds" does: "Speed up: an hour in 30 seconds", then "Back to real time"
(`speedUpWords`). Not the Whole Watch slide's "120×" in the slide's corner:
these figures are cropped to the watch, and the corner is outside the crop. The
whole-watch figures (the cover and its kin) have no speed-up: they are scenery,
and a button under each would be clutter.

**The Whole Watch slide is a playing figure**: a short film, where the animation
is the point and the words are captions. It steps by itself while it is on the
screen: each step waits for the change at its click to end, then for 4.5 s
(`DWELL_MS` in `ArticleFigure.vue`). After the last stop it starts again. The
flash after each move stays: the reader is watching the figure. A reader who
turns it holds the tour ("Turning a figure", below).

## Turning a figure

**A reader drags a figure of the watch to turn it**, as on Bartosz
Ciechanowski's pages: a drag sideways swings the watch to show its side, and a
drag up or down tips it. A drag across the whole figure turns it 180°
(`DRAG_DEGREES` in `ArticleFigure.vue`). The turn is an orbit after the step's
own camera (`../../docs/webgl.md`, "The camera is orthographic"), so 12 o'clock
stays near the top.

- **Which figures turn:** those that show the watch. Not the globe or a story
  map, not while the diving board's picture covers the watch (a flat drawing).
  So the Hairspring slide's first figure turns, and so does its last (the
  twist), where the board's rest shape and sentence fade out with the labels.
- **The limit:** 89° from face-on, in any direction (`ORBIT_LIMIT` in
  `webgl/orbit.ts`). It counts the step's own tilt: a figure at a tilt of 20°
  turns farther one way than the other. A drag past the limit slides along it.
  Not an oversight that it is not 90°: at 89° the watch looks as it does
  edge-on, and edge-on the dial's faces lie along the line of sight, where their
  depths tie.
- **The wheel always scrolls the page.** The figure does not listen to it: a
  reader who scrolls past a figure must not zoom into a gear.
- **On a touch screen, only a sideways drag turns the figure**
  (`touch-action: pan-y`): the browser takes a vertical swipe and scrolls the
  page, also on a figure. A touch turns nothing until it has moved 10 px
  (`TOUCH_SLOP`), and then only if it moved more sideways than up or down: the
  browser sends a few moves before it starts to scroll. A sideways drag tips the
  watch a little too, by its vertical part.
- **"Reset view"** shows over the figure's upper right corner once the figure is
  turned (not the lower right: the Whole Watch slide's time scale is there). It
  eases the picture back in 0.6 s (`RESET_MS` in `FigureLayer.vue`), on the
  page's clock, so also in a paused figure; for a reader who asks for reduced
  motion, at once. When a step ends the turn (on the Whole Watch slide), the
  turn eases back with the camera's move to the step, on its clock and its
  curve: one motion from the turned picture to the step's view. A drag turns
  nothing until the picture is back: when the camera arrives. It does not wait
  for the rest of the step (a fade, a flash), which does not move the view.
- **A step keeps the turn**, as do a slider and the Mainspring slide's button.
  They change what the watch does, not where the reader looks from, and the turn
  follows the step's own camera, so a step that moves the camera still moves it.
  A step to a picture that cannot turn ends the turn.
- **The Whole Watch slide's playing figure turns too.** A turn holds its tour at
  the step: the watch runs, but the tour does not go on. A press of a step's
  button or of "Reset view" ends the turn: the picture eases back with the
  camera's move to the step, as one motion, a drag turns nothing until the
  camera arrives, and then the tour goes on, with its dwell after the step's
  change.
- **The labels fade out while the figure is turned**: their leaders are drawn
  for the step's view, and would point at nothing. So does what the diving board
  draws over the watch. What rides the camera turns with the watch: the drive
  arrow, and "tick" and "tock", which come out where the turned watch shows its
  pallet stones. A new layer over the watch must do one or the other.

The article owns the drag, the button and the fade (`ArticleFigure.vue`); the
talk's layer owns the turn and its limit (`FigureTurner` in
`addons/article/figure.ts`, and `FigureLayer.vue`). A still does not turn.

## Part 2's story figures

The Cape Noir and Scilly stories each have a globe figure and a final map. The
final map uses the punchline click. It shows the map and its marks, with the
punchline in the prose only.

The Juan Fernández story opens on a slide of South America, with text and no
figure. Then the Hunt for Juan Fernández slide has two figures with steps
(`slides.md`, the article text's figure markers): the sail north to the island's
latitude, and the search, from there to the anchorage. Readers step the ship
forward or back. The death count follows the day dots. The punchline's click has
no figure: if the article needs the punchline, a pull quote says it, not a
figure. A still shows the search's first step only ("The stills"), so the prose
tells how the search ends. `watch/article.test.ts` checks that a reader can step
to each leg of each shown voyage, and that no voyage plays by itself. The
article text explains that the daily count illustrates the reported rate; it is
not a record of each day's deaths.

The gusts loop while that figure runs. A pause stops them. The page's pause
control still lets readers step the voyage; reduced motion makes those steps
show their targets at once.

## What a page loads

A page loads only what its figures need. The numbers before and after are in
[the task](../tasks/2026-11-20-article-parts/PLAN.md), section 7.

- **The art.** The app's setup (`setup/main.ts`) makes the page's art before the
  app mounts. An article page makes the globe only if one of its slides shows it
  ([globe.md](globe.md), "The globe in the deck"): Part 2. So the talk's rules
  (`ARTICLE_HOOKS`) must run only for the page's own slides: the page finds them
  from the frontmatter alone (`pagedSlide`, `articlePages`), and a slide of
  another page may name a piece that the page's art does not have.
- **The diving board.** A figure mounts the board only if its slide has a
  `board` key, and the page fetches `diving-board.svg` once (`boardMarkup` in
  `components/DivingBoard.vue`): 751 KB, and an element for each of its parts in
  the page.
- **The stills.** A post's stills load lazily (`loading="lazy"`), all but the
  first figure's: a reader with JavaScript gets the live figures, so a still
  loads only near the screen, before they take its place.
- **The photos.** A page loads only the photos that it shows.
  `preloadImages: false` in the headmatter turns off Slidev's preload of every
  slide's images, which it puts in `index.html`, and so in each page's head.
  With it on, Parts 1 and 3 loaded Part 2's five photos, about 0.9 MB.
- **The watch** is whole on every page: the cover's figure, the World War I
  slide's case. Its unused marks (the one-step wheel, 36,713 triangles) cost
  about 2 MB of GPU buffers. Not an oversight: a renderer that uploads a mesh at
  its first draw would upload the one-step wheel in the middle of the live talk
  (the task, section 3).

## On a phone

**The post works on a phone.** A figure is the column's width, and its labels do
not grow: about 10 CSS px on a 393 px screen, small but sharp on a phone's 3×
screen.

**Full validation checks it** (`pnpm art:phone DECK`, `art/phone-check.ts`), on
the local posts ("The local posts"): the site's page with each part's post in
it, as readers get it. It loads each post as an iPhone in WebKit and as an
Android phone in Chromium, and at the Android phone's size in Firefox. It fails
on a page error, an error that the page logs, a request outside the deck, a page
that scrolls sideways, an element of the post's content past the screen's edge
(a figure's slide runs past its crop by design: the check skips a figure's
contents), and a touch target in the content that fails WCAG 2.5.8
(`art/phone.ts`): a step dot is a 25 px button, with a smaller dot drawn in it.
The site's header, footer and comments are the theme's, not the talk's: the
check does not measure them. The contents' links are 22 px tall, so the post
sets their lines 1.6 apart (`postStyle`); the theme's 1.4 failed. `--shots DIR`
writes the top of each post and each figure as a PNG, for a person to look at:
the check cannot tell whether a figure reads well.

**Emulation is not a phone.** Its GPU, memory and touch scrolling are the
computer's, and its browsers are the newest. Before a launch, look at the pages
on a real phone. The Android emulator runs a real Chrome for Android, of the
version that its system image has (Chrome 130 in `Pixel_7a_API_35`): it found
that Chrome before about version 142 drew no figure (`../docs/watch.md`, "Theme
colours in older browsers"). How to run it: `../../docs/talks.md`, "Browser
support".

## How the code is split

| Where                                                         | What                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `addons/article/` (a Slidev addon; the headmatter's `addons`) | the article text's parser, the preparser, the page model, the `/article/<part>` routes and their line in `pnpm dev`, the post's generator, the page that draws the figures into a post (the embed build, the dev server's post page), the figures. It knows nothing of the watch |
| `wordpress/`                                                  | the posts: the WordPress tool, the frozen decks, the local posts, the stills, the featured image (`featured.ts`), the server over SSH (`server.ts`), and the deck's site's pages that forward to the posts; also the handout on the web (`handout-site.ts`, `handout.md`)        |
| `addons/article/figure.ts`                                    | what the addon and the talk say to each other: `FIGURE` (a figure's click, its time, controls, stillness) and `ARTICLE_HOOKS` (the talk's rules)                                                                                                                                 |
| `setup/main.ts`                                               | makes the page's art before the app mounts, with the globe only where the page shows it ("What a page loads"), and gives the article the talk's rules (`ARTICLE_HOOKS`)                                                                                                          |
| `watch/article.ts`                                            | the talk's rules: default figures, a picture's key and box, the camera's key, marks, the `article` settings, the controls' words                                                                                                                                                 |
| `addons/article/text.ts`                                      | the page plan as Markdown, for the text export                                                                                                                                                                                                                                   |
| `watch/article-text.ts`                                       | the article from `slides.md`, with its text in Markdown, for the text export and the talk's tests, or in HTML, for its posts; its figures' alt text, for the handout's export                                                                                                    |
| `watch/reader-text.ts`, `watch/text-extract.ts`               | the text export's command, for the article (`pnpm article:text`) and the handout (`pnpm handout:text`), with its options ("Export the text") and its word count; and how it finds a slide by its title                                                                           |
| `global-bottom.vue`, `components/FigureLayer.vue`             | in a figure, the layer is the figure's: the watch at the figure's click, the board, "tick" and "tock", the time scale                                                                                                                                                            |
| `webgl/shared.ts`, `watch/instance.ts`                        | one renderer, one WebGL context, for all the figures (`sharedStage`)                                                                                                                                                                                                             |

**One renderer for the page.** A browser keeps about 16 WebGL contexts on a
page. Each figure is a 2D canvas, with its own timeline and model, and the one
renderer draws the figures on one hidden canvas, and each figure copies its
picture (`webgl/shared.ts`). A figure draws what the talk's stage would draw:
both call `drawFrame` (`webgl/stage.ts`). Measured with 24 figures: one context
and 1.7 MB of GPU buffers, against 24 contexts, 8 of them lost, for a context
each (the task's `PLAN.md`, "Follow-up (2026-10-04)").

- **Only the figures on the screen** are drawn at each frame. A figure within
  200 px of the screen is drawn once when it comes near. Before a print, every
  figure is drawn once ("Print", below).
- **All the pictures of a frame, then all the copies.** Each figure of a frame
  has its own place on the hidden canvas (a sheet, `webgl/atlas.ts`). Not an
  oversight: when the figures took turns on one picture, Firefox for Android
  copied, at times, the figure before, and parts of the Gear Train slide's
  figure blinked.
- **A figure draws its crop only** (`Frame.crop`), and its canvas covers just
  that part of the slide. A canvas over the whole slide was up to 2.8 times as
  large, and the Mainspring slide's spring ran at 2–3 frames a second in Firefox
  for Android, which copies each picture through the CPU.

The evidence is in
[`tasks/2026-10-27-firefox-figure-copies/`](../tasks/2026-10-27-firefox-figure-copies/PLAN.md).

**The addon is in the talk for now.** It lives in `addons/article/` so that the
talk's type check, lint and tests cover it, with the talk's stubs of Slidev's
types (`types/`). Move it to the house when a second talk uses it.

**The addon uses Slidev internals** (`types/slidev-internals.d.ts`):
`SlideWrapper`, `GlobalBottom`, `useFixedNav`, `createFixedClicks`, the keys
that a slide injects (`constants.ts`), `slideWidth`, `slideHeight` and
`configs`; and the talk's `setup/main.ts` uses `slides` (`logic/slides.ts`), to
find a page's slides before the app mounts. The page sets its `<title>` through
Slidev's head manager, unhead, and the embed build stops unhead's writes: both
inject it by unhead's key (`"usehead"`), in `addons/article/head.ts`. unhead
writes the title, and overwrites one set on `document`. An upgrade of Slidev can
change them. After an upgrade, open `/article/1` and `/article/2` and look.

**A figure has no top layer.** `components/FigureSlide.vue` draws the talk's
`global-bottom.vue` and the slide with its slide layers. Not an oversight, and
not Slidev's own `PrintSlideClick`, which draws `global-top.vue` too: from 53.5,
Slidev puts its drawing canvas there. The page has one such canvas, so each
figure mounted it again and logged `[drauu] already mounted`. `art:phone` finds
an error that a figure logs. If the talk gets a `global-top.vue` that a figure
must show, draw that file in `FigureSlide.vue`.

**The addon's routes are `/article/<part>/`, routes of the deck.** The slides
keep their own routes. A page at `/reading/3` would not work (`docs/export.md`,
"Use no separate route").

## The figures in another page

**The embed build draws a part's figures into another page,** such as a blog
post, with one copy of the deck for all of them: one app, one renderer, one
WebGL context, as on the dev server's post page. The post holds the text, and a
box for each live figure, with the figure's still in it. Not an iframe for each
figure, which was tried and removed: each iframe runs its own copy of the deck,
and Part 1 has 29 live figures, past the browser's limit of about 16 WebGL
contexts (the [task](../tasks/2026-12-08-wordpress-part-1/PLAN.md); the iframes:
[`tasks/2026-12-08-wordpress-article/`](../tasks/2026-12-08-wordpress-article/PLAN.md)).

- **The build:** `ARTICLE_EMBED=1 slidev build --base <URL> --out DIR` (only
  `1`: any other value, `0` too, is the ordinary build). Its base is an absolute
  URL, the address of its files, because its code runs in the post's page. It
  uses Slidev's memory router, which does not read the page's address, and puts
  all its CSS in one file (`addons/article/vite.config.ts`). `pnpm prerender`
  makes it at `dist/embed/` when it has the site's origin ("The deck's site",
  below), so GitHub Pages publishes it beside the deck.
- **The post's boxes:** `[data-article-figure="<id>"]` for a figure, with its
  still in it, and `[data-article-pause-all]` for "Pause all figures" (WCAG
  2.2.2). The page (`views/ArticlePage.vue`) draws each figure into its box with
  Vue's `Teleport`, as wide as the box, and hides the still. A box whose id the
  deck has no figure for keeps its still, and the deck logs an error in the
  console: the post and its deck disagree. The post's own `<figure>` around the
  box has the figure's id, for a link to it; the live figure has none.
- **The post's loader** (a script in the post) fetches the build's `index.html`,
  makes `<div id="app" hidden>` with the class `deck-scope` and those of the
  build's `<html>` (the palette's), the part (`data-article-part`) and the
  build's style sheets (`data-article-styles`), and imports the build's script.
  So a new build needs no new post.
- **Before the app mounts** (`addons/article/setup/main.ts`), the build goes to
  the part's page, stops Slidev's head manager (unhead) from writing the post's
  `<title>` and `<html>`, and adds its CSS to the page, scoped. Other code still
  writes to the post's `<html>`, with no effect on the post: Slidev puts the
  class `light` or `dark` on it, and sets `--vh`; `global-bottom.vue` sets the
  `--watch-*` variables.
- **The CSS is scoped to the boxes** (`addons/article/scope-css.ts`): each rule
  applies only in an element with the class `deck-scope` (`SCOPE_CLASS`: `#app`
  and each box), so the deck's reset does not restyle the post. A rule on
  `html`, `:root` or `body` itself applies to the box, and keeps only what
  inherits (a font, a colour, a variable): its height or background would size
  each box. A rule on what is in them (`html.dark .panel`) keeps all. The
  browser parses the CSS, so this needs no parser; it reads each rule's own
  text, because a shorthand with `var()` reads as empty, property by property.
  `@media`, `@supports`, `@layer`, `@container` and `@starting-style` are scoped
  inside; `@font-face`, `@keyframes`, `@property` and the like are kept (they
  style no element); `@page` is dropped. What it cannot scope is an error, so
  the figures stay stills and the console says why: any other at-rule
  (`@scope`), a rule nested in one on the root, and `:host(…)`. Check the post's
  mock after the deck's CSS gains a new kind of rule.
- **Code that probes the page's styles probes in `#app`,** not in `<body>`, and
  reads the adopted style sheets too (`watch/palette.ts`): in the post, only
  `#app` and the boxes have the deck's styles.

Not a Shadow DOM for each box, though it isolates both ways: the talk's code
finds its parts with `document.querySelector` (`watch/slide-state.ts`), which
does not look into a shadow root, and some browsers ignore `@font-face` there.
The post's theme can still style what is in a box. Twenty Twenty-Five outlines
any focused element, also after a click (`:where(.wp-site-blocks :focus)`),
which drew a black box around a slider that the reader had dragged, in Firefox.
So a figure's control shows its focus to the keyboard only
(`:focus:not(:focus-visible)` in `components/ArticleFigure.vue`), as a browser's
own style does.

## The post page on the dev server

**`/article/<part>/` shows the part as its blog post shows it,** on the dev
server only (`pnpm dev`; `addons/article/views/ArticlePage.vue`): the site's
page of a post, with the part's title and content in it, and its figures live in
their boxes, as the embed build draws them in the post. An edit of `slides.md`
shows in it in well under a second, with no reload.

- **The content** comes from the same generator as the post's
  (`addons/article/post.ts`, `postContent`), from the page model with its text
  as HTML (`addons/article/render.ts`). The WordPress tool uses it too.
- **The site's page** is a copy in `addons/article/theme/`: its markup
  (`post.html`), its style sheets in one file (`site.css`) and their fonts
  (`assets/`). `addons/article/dev-post.ts` puts the post's title and content in
  it. WordPress draws the date and the category on its server: the dev page
  draws a stand-in of each, with today's date.
- **The copy makes no request to the site,** so the page works offline: it has
  no scripts, frames or images, and its forms send nothing. It keeps the site's
  `<meta name="viewport">`: without it, a phone lays the page out as a desktop
  page, and the phone check ("On a phone") would check no phone layout in
  Chromium or WebKit. Make it again when the site's theme, plugins, fonts or its
  own CSS change:
  `node addons/article/theme/fetch.ts <the address of a published post>`. Its
  licences are in `addons/article/theme/README.md`. Prettier leaves `post.html`
  and `site.css` as `fetch.ts` writes them (`.prettierignore`).
- **The copy is not in the deck's build.** `dev-post.ts` loads it as files from
  the dev server. Not an oversight that it does not write
  `new URL(…, import.meta.url)`: Vite would then copy it into the build.
- **The deck's CSS is scoped in dev too** (`addons/article/dev-scope.ts`). The
  dev server adds the deck's CSS as `<style>` elements; each one is turned off
  (`media="not all"`) and gets a scoped copy (`scopeRules`, "The figures in
  another page"), which follows its changes.
- **Every figure is live** on the dev page. The post shows some as stills that
  look the same (`FigureHandling` in `post.ts`).

## A part as a blog post

**`wordpress/draft.ts` writes a part as a post on martincmartin.com,** through
the site's REST API, with the generator of the dev server's post page
(`addons/article/post.ts`): what the dev page shows is what the post gets. Run
it in the talk's directory after `pnpm article`: it uploads the stills
(`dist/post/<part>/figures/<id>.png`, "The stills").

```bash
node wordpress/draft.ts --part 2 --dry-run      # the post as JSON: { title, excerpt, meta, content }
node wordpress/draft.ts --part 2 --create       # a new draft, in the category STEM Talks
node wordpress/draft.ts --part 2 --post 743     # a draft's content replaced
node wordpress/draft.ts --part 1 --post 800 --published   # a published post's: at the user's request only
```

Neither `--create` nor `--post` sends a status: the user publishes by hand. The
login is `WP_USER` and `WP_APP_PASSWORD`, from the Keychain:
`WP_USER="$(security find-generic-password -s martincmartin.com-wordpress | sed -n 's/.*"acct"<blob>="\(.*\)"/\1/p')"`
and
`WP_APP_PASSWORD="$(security find-generic-password -s martincmartin.com-wordpress -w)"`.
Back up a published post before you replace it, outside the repo.

- **Tests on the live site** are allowed if they are brief and reverted, and if
  they send no email to subscribers, add nothing to the RSS feed and send no
  other notification. Change only a post's meta (its featured image,
  `_wpas_options`), attachments or drafts. Never publish or schedule a post, and
  never change a published post's status or date: Jetpack's emails and social
  shares run when a post's status changes. A draft does not show on the home
  page; to test the home page, make a brief meta-only change to a published
  post. In each engine, WordPress.com's Likes iframe (`widgets.wp.com`) can
  throw three uncaught errors ("[object Object]", "ready", "cookie-auth-missing"
  is not valid JSON; in Firefox, "JSON.parse: unexpected character"): a race in
  its `wpcom-proxy-request.js`, not the deck's code; the Likes still work. A
  check of the live site ignores errors from that iframe.
- **A live figure** (one that shows the watch, plays or has steps) is a box with
  its still in it; any other figure is an image block of its still. Each still
  is uploaded once: its name has a hash of its bytes, and a still with that name
  in the media library is used again. The tool looks up all of a post's stills
  in one request (`mediaBySlug`). A new `pnpm article` can make stills that
  differ by a few bytes; to keep the uploaded ones, download them, check each
  hash and copy them into `dist/` first.
- **The top of the post:** the theme's title, then the content's subtitle, a
  line with the date, the category and "Source code" (WordPress's Date and
  Categories blocks), and the first figure. The post's style hides the theme's
  featured image and "Written by" line on the talk's posts only: no template
  changes (the user's decision).
- **The featured image** is the first figure as an animated SVG, if the figure
  can be one; else its still ("The featured image", below). The blog page shows
  it. **The excerpt** and Jetpack's SEO description are the part's
  `articleDescription`; Jetpack's SEO title is its `articleDocumentTitle`
  (empty: the post's title). Each write replaces a value set by hand.
- **The More block** follows the first paragraph: a list of posts shows the post
  up to it. So a list does not load the deck: the loader is at the end.
- **Links** to another part go to its post (its `articlePost`), and are left
  out, with their text, until it has one. Links to the deck's own pages go to
  GitHub Pages.
- **The loader** refuses an `&`: WordPress writes each one as `&#038;`, in a
  script too.

**A published post uses a frozen copy of the embed build** on the site
(`FROZEN_DECKS` in `wordpress/draft.ts`), so its figures depend on neither
GitHub nor later changes; a draft uses GitHub Pages' embed build.
`node wordpress/freeze-deck.ts COMMIT` builds the commit's deck (from
`git archive`) and copies it over SSH to `/decks/watches/<date>-<hash>/`. It
refuses a name that is there already, checks each file's SHA-256 on the server
before the copy takes its address, and fetches `index.html` back. The server
refuses rsync, so the copy goes as a tar stream. The post is made from the
working tree's `slides.md`: the tool refuses to write a post whose figures the
frozen deck draws otherwise (`figureDrift`). Freeze a new copy then, and name it
in `FROZEN_DECKS`. A figure's slide number is part of what the deck draws, so a
slide added before a part's figures, in any part, makes them drift: to add a
link to a new part, a published part needs the new frozen copy too.

**Delete a frozen copy that no post uses** once it was replaced about a day
before: a reader whose page is still open can load from it until then. Search
every post and page, also drafts, for `decks/watches/` first, and keep each copy
that `FROZEN_DECKS` names. `ssh martincmartin.wordpress.com@ssh.wp.com`, then
`rm -rf` the copy in `/srv/htdocs/decks/watches/`.

### The featured image

**The first figure of each part is an animated SVG on the blog's page** (its
list of posts), with no WebGL and no script: the home page moves. The watch's
own model draws it (`wordpress/featured.ts`, through `webgl/svg.ts`,
[`../../docs/webgl.md`](../../docs/webgl.md), "When to use it"), so it cannot
drift from the live figure. It starts at the moment of the figure's still, and
loops each period of the balance; the train and the hands turn on in each loop.
Only a figure that faces the reader, undimmed, with the watch running freely,
can be one (`figurePicture` says why not, and `RUNS_FREELY` lists what a
free-running watch is); any other part keeps its still. Its colours are the
palette that the talk loads, as the post's are (`paletteCss`): an `<img>` has no
`var()` to repaint it. A wheel that turns on is written to the decimals that
keep it within 0.1 px for a day of loops (`SvgSettings.horizon`). The three
parts start with the same picture, so they share one file.

- **The upload.** WordPress refuses an SVG through the web and the REST API, but
  shows an attachment of type `image/svg+xml` as an image. So `draft.ts` copies
  the file over SSH (`scp`) into the uploads, checks its SHA-256 there, and
  makes its attachment with WP-CLI (`wp eval-file -`). Its name has a hash of
  its bytes, and an attachment with that name is used again. No plugin, and no
  sanitizer: the SMIL stays as written.
- **Safety.** An SVG opened by itself, as a page, runs script on the site's
  origin: the reason that WordPress refuses them. `checkSafe` refuses a file
  with an element or an attribute that `sceneSvg` does not write (a script, a
  link, a `set`, an event handler, an `href`), an animation of anything but
  `transform` and `d`, a `javascript:` address, a `url()`, an `@import`, or a
  DOCTYPE, comment or processing instruction, before it is written or uploaded.
- **Link previews keep the PNG.** Facebook, X, LinkedIn, Slack and iMessage show
  no SVG. The SVG's attachment has no size in its metadata, so Jetpack does not
  take it for `og:image`; and at each write `draft.ts` sets Jetpack Social's
  attached media (`jetpack_social_options`, kept otherwise) to the PNG still,
  which its Open Graph and Twitter tags take first, so no earlier still stays.
  Gmail and Outlook show no SVG either: an email of a new post may lack the
  picture (not tested). Publish a new post with its still as the featured image,
  and change to the SVG after.
- **It animates in an `<img>`** in Chromium, Firefox and WebKit: SMIL
  (`animateTransform`, `accumulate="sum"`, and a morph of the hairspring's
  curves). Tested on the live home page
  ([the task](../tasks/2026-10-10-svg-watch/PLAN.md)).
- **What it costs a reader.** About 200 KB (60 KB gzipped, served with Brotli),
  against the PNG's 320 KB. But while it is on the screen, the browser draws the
  whole image again at each frame: about a third of a core with a GPU, two
  thirds without. Out of view, or in a background tab, nothing. It runs for ever
  (the user's decision). Not an oversight: fewer points do not help (thinned to
  0.5 px, the same cost), nor do discrete keyframes; the cost is in the pixels.
- **Check it against the live watch** after a change to the watch or to
  `webgl/svg.ts`: `pnpm art:featured OUT_DIR` (`art/featured-check.ts`) draws
  the SVG, paused, in Chromium, Firefox and WebKit, and the renderer's frame of
  the same moment, through the loop and 30 loops on, and fails if more than 0.2%
  of a picture's pixels differ by more than a device px. It writes the pictures
  side by side. `pnpm test` checks its parts.

### The local posts

**`pnpm article:posts DECK` writes each part as its post into a built deck**
(`wordpress/local-posts.ts`): the copy of the site's page, the post's content
from the same generator, and its loader, for an embed build that it makes in
`DECK/embed/`. They are at `DECK/post/<part>/`. Full validation writes them
after the build, and the phone and private-browsing checks read them: the layout
and the production code that readers get, with nothing published. Every figure
is live, with no still, as on the dev server's post page; the date is a fixed
one, so that the files stay the same from day to day and validation can reuse a
check of them. The checks' file server (`art/browser.ts`) serves a folder's
`index.html`, as a static host does.

### Check a post before it goes live

A mock of the post: the draft's content in the copy of the site's page, as the
local posts are made (`wordpress/mock-post.ts`), served on one origin, and the
embed build on another, as on the site. Start the preview first: it builds
`dist/` and serves a copy, and `pnpm article` then builds `dist/` again, with
the stills.

```bash
SCRATCH=<a scratch directory>
uv run ../tools/pages_preview.py watches     # at the repo root; serves :8400
pnpm article                                 # in another shell, once it serves
node wordpress/draft.ts --dry-run --part 1 \
  --deck http://127.0.0.1:8400/slidev-stem/watches/embed/ \
  --stills http://127.0.0.1:8401/ > $SCRATCH/content.json
node wordpress/mock-post.ts $SCRATCH/content.json $SCRATCH/wp
cp -R dist/post $SCRATCH/wp/post
python3 -m http.server 8401 --bind 127.0.0.1 --directory $SCRATCH/wp &
node wordpress/mock-check.ts http://127.0.0.1:8401/ OUT_DIR
```

`mock-check.ts` loads a page in Chromium, Firefox and WebKit, and reports its
errors, its boxes and live figures, a drag and "Pause all figures", with
screenshots. Give it a live post's address to check the post after an update.
The frozen decks send no CORS header, so a mock on another origin cannot load
one: check the frozen commit's code on the local embed build instead. Or open
the post's live address in Playwright, and give that browser the mock's page
with `page.route`: the frozen deck then loads as it does on the site.

## The stills

```bash
pnpm article   # slidev build, then node wordpress/stills.ts dist
```

`wordpress/stills.ts` writes the local posts ("The local posts"), opens each in
Chromium at a desktop window's size (`VIEWPORT` there), and takes a still of
each figure, as it shows in its box when it has settled:
`dist/post/<part>/figures/<id>.png`, at a pixel density of `STILL_SCALE`. A
figure is then as wide as a post makes one (`.article-wide` in
`addons/article/post.ts`), and at most a share of the window's height
(`FIGURE_HEIGHT_SHARE` in `addons/article/post.ts`). It takes each still, and
scrolls, with the post paused ("Pause all figures"): with no GPU, a frame takes
up to 0.4 s, and a screenshot or a scroll waits for frames
([the task](../tasks/2026-10-22-article-prerender-speed/PLAN.md)). A figure with
steps is a still of its first step: the live figure shows that step too when it
takes the still's place, so the post does not jump. The stills are for the
WordPress tool ("A part as a blog post"): the deck's site does not publish them.

## The deck's site

**The deck's site has no article page:** the article is its posts on the blog,
in one layout (the user's decision,
[`tasks/2026-12-09-one-format/`](../tasks/2026-12-09-one-format/PLAN.md)).
`pnpm prerender` (`wordpress/pages.ts`) writes the article's files after the
build; the publish workflow and `tools/pages_preview.py` run it, with the site's
origin (`--origin`) ([`docs/talks.md`](../../docs/talks.md), "Publish a talk").
It needs no browser: `package.json` says so (`"prerenderBrowser": false`), and
the workflow then installs none.

- **A part with a post** (`articlePost`) has `dist/article/<part>/index.html`, a
  page that sends a reader to the post at once (`<meta http-equiv="refresh">`),
  with a link for a browser that does not, and the post as its original
  (`<link rel="canonical">`): a search engine takes it as a permanent redirect.
  A static host has no redirect rules. `dist/article/index.html` goes to the
  first part's post.
- **A part with no post has no page.** Drafts are read on the dev server's post
  page ("The post page on the dev server") and through WordPress's preview link.
  The published deck has no article route, so GitHub Pages' 404 page loads the
  deck, which shows its own page for an unknown path.
- **With `--origin`,** the embed build at `dist/embed/`, with the base
  `<origin><base>embed/` ("The figures in another page", above): about as large
  as the deck itself (for example, 13 MB, of which 5 MB are source maps).

A file that the talk's code fetches must be under the base:
`${import.meta.env.BASE_URL}diving-board.svg`, not `/diving-board.svg`.

## Export the text

The handout's text has the same command with the same options, and three more,
`pnpm handout:text` ([handout.md](handout.md#export-the-text)).

```bash
pnpm article:text > article.md            # the whole article, as one page, in under a second
pnpm article:text --part 2 > part-2.md    # one page, as the reader gets it
pnpm article:text --section "hour hand"   # one slide's section, from its heading
pnpm article:text --through "balance wheel"  # its part, from the start up to and including that section
pnpm article:text --section "balance wheel" --through "isaac"  # the sections from one through the other, also across parts
pnpm article:text --list-sections         # the titles that --section and --through take
pnpm article:text --copy                  # on the clipboard, formatted, to paste into TextEdit or a web page; also with --part, --section, --through or --authored
pnpm article:text --authored              # only your prose that a reader reads, for an AI-text detector; also with --part, --section or --through
pnpm article:text --count                 # each part's words, and the time to read and to say them
pnpm article:text --part 2 --count        # the same, for one part; or with --section or --through
pnpm article:text --help                  # the options
pnpm article:prose --part 2               # --authored --copy: only your prose, on the clipboard, for an AI-text detector
pnpm article:review --part 2              # the message for a chat's review, on the clipboard
```

For a reader that takes text, such as a chatbot asked for feedback on the
wording and the structure. It holds what the page holds, in its order: the
headings, the history lines, the article text's Markdown as written, each aside
as a quote after its paragraph, each pull quote as a quote with a line break at
each line, and each figure in its place, as
`[Figure: <alt text> <its steps>. Controls: <its slider or button>.]`. A playing
figure's captions follow it. The controls are in the words that the figure shows
(`SLIDER_WORDS` and `BUTTON_WORDS` in `watch/article.ts`).

It reads `slides.md` as the tests do, with no build and no browser, and plans
the page with the page's own code (`slideInput`, `articlePages` and `pagePlan`
in `addons/article/plan.ts`), so it has the page's figures. The whole article is
one page with every part, and the slides for every page once, at their place in
the talk. A section (`--section`) is one slide: its heading and what follows it,
up to the next slide's heading. It finds the slide by its title in the article
(`articleTitle`) or on the slide, in any case. If no title is the same, it takes
the start of a title, of at least `TITLE_PREFIX_LENGTH` characters
(`watch/text-extract.ts`): `--section "hunt for"` is the Hunt for Juan Fernández
Island slide. A whole title wins over a longer one that starts with it. It fails
with the article's titles if no slide matches, or with the matches if more than
one does. `--through` takes the same titles, and gives that slide's part as
`--part` does, from its start up to and including the slide's section: nothing
from another part. With `--section` too, it gives the sections from the first
through the second, as the whole article has them, with the headings of the
parts between them. It fails if the second comes first. `--list-sections` gives
those titles, a slide on each line, with its title on the slide after it when
the two differ. A copy of the page is not the same: it has no figures, because
alt text is not copied, and it loses the headings' levels, the italics and the
asides' marks. A print of the page is for paper ("Print", below).

### A review in a chat

`pnpm article:review` and `pnpm handout:review` put a message on the clipboard,
to paste into a web chat: the prompt, the text, and the format of the reply.
They take `--part`, `--section` and `--through`. The prompts and the steps of a
review are in the `review-editor` project of
[slidev-tools](https://github.com/martincmartin/slidev-tools/tree/main/review-editor),
which runs `article:text` or `handout:text --live` for the text. It is a tool of
the author's, not a package of the talk: the script finds it at
`~/Develop/slidev/tools/main`, by a path relative to the talk. Nothing else in
the talk needs it.

### The forms of the text

**On the clipboard** (`--copy`): for a paste into an editor that shows
formatting, such as TextEdit, Pages, Mail or a web page's editor. The headings
are headings, `_italics_` are italics and the links are links, with no Markdown
marks. It renders the Markdown as the page renders the article text (`MARKDOWN`
in `addons/article/comment.ts`, with curly quotes), and macOS's `textutil`
converts the HTML to RTF and to plain text. It puts all three on the clipboard,
as an editor's copy does (`copyRich` in `watch/reader-text.ts`): an editor takes
the form that it can show, and a box for plain text takes the text. So `--copy`
works on macOS only. It writes the clipboard itself, not through `pbcopy`, and
this is not an oversight: from RTF, `pbcopy` stores only the RTF, with empty
plain text, and GPTZero's box pasted nothing. A relative link, such as `../2/`,
goes nowhere outside the page.

**Only the author's text** (`--authored`): for an AI-text detector, such as
GPTZero, which must judge only what the author wrote. It has each text that
`slides.md` holds, and no word that the export adds: not a figure's square
brackets, its steps or its controls, and not the labels "Aside:", "Credit:" and
"Caption, step 2:". It has no alt text either: only a screen reader reads it,
and its terse, list-like description of a picture is unlike the prose that the
detector must judge. A figure is only its captions, if it plays. It has no photo
credits: they are not prose. So it has the words that `--count` counts. The pull
quotes stay: a reader reads them, though their words are not the author's
(`ArticleWords` in `addons/article/text.ts`).

**The word count** (`--count`) gives each part's words, or with `--part` or
`--section` or `--through` that one's, and the time to read them, without and
with the asides: a reader who skips the asides reads the first; and the time to
say them in the talk. It counts what a reader reads: the titles, headings,
history lines, prose, pull quotes and a playing figure's captions (`pageWords`
in `addons/article/text.ts`). It leaves out the figures' alt text, which only a
screen reader reads, their controls' words and the photo credits. The time is at
238 words a minute (`READING_WORDS_PER_MINUTE`): the mean of adults' silent
reading of English non-fiction (Brysbaert, 2019). It leaves out the time that a
reader spends on the figures. The speaking time is an estimate of the talk's:
the words without the asides, which the talk does not say, at 130 to 160 words a
minute (`SPEAKING_WORDS_PER_MINUTE`), the usual range of a speaker who explains
from slides. The article text is close to what the talk says, not the same: it
has the article's own lines ("Drag the slider"), and the talk has pauses for its
animations. A rehearsal with a clock gives the real time.

## Print

**A reader can print a part from the browser,** on the blog or on the dev
server's post page, in Firefox, Chrome and Safari. The print is the post in a
column of 6.5 inches, in a book's type sizes, with each figure whole on one
page. It has no site header, footer, comments or list of other posts, no "Pause
all figures" line and no figure controls. A figure with steps prints at the step
on the screen. Part 1 takes about 16 to 22 Letter pages and Part 2 about 13 to
14, from Chromium to Firefox at 100% scale (the task).

A print runs no script. The browser lays the page out again at the paper's
width, and shows each canvas as it is. So all that a print needs is set before
it:

- **The post's print style** (`@media print` in `postStyle`,
  `addons/article/post.ts`) sets the column (the theme's content and wide
  sizes), the type sizes, and what is hidden. It leaves nothing below the post's
  last line: the theme's 50 px of padding there made a last page of its own,
  empty, when the last line ended near a page's end (on an HP printer's Letter
  paper, in Firefox). Like the rest of the post's style, it acts on the talk's
  posts only.
- **A live figure's print scale** (`components/ArticleFigure.vue`): the frame
  has both scales as CSS variables, and `@media print` takes the print one. The
  print scale fits the figure to `PRINT_FIGURE` (`addons/article/post.ts`): the
  column's width, and a height under half of a page, so that a page holds the
  figure and some text. Not an oversight that the figure does not take the width
  of its box on paper, as it does on the screen: its width on the screen is
  measured in px by a script, which a print does not run, and a figure 1,000 px
  wide was cut off at both sides.
- **Each figure stays on one page** (`break-inside: avoid`). A browser does not
  split a canvas or a scaled slide across pages: Firefox drops the part past the
  page's end, and leaves the page's background there.
- **Before a print, the renderer draws every figure once** (`beforeprint`, in
  `webgl/shared.ts`). Without it, a figure that was never near the screen prints
  blank, with only its labels.

To check a change, print both parts in each engine, at 100% scale, and look at
every page. The task's scripts print to PDF in the real Firefox (WebDriver BiDi)
and in Playwright's Chromium. Safari has no print command in its WebDriver, so
the task checks WebKit's layout for print in Playwright, and Safari's own pages
break by hand.

## Not done yet

- Math in the article text (KaTeX).
- Labels that grow on a phone.
- A figure that comes into view on a slow GPU (the Android emulator in software)
  shows a black box until the shared renderer draws it.
