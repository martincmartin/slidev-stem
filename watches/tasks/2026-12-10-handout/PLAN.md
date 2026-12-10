# The handout: bullet points for each click, beside the slide, as a PDF

## The request

The talk is in the minimalist (Lessig) style: the slides do not stand on their
own. For people who did not see the talk, or who want to remind themselves of
it, the user wants to send out a handout: with each click of each slide, the
bullet points that a usual deck puts on the slide and this talk leaves out. The
user writes them in a comment in each slide, as for the article text. First
use: Part 3.

## Decisions

### The comment's name: `handout`

`<!-- handout … -->`, before the speaker notes, with the notes' `[click]`
markers.

Options, ranked (from the session of 2026-12-10):

1. `handout`: names where the text goes, as `article` does (the web page), not
   its form. The usual word: the Presentation Zen school (of which Lessig's
   style is part) says "a handout, not a slideument"; PowerPoint's view for it
   is "Handouts". No clash in the repo's docs.
2. `bullets`: says what is inside, but names the form, not the destination.
3. `companion`: names the role, but fits the article and the notes as well.
4. `recap`: suggests one summary, not text for each click.
5. `outline`: suggests headings and structure.
6. `commentary`: suggests discursive prose, the article's job.
7. `summary`, `points`: vague; `summary` is near `articleDescription`.
8. `voiceover`: spoken narration, which confuses it with the speaker notes and
   the narration of `../../../tasks/2026-10-03-narrated-export/`.
9. `notes`: Slidev's speaker notes.

A risk: Slidev's open pull request #2278 makes a "handout" export of the speaker
notes. If it is merged, the word means notes upstream; the docs say which.

### Readers: on a laptop or a desktop screen, not on paper

The user's assumption: nobody prints it; readers view it on a laptop (16:10,
viewing area about 1440 × 800 px, 1.8:1, after the viewer's toolbars) or a
desktop monitor (16:9, about 1920 × 950 px, 2.0:1). Phones are not a target.

### The layout: the slide on the left, its bullets on the right

Slide widths on the screen, with the whole page shown:

- A. Portrait page, slide on top, bullets under it: 545 px on the laptop, 650 px
  on the monitor. Fit to width, 1270 px, but a page is 2.3 screens tall, and
  the slide scrolls away from its bullets. Best on paper and phones, which are
  not targets.
- B. Landscape, slide on the left (62% of the width), bullets on the right
  (chosen): 880 px on the laptop, 1050 px on the monitor (1.6 times A), slide
  and bullets on the screen together, a page for each click, so the arrow keys
  step it as the talk did; a column of about 60 characters.
- C. Landscape, slide on top, a band of bullets under it: about 920 px on the
  laptop, less on a monitor; a band holds 4–6 long lines.
- D. 2–3 clicks on a portrait page: it saves paper, which nobody uses.
- E. A page for each slide, at its last click: it loses each click's picture.

### The crop: the page is as tall as the slide

A page with the slide's height has a shape of about 16 / (9f), where f is the
slide's share of the page's width. It is wider than both screens' viewing
areas, so the viewer fits its width, and the slide's size on the screen depends
on f alone. Against a 16:9 page, with f = 0.62: on the laptop the slide grows
from about 880 to 890 px (+1.5%); on the monitor, where the 16:9 page was
limited by the height, from about 1050 to 1190 px (+14%). No empty band under
the slide.

**f = 2/3** (the user's choice: no big difference anywhere in 1/φ ≤ f ≤ 0.7).
The page is then 2.67:1: on Slidev's canvas, 1470 × 551.25 CSS px, the slide
980 px wide. Its physical width is 13.333 in, as PowerPoint's widescreen slide,
so that 100% zoom is about a laptop's window (the page is 5 in tall).

Unchecked: whether a viewer's default zoom or continuous scrolling looks odd
with a page this wide (Chrome's viewer, Firefox's pdf.js, Safari or Preview).
Check it on the first real handout.

### What the column shows: the slide's bullets so far

A part of the handout text is said from its click on, as in the notes and the
article text. So the page of a click shows each part of its slide up to that
click, as a usual deck shows its bullets so far. The newest part (the part with
the greatest click up to the page's) is in ink; the earlier ones are muted, so
that a reader who pages through sees at once what the click adds. A click with
no part of its own keeps the last part in ink: it is still the point being
made.

### How the PDF is made

Options:

1. **A page of our own for each click, printed by Chromium, and the pages joined
   (chosen).** The page holds the slide as an iframe of Slidev's own printed
   page of one slide at one click (`/N?print=clicks&clicks=C`, the page that
   `slidev export --per-slide` prints and `art/print-check.ts` checks), and
   the column as HTML, in the deck's own style sheets (its fonts and palette).
   `page.pdf` prints both as vectors: text stays text (a prototype's PDF had
   Fraunces and IBM Plex Sans as fonts, and one image, the watch's still).
   `pdf-lib`, which Slidev's export uses to join its pages, joins them. The
   text, the links and the slide all stay as Chromium prints them.
2. A route in the deck (`/handout/N`) that draws every click of a part on one
   page, as the article does. One page would hold one still renderer for each
   click, or reuse the article's figures: much more code, and the article's
   internals.
3. Slidev's PNG export and an HTML page of images: a picture of the text,
   large files, no vectors.
4. Slidev's PDF export, and the column drawn on each page with `pdf-lib`: text
   layout by hand (wrapping, italics, links), in a second copy of the house
   style.

**The clicks of a slide** come from a walk of the live deck with the right
arrow, as `art/print-check.ts` does: a built deck's printed page does not step
with the arrow keys, as `slidev export` relies on in its own server. The walk of
the whole deck took 4.0 s.

**No private content.** A local build can show the private song lines
(`components/SongLines.vue`, `../../../docs/talks.md`, "Private files"), and a
printed page shows the first screen of them. The handout is given away, so the
script builds its own deck with `VITE_PUBLIC_BUILD=1`, which leaves the private
files out, as the embed build does.

**Which slides.** Part N: the shown slides from the Nth section slide (from the
first slide, for Part 1) to the slide before the next section, as the talk shows
them, but a slide with `handoutHidden: true` (the backup slides after
Questions?, which the talk does not show unless someone asks).
