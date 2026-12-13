# The handout: bullet points beside each click, as a PDF

**Covers:** the handout of the talk, or of one part of it, for people who did
not see it or who want to remember it: a PDF with a page for each click of each
slide, the slide on the left and its bullet points so far on the right. The
handout text and its markers, which slides are in it, how to make the PDF, and
the page. **Read before** you change a slide's handout text (only when the user
asks), mark a slide `handoutHidden`, change `handout/`, or make a handout.
**Tasks:** [`tasks/2026-12-10-handout/`](../tasks/2026-12-10-handout/PLAN.md)
(the name, the layout, the crop, and how the PDF is made).

## Why

The talk is in the minimalist (Lessig) style: the slides do not stand on their
own. The handout gives, with each click, the bullet points that a usual deck
puts on its slides. The article (`article.md`) is the long form, in prose; the
handout is the short form, beside the slides.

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

- **`[click]` markers split it into parts**, as in the notes and the article
  text: a part is said from its click on. `[click:2]` is two clicks. A bracket
  that starts with `click` but is not a marker, such as `[click 2]`, is an
  error. A part need not exist for every click.
- **A part is Markdown**, usually a list. It is rendered as the article text is
  (`MARKDOWN` in `addons/article/comment.ts`): `--` is an en dash, and quotes
  are smart. A link works in the PDF.
- Case does not matter in the comment's first word or in a marker. Prettier
  wraps the text as Markdown and writes the first word in lower case
  (`../../docs/talks.md`, "Add a deck file"). The spelling check reads it.

**The page of a click shows the slide's parts up to that click.** The newest
(the parts of the last click that has one) are in ink; the earlier ones are
muted. So a reader who pages through sees what each click adds. A click with no
part of its own keeps the last part in ink.

**A slide with `handoutReplaces: true` shows only the newest parts**: each
click's text replaces the last. Use it where a click changes the slide's picture
rather than adding to it, such as Women's Fashion, where each click changes a
watch; there the text that added up would not fit the column.

## Which slides

`pnpm handout` makes the whole talk: the slides that the talk shows. With
`--part N`, it makes part N: from part N's section slide to the slide before the
next section. Part 1 starts at the first slide, so the cover is in it. A slide
with `handoutHidden: true` is left out: the backup slide after Questions? has
it. A slide with no handout text gets its pages, with an empty column.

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
   show the photo's name, with no error.
2. **Finds each slide's clicks** with a walk of the live deck with the right
   arrow. It fails if a slide's handout text has a part after the slide's last
   click.
3. **Checks that each page's column fits**, before it prints a page. The column
   is HTML in the deck's style sheets, and its layout does not depend on the
   slide beside it, so each is laid out with an empty slide, in a few ms. It
   fails, and names each page whose text does not fit.
4. **Prints a page for each click** in Chromium (`handout/page.ts`), six at once
   (`PRINTERS`), each in a tab of its own: the slide is an iframe of Slidev's
   own printed page of the slide at that click (`/N?print=clicks&clicks=C`, the
   page that `slidev export --per-slide` prints), beside the column. Loading the
   deck in the iframe takes most of a page's time.
5. **Joins the pages** with pdf-lib, as Slidev's export does, and gives the PDF
   the talk's title, with the part's after it for a part. Chromium prints each
   page as a PDF of its own, with its own copy of each image, colour profile and
   font program. The join keeps one copy of each stream that repeats: the same
   dictionary and the same bytes (`handout/dedupe.ts`).

The slide and the column stay text and vectors; the watch's still is an image,
drawn at twice the canvas's size (`DEVICE_SCALE`). On 2026-12-10, the whole talk
took 78 s and made 107 pages and 12.8 MB; without the dedupe, 24.3 MB. On
2026-12-13, with six tabs, part 1 (53 pages) took 16 s, where one tab took 43 s:
the same pages, to the pixel. Three tabs took 21 s, and nine or twelve 18 s. A
column too tall now fails the whole talk in 6 s.

The slides, and so the pages, can change after each edit: make the PDF again
from the commit that you send.

## The page

- **The slide is two thirds of the page's width, and the page is as tall as the
  slide**, so there is no empty band under the slide (`SLIDE_SHARE`, `CANVAS`
  and `PAGE` in `handout/page.ts`). The page is 13.33 in by 5.01 in: a viewer's
  100% is then about a laptop's window. The reasons, and the options that were
  worse: the task's `PLAN.md`.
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
