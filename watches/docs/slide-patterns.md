# Slide patterns

**Covers:** how a slide in this deck is built: the theme on a slide, the history
line, the timekeeper card, clicks, punchlines, a dark slide, slides of words,
two sides of a trend, a price that falls, a share as a row of watches, a wall of
logos, a quotation in handwriting, labels on a map, the facts on a slide,
speaker notes, what fits, borrowed assets, a clip that loops. **Read before**
you add or change a slide, review its text, or give the user a fact for one. For
a slide that shows the watch or the diving board, read [watch.md](watch.md) as
well. For where a picture and its text go, read
[slide-layout.md](../../docs/slide-layout.md). **Tasks:**
[`2026-09-23-followups`](../tasks/2026-09-23-followups/instructions.md) (where
the docs live; the click pattern);
[`2026-12-18-wristwatch-pictures`](../tasks/2026-12-18-wristwatch-pictures/PLAN.md),
section 18 (the price chart, and its prices' sources), section 19 (the wall of
logos);
[`2026-12-22-swiss-win-the-war`](../tasks/2026-12-22-swiss-win-the-war/PLAN.md)
(the row of watches, and its numbers' sources).

`slides.md` is the working example: the "Before clocks" slide uses every pattern
here. It is hidden (`hide: true`), because it is not in the talk; it stays as
this example, as a 2D SVG animation, and to compare palettes. To see it, remove
`hide` for a moment.

## The theme and the palette

The deck uses the house theme (`theme: house`) and a palette, an addon named in
the headmatter (now Ledger: `palette-ledger`; any house palette works there:
[theme.md](../../docs/theme.md), "Palettes"). The palette sets the `--palette-*`
variables, and the theme the slide background, the text colour and the fonts, on
every slide. A slide needs no class to get them. So a slide's own `<style>`
holds only its layout. The "Before clocks" slide in `slides.md` is the example:
`layout: full`, `class: tk-timekeepers`, and a `<style>` block that lays out
that class.

Five rules for a slide:

- **A slide names what it shows at each click, never how to get there.** Put it
  in the frontmatter (`watch…`, `board…`) or in `v-click`s. Going back then
  needs no code: the layers move from what is on the screen
  ([`navigation.md`](../../docs/navigation.md)). Do not write a script that asks
  which way the viewer went, and do not put a copy of a shared picture on each
  slide. `uv run ../tools/validate.py` performs a fast forward smoke walk. Use
  exhaustive navigation only to investigate an actual or suspected problem.
- **Every slide's title and subtitle are centred**, by `style.css` (a Slidev
  project file). The cover and section titles sit left of the art: their slides
  set `side: left`, which the house theme's `cover` and `section` layouts read
  for their alignment and width.
- **Use a markdown `#` heading for the title.** The theme styles `h1` as the
  slide title. Inside a flex layout, set `margin: 0` on it. A paragraph right
  after the title is its subtitle: the theme styles `h1 + p`, as Slidev's
  default theme does. The cover's subtitle is the speaker's name.
