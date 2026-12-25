# The handout: bullet points under each click, as a PDF

**Covers:** the handout of the talk, or of one part of it, for people who did
not see it or who want to remember it: a PDF with a page for each click of each
slide, the slide on top and its bullet points so far under it. The handout text,
its markers, its sources and its photos' captions, a page for clicks that only
add, which slides are in it, the handout page on the dev server, how to check
and make the PDF, and the page. **Read before** you change a slide's handout
text (only when the user asks), mark a slide `handoutHidden`, `handoutReplaces`
or `handoutPages`, change `handout/` or the handout page, or check or make a
handout. **Tasks:**
[`tasks/2026-12-10-handout/`](../tasks/2026-12-10-handout/PLAN.md) (the name,
the layout, the crop, and how the PDF is made).

## Why

The talk is in the minimalist (Lessig) style: the slides do not stand on their
own. The handout gives, with each click, the bullet points that a usual deck
puts on its slides. The article (`article.md`) is the long form, in prose; the
handout is the short form, under the slides.

## The handout text

**The handout text is for readers, not for the room, and it is the user's to
write** ([`../../AGENTS.md`](../../AGENTS.md), "Two destinations: the room and
the web"). It is an HTML comment, `<!-- handout ... -->`, **before** the slide's
speaker notes, as the article text is: Slidev takes only a slide's last comment
as its note. `handout/deck.test.ts` fails if a slide's last comment is its
handout text. You can also see it when you save: Prettier formats the last
comment as the note, so it moves `handout` to the line after `<!--`. Then add
the speaker notes after the handout comment. A slide can have both an article
comment and a handout comment, in either order.

```md
<!-- handout
- The balance swings back and forth.
- The hands must turn one way only.

[click]

- The _escape wheel_ turns one way, a tooth at a time.
-->

<!--
The speaker's cues, as before.
-->
```

- **The handout text adds to the slide, and does not repeat it.** The reader
  reads the slide first, above it, and text that says the same again annoys
  them. It holds all that the speaker says at that click, also what the speaker
  will remember and the notes leave out (`slide-patterns.md`, "Speaker notes").
- **`[click]` markers split it into parts**, as in the notes and the article
  text: a part is said from its click on. `[click:2]` is two clicks. A bracket
  that starts with `click` but is not a marker, such as `[click 2]`, is an
  error. A part need not exist for every click.
- **A part is Markdown**, usually a list. It is rendered as the article text is
  (`MARKDOWN` in `addons/article/comment.ts`): `--` is an en dash, and quotes
  are smart. A link works in the PDF.
- **Sources are optional.** The user decides if a claim gets one. A source makes
  the handout stronger, and a claim without one is also correct. Do not ask for
  a source, and do not report a claim because it has none.
- **A source goes in the part that it supports.** Put a superscript number after
  the claim (`<sup>1</sup>`, or `<sup>1,2</sup>` for two), and a numbered list
  of the sources under the part's text: the author, the title as a link, the
  outlet and the date, with the comma inside the quotes. On a slide with
  `handoutReplaces: true`, a page shows one part, so each part numbers from 1;
  on another slide, number through the slide, so that no page shows a number
  twice, and start from 1 again at a click that clears the text. Women's Fashion
  is the example.
- **A mark is a `<sup>` tag, not a superscript character.** Not an oversight:
  the house font's Latin subset has `¹`, `²` and `³` only, so `⁴` would show in
  another font. A `<sup>` raises the font's own digits, so any number looks the
  same. `page.ts` gives it no line height, so that it does not push its line
  apart.
- **A photo's caption is a `> [!credit]` block**, as in the article text
  ([A photo's caption](#a-photos-caption)).
- Case does not matter in the comment's first word or in a marker. Prettier
  wraps the text as Markdown and writes the first word in lower case
  (`../../docs/talks.md`, "Add a deck file"). The spelling check reads it.

**The page of a click shows the slide's parts up to that click.** The newest
(the parts of the page's clicks:
[One page for clicks that only add](#one-page-for-clicks-that-only-add)) are in
ink; the earlier ones are muted. So a reader who pages through sees what each
page adds. A page whose clicks have no part of their own keeps the last part in
ink.

**A slide with `handoutReplaces: true` shows only the newest parts**: each
click's text replaces the last. Use it where a click changes the slide's picture
rather than adding to it, such as Women's Fashion, where each click changes a
watch.

**`handoutReplaces: [8]` clears the text at click 8 only**, and the parts add up
before it and after it. Use it where a click starts a new topic on the slide,
such as the Escapement slide's two hands. List more than one click to clear at
each. The column clears at the click even if the click has no part, so give it
one. With `handoutPages`, the click must be the first of its page: the tool
fails otherwise, because the page would lose its earlier text.

### A photo's caption

**A `> [!credit]` block in a part is the caption of a photo that shows from the
part's click on:** what the photo shows, when, who made it or who has it, and
its licence, with a link to its source. The page shows it small, between the
slide and the text. The article uses the same block (`article.md`, "A photo's
credit"). The Women's Fashion slide is an example.

```md
<!-- handout

> [!credit]
> [Elgin A-11, 1944.](https://example.org/a11) A dealer.

> [!credit]
> [Another photo.](https://example.org/other) Public domain.

The text, as before.
-->
```

- **One block for each photo, in order from left to right**, with an empty line
  between two blocks. The row puts the first at the left and the last at the
  right, so each of two is under its photo. If it would not be clear which photo
  a caption is for, name the thing in it ("Type A").
- **Keep the captions of a page to one line.** The line stands in the column's
  top padding, so it does not move the text. A longer row wraps, and moves the
  text down. A row holds about 135 characters, for all its captions.
- **The captions add up over the clicks**, as the photos do. On a slide with
  `handoutReplaces: true`, a page shows only the captions of the click whose
  text it shows, so each click gives the caption of every photo on the slide
  then, also of one that the click before it had. A click in a `handoutReplaces`
  list clears the captions too, so it does the same.
- A click can have a caption and no text of its own: the text so far stays in
  ink.
- If a photo's source is not recorded, the caption says so. A caption gives
  credit; it is not permission to publish the photo.

## One page for clicks that only add

**`handoutPages` lists the clicks of a slide that get a page**, in order, and
the slide's last click is the last. A page shows the slide at its click, and it
stands for each click since the page before it. With no `handoutPages`, each
click gets a page.

```yaml
handoutPages: [4, 6] # Gears: one page for clicks 0 to 4, one for 5 and 6
```

- **Join clicks that only add to the slide**: nothing leaves, moves, changes or
  is covered, so the page's click shows all that the clicks before it did. A
  flash is not a change: it ends. A camera's move, a photo that covers the
  slide, a callout that goes, or a mechanism that moves to a new state, is. Lip,
  Dip, Paint has one page (`[3]`): each click adds a paragraph beside the photo.
  Hour Hand has three (`[1, 4, 5]`): clicks 2 and 5 move the camera.
- **Nothing on the slide dims on a page of more than one click.** The page shows
  them at once, so no text is the newest. Text from an earlier page does not dim
  either: the column mutes its part. The tool puts the class `handout-merged`
  (`MERGED_CLASS` in `handout/text.ts`) on the printed slide's `<html>`, and
  `style.css` sets `--text-dimmed` to 0% under it, as in the article's figures
  (`style.css`, "TEXT DIMS").
- **The page's parts are in ink**: those of each of its clicks.
- **The tool fails if the last click in the list is not the slide's last**: the
  clicks after it would have no page. A slide's frontmatter comment says why its
  pages are where they are.

## Which slides

`pnpm handout` makes the whole talk: the slides that the talk shows. With
`--part N`, it makes part N: from part N's section slide to the slide before the
next section. Part 1 starts at the first slide, so the cover is in it. A slide
with `handoutHidden: true` is left out: the backup slide after Questions? has
it. A slide with no handout text gets its pages, with an empty column.

## The handout page: see it as you write

On the dev server (`pnpm dev`, which prints the page's URL),
`/handout/27?clicks=3` shows slide 27 at click 3 above its column, as a page of
the PDF shows them, as tall as the window but for one line at the bottom: the
slide, the click, and how to go to another click or slide. A save of the handout
text shows at once. The PDF is the handout: the page is for writing it, with no
wait.

- **The slide is the live deck**, in an iframe, at the pixels it fills. The
  arrow keys, the space bar and Page Up and Down step it, as in the deck (with
  Shift too), on the page or in the slide. A click on the slide steps it, as in
  the deck. The page's address follows the deck, so a reload comes back to the
  same click. It shows the slide as the deck does on the dev server, so it can
  differ from the PDF's printed slide: the PDF's build has no song lines, for
  example.
- **O chooses a slide** (and the deck's other keys for it, `` ` `` and G), on
  the page or in the slide, or "Choose a slide" under the page: every slide of
  the talk, with what the handout has of it (no text, not in the handout, or why
  its text does not parse). Type a slide's number, or words of its title, then
  Enter, or click one. Slidev's own overview would open in the slide's frame,
  too small to read (`handout/HandoutChooser.vue`).
- **The column is the PDF page's own HTML and style** (`handout/page.ts`), laid
  out at the page's size and scaled. A long text makes the page taller, as in
  the PDF ([The page](#the-page)): the page is then drawn smaller, to fit the
  window.
- **A slide with `handoutPages`**
  ([One page for clicks that only add](#one-page-for-clicks-that-only-add))
  steps through its clicks as in the deck. At a click whose page has more than
  one, nothing on the slide dims, and its page's parts are in ink. The chooser
  lists the slide's pages.
- **Each problem has a line of its own under the footer's line, only while there
  is one**, because a slide whose text does not parse has an empty column. The
  page is then drawn smaller, to make room. First come the problems of the slide
  on the page: its text does not parse, a part comes after its last click, or
  its `handoutPages` do not end there. Then comes each other slide whose text
  does not parse. A click on a problem goes to its slide. A part after the last
  click of another slide does not show: Slidev counts a slide's clicks only as
  it draws the slide.

How it works (`handout/HandoutPage.vue`, `handout/view.ts`): a preparser puts
each slide's handout text in its frontmatter, on the dev server only
(`setup/preparser.ts`): the client gets no comments, and a build gets nothing.
The page reads where the deck in its iframe is, and steps it, through the deck's
`$slidev`, which Slidev puts on `window.__slidev__` on the dev server only. The
route's slide is `:slide`, not `:no`, the name in Slidev's routes: Slidev sends
a route whose `no` names no slide, such as `/handout/100`, to the deck's last
slide, out of the page (`setup/routes.ts`). The page's `/handout/100` shows the
last slide. The page's height is measured as the PDF tool measures it
(`pageHeight` in `handout/page.ts`). Checked in Chrome only: the page is a tool
for the dev server, not part of the talk.

## Check a handout

```bash
pnpm handout --check     # in the talk: the whole talk; --part N for a part
```

It does what `pnpm handout` does before it prints (steps 1 and 2, below), and
writes nothing. It needs no private photos: they do not change a slide's clicks.
Validation runs it, quick and full (`handout:check`, `../../docs/talks.md`,
"Check your work"): a change to handout text alone needs only a quick run, and
can put a part after the slide's last click. It adds about 2 s to a quick run,
which takes about 16 s: the handout task's `PLAN.md`, "Runs".

## Make a handout

```bash
pnpm handout                             # in the talk: writes handout.pdf
pnpm handout --part 3                    # writes handout-part-3.pdf
pnpm handout --part 3 --out other.pdf
```

`handout/pdf.ts`:

1. **Builds the deck for the handout** (`VITE_HANDOUT_BUILD=1`, in a temporary
   directory). The handout follows the talk's rules, credits included: it shows
   the photos of the Women's Fashion slide, and the Questions slide's credits
   (`slide-patterns.md`, "Borrowed assets"). Its pages do not move, so the
   Questions slide shows no song lines and no song titles (`slide-patterns.md`,
   "Words that run on their own"). The tool fails if the photos' folder is not
   there (`../../docs/talks.md`, "Private files"): without it, each frame would
   show the photo's name, with no error. In this build, a component's error is a
   page error, and the tool fails (`setup/main.ts`): a production build
   otherwise only logs it. So a missing photo, or one of the wrong shape, fails
   the handout.
2. **Finds each slide's clicks** with a walk of the live deck with the right
   arrow. It waits until each slide's content is in the page (`slideMounted`):
   before that, Slidev knows no clicks of the slide, the arrow goes to the next
   slide, and the handout would lose pages with no error. In this build a clip
   does not play (`components/LoopingClip.vue`): the walk would stop it before
   its first frame, which is a page error. The tool fails if a slide's handout
   text has a part after the slide's last click, or its `handoutPages` do not
   end there.
3. **Prints a page for each click** in Chromium (`handout/page.ts`), or for each
   click in a slide's `handoutPages`, six at once (`PRINTERS`), each in a tab of
   its own: the slide is an iframe of Slidev's own printed page of the slide at
   that click (`/N?print=clicks&clicks=C`, the page that
   `slidev export --per-slide` prints), above the column. Each page is as tall
   as its text needs ([The page](#the-page)). Loading the deck in the iframe
   takes most of a page's time.
4. **Joins the pages** with pdf-lib, as Slidev's export does, and gives the PDF
   the talk's title, with the part's after it for a part. Chromium prints each
   page as a PDF of its own, with its own copy of each image, colour profile and
   font program. The join keeps one copy of each stream that repeats: the same
   dictionary and the same bytes (`handout/dedupe.ts`).

The slide and the column stay text and vectors; the watch's still is an image,
drawn at twice the canvas's size (`DEVICE_SCALE`). On 2026-12-10, the whole talk
took 78 s and made 107 pages and 12.8 MB; without the dedupe, 24.3 MB. On
2026-12-13, with six tabs, part 1 (53 pages) took 16 s, where one tab took 43 s:
the same pages, to the pixel. Three tabs took 21 s, and nine or twelve 18 s.

The slides, and so the pages, can change after each edit: make the PDF again
from the commit that you send.

## The page

- **The slide is on top, and the column is under it**, as wide as the slide and
  at least 60% as tall, its padding included (`COLUMN_SHARE`, `CANVAS` and
  `PAGE` in `handout/page.ts`). The page is 8.5 in by 7.66 in: a viewer's 100%
  then shows the whole page in a laptop's window. The user chose this layout
  over the slide with a column beside it, after comparing the two on the After
  Radium slide. The options, and the reasons: the task's `PLAN.md` and its
  README.
- **A text that needs more makes its own page taller** (`pageHeight`), as the
  Racing Chronograph's does. The other pages stay the same size, so most of the
  pages match, and no text or source is cut to fit: the user's choice.
- **The canvas is 980 × 552 CSS px**, Slidev's default canvas with its height
  rounded up, as Slidev rounds it. Not an oversight: in an iframe 551.25 px
  tall, Slidev fits the slide inside it, and a hairline of the iframe's white
  shows at each edge. The tool refuses a talk that sets `canvasWidth` or
  `aspectRatio`.
- **The column is a `.slidev-layout`**, so it has the palette's colours and the
  house type, as a slide has them. Its text is 18 CSS px.

Unchecked: how the pages look in each PDF viewer's default zoom and in
continuous scrolling (Chrome's, Firefox's, Safari's or Preview). Check it on the
first real handout.
