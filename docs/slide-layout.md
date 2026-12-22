# Slide layout: a picture and its text

**Covers:** the default place for a picture and its text on a slide, a picture
that bleeds off the slide's edges, the type of that text, its end periods, how
clicks add to it, how to move the border between picture and text, and when to
leave the default. **Read before** you place a picture or text on a slide,
choose the type of a slide's text, or write that text. **Tasks:**
[`watches/tasks/2026-10-04-hairspring-sentence-placement/`](../watches/tasks/2026-10-04-hairspring-sentence-placement/)
(why 35 px),
[`watches/tasks/2026-10-30-part-2-visual-language/`](../watches/tasks/2026-10-30-part-2-visual-language/README.md)
(words on a map, and on a picture).

## The default

Use this design when a slide explains something mainly with a picture, and the
words support the picture. The Longitude From Time slide in `watches` is an
example.

- **The picture is on the left, and the text is on the right.** Each takes the
  room that it needs.
- **A photo or a painting bleeds,** if the title covers nothing that matters in
  it. The picture runs from the slide's top edge to its bottom edge, flush with
  its left edge, and the title and the subtitle stand on it, in the paper's
  outline. The house theme's class `bleed` does this. Each slide sets the
  picture's `width`: no width keeps the picture's shape (the John Harrison
  slide), and a smaller width crops its sides (the Waltham Watch Company slide).
- **If the title does not work on the picture, centre it over the rest of the
  slide:** it would cover something that matters (a face, on the World War II:
  Pilot Watch slide), it gets lost on a dark picture (the After Radium slide),
  or it lies across the picture's edge (the Lip, Dip, Paint slide). Give the
  `h1` a `margin-left` of the picture's width (in the watches talk, the class
  `title-beside`).
- **Corners:** a picture with its four corners free, inset on the slide, has
  rounded corners, 4 slide px (`--picture-radius` in the house theme's
  `house.css`); a bleed keeps square corners at the slide's edges, where a
  rounded one would show slivers of paper. In a talk's article, every picture is
  inset on the page, so every one is rounded, 6 px on the page at any size. Why:
  a rounded corner softens a scan's hard edge, and old photos and paintings were
  seldom crisp rectangles (the daguerreotype on the A Minute Is Life or Death
  slide sat in an oval mat). Keep the radius small: a large one makes a document
  look like an app's thumbnail.
- **A picture across the whole slide is better still,** if it has a place for
  the title and for the text: `width: 100%`. Then the text stands on the picture
  too, in the paper's outline. The A Minute Is Life or Death slide is an
  example. Each rule writes the outline out (`-webkit-text-stroke` in
  `var(--palette-background)`). This is not an oversight: a variable that holds
  the background takes it where the variable is declared, so a dark slide would
  get the light paper's outline
  ([the task](../watches/tasks/2026-11-21-simplify-served-code/PLAN.md)).
- **60/40 is a guideline, not a measure.** Move the border between them until
  the slide looks good.
- **Centre the text vertically, under the title.** Use the space from the bottom
  of the title, or of the subtitle, to the bottom of the slide. Centre all of
  the text of the last click, so that each paragraph keeps its place when a
  click adds another. Text that leaves at a click is its own group, centred by
  itself. The house theme's class `side-text` does this, and sets the type
  below. Each slide sets its own `left`.
- **The type is the body font at 35 px, weight 600, line height 1.25.** The
  author sets each line break (`white-space: nowrap`).
- **Each click adds a paragraph,** with 0.7 em above it.
- **The paragraphs before the newest one dim.** The newest paragraph is the
  focus, and the earlier ones stay so that the audience can look back.
- **The one number to take home is larger:** 48 px, line height 1, in the
  accent. All other text stays in the type above.

A label on a map is different. It stands at its place on the picture, in smaller
type.

## End periods

**Text on a slide does not end with a period.** Most of it is labels and
fragments, and the line break already ends it. The same holds for a short
sentence beside a picture ("Pallet blocks wheel" in `watches`), so that the
texts on a slide match. The exceptions:

- **Keep "!" and "?"**: they carry the tone ("The minute hand!").
- **Keep a period between two sentences** in the same text ("Sail to latitude.
  Then east or west?"). If the last line itself holds two sentences, keep both
  periods: one alone looks like a mistake ("Last payment 43 years after start.
  Age 80.").
- **Keep a period that is the point**: "half the speed. Exactly."
- **Keep the periods of quotations, credits, and captions that are full
  sentences** (the Whole Watch slide's).

## Move the border

The picture and the text share the slide's width, so each slide finds its own
border. These `watches` slides are examples:

- **A wide picture leaves a narrow rail:** the Escapement is horizontal, so a
  text rail beside it can be narrower than 40%. If that rail cannot hold the
  text that the slide needs, shrink the picture and widen the rail.
- **Long lines move the border left:** on the Gears and Gear Train slides, the
  text starts left of the 60% line.

When only the place changes, keep the type.

## When to leave the default

The default is a starting point, not a limit. Leave it when the slide's story
needs something else:

- **Clicks replace some of the text, so no one click shows all of it:** on the
  Gears slide, callouts stand next to their gears, above the rule, and leave
  before the last click. The callouts and the text are one stack, and the stack
  is centred.
- **The picture is the whole slide:** on the Whole Watch slide, the only text is
  a caption and a time scale.
- **The title would cover something that matters in the picture:** on the Radium
  Girls slide, a bleed puts the title across Grace Fryer's head. So her portrait
  stands inside the slide, with a margin.
- **There is no picture:** on the Longitude Prize slide, the words are on two
  cards. On the How Good a Watch slide, a chain of steps leads to a number in
  big type, in one centred column.
- **The words are the picture:** on the Isaac Newton slide, his words are in a
  script, with a short note beside each reason, and the two columns are centred.
  They still use `side-text` to centre them.