- **Never set a colour or a font on the slide.** Use `var(--palette-accent)` and
  the other variables for colour. In a component, use `@apply font-serif` or
  `@apply font-mono` for type. If a slide needs a colour that the palette does
  not have, see [theme.md](../../docs/theme.md#adding-a-colour). To change a
  role for one slide, give the slide a `class:` and set the role in a
  `.slidev-layout.<class>` rule (see
  [theme.md](../../docs/theme.md#one-slide-can-change-a-role)).
  `tools/palette.py` fails if a talk declares a `--palette-*` variable in a
  different rule, or if that slide's palette fails a gate.
- **To see a slide in another palette, give it a palette class**
  (`class: palette-campfire`;
  [theme.md](../../docs/theme.md#palette-classes-a-slide-in-another-palette)).
  The watch and the diving board follow it. To compare palettes, import the
  slide once for each palette.
- **For content slides, use `layout: full` plus a class.** It keeps each slide's
  layout next to its content, which has been worth more than the duplication
  costs — the slide you are reading is the slide you are editing.

**The fonts are self-hosted.** The theme imports them from the `@fontsource/*`
packages in `themes/house/styles/fonts.css`, and `pnpm build` copies the font
files into `dist/`. The deck makes no outside requests, so it needs no network
at the venue. `fonts.css` imports only the weights and styles the talks use.
**If you use a new weight or style, add its import to the theme in the same
change:** a missing one gives no error (the `slidev-practices` skill, "Fonts").

## Section slides

Use `layout: section`, an `eyebrow` frontmatter label, and a Markdown title. The
theme sets the type and placement in `themes/house/styles/house.css` at the repo
root. For a section with the cover's picture, use `art: all` and
`artView: cover`. Mechanical Marvels uses this state, so the watch stays in
place when the cover text changes. Meant Life or Death uses it too: the Whole
Watch slide's tour ends there. So does Look Good on Your Wrist (Part 3): the
After Radium slide before it shows no watch, so the watch fades in at the
cover's view. Each section slide starts a page of the article
([article.md](article.md), "The pages").

**A section inside a part has a heading slide of its own:**
`layout: subsection`, and a Markdown title. It shows the title, centred, under
the part's label, which the layout takes from the section slide. Do not use
`layout: section` for it: that starts a new part, in the article and in the
handout. It shows no live watch: that is the sign of a new part. Part 3 has the
examples, such as the Time Is Money slide.

## The history line

A slide can give a line of history in its frontmatter: when its subject became
practical. The speaker does not say it; it is there for the audience to read,
and to retell.

```yaml
history: "Minute hand: c. 1656"
```

- **Give the year it became practical, not the first known example.** A second
  hand on a clock that drifts by minutes a day is a show piece, not a second
  hand. So the minute hand's year is 1656: Huygens's pendulum clock kept time to
  the minute.
- **Write a year, not a century:** "c. 1430", not "15th century". Put "c."
  before every year, also an exact one: a bare "1675" could be a part number, a
  measurement or a time of day. Give no names: a name on some lines and not
  others reads as if the others had no maker. Where the slide is about how a
  part works rather than what it is, start with the part: "Minute hand: c. 1656"
  on the Gear Train slide, and "Hour hand: c. 1350" on the Hour Hand slide,
  which is about its gears.
- **Quote the value.** YAML reads a bare `1675` as a number, and a value with
  `: ` as a map. `historyOf` (`addons/article/frontmatter.ts`) throws on a value
  that is not text, and `watch/article.test.ts` checks every slide, and that
  each year has its "c.".
- **On the slide**, `slide-top.vue` shows it in the lower left corner, in ink at
  the subtitle's 22 px ([legibility.md](../../docs/legibility.md)), with the
  paper's outline, as the time scale's number in the lower right. The speaker
  does not say it, so it must be easy to see: muted at 17 px was too easy to
  miss. The outline keeps it legible where the watch or the diving board runs
  under it.
- **In the article**, it is under the slide's heading, as a dateline, and a
  figure does not show it (`style.css`).

## `TimekeeperCard.vue`

One card: a drawing, a date, a name, one big number, its unit, and the catch.
The props are typed at the top of the component, and the slide's `cards` array
is the example. Each prop has one job:

| prop      | job                                                                                                                                                                                      |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`    | the card's title                                                                                                                                                                         |
| `date`    | when, under the art                                                                                                                                                                      |
| `img`     | the SVG's path under `public/`, with no leading slash (`timekeepers/candle.svg`): the card adds the deck's base. Inlined so the palette paints it, at the `width` and `height` it states |
| `stat`    | **the one number**, in the accent                                                                                                                                                        |
| `unit`    | what the number means                                                                                                                                                                    |
| `problem` | the catch, in `--palette-second`                                                                                                                                                         |
| `unknown` | draws `stat` in muted instead of accent — for "we could not find data"                                                                                                                   |

The sizes are in the component's CSS, and the reasons for them are in
[legibility.md](../../docs/legibility.md#text-sizes).

It is purely presentational: the **slide** decides when a card appears and when
it dims (see [Clicks](#clicks)). The card only knows how to look.

**`unknown` is worth using honestly.** Two of the four cards say `?` because no
reliable accuracy figure was found for a candle clock or an hourglass. Drawing
that in muted rather than accent says "we looked and there isn't one" instead of
implying a measurement.

## Clicks

The cards appear one click at a time, and the takeaway line comes last. The
cards are an array in the slide's `<script setup>`, rendered with `v-for`. Each
card's `v-click` number comes from its position in the array, and the takeaway's
from the array's length. To add a card, add it to the array. Add a `[click]`
line to the speaker notes too.

**Dimming is CSS in the slide, not a prop.** While a card is being discussed,
the cards before it dim. When the takeaway appears, they come back. One rule in
the slide's `<style>` uses `v-click`'s classes (the `slidev-practices` skill,
"Clicks, slides and going back"): it dims each `slidev-vclick-prior` card while
`.tk-grid` has a `slidev-vclick-current` card. The takeaway is outside
`.tk-grid`, so on its click no card in the grid is current and nothing is
dimmed.

**Do not bind `:class` on the card's root element:** it removes the `v-click`
classes, and the dim rule stops working (the `slidev-practices` skill).

## Text fades

**In this talk, text fades out and fades in. It does not cut.** New text fades
in only after the old text has faded out, so two texts are never on the screen
at the same place. Make an exception only for a good reason, and write the
reason next to it.

- **Between slides:** `transition: text-fade`, the default of every slide (in
  the headmatter of `slides.md`). The old slide's text fades out in
  `--text-fade`. The new slide's text waits for that, and for the camera
  (`--watch-text-delay`), and then fades in. Both are in `style.css`.
- **Text that names a part that fades in at the same click** waits for it: give
  the `v-click` element the class `after-watch-fade` (`style.css`). It fades in
  after the watch's fade (`--watch-fade`), so its leader never points at a part
  that is not there yet. Going back, it fades out at once.
- **Text that reads what the watch shows at its click** waits for all of it:
  give the `v-click` element the class `after-watch` (`style.css`). It fades in
  when the watch's change ends, with its flash (`--watch-end-delay`), so the
  text comes after all the motion on the left (the Gear Train slide). Going
  back, it fades out at once.
- **A slide's text at click 0 that reads what the watch shows** has no `v-click`
  to wait with. Give the slide the class `after-watch`: as the slide comes in,
  its text waits for the change and its flash, not only for the camera (the
  Whole Watch slide's first caption).
- **Text that points at the balance at rest, at the click that settles it**,
  waits for the rest: give the `v-click` element the class `after-balance-rest`
  (`style.css`). It fades in when the balance is at rest (`--watch-rest-delay`),
  so its leader never points at a part that has not stopped there yet. If the
  callout hides its leader at a later click (`showLeader`), the leader comes
  back only at rest too. Going back, it fades out at once.
- **Text in the watch's layer** (the board's sentence) is not on a slide, so a
  slide transition does not fade it. It fades in `--text-fade`, and it fades in
  only after `--text-fade` ([watch.md](watch.md#the-diving-board)).
- **Not an oversight: the Escapement slide's "tick" and "tock" cut in**, because
  they are a sound. They fade out ([watch.md](watch.md#tick-and-tock)).
- **Not an oversight:** the Mechanical Marvels section's move to the Hairspring
  slide has its own transition, `watch-zoom`, because its title fades while the
  watch flashes ([watch.md](watch.md)).

For other ways that text can appear, move and stay on a screen, see
[text-display-deep-research-report.md](../../docs/text-display-deep-research-report.md).
It is background, not rules.

## Text dims

**Text that is no longer the focus dims: its colours mix halfway to the paper.**
The newest text is the one to read. The text before it stays, so the audience
can look back. The mechanism is in `style.css` ("TEXT DIMS"):

- **Give the element that dims the class `text-dims`.** Its ink is a mix with
  the paper by `--text-dim`, and `--text-dim` fades in `--text-fade`, with the
  element's opacity.
- **To dim it, set `--text-dim: var(--text-dimmed)`** in the slide's dim rule.
  `--text-dimmed` (`style.css`) is the one value for every slide.
- **A colour of its own inside the element** (an accent, a callout's word or
  leader) is a `color-mix()` with `--text-dim` too, so that it dims with its
  text. `WatchCallout.vue` does this for its colours.
- **Not an opacity.** An opacity fades the text's paper outline too, and the
  picture under the text shows through. A mix keeps the outline solid, as the
  watch's own dim does ([watch.md](watch.md#dimmed-pieces)). Over the paper, the
  two look the same.
- **`--text-dim` is registered (`@property`), so it can fade.** It is inherited:
  set it and fade it on one element only.

Not for the "Before clocks" cards: a card is a panel with art, not text over a
picture, so it dims with an opacity ([Clicks](#clicks)). Not for the How Good a
Watch slide either: its lines are one sum, read together
([A slide of words](#a-slide-of-words)).

## A full turn's time

**From the Escapement slide's last click to the Hour Hand slide, how long a hand
takes to make a full turn is the slide's one accent**
([theme.md](../../docs/theme.md#the-roles), "One accent per slide"): "once a
minute", "once an hour", "twice a day". Each slide colours the one that it
builds.

- **Give the words the class `turn-time`** (`style.css`). Its colour is a mix
  with `--text-dim`, so it dims with its text ([Text dims](#text-dims)).
- **Only the time is in the accent**, not the rest of its sentence: "Turns _once
  a minute_."

## The live watch and the diving board

A slide that shows the watch names its pieces in the frontmatter, and needs no
code: the view fits them, and the watch moves from the last slide's picture by
one rule ([watch.md](watch.md#how-a-slide-shows-the-watch)). The Hairspring
slide uses the diving board to explain the spring, and the Balance Wheel slide
fades its rest shape out as the balance wheel fades in. The Balance Wheel title
and any subtitle use the Gear Train outline style to stay legible over the
watch. On the Balance Wheel slide, each click adds text, and no text leaves: at
the last click, all of the slide's text is on the slide. Click 1 adds "and
steadily" after "slowly", in a space that is kept for it, so no word moves.
Click 2 adds the accuracy of a fine-tuned watch (99.99%) below the explanation.
Click 3 adds what that is in seconds a day, so the audience takes in the
percentage first. When a paragraph shows, the paragraphs before it dim
([Text dims](#text-dims)), as the Escapement slide's earlier callouts do. All
the text is in the sentence's type, single-spaced; only the stat is larger, in
the accent. The Escapement slide zooms out, and then the rest of the escapement
fades in. Its callouts point to parts of the watch, one at each click. At its
first click the wheel's callout appears and the escape wheel spins alone, and at
the second the pallet fork comes back alone and stops it. At each of the next
three clicks the fork rocks once, and a tooth escapes; at the sixth the balance
comes back at rest ([watch.md](watch.md#the-fork-rocked-by-hand)). At its eighth
click the callouts fade out, a hand on the escape wheel fades in, a dashed ghost
leaves the hand at half its speed, and a key names the ghost, where a second
hand would be ([watch.md](watch.md#the-hand-on-the-escape-wheel)). The Gears
slide follows it: the Escapement slide's picture fades out, the camera jumps,
and the fourth wheel and the escape wheel's pinion fade in
(`artMoveWith: none`), turning freely (`watchSpin`). At click 1, four teeth on
each gear flash, and then stay in the flash's colours (the span). Clicks 2 to 4
add the text one line at a time: a callout to the small gear, a callout to the
big gear, and the rule ([watch.md](watch.md#the-gears-slide)). At click 5, the
rest of the Escapement slide's mechanism fades in around them, the span and the
callouts go, the rule stays, and the gears tick with it (`artClicks`). The drive
arrow moves from the escape wheel to the fourth wheel: the push still comes from
something the audience cannot see. At click 6, the seconds hand fades in, and
then its text, under the rule. Each click that adds text dims the text before it
([Text dims](#text-dims)). The Gear Train slide follows it: the camera zooms out
from the same picture, to frame the train from the escape wheel to the centre
wheel. Click 1 zooms out to the case and shows one wheel that is 60 times
slower, larger than the art: the wheel fades in, then the case, and then the
wheel and its pinion flash. Clicks 2 and 3 add the third wheel and then the
centre wheel, each with the pinion that it drives: each fades in, and then
flashes. The drive arrow leaves the fourth wheel after click 1's zoom, and comes
back on each new wheel. Click 4 adds the minute hand, the dial and the case.
Click 5 fades out the right-side text and dims the watch. Only the centre wheel,
its arbor, pivot and drive arrow stay undimmed. "Wheel driven by hidden
mechanism" then fades in, with a leader to the centre wheel. The Mainspring
slide follows it: the Gear Train text and dimmed watch parts fade out. The
centre wheel, arbor, pivot and muted arrow remain for one second. Then the
mechanism fades out. The arrow remains alone for one second, then fades out
(`artLinger`). The camera then jumps, and the bare mainspring and its arbor fade
in, with "Not back-and-forth / One slow unwind": the title names it, and the
text says that it is not the hairspring. At click 1 a stud holds its outer end,
the dashed rest shape fades in, and it flashes; a key winds it, and "Winding
causes tension" fades in. At click 2 the stud flashes and is gone, and the
spring uncoils to its rest shape. At click 3 the camera zooms out to the whole
movement, as tall as the slide, behind the title; the barrel and the rest of the
watch fade in, still, and the key winds the spring, which starts the watch;
"Unwinding drives barrel" fades in. At click 4, a time-lapse, "6 hours in 6
seconds", lets the spring down, and the watch stops. Each click that adds text
dims the text before it ([Text dims](#text-dims)). Going back cuts to the
earlier click's state: no key unwinds the spring. The Whole Watch slide comes
after the Hour Hand slide. Its only text is the time scale in the lower right
corner and a caption at the bottom, so the watch fills the slide, and the rule
that the focus is on the left does not apply. Each click moves, zooms, tilts and
turns the camera at the same time to the next touch of the train, at that
touch's time-lapse speed. The next slide, the Meant Life or Death section, goes
back to the cover's picture. They are described in [watch.md](watch.md).

## Punchlines

**A slide that tells a story can end on its punchline, a click of its own**:
`<BigWords v-click="5">Not knowing longitude<br><em>costs 70–80 lives</em></BigWords>`.
It is a screen of the accent over the whole slide, with a few words in a
screen's big type (Fraunces 600, 76 px), in the paper's colour, and its key
words (`<em>`) larger and in italics. No other slide has this screen, so the
room learns that it means "remember this": keep it to about one for each story.
A punchline is a sentence; a heading slide ([Section slides](#section-slides))
is a topic. Italics alone are not enough: a back row sees size better than
slant. The article says the punchline in its article text: the screen is not
`in-figure`, so a figure shows the picture and its labels
([article.md](article.md)). The room reads each of its lines at a glance, so
break them where no line alone says something false. Part 2's three maps, the
Did Harrison Win the Prize? slide and the Swiss Won the War slide are the
examples. The longitude story is long, so it has two: what not knowing longitude
cost, near its start, and that a watch solved it, at its end.

**A photo can take a punchline's place.** On the A Minute Is Life or Death, 1853
slide (the railroad crash), the daguerreotype of the wreck covers the map at
click 3, under the title and the slide's words. The words stay: each click adds
a paragraph in the right 40%, in the paper's outline, and the ones before it
dim. The toll comes last, and the slide ends on it. Its number is the accent, in
a punchline's type (Fraunces 600, 76 px), not the 48 px of a number to take home
([slide-layout.md](../../docs/slide-layout.md)): the toll beside the wreck is
the punchline. It stays in the column, under the cause ("Conductor's watch 2 min
slow"), so the two read down as cause and cost, and it covers no more of the
photo. Not an oversight: the toll larger, on the left, over the photo, would
hide the wreck that it stands beside.

## A dark slide

**The Reading a Watch in the Dark, World War I slide is the talk's one dark
slide**, at its turn to the Radium Girls ([theme.md](../../docs/theme.md), "Dark
palettes"). Its class is a dark palette's, and the watch follows it
([watch.md](watch.md#the-reading-a-watch-in-the-dark-world-war-i-slide)). It has
no punchline screen: a screen would hide the glow that it is about.

## A slide of words

**A slide can be words alone, when a picture would show only what the audience
knows.** The Longitude Prize slide has two cards (`BigWords`, `class="card"`),
one a click, in a punchline's big type: its rows compare across, and nothing on
it is in the accent. The dollar value is as large as the pounds: £20,000 means
little to a modern audience. Both cards stay, so a listener who looks away can
catch up. Not an oversight: a map of how far the prizes reach from the venue
drew what the speaker can say in a sentence
([the visual language task](../tasks/2026-10-30-part-2-visual-language/README.md)).

**A chain of small steps can lead to a big number, on one slide.** On the How
Good a Watch slide, one centred column reads down as a sum: the clock's limit,
the voyage, and the number that they give, ±3, in a punchline's type and the
slide's one accent. Nothing dims: the number's size and accent show what is new,
and the lines above it say what it measures. Nothing leaves, and its title names
the prize, so a listener who looks up at any click can see what the number
measures. Not an oversight: Lessig screens, one `BigWords` at each click, left a
listener who looked away with "6 or 3 seconds a day" and nothing to say what it
was
([the visual language task](../tasks/2026-10-30-part-2-visual-language/PLAN.md),
section 21).

**A timeline can be a slide's picture.** On the Thirty Years, Four Tries slide,
each clock is a `ClockBar`: a photo, and a bar on one scale of years that the
slide sets. The bars are HTML, not SVG, because only their lengths are data. The
clocks are an array in the slide's `<script setup>`, and a clock's row is its
place in it. The newest clocks' bars have the slide's one accent, and a clock
gets a grey bar and dimmed words at the click where the next clocks show large:
the accent follows the audience's focus. Clocks that dock at the same click, as
H2 and H3 do, keep the accent together and dim together. The length of H3's bar
makes its point with no colour. Each clock's words give what happened, not how
long it took, and not its name: the photo names it. Not an oversight: the bar
shows the years, so the words do not repeat them.

**A photo shows large, then docks at the start of its bar.** At one click a
clock's photo fades in large, whole and on top of the timeline (`bigFrom`, and
its frame `big`). At the next it moves and shrinks to a square at the start of
its bar (`dockAt`), and then its bar and words fade in. H1 starts large, H2 and
H3 come in together, side by side, and H4 comes last. Going back, the words fade
out first, and then the photo moves ([navigation.md](../../docs/navigation.md),
"Text timing"). The move is CSS transitions on the photo's place and size, so
the settled screen depends only on the click. The photo's credit is on it while
it is large, and fades out as it starts to shrink.

## Two sides of a trend

**A trend with a cheap side and a dear side shows a photo of each, side by side:
the cheap one on the left, the dear one on the right.** At each click one side
changes, or one photo takes the slide, where one watch was the whole trend. The
Women's Fashion slide is the example. A heading slide with the same title comes
before it.

- **The slide gives a step for each click**, in its `<script setup>`: the photo
  across the slide (`full`), or the photo on each side (`left`, `right`). Each
  photo is an object, with its file, its year, its alt text, the words of its
  stand-in (below) and its `aspect`. A step names a photo by its object. A photo
  shows for one run of clicks; a watch that comes back is a photo of its own,
  with its new year, which can share the file (the dainty dress watch, at
  1920s–1970s and at 2026: `{ ...dress, year: "2026" }`). The table is the
  slide's whole story: to change it, change the steps.
  `components/PhotoSides.vue` draws it, and `watch/photo-sides.ts` finds each
  photo's place, with its tests.
- **Each photo bleeds** ([slide-layout.md](../../docs/slide-layout.md)): from
  the slide's top to its bottom, with square corners. A photo alone keeps its
  shape, in the middle, not a cover of the whole slide: a cover of the square
  Apple Watch photo cut off its band. A photo on a side fills its half of the
  slide, from its edge to the middle line, where it meets the other side's
  photo.
- **The frame crops the picture.** By default, the picture is the smallest size
  that fills its frame, and its middle is at the frame's middle. A photo can
  change both:
  - `zoom`: how much larger, so that a small watch in its photo is large;
  - `focus`: the point that matters, in px over the file's size (the dainty
    dress watch's face), at the frame's middle, as far as the picture reaches:
    the frame stays filled;
  - `covers`: alone, the photo covers the slide, cropped at the top and bottom,
    and on a side it keeps that size, so its sides are cropped more (the dainty
    dress watch, whose photo has a lot of background).
  - `cutout`: the photo's background is removed (transparent), and its file is
    trimmed to the watch. The paper is then its background, which bleeds by
    itself, so the picture is drawn whole, at the `height` that looks best, as a
    share of the slide's height, in its frame's middle (the J12, 0.8: about 55
    px of paper above and below). Watches side by side have the same height
    (0.8: the Panthère, the Razr, the J12, the Apple Watch and the Tank), so the
    eye compares them; the Michael Kors is a little larger, 0.85, as an
    oversized watch. Trim the file where it is 10% opaque: a faint shadow can
    make a narrow watch's file as wide as the photo. A cutout can also be a
    picture composed to the size of its half (height 1), when what it shows runs
    off the slide: the Fossil watch's strap, under its tin. Save it as WebP with
    alpha: the J12's PNG was 7 MB, its WebP 217 KB.

  The frame takes its width from `aspect` before the picture loads, so the
  component throws if a picture's shape differs: change `aspect` with the file.
  Each frame with a photo has `data-waitfor`, so a printed page waits for its
  photo.

- **One year, at the bottom middle,** on the photos, in the paper's outline: the
  year of the photo that arrived last. Photos that arrive at the same click must
  have the same year.
- **The order of a change:** a photo that leaves fades out, with the old year;
  then a photo that changes its place moves and shrinks; then a photo that
  arrives fades in, with its year. The move is CSS transitions on the photo's
  place and size, as on the Thirty Years slide, so the settled screen depends
  only on the click.
- **The photos are private** (`watches/media/` in `stem-private`, beside the
  checkout: `../../docs/talks.md`, "Private files"), because most have no
  licence that lets the repo hold them. A file's name is its role in the talk
  (`2012-michael-kors-bradshaw.jpg`), so a slide does not change when a photo
  changes; the folder's `README.md` gives each source. **With no such folder**,
  as on the publish run and in the embed build, each frame shows the photo's
  name, on a panel, with no error. If the folder is there but a file is missing,
  the slide throws. Before you give the talk, check that the slide shows photos,
  not names. The handout shows the photos, and fails with no such folder
  (`handout.md`). The dev server watches the folder (`vite.config.ts`), so a new
  photo needs no restart. If the slide came before its photo, reload the
  browser.
- **It is not in the article** (`articleHidden`) until its article text gives
  each figure its alt text (a `[figure: …]` marker).

## A price that falls

**A price that falls by a factor of 200 shows on a linear scale whose top
follows it** (`components/PriceChart.vue`, its logic in `watch/price-chart.ts`
with its tests; the Someday All Watches Will Be Made This Way slide is the
example). The slide gives its lines in its `<script setup>`: each a name, a
role's colour (`accent`, `ink`, `muted`, `second`) and its points (a year and a
price). Each line is drawn up to the chart's year. Between two points, the price
falls by the same share each year. The slide also gives the plot's place, the
years at its edges, and the chart's year at each click.

- **The scale starts at `highest`, and follows one line** (`follows`, the quartz
  line), not the lowest: a cheap watch's line near the bottom would stop it at
  once. Once that line's price falls to half of `highest`, the top is twice that
  price: the price stays at half the height, the earlier line rises off the top,
  and the ticks (1, 2 and 5 times a power of ten) rise, fading in clear of the
  bottom and out at the top. The top stops at `lowest`, so the fall below the
  other lines shows on a fixed scale. The audience sees the scale change, so it
  needs no log scale.
- **Each line's name and price ride beside its head,** in its colour, from click
  0, so that the room knows what each colour and price is before the lines move.
  A label is to the right of its head, so no line runs under it: the plot ends
  short of the slide's right edge to leave room for the widest label (a name can
  break onto two lines, `"Mass-market\nSwiss"`). The label of the line with the
  highest price is over its head; the others are under theirs, but no lower than
  the plot's bottom (`labelTop`). So two lines' labels point away from each
  other and never overlap, and where the lines cross they swap sides: the swap
  shows the moment quartz becomes the cheaper, and at the end each price is
  beside its own end point. A label under a head near the bottom waits there
  until its head climbs past it (the Swiss label, as the scale zooms). Not an
  oversight: a label that flipped while the lines were apart, or slid to its
  head's left, jumped for no reason or crossed a line (task, section 18).
- **A click to the next click is a story animation**
  ([navigation.md](../../docs/navigation.md)): the year moves there in
  `secondsAYear` for each year, eased. A click during a move, a jump, a printed
  page and a preview show the click's year at once. Not an oversight: **a step
  back cuts** to the earlier click's year, and does not play the story backward,
  in which prices would rise (the user's choice,
  [`tasks/2026-12-18-wristwatch-pictures`](../tasks/2026-12-18-wristwatch-pictures/PLAN.md),
  section 18; the Mainspring slide does the same).
- **Bars over the same years** (`clickBars`, a bar set or `null` at each click):
  at a click with a bar set, the price lines dim and stay behind as background,
  with no words; their scale and labels fade out, and the bars, with their own
  scale (`top`, `ticks`) and a count on each bar, fade in when the old words are
  gone ("Text fades"). The next bar set swaps the same way.
- **What the scale counts sits over the top of the vertical axis**, flat, a word
  to a line, right-aligned with the axis (the scale's `label`, and each bar
  set's): so it stays to the left of a line's label at the plot's left edge. It
  fades with its scale.
- The chart's lines and bars are SVG; its words are HTML, in the paper's
  outline.

## A share as a row of watches

**A share shows as a row of a few watches, each with its maker's flag**
(`components/WatchRow.vue`, its logic in `watch/watch-row.ts` with its tests;
the Swiss Won the War slide is the example). The slide gives the makers, from
the left, the number of watches in the row, and a step for each click: what the
row counts, and each maker's share of it in percent. The room counts the
watches, so the slide needs no percentage and no axis.

- **Each step names its whole, over the row** ("After WWII: good watches sold in
  America"). Without it, nobody knows what the share is a share of.
- **A share that ends inside a watch cuts it.** 40% of six watches is 2.4, so
  40% of the third watch has one flag, and the rest has the other. Not an
  oversight: with whole watches, 40% showed as 33%. The cut is by the drawing's
  area, to a tenth of a watch, so a share that is almost a whole watch leaves no
  thin slice.
- **The makers keep their order,** so at a click only the borders between them
  move along the row, both ways. Choose the order that cuts the fewest watches:
  on the example, the others stand between the American and the Swiss watches,
  so the Swiss have four whole ones.
- **The watches are drawings of no real model.** Not an oversight: each stands
  for millions of watches of many brands. Photos of two real watches would say
  that one brand beat the other.
- **The flag is the dial, in its own colours in every palette,** as a logo keeps
  its own, so the room needs no key. The strap and the case are solid, in the
  flag's main colour, so that the watches can be counted from the back row.
- **A watch with a flag has no hands:** on a flag they look like a check mark.
  Several countries together have a plain dial with hands, in muted.

## A wall of logos

**`components/LogoWall.vue` shows logos in rows that wrap, each of the same
area**, so that a long wordmark (Daniel Wellington) and a square badge (San
Martin) look as big as each other. A cap on the height (`size.maxHeight`) keeps
a square badge from being tall. The Small Brands and the Internet slide is the
example. Not an oversight: in a grid of equal cells, each logo fitted to its
cell, a long wordmark would be a thin line, 10 px tall (task, section 19).

- The slide gives each logo its file, its brand's name and its `aspect` (its
  width over its height), and the wall's `size` (`area` and `maxHeight`, CSS
  px). The sizes are computed in `watch/logo-wall.ts`. The component checks each
  file's shape when it loads, with the check of "Two sides of a trend".
- The logos are private files ([Borrowed assets](#borrowed-assets)): with none,
  each shows the brand's name at its size.
- An SVG logo needs a `width` and a `height`, not only a `viewBox`: without
  them, a browser gives the picture a size of its own, and the check fails.
- One credit in the slide's corner says that the logos are trademarks of their
  owners (`<CornerCredit>`, "A photo's credit").
- Each logo keeps its own colours. A logo that the brand's site shows in white
  is shown in black, the brand's own black version where there is one (the
  private folder's `README.md` says which).

## Words that run on their own

**On the Questions slide, lines from songs change with no click.**
`SongLines.vue` shows two lines at a time, for as long as they take in the song,
with the house's fade within that time, and starts from the first screen each
time the slide starts. This is the one thing on a slide that does not wait for a
click, so it is on the last slide, where nothing follows it. A printed page
shows the first screen. The handout shows no words there, neither lines nor
titles: its pages do not move (`handout.md`). The slide does not name the songs.
Not an oversight: they are an Easter egg, for the room to recognize. The article
lists them, and the speaker notes name them.

**Choose a song the room will recognize, whose lines are about knowing or
telling the time, or about a clock or a watch.** Lines about time in general do
not qualify: a song about wishing for more time, or about what time is like, is
not about a clock. A song that qualifies can also show lines about the Earth
turning or the Sun moving, which tie to the Longitude From Time slide. Alone,
such lines do not qualify a song.

**Song lines must not be in this repo, the article or a published build.** The
one exception is the handout on the web, because only the people who have its
address can open it (`handout.md`, "The handout on the web"). The lines are in
`watches/songs.json` of the private repo `stem-private`, beside the checkout
(`docs/talks.md`, "Private files"). That repo's `README.md` gives the format. A
local build or export holds the lines, so do not publish it or copy it into a
task. The handout's build for the PDF leaves them out (`VITE_HANDOUT_BUILD=1`,
`handout.md`), as the embed build does.

**With no such file, as on the publish run, the slide shows song titles,** one
at a time (`songTitles` and `secondsATitle` in its frontmatter), with no writers
and no error. Not an oversight: lines from the one song out of copyright, "My
Grandfather's Clock", would make a melancholy song the focus, when it should be
one of many. Before you give the talk, check that the slide shows lines, not
titles.

## A quotation in handwriting

**When a person's words are the picture, they can be in a script.** On the Isaac
Newton slide, each click adds a line of his words, in Italianno, a font of this
talk only (`style.css`, SIL Open Font License). Beside each reason, a note of a
few words in the house's text says what it does to a watch ("jolts the
balance"). The words are in a column of their own, right-aligned, so that each
ends next to its note, and the earlier rows dim. The slide leaves out his line
on gravity, which matters for a pendulum, not a balance, and an ellipsis marks
the cut. The article's quote makes the same cut. A script has a low x-height and
thin hairlines, so check both at the size that fits
([legibility.md](../../docs/legibility.md)). The script's class (`script-1714`
in `style.css`) adds `-webkit-text-stroke` to bring its hairlines over the
stroke floor. Put the class on an element inside the slide's `side-text`, which
holds the lines: on the `side-text` itself, the house's rule for it wins. In the
article, the words are a pull quote in the same class ([article.md](article.md),
"A pull quote"), not a figure. Say in the article text that the script is a
font, not the person's hand. The choice of font is in
[the visual language task](../tasks/2026-10-30-part-2-visual-language/PLAN.md),
section 20.

## Labels on a map

**A fact with a place is a label at that place**, 24 px semibold, eight words or
fewer, with a time only where the time carries the story ("2 days east"). It
says nothing that the picture shows. The component, and how it chooses ink or
paper, is in [globe.md](globe.md#the-words).

## Where things go on a slide

**The default is the house's: the picture on the left, the text on the right,
with 60/40 as a guideline** ([slide-layout.md](../../docs/slide-layout.md)). In
this talk:

- **The watch's fitted view places the picture for you**
  ([watch.md](watch.md#fitted-views)). To set the picture's gap to the text,
  give its right edge (`artRight`; the Gears slide).
- **The watch's train is laid out left to right** from the hairspring to the
  fourth wheel for this reason
  ([watch.md](watch.md#the-layout-of-the-movement)).
- **The dim is the class `text-dims`** ([Text dims](#text-dims)). The place and
  the type are the house theme's class `side-text`.

## The facts on a slide

**Before you give the user a number, a date or a cause for a slide, read it in
the source that counted or recorded it:** a government's table, a court's
opinion, a company's accounts. A popular summary (Wikipedia, a museum's article,
a newsletter, an AI summary) only shows where to look. If you find nothing
better, say so when you give the fact. Two examples of what a summary gets
wrong:

- **A number:** a newsletter and a newspaper, each for one year, said that half
  of the good watches sold in America before WWII were American. The Tariff
  Commission, which counted them, has 40%.
- **A cause:** summaries say that the Radium Girls' lawsuit set a precedent. It
  was settled, so it set none.

This rule is for the facts that you give. Do not ask the user for a source for
their own text ([handout.md](handout.md), "The handout text").

### A slide about a style does not name its watch

The style slides (Art Deco, and the six styles that men still wear) are about
the style, not about the watch in the photo. The talk must also not sound like
an advertisement for a watch company. So the words on the slide and the handout
text do not name the watch or its maker, and this is not an oversight: do not
suggest a name in a review. The photo's credit, the source notes and the alt
text do name it. The credit describes the picture for the viewer who wants to
know more. It is not part of the story, or of what the viewer takes home.

The Racing Chronograph slide's handout text names the Omega Speedmaster, because
it tells what happened to that one watch: the Moon landing and Apollo 13.

### Settled facts

The user knows what the sources say on each point below, and decided to keep the
slide's text as it is. Do not report these points in a review, and do not change
the text for them.

- **Racing Chronograph:** a text can say that Armstrong wore his watch "on the
  moon". This means at any time between the Eagle's landing and its takeoff,
  inside the lunar module or outside it. He left the watch in the module during
  the moonwalk, as the handout text says, and that does not make "on the moon"
  wrong.
- **Art Deco:** more wristwatches than pocket watches were made by 1934. The
  source has them equal by 1934, and wristwatches far ahead by the end of the
  1930s.
- **The Swiss Won the War:** the text gives no year for the shares after the war
  (five of every six good watches in the U.S., and two of every three
  worldwide). Both are for 1946, and the source notes say so.
- **Dive Watch:** it is "the most popular style of men's watch". The source is a
  list of the most-Googled watches of 2023, with the Rolex Submariner first.
- **"Takes a Licking and Keeps On Ticking":** jewelers doubled the price, and
  Timex offered a 50% markup. These are Doyle's numbers (source 1), so "doubled
  the price" has only that source's mark. Lewis and Dorgan (source 2) have 50%
  and 30%.
- **Travel Watch:** "The modern travel watch was invented in 1953" is about the
  watch in the photo, the Glycine Airman. The text does not name it (the rule
  above).

## Speaker notes

The last HTML comment on a slide becomes the presenter note. The convention in
this deck:

```md
<!--
The spoken line for the opening.

[click] What to say when the first card lands.

[click] ...

IF ASKED: the tangent you do not say unless someone asks. Rome's first public
sundial was war loot from Sicily; Pliny says Romans followed its wrong hours for
99 years.
-->
```

- **`[click]` markers line up with the reveal**, so the notes and the slide
  advance together.
- **`IF ASKED:` at the end** holds the material that is too good to delete and
  too long to say. The talk has no room for it, and the questions afterwards do.
- **The article text for readers is a comment of its own**, `<!-- article -->`,
  before the notes: the notes stay the last comment, so the presenter view shows
  only them. The article (`/article`) shows the article text with live figures
  ([article.md](article.md)). The notes can then shrink to cues.
- **The notes are as short as they can be.** They hold only what the speaker
  could forget. The speaker stops talking to read them, from a laptop in a bar,
  with no teleprompter, so each word interrupts the talk. A `[click]` can have
  no text, where the speaker will remember what to say. Do not ask for a cue at
  each click. All that the speaker says, also what they will remember, is in the
  handout text ([handout.md](handout.md)).

## Slide sizes and what fits

The canvas is 980 × 552 CSS px. Type sizes are in
[legibility.md](../../docs/legibility.md#text-sizes); the short version is that
**17 px is the floor for anything anyone has to read** and four cards in a 2 × 2
grid is what fits with a title and a takeaway line.

If a slide is overflowing, the answer is a second slide: the deck is a talk, not
a document.

## Borrowed assets

**Anything not drawn for this deck needs a credit on a slide**: who made it, and
its licence where there is one. Nobody clicks a projected screen, so the links
are in the article text and the handout text. The README beside the file gives
its source and its licence, and says what was changed. A talk is a public
performance, and the licences we borrow under ask for credit on every copy
performed, not just every copy distributed.

### A photo's credit

**A photo's credit is on the photo,** small and quiet, over a bottom corner:
`<CornerCredit>` (`components/CornerCredit.vue`), right after the picture. It is
for the viewer who looks for it, and it gives something back to the people who
share their work. So it does not have to reach the back row, and that is not an
oversight ([legibility.md](../../docs/legibility.md), "Text sizes"). It is over
the photo, not under it, because a photo bleeds to the slide's bottom edge.

- **Its words** are first the name of the watch or the person in the photo, then
  who made the photo or has it, the year and the licence. They are as short as
  they can be: "Royal Oak, c. 1972. Sotheby's", "Thomas R. Lewis, 1870s". CC BY
  also asks for the photo's title, if it has one. The name of a shop or a museum
  says where the photo is from; it does not advertise.
- **It names the company, the museum or the person, never a web address:**
  "Smithsonian", not "airandspace.si.edu". An address is hard to read on a
  slide. The link is in the handout's caption.
- **A photo with no known source** has only the name of what it shows ("Paul
  Newman, c. 1958", "Timex 100").
- **"Photo:" is before the photographer's name when the photo shows a person.**
  Without it, the name can be taken for that person's: "Buzz Aldrin. Photo: Neil
  Armstrong, NASA, 1969".
- **It has more than one line (`<br>`)** where one line would cover the watch,
  or words in the photo.
- **Its corner (`at`)** is the photo's right one, if nothing is there. The left
  one is for a photo with something in the right: the studio's code on Cary
  Grant's, a white cuff on Paul Newman's, the drawing of the helmet. `photo` is
  the right edge of a photo that is as wide as the slide's `--photo-width`.
- **`on="light"`** is for a light photo, or the paper beside a cutout.
- **A photo that does not bleed** has a positioned element around it, and its
  credit in that element, so the credit is in the photo's corner (Grace
  Fryer's).
- **A photo that a click brings** gives its `v-click` to its credit.
- **A photo that shrinks** has its credit only while it is large (Harrison's
  clocks).
- **A private photo's credit has `is-private`**: with no private photos, it does
  not show.
- **The Women's Fashion slide** has each photo's `credit` in its data
  (`components/PhotoSides.vue`). It is at the slide's outer corner, because the
  year is in the middle.
- **In the handout, a photo has its credit once.** On a slide whose handout text
  has captions, the photos show no credit: the caption gives it, with a link. On
  a slide with no caption, they show it. So give each photo on a slide a
  caption, or none ([handout.md](handout.md#a-photos-caption)). A figure of the
  article shows none, because the credit is under the figure.

The Smithsonian's terms for the photo of Armstrong's watch ask for its source,
and for the museum's permission for a commercial use.

### The Questions slide's credits

The Questions slide, the deck's last slide, has the two credits that no photo
can hold. They are in its bottom corners, under the song lines. They are larger
and darker than a photo's credit: 17 px, the floor for words that the back row
reads ([legibility.md](../../docs/legibility.md), "Text sizes"), in the slide's
ink.

- **On the left, Slidev,** which makes the deck.
- **On the right, the address of the CC BY 2.0 licence.** Not an oversight: the
  licence asks for its address with each copy that is shown, and five photos are
  under it (Harrison's clocks and the Swatches).

The middle of the slide is free, for example for a QR code.

### Private photos

**A photo that the public repo cannot hold is private**: it goes in
`watches/media/` in `stem-private`, beside the checkout
([talks.md](../../docs/talks.md), "Private files"), and that folder's
`README.md` gives its source. A slide shows one with
`<PrivatePicture file="…" alt="…" />` (`components/PrivatePicture.vue`): `file`
is its name in that folder. When there is no such folder, as on the publish run,
a panel in the picture's place shows its `alt`
(`components/PictureStandIn.vue`). The slide's CSS for the picture places the
panel too. A panel has no shape of its own, so a picture that bleeds at its
file's width needs that width in `--photo-width`. The Women's Fashion slide's
photos are private too ("Two sides of a trend"). Both find the file through
`watch/private-media.ts`, which throws if the folder is there but the file is
not. Before you give the talk, check that each such slide shows its private
photo.

## A clip that loops

**Show a film clip with `<LoopingClip file="…" alt="…" />`**
(`components/LoopingClip.vue`; the Field Watch slide is the example, and the
Dress Watch slide is the example of a private clip). It plays only while its
slide shows, from its start each time, with no sound.

- **The P key pauses it and resumes it**, in the presenter view and in the
  audience's window: a press in one stops both at the same frame. The pause ends
  when the slide leaves. A mouse click still goes to the next slide.
- **`file` names two files in `public/`**, with no extension: the clip, an
  `.mp4`, and its first frame, a `.jpg`. Print and the handout show the frame,
  and so does a browser that does not play the clip.
- **A clip that the public repo cannot hold** goes in `stem-private`, as a photo
  does ("Borrowed assets", above). Add `is-private`: `file` is then the two
  files' name in `watches/media/`. With no such folder, a panel shows the `alt`.
- **Encode the clip with no sound** (`ffmpeg -an`). The player is muted too: a
  browser blocks a clip that starts by itself unless it is muted.
- **Keep the raw video at the talk's top level**, where git and Prettier ignore
  it, and put only the encoded clip in `public/`, as H.264, which Chrome,
  Firefox and Safari all play.
- **Playwright's own Chromium cannot play H.264**: it shows the poster. To check
  the clip, use Chrome (`channel: "chrome"`), Firefox and WebKit.

## Before you ship

In `watches/`, run `pnpm format` after edits. Use
`uv run ../tools/validate.py --quick` for routine feedback. Follow the
[validation policy](../../AGENTS.md#validate-before-you-commit) to decide when
to run full mode. Before a commit, require a successful full run. If the talk
and its relevant inputs are unchanged since that run, reuse it. The
[validation workflow](../../docs/talks.md#check-your-work) explains both modes.

**A deck file must match a `.prettierrc` override** (`slides.md`, `slides-*.md`,
`pages/*.md`). If you add a deck file with another name, add it to the `files`
array in `stem/.prettierrc` in the same change: the Markdown parser breaks a
slide's frontmatter. `stem/AGENTS.md` has the details, and `validate.py` fails
if a file is missing from the override.
