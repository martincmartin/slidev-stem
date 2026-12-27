# The slide's words and changes in the handout's text export

## The request

`pnpm handout:text` gives a chatbot the handout text for feedback. The handout
text adds to the slide, so the export alone misses what the slide says and what
a click changes. The user (2026-12-26): "this will be important. Could go in
figure descriptions, or something equivalent like `[visual]` or `[revealed]` or
`[slide-changes]`."

## Three kinds of content, and where each is now

The handout has 106 pages (`evidence/pages.txt`). A page can stand for more than
one click (`handoutPages`).

- **The slide's words.** Many are in components and in `<script setup>`, so only
  the drawn slide has them all. 1,115 words, if each page gives only its new
  ones.
- **Photos and clips.** Each has alt text already. 997 words.
- **What is drawn: the watch, the maps, the charts.** The watch or a map changes
  on 53 pages. The article's `[figure: …]` descriptions cover 29 of them. The
  other 24, and 7 pages with charts (The Swiss Win the War and "Someday All
  Watches Will Be Made This Way"), have no description anywhere.

The export has 2,102 words of handout prose now. With all three it is about
twice as long or more.

## Decision 1: where the words and the photos come from

Ranked:

1. **Read the drawn slides in a browser** (recommended). The prototype
   (`tools/words.ts`) read all 158 click positions in 7 s, with six tabs that
   step inside one page. Three ways to walk (a reload for each click, steps in
   one tab, steps in six tabs) gave the same words at all 158. A build is 3.5 s
   more. It cannot disagree with the slide.
2. **Read `slides.md`.** Under 1 s, but it misses the words that components and
   scripts make: the watch's callouts that come from data, the price chart, the
   maps' labels.
3. **Write the slide's words by hand.** A second copy of each word, which goes
   out of date with no error.

Giving the chatbot the PDF is a different answer, and it works today with no new
code: each page has the slide's picture. It does not show motion (the wheel
spins, the fork rocks), not every chatbot looks at a PDF's pictures, and it
cannot give one section. Keep it as the way to ask about layout and looks.

## Decision 2: where the descriptions of the drawings are written

Ranked:

1. **A `[visual: …]` marker in the handout comment** (recommended), at its click,
   as `[figure: …]` is in the article comment. The author sees it beside the text
   that depends on it. The handout tool must learn to leave it out of the PDF: a
   small change in `slidev-tools`, and a new pinned commit here.
2. **A frontmatter key by click, beside `artClicks`.** No change to the shared
   tool, and near the drawing's own data, but prose in YAML needs care with
   quotes and colons, and it is far from the text.
3. **A comment of its own.** No change to the shared tool, but a fourth comment
   in each slide, with its own `[click]` markers to keep in step.
4. **Generated from the frontmatter** (`pallet fork` appears). No writing, but it
   gives part names, not what the audience sees: `watchRocks: 1` is "the fork
   rocks once, and one tooth escapes".
5. **Generated from screenshots by a model.** Needs the network, and its words
   change from run to run.

Where a page has no `[visual: …]`, the export takes the article's description at
the same click, so those 29 are not written twice. A few of the article's
descriptions name a control that the slide does not have (the Escapement slide's
"Rock the fork" button): a `[visual: …]` there replaces them.

## Decision 3: the label in the export

Ranked:

1. **`[Slide: …]` for a slide's first page, and `[Slide changes: …]` for each
   later page** (recommended). It is the user's `slide-changes`, and it covers
   words and pictures, both added and removed.
2. **`[Visual: …]`.** Good for a drawing, wrong for the slide's words. So it is
   the marker's name (decision 2), not the export's.
3. **`[Revealed: …]`.** Wrong when something goes: 39 of the 111 clicks after a
   slide's first state remove words.

A sample: the Escapement slide's first pages. The words and the descriptions at
clicks 1 and 6 are real. The one marked DRAFT is an example, for the user to
write or approve.

```markdown
### Escapement

[Slide: "Escapement". "From back-and-forth to turning one-way". "c. 1275".
Visual: DRAFT The balance wheel, the pallet fork and the escape wheel, close up,
running.]

Our next goal is to drive the second hand. …

[Slide changes: adds "Wheel driven by hidden mechanism". Visual: The escape wheel
all by itself, spinning freely. A curved arrow shows the direction of the turning
force.]

There's a force trying to turn the escape wheel. …

[Slide changes: adds "Jewel strikes pallet". Visual: The full escapement at rest.
It shows the impulse jewel in a notch at the end of the pallet fork.]

The _jewel_ and pallet stones are made of synthetic ruby or sapphire. …
```

## Decision 4: one block for each page, not for each click

A block for each page of the PDF: the export then says what the handout's reader
sees. That is 106 blocks, not 158. A page's block compares it with the page
before it.

## Decision 5: when the export has the slide

The normal output of `pnpm handout:text` has it: about 11 s for the whole
handout (the build and the walk). `--no-slides` gives today's output, at once.
`--authored` and `--count` never have it: it is not the handout's prose. The
article's export does not change: it already has its figures.

## Steps

1. `slidev-tools`: the handout parser takes `[visual: …]` out of the text and
   gives it by click, with tests. Push, and move the pinned commit here
   (`../../../docs/talks.md`, "The shared Slidev tools").
2. `watch/slide-words.ts`: the walk, from the prototype, on a build made as the
   PDF's is. A line break is a space. The numbers on a chart's axis get
   `aria-hidden`, and the walk leaves out what has it: without that, the price
   chart gives "$2k", "$5k", "$10k".
3. `watch/handout-text.ts`: the blocks, and `--no-slides`.
4. A check: `pnpm handout:text --missing` lists each page whose watch or map
   changes with no description. It is not part of validation until the list is
   empty.
5. The 24 descriptions and the 7 for charts: an agent drafts them in this task,
   from the slides' pictures, and the user edits or approves them before they go
   into `slides.md`.
6. `docs/handout.md`, `docs/README.md`, and a sample read by a person.

Steps 1 to 4 are useful before step 5: the words, the photos and 29 of the
drawings are then in the export.
