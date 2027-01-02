---
# The house theme for the STEM talks: ../themes/house/. The palette is an
# addon, and colorSchema must match its paper: light or dark
# (../docs/theme.md, "Palettes").
theme: house
colorSchema: light
title: "Springs, Scurvy, and Style: How Mechanical Watches Work, Meant Life or Death, and Look Good"
author: Martin C. Martin
# A post's date line links to the talk's source (docs/article.md)
articleSource: https://github.com/martincmartin/slidev-stem/tree/main/watches
# The article: the talk for readers, a blog post for each part, with its
# article text and live figures; on the dev server at /article/1, /article/2
# and so on (docs/article.md).
# The handout: a PDF for readers, and /handout on the dev server
# (docs/handout.md).
# "@/" is this talk's directory: a relative path would start at its parent.
addons:
  - palette-ledger
  - "@/addons/article"
  - handout
# The favicon is in index.html, under the deck's base. Without this line
# Slidev links its own icon, on a CDN.
favicon: false
# Slidev's default puts a preload of every slide's images in index.html,
# so every article page loaded Part 2's photos (docs/article.md, "What a
# page loads"). The slides mount the next slide early, which loads its photo.
preloadImages: false
# The browser's tab shows the title alone: Slidev's default adds " - Slidev"
titleTemplate: "%s"
# Keep deck metadata in a hidden block, separate from the visible cover.
# transition sets the default for all slides. Mechanical Marvels overrides it.
# text-fade: the old text fades out before the new text fades in (style.css).
transition: text-fade
hide: true
---

---
# The live watch stays in the same view on the cover and section.
layout: cover
side: left
art: all
artView: cover
# the slide's right edge cuts the watch: the article shows it whole
article:
  0:
    view: centred cover
---

# Springs, Scurvy, and Style

How Mechanical Watches Work, Meant Life or Death, and Look Good

Martin C. Martin

<!-- article

_Featured on
[Hackaday](https://hackaday.com/2026/11/24/watch-this-virtual-mechanical-watch-do-its-thing/)
and [Hacker News](https://news.ycombinator.com/item?id=50599458)!_

Mechanical watches have kept time for 500 years. Many of their core parts were
invented even earlier for giant clock towers before being shrunk into portable
timepieces. This page explains how a modern watch works. I think it's
fascinating that today a fine-tuned, purely mechanical $100 device can keep time
with 99.99% accuracy.

This page was partially inspired by Bartosz Ciechanowski's
[Mechanical Watch](https://ciechanow.ski/mechanical-watch/) article. Think of
this as a simpler introduction, and head to his article when you want more
depth.

You can drag any of the 3D figures to turn them and see the parts from the side.
On a phone, drag sideways.

[figure: The whole watch, running: its wheels, its balance wheel and its hands,
inside the case.]

-->

<!-- handout

Mechanical watches have kept time for 500 years. I think it's fascinating that
today a fine-tuned, purely mechanical $100 device can keep time with 99.99%
accuracy.

-->

<!--
- Watches have kept time for 500 years
- $100 • 99.99% accurate
-->

---
layout: section
side: left
eyebrow: PART 1
art: all
artView: cover
transition: watch-zoom
# The article's page for the part: its title (an <h1>, and what a link to it
# shows), the line under it, and what a link's preview shows under the
# title (docs/article.md, "The pages")
articleTitle: "How a Mechanical Watch Keeps Time"
articleSubtitle: "Piece by piece"
articleDocumentTitle: "How a Mechanical Watch Keeps Time (Interactive 3D)"
articleDescription: "How a mechanical watch keeps time, piece by piece: the hairspring, the balance wheel, the escapement and the gears, in live figures you can step through."
articlePost: "https://martincmartin.com/2026/12/08/how-a-mechanical-watch-keeps-time/"
---

# Mechanical Marvels

<!-- handout

[visual: A wristwatch, running. Its dial is only a ring of hour marks, so the
mechanism shows in the middle: the mainspring coiled in its toothed barrel at
the bottom, the gears above it, and at the top left the balance wheel, swinging
on its hairspring. The hour, minute and second hands turn above them.]

We'll talk about how watches work, how they meant life or death, and how they
look good on your wrist.

-->

<!--
- How watches work
- Meant Life or Death
- Look Good on Wrist
-->

---
art: [hairspring, collet, stud]
artView: hairspring
# the oscillator flashes; then the camera zooms in with the whole watch on the
# screen, and the rest fades out (docs/watch.md)
artFlash:
  [
    balance wheel,
    balance staff,
    hairspring,
    collet,
    stud,
    roller,
    impulse jewel,
  ]
artMoveWith: all
artTilt: 20
# click 2: the balance comes to rest while the diving board covers it;
# click 3: it swings again (docs/watch.md, "The diving board")
artClicks:
  2:
    watchAtRest: true
  3:
    watchAtRest: false
board: 1
boardCurl: 2
clicks: 3
# In the article, the figure at click 2 has a slider that curls the board
# into the hairspring at rest, and the figure at click 3 one that winds the
# hairspring and lets it go (docs/article.md)
article:
  2:
    slider: curl
  3:
    slider: twist
# the history line, in a corner of the slide and under the heading in the
# article; the speaker does not say it (docs/slide-patterns.md)
history: "c. 1675"
---

# Hairspring

<!-- article

[figure: A hairspring, a ribbon of flat steel coiled into a spiral. The outer
end is held still by a _stud_, while the inner end is attached to an axle and is
free to wrap and unwrap around it. The spring is winding and unwinding while the
axle is rotating.]

In 1675 Christiaan Huygens, a Dutch scientist, invented the _hairspring_. Like a
metronome, its rate sets the rhythm for the entire watch. It's a ribbon of
steel, thinner than a hair, bent into a spiral. The outer end is fixed (with a
_stud_), while the inner end is attached to an axle that is free to turn.
Watchmakers call axles _arbors_.

Why does it swing? It's easier to understand for something straight, like a
diving board. If you bend it down, it pushes back. If you let it go, it
accelerates upward, and when it reaches straight, momentum carries it right
past. Now the board pulls back the other way, slows to a stop, and starts moving
down. When it hits straight, it overshoots again and heads to the bottom. So it
swings back and forth around its rest shape.

[click]

[figure: a diving board swinging up and down with its rest shape as a ghost
drawn in dashed outline.]

The hairspring works the same way, except its rest shape is a specific spiral.
Drag the slider under the next figure to curl the diving board into the
hairspring.

[click]

[figure 2: Starts as the diving board, then as you drag the slider to the right,
the pool fades away and the board curls into the hairspring.]

[click] If you twist the inner end, you wind the spring up, just like bending
the diving board. Let it go and it swings back and forth around its rest shape.
In the figure below, drag the slider to the right, then let it go.

[figure 3: a hairspring at rest, as you drag the slider it curls up around the
axle, then when you let go it uncurls, swinging back and forth around its rest
spiral.]

-->

<!-- handout

In 1675 Christiaan Huygens, a Dutch scientist, invented the _hairspring_. Like a
metronome, it sets the rhythm for the entire watch. It is a ribbon of steel with
its outer end fixed, while the inner end swings back and forth with the axle.
But why does it swing?

[click] It's easier to understand with something straight, like a diving board.
Bend it down away from its straight rest shape, and it pushes back. When you let
go, it moves back up to its rest shape, but momentum carries it past and it
overshoots. At the top of its swing, it stops and heads back down, then
overshoots again. It swings back and forth around its rest shape.

[click]

[visual: The pool fades away, and the diving board curls up into a hairspring.
Its dashed rest shape curls with it, from a straight line into a spiral.]

The hairspring works the same way, except its rest shape is a specific spiral.

[click]

[visual: The hairspring winds and unwinds, swinging back and forth around its
dashed rest spiral. In the words beside it, "Bend" is crossed out for "Wind",
and "straight" for "this spiral".]

-->

<!--
- In 1675 Christiaan Huygens, a Dutch scientist, invented

- Like a metronome, sets rhythm

- Ribbon of steel, outer end fixed, inner end attached to axle

- Why swing?

[click:3] - Twisting the axle winds it up
-->

---
art: [balance wheel, balance staff, hairspring, collet, stud]
artView: hairspring
artTilt: 20
artFlash: [balance wheel, balance staff]
class: balance-wheel
clicks: 3
history: "c. 1364"
# Each click only adds: one page in the handout (docs/handout.md)
handoutPages: [3]
---

# Balance Wheel

<div class="bw-sentence side-text">
  <div class="bw-paragraph text-dims">Add mass, it swings<br>slowly <span v-click="1">and steadily</span></div>
  <div v-click="2" class="bw-paragraph text-dims">
    <div>Fine-tuned</div>
    <div><span class="bw-percent">99.99%</span> accurate</div>
    <div>Seiko • Citizen</div>
  </div>
  <div v-click="3" class="bw-paragraph text-dims">
    <div>86,400 sec in a day</div>
    <div class="bw-error">±9 sec a day</div>
  </div>
</div>

<style>
/* Match the Gear Train title and subtitle outline over the watch. */
.slidev-layout.balance-wheel h1,
.slidev-layout.balance-wheel h1 + p {
  -webkit-text-stroke: 6px var(--palette-background);
  paint-order: stroke fill;
}
/* The house's text beside a picture (side-text). Its left edge is the Hairspring
   slide's sentence's (DivingBoard.vue, --label-x). */
.slidev-layout.balance-wheel .bw-sentence {
  left: 610px;
}
/* Each click adds to the sentence, and nothing leaves, so all of the text
   is on the slide at the last click. "and steadily" has its place on the
   second line from the start: it fades in, and no word moves. The
   paragraphs' fades come with text-dims (style.css). */
.slidev-layout.balance-wheel .bw-sentence .slidev-vclick-target:not(.text-dims) {
  transition: opacity var(--text-fade);
}
.slidev-layout.balance-wheel .bw-paragraph + .bw-paragraph {
  margin-top: 0.7em;
}
/* When a paragraph shows, the paragraphs before it dim (style.css, "TEXT
   DIMS"), as the Escapement slide's earlier callouts do: the newest is the
   focus. */
.slidev-layout.balance-wheel
  .bw-paragraph:has(~ .bw-paragraph:not(.slidev-vclick-hidden)) {
  --text-dim: var(--text-dimmed);
}
/* The accuracy is in the sentence's type. Only the stat is larger, in the
   accent, and the catch is in second. Both dim with their paragraph. */
.slidev-layout.balance-wheel .bw-percent {
  font-size: 48px;
  line-height: 1;
  color: color-mix(
    in srgb,
    var(--palette-accent),
    var(--palette-background) var(--text-dim)
  );
}
.slidev-layout.balance-wheel .bw-error {
  color: color-mix(
    in srgb,
    var(--palette-second),
    var(--palette-background) var(--text-dim)
  );
}
</style>

<!-- article

On its own, the hairspring would swing much faster than we showed above. So
fast, in fact, that the parts it touches would wear out quickly. Plus, it's so
light that friction would throw off its rhythm. So we attach a _balance wheel_,
a mass of metal that slows the hairspring down and makes it swing more steadily.

[figure 3: The balance wheel on the hairspring, swinging. The balance wheel is
highlighted.]

The hairspring provides the _restoring force_, while the balance wheel provides
the _inertia_. Most of the wheel's mass is at the rim, because the farther the
mass is from the center, the more inertia it has, so the wheel turns slower and
is less affected by friction. It's also finely balanced around its axle, which
means gravity hardly affects it, no matter what angle you hold your wrist.

[click:2] What amazes me is how accurate a modern mechanical watch is. You don't
need an expensive Swiss watch. Even a fine-tuned everyday Seiko or Citizen can
keep time to 99.99% accuracy. A day has 86,400 seconds, so that's nine seconds a
day.

I'm not particularly handy with mechanical things. If I tried to build a table,
it would be all wobbly and crooked because the cuts would be off. So it kind of
blows my mind that, for $100, I can buy a purely mechanical system and tune it
to a hundredth of a percent!

-->

<!-- handout

On its own, the hairspring would swing much faster than we showed, wearing out
rubbing parts, and with so little mass, friction would easily throw off its
rhythm.

[click] The hairspring provides the _restoring force_, while the balance wheel
provides the _inertia_, making it harder for friction or bumps to disturb the
swing.

[click] You don't even need an expensive Swiss watch to get this amazing
accuracy, an everyday Seiko or Citizen can do it.

[click] If I made a table it would be all wobbly and crooked because the cuts
would be off. It blows my mind that, for $100, I can get a purely mechanical
system and tune it to a hundredth of a percent!

-->

<!--
[click] - wrist bump or however you hold it.

[click:2] - If I made a table, wobbly and crooked.
-->

---
art:
  &escapement [
    balance wheel,
    balance staff,
    hairspring,
    collet,
    stud,
    roller,
    impulse jewel,
    pallet fork,
    escape wheel,
    escape arbor,
  ]
artView: *escapement # the camera stays when clicks 1 to 5 show less
artTilt: 20
artClicks:
  # the wheel's callout appears; the pallet and the balance fade, and then
  # the drive arrow fades in, and the escape wheel spins freely
  1:
    art: [escape wheel, escape arbor, escape wheel drive]
    watchSpin: 135 # degrees a second
  # the pallet fork fades back in alone, and stops the wheel; a hand holds
  # it, with the balance away (docs/watch.md, "The fork, rocked by hand")
  2:
    art: [pallet fork, escape wheel, escape arbor, escape wheel drive]
    watchSpin: false
    watchRocks: 0
  # the fork rocks once at each click, and a tooth escapes
  3:
    watchRocks: 1
  4:
    watchRocks: 2
  5:
    watchRocks: 3
  # the balance fades in as its jewel turns the fork to where it is at rest,
  # with the jewel under its leader
  6:
    art: [*escapement, escape wheel drive]
    watchRocks: false
    watchAtRest: true
  # it swings again, and the leader fades out; "tick" and "tock" show each
  # time a tooth lands on a pallet stone (docs/watch.md)
  7:
    watchAtRest: false
    watchTickTock: true
  # a hand on the escape arbor fades in at 12 o'clock, with its ghost under
  # it; the ghost turns at half its speed: where a second hand would be
  # (docs/watch.md, "The hand on the escape wheel")
  8:
    art: [*escapement, escape wheel drive, escape hand, escape ghost]
    watchEscapeHand: true
clicks: 8
history: "c. 1275"
# The handout's text starts again at click 6, where the balance comes back
# and its jewel rocks the fork (docs/handout.md)
handoutReplaces: [6]
# the figure of the fork alone has a button that rocks it (docs/article.md)
article:
  2:
    action: rock
---

# Escapement

From back-and-forth to turning one way

<script setup>
import { useSlideContext } from "@slidev/client";
import { escapementMarks, LEADER_GAP } from "./watch/callouts.ts";
import { loadedArt } from "./watch/instance.ts";
// where the leaders end: points of the watch, in this slide's view
const marks = escapementMarks(loadedArt(), useSlideContext().$frontmatter);
</script>

<!-- The newest callout is the focus: while the pallet's (clicks 2 to 5, as the
fork rocks) and then the jewel's (click 6) is the newest, the callouts before
it dim. At click 7 the balance swings again, the jewel's leader fades, and all
three come back. At click 8 they fade out, and the ghost's key fades in when
the ghost has: the topic is now the hands (docs/watch.md, "The hand on the
escape wheel").

The wheel's and the pallet's leaders end LEADER_GAP px outside their parts
(docs/watch.md, "The callouts").
-->

<div class="esc-callouts" :class="{ 'esc-focus-pallet': $clicks >= 2 && $clicks <= 5, 'esc-focus-jewel': $clicks === 6 }">

<WatchCallout keyword v-click="[1, 8]" class="esc-wheel" bent :to="marks.escape" :stop="LEADER_GAP" :clear="[marks.escapeTips]" :left="680" :top="136"><span class="callout-word">Wheel</span> driven by<br>hidden mechanism</WatchCallout>

<WatchCallout keyword v-click="[2, 8]" class="after-watch-fade esc-pallet" :to="marks.pallet" :stop="LEADER_GAP" :clear="marks.forkOutlines" :left="470" :top="470"><span class="callout-word">Pallet</span> blocks wheel</WatchCallout>

<WatchCallout keyword v-click="[6, 8]" class="after-balance-rest" :to="marks.jewel" :show-leader="$clicks < 7" :left="330" :top="136"><span class="callout-word">Jewel</span> strikes pallet</WatchCallout>

</div>

<GhostKey v-click="8" class="after-watch-fade" :left="690" :top="140">Second hand<br>A tick a second<br>A turn <span class="turn-time">a minute</span></GhostKey>

<style>
/* The callouts before the focus dim (style.css, "TEXT DIMS"): less than
   the "Before clocks" cards (0.35), so that a dimmed callout stays easy to
   read. The dim waits for the new callout: at click 2 for the watch's fade
   (after-watch-fade), at click 6 for the balance's rest
   (after-balance-rest). Going back, the callouts come back at once. The
   callout's own root carries its v-click classes and their fade, so the
   dim is on its parts. */
.esc-callouts :deep(.callout-art),
.esc-callouts :deep(.callout-label) {
  transition: --text-dim var(--text-fade);
}
.esc-focus-pallet .esc-wheel :deep(.callout-art),
.esc-focus-pallet .esc-wheel :deep(.callout-label) {
  --text-dim: var(--text-dimmed);
  transition-delay: var(--watch-fade, 0s);
}
.esc-focus-jewel .esc-wheel :deep(.callout-art),
.esc-focus-jewel .esc-wheel :deep(.callout-label),
.esc-focus-jewel .esc-pallet :deep(.callout-art),
.esc-focus-jewel .esc-pallet :deep(.callout-label) {
  --text-dim: var(--text-dimmed);
  transition-delay: var(--watch-rest-delay, 0s);
}
</style>

<!-- article

Our next goal is to drive the second hand. The balance wheel swings back and
forth, but the hands need to turn one way. The _escapement_ uses the balance
wheel's steady beat to pace the one-way turning of the _escape wheel_.

The escape wheel has a force trying to turn it. It comes from a mechanism that
we'll explain soon, but for now we've hidden it. On its own, the wheel would
just spin and spin.

[nofigure]

[click]

[figure: The escape wheel all by itself, spinning freely. A curved arrow shows
the direction of the turning force.]

[click] The _pallet fork_ is what stops it. Press the button under the next
figure to rock the pallet fork.

[figure: pallet fork in the center and escape wheel on the right. A stone holds
a tooth of the wheel, and a button "Rock the fork" rocks the pallet fork,
causing a single tooth to escape.]

Each of the fork's two arms holds a _pallet stone_. One of them catches a tooth,
stopping the escape wheel from turning. When the pallet fork rocks, it moves the
stone out of the way so the wheel can turn. The tooth _escapes_, and that's
where the escapement gets its name. At the same time, the other stone moves in
to catch another tooth. The stones are made of synthetic ruby or sapphire, which
is harder than any steel, so they slide with very little friction and barely
wear down.

[click:4] We attach a tiny peg, called an _impulse jewel_, to the balance wheel.
Like the pallet stones, it's made of synthetic ruby or sapphire, so it really is
a jewel.

[figure: The full escapement at rest. It shows the impulse jewel in a notch at
the end of the pallet fork.]

When the balance wheel swings, the jewel strikes one side of the notch at the
end of the pallet fork and rocks it. On the return swing, it rocks the fork back
the other way.

[click]

[figure: The full escapement in motion. "tick" and "tock" appear and float away
whenever a stone lands on a tooth.]

When a stone catches a tooth, it makes a sound. This is the tick and tock of a
watch.

With each strike of the impulse jewel on the pallet fork, the balance wheel
loses a little momentum, and it's always losing more to friction. To replace
that lost momentum, the escapement also gives the impulse jewel a push on every
swing. Once the escape wheel starts moving, it pushes on the pallet fork, which
pushes on the impulse jewel, speeding up the balance wheel. Watchmakers call
this push an _impulse_, which is where the _impulse jewel_ gets its name. More
details are in the [appendix](#appendix-how-the-hairspring-keeps-swinging).

The balance wheel paces the escape wheel, while energy flows the other way, from
the escape wheel to the balance wheel. This is another place where the balance
wheel's inertia comes in handy, smoothing out each sudden impulse.

[click]

[figure: The full escapement in motion with a second hand on the escape wheel.
It turns twice as fast as a second hand should, and a ghost second hand with
dashed outline turns at the correct speed.]

The second hand should make one full 360° turn every minute. But if we put the
second hand on the escape wheel, it turns twice as fast. To fix that, we add
another wheel that turns at exactly half the escape wheel's speed.

-->

<!-- handout

[visual: The balance wheel, the pallet fork and the escape wheel, running. On
the left, the balance wheel swings on its hairspring and carries a red jewel. In
the middle, the pallet fork rocks from side to side. On the right, the escape
wheel, with its slanted, pointed teeth, turns counterclockwise in small steps.]

Our next goal is to drive the second hand. The balance wheel swings back and
forth, but the hands need to turn one way.

[click] A hidden force is trying to turn the _escape wheel_, we'll see where
that force comes from later. On its own, the wheel would just spin and spin.

[click]

[visual: The pallet fork fades in to the left of the escape wheel, and the wheel
stops. The red pallet stone on the fork's lower arm blocks a tooth. The curved
arrow still shows the force trying to turn the wheel.]

The _pallet_ stops it. Each of its two arms holds a _pallet stone_. One of them
catches a tooth, stopping the escape wheel from turning.

[click]

[visual: The fork rocks. Its lower stone lets go of the tooth, the escape wheel
turns a small step, and the stone on the upper arm catches another tooth.]

Each rock lets one tooth _escape_, and the other pallet stone catches a
different tooth.

[click]

[visual: The fork rocks back. The upper stone lets go, the wheel turns another
small step, and the lower stone catches a tooth.]

[click]

[visual: The fork rocks once more. The lower stone lets go, the wheel turns
another small step, and the upper stone catches a tooth.]

[click] The _impulse jewel_ is attached to the balance wheel and rocks the
pallet. The jewel and pallet stones are made of synthetic ruby or sapphire. They
really are jewels!

[click] This is where the tick and tock of a watch come from.

[click] If we put the second hand on the escape wheel, it turns one way! But it
turns twice as fast as we need. We'll use gears to slow it down.

-->

<!--
- second hand: turn one direction

[click] turning force, explained soon

[click] _Pallet stone_ sticks in teeth.

[click] Each rock lets one tooth _escape_.

[click:3] Synthetic ruby or sapphire. Really is a jewel!

[click] Tooth lands on stone: tick, tock.

[click] Have wheel turning one way, but too fast.

- We'll use gears to slow it down.
-->

---
# the camera stays when a click adds pieces
artView: &gears [fourth wheel, fourth arbor, escape pinion, escape arbor]
# the span, in the gears' own colours: it cannot be seen until click 1
# flashes it
art: [*gears, fourth wheel span plain, escape pinion span plain]
# the fourth wheel's teeth reach 70 px short of the text (.gears-sentence,
# left: 560px): this edge, plus half the outline, is 70 px left of the "A"
artRight: 489
artTilt: 20
# the audience has not seen these gears, so their place in the watch does
# not matter: the Escapement slide's picture fades out, the camera jumps,
# and this one fades in, both ways (docs/watch.md, "The Gears slide")
artMoveWith: none
# the gears turn freely, from the start: the pinion once in 4 s (360 / 4 = 90
# degrees a second), so the fourth wheel once in 8 s
watchSpin: 90
class: gears
artClicks:
  # a span: four teeth of the wheel, and the four leaves that they drive.
  # Four teeth are a quarter of the wheel and half the pinion. The gears
  # turn on. The span is in the flash's colours (second-wash faces, second
  # outline), and the text comes one line a click (clicks 2 to 4: two
  # callouts, then a sentence). The span comes in with a flash, not a fade:
  # its plain teeth flash, and when the flash ends, they go and the span
  # shows, at once. No flash for the text: each callout's leader shows which
  # gear it means
  1:
    art: [*gears, fourth wheel span, escape pinion span]
    artFlash: [fourth wheel span plain, escape pinion span plain]
    artCut:
      [
        fourth wheel span plain,
        escape pinion span plain,
        fourth wheel span,
        escape pinion span,
      ]
  # the rest of the Escapement slide's mechanism fades in, in this view
  # (much of it off the slide on the left), with the drive arrow on the
  # fourth wheel, and the span goes. The pallet stops the spin: the gears
  # tick with the escape wheel
  5:
    watchSpin: false
    art:
      &mechanism [
        fourth wheel drive,
        *gears,
        balance wheel,
        balance staff,
        hairspring,
        collet,
        stud,
        roller,
        impulse jewel,
        pallet fork,
        escape wheel,
      ]
  # the seconds hand, on the fourth wheel's arbor: it turns once a minute,
  # and the text says so after the hand has faded in
  6:
    art: [*mechanism, seconds hand]
clicks: 6
history: "Second hand: c. 1670"
# The handout's pages (docs/handout.md): clicks 0 to 4 only add; click 5
# takes the callouts away, and click 6 adds
handoutPages: [4, 6]
---

# Gears

Fast gear, meet slow gear

<script setup>
import { useSlideContext } from "@slidev/client";
import { gearsMarks, LEADER_GAP } from "./watch/callouts.ts";
import { loadedArt } from "./watch/instance.ts";
// where the leaders end: outside the gears' tip circles, in this slide's view
const marks = gearsMarks(loadedArt(), useSlideContext().$frontmatter);
</script>

<!-- Each callout's leader points at the gear that the whole label names, so
the label is all one callout word, in ink: not a keyword callout, whose
second would merge with the span (docs/watch.md, "The Gears slide"). -->

<WatchCallout v-click="[2, 5]" class="gears-callout text-dims" from-end :to="marks.pinion" :stop="LEADER_GAP" :clear="[marks.pinionTips]" :left="380" :top="154"><span class="callout-word">Half of the small gear</span></WatchCallout>

<WatchCallout v-click="[3, 5]" class="gears-callout text-dims" from-end :to="marks.wheel" :stop="LEADER_GAP" :clear="[marks.wheelTips]" :left="500" :top="211"><span class="callout-word">A quarter of the big gear</span></WatchCallout>

<div v-click="4" class="gears-sentence gears-rule text-dims">Twice the circumference,<br>half the speed.  Exactly.</div>

<div v-click="6" class="gears-sentence gears-minute after-watch-fade text-dims">
  <div>Turns <span class="turn-time">once a minute</span></div>
  <div>The second hand!</div>
</div>

<style>
/* On the right of the gears, 70 px from the fourth wheel's teeth: the
   frontmatter's artRight follows this left. The callouts are in the
   callout type, next to their gears, above the rule: not in this column.
   The second hand's text is under the rule, 0.7em below it
   (290 + 2 * 43.75 + 24.5 = 402 px). Clicks replace the callouts, so no one
   click shows all of this text: the callouts, the rule and the second hand's
   text are one stack, centred under the subtitle (side-text does this for a
   column that one element holds; ../docs/slide-layout.md).
   The second hand's text waits for the hand (after-watch-fade, style.css).
   The fades come with text-dims, in longhands that keep that delay. */
/* At click 6 the seconds hand turns under the text: the paper's outline
   keeps it legible over the hand, as on the Gear Train slide. */
.slidev-layout.gears .gears-sentence {
  -webkit-text-stroke: 6px var(--palette-background);
  paint-order: stroke fill;
}
.slidev-layout.gears .gears-sentence {
  font-size: 35px;
  font-weight: 600;
  line-height: 1.25;
  white-space: nowrap;
}
.slidev-layout.gears .gears-sentence {
  position: absolute;
  left: 560px;
}
.slidev-layout.gears .gears-sentence.gears-rule {
  top: 290px;
}
.slidev-layout.gears .gears-sentence.gears-minute {
  top: 402px;
}
.slidev-layout.gears .gears-sentence > div + div {
  margin-top: 0.7em;
}
/* When a click adds text, the text before it dims (style.css, "TEXT
   DIMS"), as the Escapement slide's earlier callouts do. At click 6 the dim
   waits for the hand, as the new text does (after-watch-fade). Going back,
   the text comes back at once. */
.slidev-layout.gears
  :is(.gears-callout, .gears-sentence):has(
    ~ :is(.gears-callout, .gears-sentence):not(.slidev-vclick-hidden)
  ) {
  --text-dim: var(--text-dimmed);
}
.slidev-layout.gears
  :is(.gears-callout, .gears-sentence):has(
    ~ .gears-minute:not(.slidev-vclick-hidden)
  ) {
  transition-delay: var(--watch-fade, 0s);
}
</style>

<!-- article

To get half the escape wheel's speed, a watch meshes a small gear with a big
one.

[nofigure]

[click]

[figure 4: Two gears, turning: a small gear with eight teeth meshes with a big
gear with sixteen. Four teeth on each gear are highlighted.]

The teeth on the two gears must have the same spacing to mesh neatly. Each tooth
fits into a gap on the other gear, so the gears advance tooth for tooth. Four
teeth on each gear are highlighted. Those four teeth are half of the small gear,
but only a quarter of the big one. So while those four teeth pass, the small
gear makes half a turn and the big one makes only a quarter. The small gear
turns twice for each turn of the big one. Twice the circumference means exactly
half the rotational speed.

> [!aside] Must the teeth be the same size?
>
> Strictly speaking, the width of a tooth plus the width of a gap, called the
> _pitch_, must match. A tooth on one gear must fit in a gap on the other, and
> vice versa. That means one gear can have narrower teeth if its gaps are wider.
> Watchmakers use this. The small gears are steel, which is stronger than the
> brass of the big gears. So the steel gears get narrower teeth and wider gaps,
> leaving room for wider, stronger teeth on the brass gears.

[click:5]

[figure: The pinion, now under the escape wheel, meshes with the big gear, and
the pallet fork is beside the escape wheel. The second hand is on the big gear's
axle, and steps around clockwise, once a minute.]

We mount the small gear, called a _pinion_, on the escape wheel's axle (_arbor_)
so they turn together. The gears advance one tick at a time, with the escape
wheel. The escapement controls the speed of both gears.

The driving force, though, flows the other way. The big gear (called the _fourth
wheel_) pushes the small gear, driving the escape wheel. The fourth wheel is
turned by the same hidden mechanism that we'll explain soon.

> [!aside] Why "fourth"?
>
> Watchmakers number the wheels starting from the hidden mechanism that powers
> the watch. We're building the watch from the other end, so the wheel numbers
> will count down from here.

At half the escape wheel's speed, the fourth wheel turns exactly once a minute,
just what the second hand needs. So the second hand goes on its axle. It's the
first part of the watch that we can read.

-->

<!-- handout

The teeth must move at the same speed because they mesh.

[click] Four teeth are highlighted on each gear.

[click] The same length of rim passes in the same amount of time.

[click] The big gear's circumference is twice as long, so it takes twice as long
to turn once.

[click:2] We attach the small gear to the escape wheel. Now the hidden force
turns the big gear, which drives the escape wheel. That leaves the question of
what drives the big gear.

-->

<!--
Teeth must move at same speed because they mesh.

[click] These 4 teeth move at same speed.

[click:2] Same length of rim.

[click:2] Attach the small gear to the escape wheel.

- This is what pushes the escape wheel.
-->

---
# the Gears slide's last picture, in a view that frames the train from the
# escape wheel to the centre wheel, which do not show yet. The pieces stay on
# the screen while the camera moves; the balance is partly off the slide
art:
  [
    &seconds [
      fourth wheel,
      fourth arbor,
      escape pinion,
      escape arbor,
      balance wheel,
      balance staff,
      hairspring,
      collet,
      stud,
      roller,
      impulse jewel,
      pallet fork,
      escape wheel,
      seconds hand,
    ],
    fourth wheel drive,
  ]
artView: &frame [escape wheel, fourth wheel, third wheel, centre wheel]
artRight: 489
artTilt: 20
class: gear-train
artClicks:
  # one wheel that is sixty times slower, in one step: it drives the
  # fourth pinion, from the line from the escape arbor through the fourth
  # arbor (docs/watch.md, "The Gear Train slide"). The camera untilts and
  # zooms out until the case band fills the picture band, so the case shows
  # how large the wheel is. The drive arrow stays on the fourth wheel while
  # the camera moves, and then goes. The wheel and the pinion fade in, then
  # the case, and then they flash. The case's strap is the raised strap,
  # above the wheel
  1:
    art:
      [
        *seconds,
        fourth pinion,
        one-step wheel,
        &case [case band, lug, crown, raised strap, chapter ring],
      ]
    artView: [case band]
    artTilt: 0
    artLater: *case
    artGoLater: [fourth wheel drive]
    artFlash: [one-step wheel, fourth pinion]
  # the train slows the turn from once a minute to once an hour, in two
  # steps. Each fades in, and then flashes: the wheel, with its arbor, and
  # the pinion that it drives. The drive arrow moves to the new wheel: the
  # old one fades out first, and the new one fades in with its wheel
  2:
    art:
      [
        *seconds,
        &third [fourth pinion, third wheel, third arbor],
        third wheel drive,
      ]
    artView: *frame
    artTilt: 20
    artFlash: *third
  3:
    art:
      [
        &train [
          &trainContext [*seconds, *third, third pinion],
          centre wheel,
          centre arbor,
        ],
        centre wheel drive,
      ]
    artFlash: [third pinion, centre wheel, centre arbor]
  # the minute hand, on the centre wheel's arbor, and the case and the dial
  # (the chapter ring holds its marks); not the hour hand
  4:
    art:
      [
        *train,
        centre wheel drive,
        centre pivot,
        &face [minute hand, chapter ring, case band, lug, crown, strap],
      ]
  # keep the centre wheel, its arbor, pivot and drive arrow bright; the hidden
  # source of the push is the next slide's spring
  5:
    artDim: [*trainContext, *face]
clicks: 5
# In the article, the figures of the centre wheel and the minute hand have
# a button that runs the watch 120x faster, so that the centre wheel turns
# once in 30 s (docs/article.md)
article:
  2:
    speedUp: 120
  3:
    speedUp: 120
  4:
    speedUp: 120
history: "Minute hand: c. 1656"
# The handout's pages (docs/handout.md): clicks 1 and 2 move the camera, and
# click 3 moves the drive arrow; click 4 only adds; click 5 dims and takes
# text away
handoutPages: [0, 1, 2, 4, 5]
---

# Gear Train

From once a minute to once an hour

<script setup>
import { useSlideContext } from "@slidev/client";
import { gearTrainMarks, LEADER_GAP } from "./watch/callouts.ts";
import { loadedArt } from "./watch/instance.ts";
const marks = gearTrainMarks(loadedArt(), useSlideContext().$frontmatter);
</script>

<!-- Click 0's text states the goal, and comes with the slide. Each later text
waits for the watch's change at its click to end, with its flash (after-watch,
style.css): it reads what the picture has just shown.

Click 0's text stays, dimmed from click 2, above the stages. At click 3 the
rest of the line after "7½" changes in place (gt-swap): "7½" does not move.
The stages stay at click 4, dimmed, above the minute hand's text: a recap for
anyone who missed clicks 2 and 3. -->

<div v-click.hide="5" class="gt-reading">
<div class="gt-sentence side-text" :class="{ 'gt-staged': $clicks >= 2, 'gt-recap': $clicks >= 4 }">
  <div class="gt-problem text-dims">Minute hand<br>60 times slower</div>
  <div v-click="2" class="after-watch gt-stage text-dims">
    Two stages:<br>7½ <span class="gt-swap"><span v-click.hide="3" class="gt-swap-old">times slower</span><span v-click="3" class="gt-swap-new">× 8 = 60</span></span>
  </div>
  <div v-click="4" class="after-watch">
    <div>Makes a full turn<br><span class="turn-time">once an hour</span></div>
    <div>The minute hand!</div>
  </div>
</div>
</div>

<WatchCallout keyword v-click="5" class="gt-power after-watch" bent :to="marks.wheel" :stop="LEADER_GAP" :clear="[marks.wheelTips]" :left="500" :top="340"><span class="callout-word">Wheel</span> driven by<br>hidden mechanism</WatchCallout>

<style>
/* At clicks 1 and 4 the chapter ring runs behind the title, the subtitle and
   the text, and at click 1 the one-step wheel does too. The paper's outline
   keeps them legible over the drawing, as on the Escapement slide's "tick"
   and "tock" (components/TickTock.vue, .tick-tock-word). */
.slidev-layout.gear-train h1,
.slidev-layout.gear-train h1 + p,
.slidev-layout.gear-train .gt-sentence {
  -webkit-text-stroke: 6px var(--palette-background);
  paint-order: stroke fill;
}
/* The house's text beside a picture (side-text), at the Gears slide's left:
   70 px right of the picture's right edge (the frontmatter's artRight). The fades are in
   longhands, which keep after-watch's delay. */
.slidev-layout.gear-train .gt-sentence {
  left: 560px;
}
.slidev-layout.gear-train .gt-sentence div + div {
  margin-top: 0.7em;
}
.slidev-layout.gear-train .gt-sentence > .slidev-vclick-target:not(.text-dims),
.slidev-layout.gear-train .gt-stage .slidev-vclick-target,
.slidev-layout.gear-train .gt-reading.slidev-vclick-target,
.slidev-layout.gear-train .gt-power.slidev-vclick-target {
  transition-property: opacity;
  transition-duration: var(--text-fade);
}
/* Click 3 changes the rest of the line after "7½": both texts are in the same
   place. The old one leaves when the watch's change ends, so "7½" is not alone
   while the wheel fades in, and the new one comes when the old one has gone.
   Going back, the same in reverse, with no wait for the watch. */
.slidev-layout.gear-train .gt-swap {
  display: inline-grid;
}
.slidev-layout.gear-train .gt-swap > span {
  grid-area: 1 / 1;
}
.slidev-layout.gear-train .gt-swap-old.slidev-vclick-hidden {
  transition-delay: var(--watch-end-delay, 0s);
}
.slidev-layout.gear-train .gt-swap-old:not(.slidev-vclick-hidden) {
  transition-delay: var(--text-fade);
}
.slidev-layout.gear-train .gt-swap-new:not(.slidev-vclick-hidden) {
  transition-delay: calc(var(--watch-end-delay, 0s) + var(--text-fade));
}
/* The old text must leave before the callout appears, even when the dim
   finishes sooner. This delay applies only while the callout is shown. */
.slidev-layout.gear-train .gt-power:not(.slidev-vclick-hidden),
.slidev-layout.gear-train .gt-reading:not(.slidev-vclick-hidden) {
  transition-delay: max(var(--text-fade), var(--watch-end-delay, 0s));
}
/* At click 4 the stages dim (style.css, "TEXT DIMS"), as the Escapement
   slide's earlier callouts do, when the minute hand's text fades in: after
   the watch's change (after-watch). Their fades come with text-dims. */
.slidev-layout.gear-train .gt-recap > .gt-stage {
  --text-dim: var(--text-dimmed);
  transition-delay: var(--watch-end-delay, 0s);
}
/* At click 2 click 0's text dims in the same way, when the stages fade in. */
.slidev-layout.gear-train .gt-staged > .gt-problem {
  --text-dim: var(--text-dimmed);
  transition-delay: var(--watch-end-delay, 0s);
}
</style>

<!-- article

Our second hand turns once a minute. Now we need a gear for the minute hand that
turns once an hour, 60 times slower. We could try the same trick, meshing a
small gear (_pinion_) on the fourth wheel with one 60 times bigger.

[nofigure]

[click]

[figure: Our watch with a small gear that's tiny on the fourth wheel and a new
giant gear, 60 times bigger, sticking out of the case.]

However, there's a limit to how small you can make the small gear before its
teeth get too fragile and hard to manufacture. At 60 times that size, the big
gear would stick right out of the case. It would also need hundreds of teeth,
which costs a lot to make. And it would turn the wrong way, counterclockwise,
because when two gears mesh they turn in opposite directions.

[click] Instead, we can reduce the speed in two stages, with two pairs of gears.
First, the _third wheel_ runs 7½ times slower than the fourth wheel. Then the
_center wheel_ runs 8 times slower than that. Since 7½ times 8 is 60, the center
wheel runs 60 times slower than the fourth wheel, once an hour. The center wheel
is also called the _second wheel_.

[figure 2-3: Initially, the watch so far (balance, escapement, fourth wheel) and
the first stage, namely the small gear on fourth wheel plus the big gear, the
third wheel. The two gears of the first stage are highlighted. After a click,
the two gears of the second stage fade in, the highlight moves to them.]

[click:2] Because there are two pairs of gears, the direction reverses twice, so
the center wheel turns clockwise. So we can stick the minute hand on its axle.
This wheel goes in the center of the watch, hence the name.

> [!aside] Why is this second hand off-center?
>
> In most modern watches the second hand is also in the center, but that takes
> more parts, so I chose the simpler mechanism here. Many older watches have it
> off-center, as do ones using the ETA 6497 mechanism that this model is loosely
> based on. Watchmakers call this _small seconds_.

[figure: Our watch now with a minute hand attached to the center wheel's axle,
in the middle of the watch case.]

[click] Now we see the hidden mechanism that turns the fourth wheel. The third
wheel turns the fourth wheel, and the center wheel turns the third. The driving
force still flows in the opposite direction of the pacing. What actually drives
the center wheel is still hidden. That comes next.

[nofigure]

-->

<!-- handout

[visual: The watch so far, running: the balance wheel, the pallet fork, and the
escape wheel with a small gear on its axle. The small gear meshes with a gear
twice its size, the fourth wheel, which carries the second hand. A curved arrow
shows the force turning the fourth wheel clockwise.]

Our next challenge is the minute hand. It needs to turn 60 times slower than the
second hand. We could try the same trick, but this time the gear would need to
be 60 times bigger.

[click] You can only make the small gear so tiny, and a gear 60 times bigger
than that won't fit in the case. Also, a gear with that many teeth is expensive,
and the big gear would turn the wrong way, because two gears that mesh rotate in
opposite directions.

[click]

[visual: The view closes in again, and the giant gear is gone. The small gear on
the fourth wheel's axle now meshes with a bigger gear below it, the third wheel.
The curved arrow is on the third wheel now, and points counterclockwise.]

So instead, we slow down in two stages.

[click]

[visual: A second pair of gears joins the first: a small gear on the third
wheel's axle, and the center wheel, which it meshes with. The curved arrow is on
the center wheel now, and points clockwise.]

The direction reverses twice, so we're back to clockwise. We can put the minute
hand on it!

[click]

[visual: The minute hand is on the center wheel's axle. Around the gears are the
ring of hour marks and the case.]

[click]

[visual: The rest of the watch dims, leaving only the center wheel, the gear
whose axle carries the minute hand. A curved arrow shows the force turning it
clockwise.]

Big gears are pushing small gears, all the way from here to the escape wheel. So
now the mystery is, what pushes this latest big gear? That's up next.

-->

<!--
Need minute hand to turn 60 times slower.

Could use same trick, 60 times bigger.

[click] There's a limit to how small you make the small gear.

That many teeth is expensive.

Turns the wrong way, counterclockwise.

[click:2] Direction reverses twice.

[click:2] Big gears are pushing small gears.

- Next up, the mechanism that drives this big gear.
-->

---
# the bare mainspring and its arbor, as large as the picture band; the
# camera stays at every click. The story (watchMainspring) turns the key,
# winds and lets down the spring, and says when the watch runs
# (docs/watch.md, "The Mainspring slide")
art: &spring [mainspring, barrel arbor]
artView: *spring
artTilt: 20
watchMainspring: free
# In the article, the figure at click 1 has a slider that winds the spring,
# the figure at click 2 a button that lets it go, and the figure at click 4
# a button that plays the time-lapse (docs/article.md)
article:
  1:
    slider: wind
  2:
    button: release
  4:
    button: run down
# The centre wheel, arbor, pivot and drive arrow remain for one second.
# Then the mechanism fades, leaving the arrow alone for one more second.
# The arrow fades before the camera changes to the spring's view.
artLinger:
  - pieces: [centre wheel, centre arbor, centre pivot]
    seconds: 1
  - pieces: [centre wheel drive]
    seconds: 1
artClicks:
  # the stud and the dashed rest shape fade in, and the stud flashes; then
  # the key winds it
  1:
    art: [*spring, mainspring stud, mainspring rest]
    artFlash: [mainspring stud]
    watchMainspring: wound
  # the stud flashes and is gone at once; the spring uncoils to its rest
  # shape as soon as nothing holds its end
  2:
    art: [*spring, mainspring rest]
    artFlash: [mainspring stud]
    artCut: [mainspring stud]
    watchMainspring: released
  # the rest shape fades out, the camera zooms out to the whole movement,
  # from the barrel to the balance, and the barrel and the watch (all but
  # the hour hand) fade in, still; the barrel and the centre pinion, which
  # it drives, flash; then the key winds it, and the watch starts. The view
  # fits the movement in the slide band: it runs behind the title. The
  # pallet fork is not in the list: it is inside the others, and its extent
  # is the whole circle about its pivot
  3:
    art:
      [
        *spring,
        barrel,
        escape wheel,
        escape pinion,
        escape arbor,
        fourth wheel,
        fourth pinion,
        fourth arbor,
        third wheel,
        third pinion,
        third arbor,
        centre wheel,
        centre pinion,
        centre arbor,
        balance wheel,
        balance staff,
        hairspring,
        collet,
        stud,
        roller,
        impulse jewel,
        pallet fork,
        seconds hand,
        minute hand,
        centre pivot,
        chapter ring,
        case band,
        lug,
        crown,
        strap,
      ]
    artFlash: [barrel, centre pinion]
    watchMainspring: barrel
    artView:
      [
        barrel,
        centre wheel,
        third wheel,
        fourth wheel,
        escape wheel,
        balance wheel,
        hairspring,
        stud,
      ]
    artBand: slide
  # a time-lapse, until the barrel has turned once: then the watch stops
  4:
    watchMainspring: run down
clicks: 4
class: mainspring
history: "c. 1430"
# The handout's text starts again at click 3, where the bare spring goes into
# the barrel and the watch comes back (docs/handout.md)
handoutReplaces: [3]
---

# Mainspring

One spring to power them all

<div class="ms-sentence side-text">
  <div class="ms-paragraph text-dims">Not back-and-forth,<br>one slow unwind</div>
  <div v-click="1" class="ms-paragraph text-dims">Winding causes tension,<br>axle only turns one way</div>
  <div v-click="3" class="ms-paragraph text-dims">Unwinding drives barrel</div>
  <div v-click="4" class="ms-paragraph text-dims">6 hours in 6 seconds</div>
</div>

<style>
/* The house's text beside a picture (side-text), at the Gears and Gear Train
   slides' left. From click 3 the case runs behind it, so it is outlined in the
   paper's colour, as the Gear Train slide's text is; so are the title and
   the subtitle, which the movement runs behind at click 3. */
.slidev-layout.mainspring h1,
.slidev-layout.mainspring h1 + p,
.slidev-layout.mainspring .ms-sentence {
  -webkit-text-stroke: 6px var(--palette-background);
  paint-order: stroke fill;
}
.slidev-layout.mainspring .ms-sentence {
  left: 560px;
}
/* Each click adds a paragraph, and nothing leaves. When a paragraph shows,
   the paragraphs before it dim (style.css, "TEXT DIMS"), as on the Balance
   Wheel slide. */
.slidev-layout.mainspring .ms-paragraph + .ms-paragraph {
  margin-top: 0.7em;
}
.slidev-layout.mainspring
  .ms-paragraph:has(~ .ms-paragraph:not(.slidev-vclick-hidden)) {
  --text-dim: var(--text-dimmed);
}
</style>

<!-- article

[figure: The bare mainspring: a long ribbon of steel, coiled around its axle, at
rest.]

The "hidden mechanism" that turns all these wheels is the _mainspring_. In the
figure above, it's at rest. It's a spiral spring, like the hairspring. But
inside a watch, it unwinds slowly over a day or two instead of swinging back and
forth.

Its inner end is attached to an axle (_arbor_). If you hold the outer end still
and turn the axle, you wind the spring, which pulls the coils toward the axle.
Drag the slider under the next figure to try it.

[click]

[figure: The mainspring on an axle with a stud holding the outer end. It starts
at its rest shape, which is also drawn with a dashed line. A winding key lets
you wind it up.]

When wound away from its rest shape (the dashed line), the mainspring pushes
back, like the hairspring. A one-way ratchet stops the axle from spinning
backward, so the spring can only unwind from its outer end. Press the button
under the next figure to remove the stud and release the outer end.

[click]

[figure: The mainspring wound up, with its outer end held by a stud. When you
remove the stud, it whips around.]

Once you let go, the mainspring whips around and settles back into its rest
shape. All the energy you put in by winding comes out at once.

To harness that energy, we place the spring inside a toothed drum called the
_barrel_, with its outer end attached to the inside wall. So as the spring
unwinds, it has to turn the barrel. The toothed barrel, invented by Jean-Antoine
Lépine around 1760, is the watch's _first wheel_.

[click] Now we add the barrel to the watch. Press the button under the next
figure to see six hours pass in six seconds.

[figure 4: The mainspring in its barrel, driving the whole movement. Then six
hours pass in six seconds.]

As the mainspring pushes the barrel, the barrel's teeth drive the center wheel
and the rest of the gear train. The escapement paces the mechanism so everything
runs with precise timing, like clockwork. When the mainspring is fully unwound,
the watch stops.

[click] A real watch's mainspring has many more coils packed tightly together.
That makes it harder to see how it works, but it runs for much longer. Our
barrel turns once in six hours before it runs down, but a real watch's barrel
turns six or seven times. It runs for a day or two.

-->

<!-- handout

The hidden mechanism that's turning these gears is the _mainspring_. It's a
spiral spring, like the hairspring. But instead of swinging back and forth, it
unwinds slowly over a day or two.

Its inner end is attached to an axle. We'll hold the outer end and wind it.

[click]

[visual: A stud now holds the outer end of the mainspring, and a dashed line
shows its rest shape. A key turns the axle, and the spring winds in toward it.]

It keeps its length, so it winds toward the axle. The axle only turns one way,
so it can't unwind yet. Like the hairspring, when the mainspring is wound away
from its rest shape, it pushes back.

[click]

[visual: The stud disappears. The outer end of the spring whips around, and the
spring uncoils to its rest shape.]

We let go of the outer end. It whips around, releasing the energy we just put
in.

[click]

[visual: The view pulls back to the whole watch, which has no hour hand yet. The
mainspring is now inside the barrel, a wheel with teeth around its rim. Those
teeth mesh with a small gear on the center wheel's axle. A key winds the spring,
and the watch starts to run.]

To harness that energy, we attach its outer end to a wheel called the _barrel_.
The spring can only unwind by turning the barrel, which drives the other gears.
It's turning too slowly to see.

[click] In this time lapse, the mainspring pushes the barrel, and its teeth
drive the _center wheel_, which carries the minute hand. The escapement paces
the mechanism so everything runs with precise timing, like clockwork. When the
mainspring is fully unwound, the watch stops.

In this simplified model it only lasts 6 hours, but a typical watch runs for 40
hours when fully wound.

-->

<!--
- Like the Hairspring

- We'll hold the outside end.

[click]

Keeps its length.

Axle only turns one way.

Like hairspring, pushes back towards rest shape.

[click] Only way to unwind: outside end. Attach to inside of a wheel.

[click] Barrel's teeth drive the gear train.

Currently too slow to see

[click] Time lapse.

Barrel turns once, the minute hand six times, and the mainspring moves out to
the wall.
-->

---
# the whole watch as the Mainspring slide leaves it, but the hour hand, in
# its view (the movement in the slide band), so the step from it does not
# move the camera; tilt 20 at every click. While the camera is in on the
# motion works, all but the centre wheel and the minute hand is dimmed
# (docs/watch.md, "The Hour Hand slide")
art:
  &watch [
    &faint [
      barrel arbor,
      mainspring,
      barrel,
      centre pinion,
      escape wheel,
      escape pinion,
      escape arbor,
      fourth wheel,
      fourth pinion,
      fourth arbor,
      third wheel,
      third pinion,
      third arbor,
      balance wheel,
      balance staff,
      hairspring,
      collet,
      stud,
      roller,
      impulse jewel,
      pallet fork,
      seconds hand,
      chapter ring,
      case band,
      lug,
      crown,
      strap,
    ],
    &lit [centre wheel, centre arbor, minute hand, centre pivot],
  ]
artView:
  &movement [
    barrel,
    centre wheel,
    third wheel,
    fourth wheel,
    escape wheel,
    balance wheel,
    hairspring,
    stud,
  ]
artBand: slide
artTilt: 20
class: hour-hand
artClicks:
  # one wheel, 12 times slower: a pinion on the centre arbor (the cannon
  # pinion) and a wheel with 12 times its leaves. They fade in and flash.
  # Then the hour hand fades in, on that wheel's arbor: off centre
  1:
    art:
      [
        *watch,
        &oneStep [cannon pinion, one-step hour wheel],
        one-step hour hand,
      ]
    artFlash: *oneStep
    artAfterFlash: [one-step hour hand]
  # the one-step wheel, its hand and its pinion go; the camera zooms in on
  # the centre wheel, in the picture band, and then all but the centre wheel
  # and the minute hand dims
  2:
    art: *watch
    artView: [centre wheel]
    artBand: picture
    artDim: *faint
  # the cannon pinion and the minute wheel fade in, and flash: out, 3:1
  3:
    art: [*watch, &out [cannon pinion, minute wheel, minute arbor]]
    artFlash: [cannon pinion, minute wheel]
  # the minute pinion and the hour wheel fade in, and flash: back, 4:1
  4:
    art: [*watch, *out, &back [minute pinion, hour wheel]]
    artFlash: *back
  # the camera zooms back out, the dim ends, and the hour hand fades in, on
  # the hour wheel, in the middle
  5:
    art: [*watch, *out, *back, hour hand]
    artView: *movement
    artBand: slide
    artDim: false
clicks: 5
# In the article, each figure has a button that runs the watch 1440x
# faster, so that the hour wheel and the hour hand turn once in 30 s
# (docs/article.md)
article:
  1:
    speedUp: 1440
  4:
    speedUp: 1440
  5:
    speedUp: 1440
history: "Hour hand: c. 1350"
# The handout's pages (docs/handout.md): click 1 only adds; click 2 zooms in,
# and clicks 3 and 4 add; click 5 zooms out
handoutPages: [1, 4, 5]
---

# Hour Hand

From once an hour to twice a day

<!-- Click 0's text states the goal, and comes with the slide: nothing moves
or flashes at click 0. Each later text waits for the watch's change at its
click to end, with its flash (after-watch, style.css), as on the Gear Train
slide. Clicks 0 and 1's texts are about the one-step wheel, so they go with
it at click 2 (docs/watch.md, "The Hour Hand slide"). -->

<div v-click.hide="2" class="hh-sentence side-text">
  <div>Hour hand<br>12 times slower</div>
  <div v-click="1" class="after-watch">Off-center,<br>turning backwards</div>
</div>

<!-- The stages stay at click 5, dimmed, above the hour hand's text: a
recap, as on the Gear Train slide. -->

<div class="hh-sentence side-text" :class="{ 'hh-recap': $clicks >= 5 }">
  <div v-click="3" class="after-watch hh-stage text-dims">Out, 3 times<br>bigger/slower</div>
  <div v-click="4" class="after-watch hh-stage text-dims">
    <div>Back, 4 times<br>bigger/slower</div>
    <div>3 × 4 = 12 times slower</div>
  </div>
  <div v-click="5" class="after-watch">
    <div><span class="turn-time">Twice a day</span>,<br>centered & clockwise</div>
    <div>The hour hand!</div>
  </div>
</div>

<style>
/* The ring and the one-step hour wheel run behind the title and the text:
   the paper's outline keeps them legible, as on the Gear Train slide. */
.slidev-layout.hour-hand h1,
.slidev-layout.hour-hand h1 + p,
.slidev-layout.hour-hand .hh-sentence {
  -webkit-text-stroke: 6px var(--palette-background);
  paint-order: stroke fill;
}
/* The house's text beside a picture (side-text), at the Gear Train slide's
   left: 70 px right of the picture's right edge (the frontmatter's artRight). The fades are in
   longhands, which keep after-watch's delay. */
.slidev-layout.hour-hand .hh-sentence {
  left: 560px;
}
.slidev-layout.hour-hand .hh-sentence div + div {
  margin-top: 0.7em;
}
.slidev-layout.hour-hand .hh-sentence.slidev-vclick-target,
.slidev-layout.hour-hand .hh-sentence > .slidev-vclick-target:not(.text-dims) {
  transition-property: opacity;
  transition-duration: var(--text-fade);
}
/* At click 5 the stages dim (style.css, "TEXT DIMS"), as the Gear Train
   slide's do, when the hour hand's text fades in: after the watch's change
   (after-watch). Their fades come with text-dims. */
.slidev-layout.hour-hand .hh-recap > .hh-stage {
  --text-dim: var(--text-dimmed);
  transition-delay: var(--watch-end-delay, 0s);
}
</style>

<!-- article

Now we need to make the hour hand turn once every twelve hours, twelve times
slower than the minute hand. Going twelve times slower is quite practical with
one pair of gears, unlike 60 times for the minute hand. But if we did that, the
big gear's axle (_arbor_), and therefore the hour hand, would be off-center.
Worse, meshing gears turn in opposite directions, so the hour hand would turn
counterclockwise!

[nofigure] [click]

[figure 1: Our watch so far, with a small gear on the center wheel meshing with
a gear twelve times bigger. The hour hand is mounted on the big gear's axle, far
from the center of the watch.]

[click:2] Instead, we use the same two-step trick we used for the minute hand.
We attach a small gear (_pinion_) to the center wheel and mesh it with the
confusingly named _minute wheel_, which is three times bigger and off to the
side. Three times bigger means three times slower. Then we put another small
gear on the minute wheel to drive the _hour wheel_, which is four times bigger
and four times slower. The hour wheel sits in the middle of the case, right on
top of the center wheel. Three times four is twelve, so the hour wheel makes a
full turn every twelve hours, perfect for the hour hand.

[figure 4: The two pairs of gears close up. The minute wheel, the hour wheel,
and their small gears. The rest of the watch is dimmed.]

[click]

We can't attach the hour wheel to the same axle as the minute hand, since that
spins once an hour. Instead, we put a hollow tube (the _pipe_) over the minute
hand's axle and attach both the hour wheel and the hour hand to it. That way,
the hour and minute hands can both spin around the center of the dial while
turning at different speeds. There are two pairs of gears, and each pair
reverses the direction, so the hour hand turns clockwise.

And that's how a mechanical watch works! The next figure has the whole thing.
All three hands, driven by the mainspring and paced by the hairspring. Remember,
you can drag the figure to turn it and see the parts from the side.

[figure 5: The whole watch, with hour and minute hands in the middle, second
hand, mainspring, barrel, hairspring, balance wheel and all the gears.]

-->

<!-- handout

The last hand is the hour hand. We need it to turn once every 12 hours, 12 times
slower than the minute hand. Unlike a gear 60 times bigger for the minute hand,
one 12 times bigger is quite practical.

[click:2] So we use the same two-stage trick.

[click:3] And that's how a mechanical watch works!

-->

<!--
12 times slower/bigger is practical.

[click:2] Same two-step trick

[click:3] That's how a mechanical watch works!
-->

---
# A tour of the train with no text, from the motion works to the balance:
# the watch fills the slide. Each click is a stop. The camera moves, zooms,
# tilts and turns at the same time (artMove: together), and the mechanism
# runs at the stop's speed-up: the slower of the two parts that touch turns
# once in 30 s (watchLapse). The views put each touch at the middle of the
# slide (watch/whole-watch.ts; docs/watch.md, "The Whole Watch slide")
title: The Whole Watch
class: whole-watch after-watch
articleTitle: "A Tour of the Watch"
art: [all, cannon pinion, minute wheel, minute pinion, minute arbor, hour wheel]
artView: whole watch motion works
artFlash: [hour wheel, minute wheel, minute pinion]
artFlashAfterMove: true
watchUnwind: true
watchWind: true
artTilt: 30
artMove: together
watchLapse: 1440
watchTimeScale: true
artClicks:
  # Wind before moving here, even after a long pause at the first stop.
  # The barrel turns once in 6 hours.
  1:
    artView: whole watch barrel
    artFlash: [barrel, mainspring, barrel arbor]
    watchLapse: 720
    watchWind: true
  # the barrel's teeth on the centre pinion, low, from about 3:40
  2:
    artView: whole watch barrel touch
    artFlash: [barrel, centre pinion]
    artTurn: 80
    artTilt: 80
  # back up over the movement: the centre wheel on the third pinion, with
  # the next touch behind it, as at each stop from here. From here the hour
  # hand moves too slowly to pass over a touch during a stop, so it goes
  # when the camera arrives; the minute hand, the centre wheel's own, stays
  # one stop more
  3:
    artView: whole watch centre touch
    artFlash: [centre wheel, third pinion]
    artTurn: -10
    artTilt: 45
    watchLapse: 120
    artHide: [hour hand]
    artGoLater: [hour hand]
  4:
    artView: whole watch third touch
    artFlash: [third wheel, fourth pinion]
    artTurn: 15
    watchLapse: 15
    artHide: [hour hand, minute hand]
    artGoLater: [minute hand]
  # the fourth wheel turns once in 30 s, the escape wheel once in 15 s
  5:
    artView: whole watch fourth touch
    artFlash: [fourth wheel, escape pinion]
    artTurn: 75
    watchLapse: 2
  # from here, the mechanism at its own speed
  6:
    artView: whole watch pallet
    artFlash: [escape wheel, pallet fork]
    artTurn: 90
    watchLapse: 1
  7:
    artView: whole watch jewel
    artFlash: [impulse jewel, pallet fork]
  # where the Hairspring slide shows it, on the left
  8:
    artView: hairspring
    artFlash:
      [
        balance wheel,
        balance staff,
        hairspring,
        collet,
        stud,
        roller,
        impulse jewel,
      ]
    artTurn: 0
    artTilt: 20
    watchTimeScale: false
clicks: 8
---

<script setup>
// One caption per stop, from the speaker notes, for those who read more
// easily than they listen (docs/watch.md, "The Whole Watch slide"). Each is HTML:
// a part's name is in italics the first time it is on the screen.
const captions = [
  "The <em>minute wheel</em> drives the <em>hour wheel</em> and the hour hand.",
  "The <em>mainspring</em> drives the <em>barrel</em>.",
  "The barrel drives the <em>center wheel</em> and the minute hand.",
  "The center wheel drives the <em>third wheel</em>.",
  "The third wheel drives the <em>fourth wheel</em> and the second hand.",
  "The fourth wheel drives the <em>escape wheel</em>.",
  "The pallet stops the escape wheel, and each tooth lands with a tick.",
  "The <em>impulse jewel</em> hits the pallet and rocks it.",
  "The balance wheel and the hairspring set the rate.",
];
</script>

<!-- Each caption shows at its stop only: the next stop's picture no longer
agrees with it. It waits for the camera and the flash (after-watch; the
first, at click 0, waits by the slide's class). The first is apart, because
Slidev reads a range that starts at click 0 as one that starts at click 1. -->

<div v-click.hide="1" class="whole-watch-caption after-watch" v-html="captions[0]" />
<div
  v-for="stop in captions.length - 1"
  :key="stop"
  v-click="[stop, stop + 1]"
  class="whole-watch-caption after-watch"
  v-html="captions[stop]"
/>

<style>
/* At the bottom, between the left edge and the time scale in the lower
   right corner, in ink with the paper's outline, as the time scale. */
.slidev-layout.whole-watch .whole-watch-caption {
  position: absolute;
  left: 150px;
  right: 150px;
  bottom: 20px;
  text-align: center;
  font-size: 22px;
  line-height: 1.25;
  -webkit-text-stroke: 6px var(--palette-background);
  paint-order: stroke fill;
  transition-property: opacity;
  transition-duration: var(--text-fade);
}
</style>

<!-- article

This tour plays on its own, retracing our steps from the hour hand back to the
hairspring. The time scale in the corner shows how fast each segment runs
compared to real time.

[figure 0-8 play: A tour of the watch's train, from the motion works to the
balance wheel, one touch at a time.]

The _minute wheel_ drives the _hour wheel_, which holds the hour hand.

[click] The wound _mainspring_ drives the _barrel_.

[click] The barrel drives the _center wheel_, which holds the minute hand.

[click] The center wheel drives the _third wheel_.

[click] The third wheel drives the _fourth wheel_, which holds the second hand.

[click] The fourth wheel drives the _escape wheel_.

[click] The _pallet fork_ lets the escape wheel turn one tooth at a time, making
the ticking sound.

[click] The pallet fork rocks when the _impulse jewel_ strikes it.

[click] The _balance wheel_ and _hairspring_ swing back and forth, setting the
precise timing of the whole watch.

[endcaptions]

For centuries, building an accurate watch was a matter of life and death, both
for the people who relied on them and for the people who built them.
[Part 2](../2/) tells those stories.

-->

<!-- handout

[visual: The gears under the watch's hands, close up, from an angle. The small
gear in the middle of the minute wheel pushes the hour wheel. The hour wheel
turns around the same center as the minute hand, and carries the hour hand.]

We'll retrace our steps from the hour hand back to the hairspring. The time
scale in the corner shows how much each segment is sped up.

[click]

[visual: The barrel, close up, with the mainspring coiled inside it. The spring
uncoils, and the barrel turns with it.]

[click]

[visual: The barrel from low down, almost edge-on. Its teeth push the small gear
on the center wheel's axle. The minute hand, on the same axle, sweeps around
above them.]

[click]

[visual: Back above the watch, looking down at an angle. The center wheel's
teeth push the small gear in the middle of the third wheel, which turns faster
and in the opposite direction.]

[click]

[visual: The third wheel's teeth push the small gear in the middle of the fourth
wheel. The second hand is on the fourth wheel's axle and sweeps around with it.]

[click]

[visual: The fourth wheel's teeth push the small gear on the escape wheel's
axle. The second hand passes over both wheels.]

[click]

[visual: The pallet fork, seen from the escape wheel's side. As the fork rocks,
its two red pallet stones take turns catching the escape wheel's teeth, so the
wheel turns in steps.]

[click]

[visual: The other end of the pallet fork, where its two prongs reach over the
middle of the balance wheel. At each swing, the red jewel on the balance wheel
passes between the prongs and knocks the fork to its other side.]

[click]

[visual: The view pulls back to the balance wheel, swinging back and forth on
its hairspring. To its right are the pallet fork, the escape wheel and the
second hand, all moving in time with it.]

-->

<!--
Quick recap, from the hour hand back to the hairspring.

- Time scale in corner: time lapse

[click]
-->

---
# the cover's picture, as on Mechanical Marvels. The step from the Whole
# Watch slide's last click moves in order (the default artMove), the reverse of
# the step from Mechanical Marvels to the Hairspring slide: the motion works
# fade out, the hands that the Whole Watch slide hid fade in, the camera tilts to
# 0, and then it zooms out
layout: section
side: left
eyebrow: PART 2
art: all
artView: cover
artMoveAlso: [hour hand, minute hand]
articleTitle: "When Watches Meant Life or Death"
articleSubtitle: "A carpenter, train wrecks, and radium poisoning"
articleDocumentTitle: "A Carpenter, Train Wrecks, and Radium Poisoning: When Watches Meant Life or Death"
articleDescription: "How watches changed the world: longitude at sea and John Harrison’s thirty-year quest, a deadly train wreck, the first watch factory, and the Radium Girls."
articlePost: "https://martincmartin.com/2026/12/16/when-watches-meant-life-or-death/"
# the page of Part 2 starts with the watch, whole, as the cover's figure
# does (docs/article.md, "The pages")
article:
  0:
    view: centred cover
---

# Meant Life or Death

<!-- article

[figure: The whole watch, running: its wheels, its balance wheel and its hands,
inside the case.]

In [Part 1](../1/), we looked at how mechanical watches work. For centuries,
getting the time right could save lives, starting on the open ocean.

-->

<!-- handout

For centuries, building accurate watches was a matter of life and death, both
for the people who relied on them and for the people who built them.

-->

<!--
- For centuries, an accurate watch was a matter of life and death.

- Both for the people who relied on them and for the people who built them.
-->

---
# Part 2's stories, on the globe and its story maps (docs/globe.md). The
# camera flies from South America to Cape Noir; a click names the story
# map's marks (globeLeg, globeMarks), and each step draws them after the
# camera has come. The labels are at the marks they name (MapLabel.vue);
# "Estimated position", which the next clicks measure from, stays, dimmed,
# until "Latitude: correct". "400 miles" names the gap in the article's
# figure only (figure-only): in the talk, the punchline says it
class: story-map
art: [globe]
artView: south america
artClicks:
  1: { artView: cape noir, artMove: fly, globeMarks: [estimated, scale] }
  2: { globeLeg: cliffs }
  3: { globeMarks: [estimated, scale, parallel] }
  4: { globeMarks: [estimated, scale, parallel, gap] }
clicks: 5
hide: true
---

# Age of Sail: Longitude Is a Guess

Around Cape Horn, then heading north, 1741

<MapLabel v-click.hide="1" view="south america" :on="[-58, -12]" centred>South America</MapLabel>

<MapLabel v-click.hide="1" view="south america" :on="[-67.27, -55.98]" :offset="[-203, -66]" :points-to="[-67.27, -55.98]" :stop="17">Cape Horn</MapLabel>

<MapLabel v-click="[1, 3]" class="after-watch" view="cape noir" mark="estimated" :offset="[-105, -76]" :dimmed="$clicks >= 2">Estimated position</MapLabel>

<MapLabel v-click="[2, 3]" class="after-watch" view="cape noir" leg="cliffs" :offset="[-270, -104]"><div class="shout">Cliffs!</div>2 a.m., 2 miles ahead</MapLabel>

<MapLabel v-click="[3, 4]" class="after-watch" view="cape noir" mark="estimated" :offset="[60, -50]">Latitude: correct</MapLabel>

<MapLabel v-click="4" class="figure-only" view="cape noir" mark="estimated" :offset="[215, 66]" centred>400 miles</MapLabel>

<BigWords v-click="5">Longitude<br><em>400 miles</em> off</BigWords>

<!-- article

[figure: The globe shows South America, with Cape Horn at its southern tip.]

In April 1741, George Anson's squadron rounded Cape Horn and turned north into
the Pacific. They estimated they were safely hundreds of miles from the coast.

But around 1--2 a.m. on April 14, 1741, the weather suddenly cleared, and
moonlight revealed cliffs only two miles away. The ships were heading straight
toward them. If the clouds had stayed, they could easily have wrecked on the
rocks.

[click:5]

[figure: A map of Cape Noir shows a ship near the cliffs. A dashed ship marks
its estimated position to the west. A bracket measures the gap between them.]

_Latitude_, how far north or south you are, they could find from the height of
the Sun at noon or the angle of the North Star. But _longitude_ is their
position east or west. Throughout most of the age of sail, it was a guess.

-->

<!--
Rounding Cape Horn, heading north

[click:2] Weather suddenly cleared

- If weather hadn't cleared, could easily have wrecked

[click] Latitude is north-south

[click] Longitude is east-west
-->

---
# South America first, so that the audience knows where the next story
# is; the camera comes from the section's watch. The Hunt for Juan
# Fernández slide flies from here to the island's map
class: story-map
art: [globe]
artView: south america
---

# Age of Sail: Longitude Was Guesswork

<MapLabel view="south america" :on="[-58, -12]" centred>South America</MapLabel>

<!-- article

[nofigure]

From the mid-1400s on, sailors could find their _latitude_ (north-south) from
the height of the sun at noon or, at night in the northern hemisphere, from the
height of the North Star. But they had no reliable way to tell their _longitude_
(east-west) at sea. Ships could be 500 miles or more off course.

-->

<!-- handout

[visual: A globe with South America in the middle, the Pacific on the left, the
Atlantic on the right, and the west coast of Africa at the right edge.]

Sailors could tell _latitude_ (north-south) from the height of the Sun at noon
or the height of the North Star. But they had no reliable way to tell their
_longitude_ (east-west) at sea. Ships could be 500 miles or more off course.

-->

<!--
Sailors could tell _latitude_ (north/south), but not _longitude_ (east/west).

- Could be >500 miles off course.
-->

---
# The camera flies from South America (the slide before) to the island's
# map, with the ship at the bottom of it and the stakes beside it; each
# click sails a leg, a day at sea to each dot (globe/stories.ts). No label
# names the island: the map shows it only when the ship finds it. The
# slide is told by its map, with a few words at each click, so its labels
# from the east leg on stay, dimmed, to its end (docs/slide-patterns.md,
# "Text dims"). The stakes leave as the ship sails north; the question
# leaves when the east leg answers it. The count of deaths ticks with the
# dots. "Sail to latitude" fades in with the parallel that it names
# (docs/globe.md, "The words")
class: story-map
art: [globe]
artView: juan fernandez
artMove: fly
globeLeg: south
globeMarks: [scale]
artClicks:
  1: { globeLeg: start, globeMarks: [scale, parallel] }
  2: { globeLeg: east, globeMarks: [scale, parallel, wind, count] }
  3: { globeLeg: west }
  4: { globeLeg: found, globeMarks: [scale, parallel, wind, count, islands] }
clicks: 5
handoutReplaces: [3]
---

# Hunt for Juan Fernández Island, 1741

<MapLabel v-click.hide="1" view="juan fernandez" leg="south" :offset="[50, -62]">Scurvy killing<br>4–6 sailors a day</MapLabel>

<MapLabel v-click="[1, 2]" class="lingers" view="juan fernandez" :offset="[16, 152]">Sail to latitude.<br>Then east or west?</MapLabel>

<MapLabel v-click="2" class="after-watch" view="juan fernandez" :offset="[420, 251]" :dimmed="$clicks >= 3">2 days east</MapLabel>

<MapLabel v-click="2" class="after-watch" view="juan fernandez" :offset="[696, 262]" :dimmed="$clicks >= 3">Chile:<br>an enemy coast</MapLabel>

<MapLabel v-click="3" class="after-watch" view="juan fernandez" :offset="[340, 360]" :dimmed="$clicks >= 4">9 days back</MapLabel>

<BigWords v-click="5">Not knowing longitude<br><em>costs 70–80 lives</em></BigWords>

<!-- article

In May 1741, HMS _Centurion_, Commodore George Anson's flagship, was off the
west coast of South America heading north. It was low on fresh water and
provisions, with scurvy ravaging the crew. Their survival depended on finding
Juan Fernández Island, off the coast of Chile. They used a common tactic,
sailing north to the island's latitude and then heading east or west along it.
Sailors called this _running down the latitude_.

[figure 0-1: A ship, with a label "Scurvy killing 4–6 sailors a day", travels
north to a horizontal dashed line, with a label "Sail to latitude. Then east or
west?"]

When they reached the island's latitude, Anson thought he saw land to the west,
but his officers thought it was a cloud. With scurvy killing four to six sailors
a day, they decided to sail east. Two days later they saw land, but it wasn't
the island they desperately needed. It was Spanish Chile, enemy territory.

[figure 1-4: A ship searches east then west between Chile and Juan Fernández.
Its route gains a dot for each day at sea. A scurvy death count rises as the
ship sails.]

[click:3]

They turned around and headed west. With unfavorable winds, it took them nine
days to sail back the distance they had covered in just two days.

[click:2]

[nofigure]

At dawn on the twelfth day, they finally saw the island. Not knowing their
longitude sent them on a detour that cost 70 to 80 lives. They had been only a
few hours from the island when they turned the wrong way.

-->

<!-- handout

[visual: A map of the west coast of South America, with the Pacific on the left.
A small sailing ship is at the bottom of the map, heading north. No island is in
sight.]

In 1741, HMS _Centurion_, Commodore George Anson's flagship, was low on fresh
water and provisions, with scurvy ravaging the crew. Their survival depended on
finding Juan Fernández Island. They used a common tactic, sailing north to the
island's latitude and then heading east or west along it. Sailors called this
_running down the latitude_.

[click]

[visual: The ship sails north to a horizontal dashed line, the latitude of the
island.]

When they reached the island's latitude, Anson thought he saw land to the west,
but his officers thought it was a cloud. With scurvy killing four to six sailors
a day, they sailed east.

[click]

[visual: The ship sails east along the dashed line, almost to the coast of
Chile, with the wind behind it. A dot on its track marks each day, and the death
count climbs.]

Two days later, when they saw land, it wasn't the island. It was Spanish Chile,
enemy territory.

[click]

[visual: The ship turns back and sails west, against the wind. The dots for
these nine days are much closer together than those of the two days east. The
track ends just past the point where the ship first turned east.]

They turned around and headed west. With unfavorable winds, it took them nine
days to sail back the distance they had covered in just two days.

[click]

[visual: Two small islands appear on the dashed line. The nearer one is just
west of the point where the ship first turned east. The ship sails the last
short stretch to them.]

At dawn on the twelfth day, they finally saw the island.

[click]

The detour cost 70 to 80 lives. They had been only a few hours from the island
when they turned the wrong way.

-->

<!--
1741, Commodore George Anson. Low on food and water.
-->

---
# the flight across the Atlantic, longer than the others: a flight's time
# is its length (webgl/flight.ts). The Channel's labels say where in the
# world; "Estimated position" stays, dimmed, until the bracket measures from
# it
class: story-map
art: [globe]
artView: channel
artMove: fly
artClicks:
  1: { artView: scilly, globeMarks: [estimated, scale] }
  2: { globeLeg: wreck }
  3: { globeMarks: [estimated, scale, gap] }
clicks: 4
hide: true
---

# Admiral Shovell Sails Home, 1707

<MapLabel v-click.hide="1" view="channel" :on="[-4, 49.55]" centred>English Channel</MapLabel>

<MapLabel v-click.hide="1" view="channel" :on="[-1.6, 51.2]" centred>England</MapLabel>

<MapLabel v-click.hide="1" view="channel" :on="[0.4, 48.7]" centred>France</MapLabel>

<MapLabel v-click.hide="1" view="channel" :on="[-6.32, 49.93]" :offset="[-172, 80]" :points-to="[-6.32, 49.93]" :stop="17">Isles of Scilly</MapLabel>

<MapLabel v-click="[1, 2]" class="after-watch" view="scilly" mark="estimated" :offset="[-48, -76]">21 ships</MapLabel>

<MapLabel v-click="[1, 3]" class="after-watch" view="scilly" :dimmed="$clicks >= 2" mark="estimated" :offset="[-150, 52]">Estimated position</MapLabel>

<MapLabel v-click="[2, 3]" class="after-watch" view="scilly" :on="[-6.3972, 49.8656]" :offset="[60, 10]">In the dark: the rocks<br>of Scilly!</MapLabel>

<BigWords v-click="4">4 warships lost,<br>over <em>1,400 lives</em></BigWords>

<!-- article

[figure: The globe shows the English Channel between England and France.]

Thirty-four years earlier, Admiral Shovell's fleet was sailing home from the
Mediterranean. Twenty-one ships approached the English Channel in poor weather.

[click]

On October 22, 1707, the fleet's estimated position lay south and west of the
Isles of Scilly. The ships sailed on.

[click]

At about 8 p.m., in the dark, the flagship struck the rocks of Scilly.

[click]

The fleet was farther north and east than its navigators thought. The gap
between the ships' estimated and actual positions was now a line to the rocks.

[click]

[figure: A map of Scilly shows the ship at the rocks. A dashed ship marks its
estimated position to the southwest. A bracket joins the two positions.]

Four warships sank. More than 1,400 lives lost.

> [!aside] A disputed cause
> The
> [Royal Museums Greenwich account](https://www.rmg.co.uk/collections/objects/rmgc-object-140657)
> discusses errors in navigation, compasses, and weather. The cause remains
> disputed. This map shows the position error; it does not establish one cause
> for the wreck. The museum also finds no firm evidence that this disaster
> caused the Longitude Act.
> [Accounts of the disaster](https://en.wikipedia.org/wiki/Scilly_naval_disaster_of_1707)
> give death tolls from 1,400 to more than 2,000.

-->

<!--
The English Channel, and the Isles of Scilly.

[click] 21 ships, and where they thought they were.

[click] In the dark: the rocks of Scilly.

[click] The gap.

[click] 4 warships lost, over 1,400 lives.
-->

---
# Words on two cards, with no picture: the audience knows what 35 miles is
# (docs/slide-patterns.md, "A slide of words")
layout: full
class: act-prizes
clicks: 2
# Each click only adds: one page in the handout (docs/handout.md)
handoutPages: [2]
---

# The Longitude Prize, 1714

<div class="act-cards">
  <BigWords v-click class="card">70 miles<br>1°<br>£10,000<br>~$2.3 M<small> today</small></BigWords>
  <BigWords v-click class="card">35 miles<br>½°<br>£20,000<br>~$4.6 M<small> today</small></BigWords>
</div>

<style>
.act-prizes {
  padding: 40px 34px 36px; /* "~$4.6 M today" needs the width, on one line */
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.act-prizes h1 {
  margin: 0; /* the flex gap spaces it */
}
.act-cards {
  margin: auto 0; /* centered in the room under the title */
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
</style>

<!-- article

Thirty years before Anson's ordeal, a string of maritime disasters pushed the
British Parliament to pass the Longitude Act in 1714. It offered a fortune for a
method to reliably find longitude at sea. If you could find your longitude to
within 70 miles, you'd get £10,000. Within 35 miles (half a degree), the prize
doubled to £20,000, roughly $4.6 million in 2026.

[nofigure]

[click]

[click]

[figure: Two cards side by side. 70 miles, one degree, £10,000. 35 miles, half a
degree, £20,000.]

-->

<!-- handout

Thirty years earlier, a string of maritime disasters pushed the British
Parliament to pass the Longitude Act in 1714. It offered a fortune for a method
to reliably find longitude at sea. Anyone could enter.

-->

<!--
30 years earlier.

Britain's Parliament

Anyone can enter.
-->

---
# The camera stays with the Sun, so the Earth's turn is a move of the camera
# between views, one hour apart: each click turns it by one meridian (docs/globe.md,
# "The Longitude From Time slide")
class: noon-later
art: [globe, noon]
artView: noon in greenwich
artClicks:
  1: { artView: noon an hour later, artMove: together }
  2: { artView: noon at the ship, artMove: together }
clicks: 3
# The handout's pages (docs/handout.md): clicks 1 and 2 turn the Earth;
# click 3 only adds
handoutPages: [0, 1, 3]
---

# Longitude From Time

Noon comes later

<NoonSky />

<div class="noon-sentence side-text">
  <div class="noon-paragraph text-dims">Noon at Greenwich, 0°</div>
  <div v-click="1" class="noon-paragraph text-dims after-watch">Earth turns 15°/hour</div>
  <div v-click="2" class="noon-paragraph text-dims after-watch">Noon at ship<br>2 p.m. Greenwich</div>
  <div v-click="3" class="noon-paragraph text-dims">Hours × 15° = Longitude</div>
</div>

<style>
/* The house's text beside a picture (side-text). Each click adds a
   paragraph, and the ones before it dim (style.css, "TEXT DIMS"). */
.slidev-layout.noon-later .noon-sentence {
  left: 570px;
}
.slidev-layout.noon-later .noon-paragraph + .noon-paragraph {
  margin-top: 0.7em;
}
.slidev-layout.noon-later
  .noon-paragraph:has(~ .noon-paragraph:not(.slidev-vclick-hidden)) {
  --text-dim: var(--text-dimmed);
}
</style>

<!-- article

What does this have to do with watches? Noon comes to different places at
different times, which is why we have time zones. When it's noon at the Royal
Observatory in Greenwich, England (defined as 0° longitude), a ship 30° to the
west hasn't reached noon yet. Press the buttons below the next figure to advance
time by an hour.

[figure 0-2: A globe from above the Equator, with the Atlantic in the middle and
a meridian every 15 degrees. The Sun is under the globe, and a line runs from
the pole down the meridian through Greenwich. It is noon in Greenwich, and a
clock beside the globe says so. The ship is 30 degrees to the west. The other
two steps advance time by one hour each.]

[click]

[click] [nofigure]

The Earth turns 360° in 24 hours, which is 15° per hour, so it takes two hours
for noon to reach the ship. The Sun is highest in the sky at local noon, which
is how sailors tell when it's noon. So if our ship could carry a watch that
keeps Greenwich time, at local noon it would read 2 p.m. In general, the
difference in hours between local time and your Greenwich watch, times 15, gives
you your longitude.

[click] [nofigure]

-->

<!-- handout

[visual: A globe from above the Equator, with the Atlantic in the middle and a
meridian every 15 degrees. The Sun is under the globe, and a line runs from the
pole down the meridian through Greenwich. It is noon in Greenwich, and a clock
beside the globe says so. The ship is 30 degrees to the west.]

What does this have to do with watches? Noon comes to different places at
different times, which is why we have time zones. When it's noon at the Royal
Observatory in Greenwich, England, a ship 30° to the west hasn't reached noon
yet.

[click]

[visual: One hour later, the Earth has turned 15 degrees. The noon line now runs
down the meridian 15 degrees west of Greenwich, and the clock that keeps
Greenwich time says 1 o'clock. The noon line has not reached the ship yet.]

The Earth turns 360° in 24 hours, which is 15° per hour, so it takes two hours
for noon to reach the ship.

[click]

[visual: After another hour, the Earth has turned 15 degrees more. The noon line
now runs through the ship, 30 degrees west of Greenwich, and the Greenwich clock
says 2 o'clock.]

Sailors tell local noon by watching for the Sun's highest point in the sky. So
if our ship could carry a watch that keeps Greenwich time, at local noon it
would read 2 p.m.

[click]

In general, the difference in hours between local time and your Greenwich watch,
times 15, gives you your longitude.

-->

<!--
Have to do with watches?

Earth turns east. Why we have time zones.

Greenwich, the G in GMT.

[click:2] Noon at the ship, clock says 2 p.m.

[click] Hours behind Greenwich

IF ASKED: Solar noon runs up to about 16 minutes ahead of or behind a steady
clock through the year: navigators corrected for it with a table, the _equation
of time._
-->

---
# One column, read down as a sum, and nothing dims
# (docs/slide-patterns.md, "A slide of words"). In the article, no heading: its
# prose goes on under Longitude From Time's
layout: full
class: seconds-a-day
clicks: 1
articleTitle: false
# Each click only adds: one page in the handout (docs/handout.md)
handoutPages: [1]
---

# How Accurate Did the Watch Need to Be?

<div class="seconds-sum side-text">
  <div>Clock ±2 min for ½°</div>
  <div v-click="1">
    <div>Over 6 weeks at sea</div>
    <div class="seconds-number">±3 sec a day</div>
    <div class="seconds-caption">to win £20,000</div>
  </div>
</div>

<style>
/* The house's text (side-text), in one column, centred on the slide. It reads
   down as a sum: the clock's limit and the voyage give the number. Nothing dims:
   the number's size and accent show what is new, and the lines above it say
   what it measures. */
.slidev-layout.seconds-a-day .seconds-sum {
  left: 0;
  right: 0;
  align-items: center;
  text-align: center;
}
/* A punchline's type (components/BigWords.vue). */
.slidev-layout.seconds-a-day .seconds-number {
  @apply font-serif;
  margin-top: 0.3em;
  font-size: 76px;
  line-height: 1.05;
  color: var(--palette-accent);
}
.slidev-layout.seconds-a-day .seconds-caption {
  margin-top: 8px; /* clear of the y's descender */
  font-size: 28px;
  line-height: 1.2;
}
</style>

<!-- article

To win the Longitude Act's top prize, you need to compute the longitude to
within half a degree. That's two minutes' accuracy over the entire voyage, so
for a six-week (42-day) voyage, the watch can only gain or lose _3 seconds_ a
day.

[nofigure]

[click]

[nofigure]

-->

<!-- handout

To win the Longitude Act's top prize, you had to compute the longitude to within
half a degree. The Earth turns 1° every 4 minutes, so that's two minutes'
accuracy over the entire voyage.

[click]

So for a six-week voyage, the watch could only gain or lose _3 seconds_ a day.
That's 0.003% error, 99.997% accuracy.

-->

<!--
60 minutes ÷ 15 degrees: 4 min/degree.

[click] 42 days

0.003% error, 99.997% accuracy.

How hard could that consistency be?
-->

---
# His words are the picture, in a script like the record's hand, but larger
# and thicker, with a short note in plain type beside each reason
# (docs/slide-patterns.md, "A quotation in handwriting")
class: newton-1714
clicks: 3
# The handout's text starts again at click 1, so click 0 has a page of its
# own; clicks 2 and 3 only add (docs/handout.md)
handoutPages: [0, 3]
handoutReplaces: [1]
---

# Sir Isaac Newton’s Doubts, 1714

<div class="newton-words side-text">
  <div class="newton-row text-dims">
    <div class="script-1714">by reason of the motion of a Ship,</div>
    <div>jolts the balance</div>
  </div>
  <div v-click="1" class="newton-row text-dims">
    <div class="script-1714">the variation of heat &amp; cold,</div>
    <div>±1 °F: ±6 sec/day</div>
  </div>
  <div v-click="2" class="newton-row text-dims">
    <div class="script-1714">wet and dry, …</div>
    <div>rust</div>
  </div>
  <div v-click="3" class="newton-verdict script-1714">such a Watch hath not yet been made.</div>
</div>

<style>
/* The script is the article's pull quote's too (`script-1714`, style.css). Two
   columns, centred on the slide: his words, right-aligned, and a note in the
   house's text beside each, on its baseline. Each row is a subgrid, so that a
   click shows and dims the words and the note together. */
.slidev-layout.newton-1714 .newton-words {
  left: 0;
  right: 0;
  display: grid;
  grid-template-columns: auto auto;
  column-gap: 36px;
  justify-content: center;
  align-content: center;
}
.slidev-layout.newton-1714 .newton-row {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
  align-items: baseline;
}
.slidev-layout.newton-1714 .newton-row > .script-1714 {
  text-align: right;
}
.slidev-layout.newton-1714 .newton-row:has(~ :not(.slidev-vclick-hidden)) {
  --text-dim: var(--text-dimmed);
}
.slidev-layout.newton-1714 .newton-verdict {
  grid-column: 1 / -1;
  color: var(--palette-accent);
}
</style>

<!-- article

In 1714, Parliament consulted Sir Isaac Newton, the most famous scientist alive,
on the longitude problem. He said a watch that keeps exact time was one way to
find longitude. But:

> [!quote script-1714]
> by reason of the motion of a Ship,
> the variation of heat & cold, wet and dry, …
> _such a Watch hath not yet been made._

[nofigure]

[click]

[nofigure]

[click]

[nofigure]

[click]

[nofigure]

On land, pendulum clocks were far more accurate than watches, because
temperature changed their rate a twentieth as much as a steel hairspring's, and
their heavier mass was less affected by friction. But at sea, a ship rolls and
pitches, making pendulums useless. A watch's _balance wheel_ swings on a
_hairspring_ instead, but each roll still jostles it.

Heat is worse. As a steel hairspring warms, it gets softer, and the watch loses
6 seconds a day for each degree Fahrenheit. A temperature change of more than
half a degree is past the prize's limit of 3 seconds a day. On a voyage from the
tropics to the English cold, the animal and vegetable oils that lubricated the
watch went rancid in the heat and thickened in the cold. Salt spray rusts
ordinary steel, and stainless steel wasn't invented for another 200 years.

-->

<!-- handout

In 1714, Parliament consulted Sir Isaac Newton, the most famous scientist alive,
on the longitude problem. He said a watch that keeps exact time was one way to
find longitude.

On land, pendulum clocks were far more accurate than watches, because
temperature changed their rate a twentieth as much as a watch's, and their
heavier pendulums were less affected by friction. But at sea, a ship rolls and
pitches, making pendulums useless. A watch's _balance wheel_ swings on a
_hairspring_ instead, but each roll still jostles it.

[click]

Heat is worse. As a steel hairspring warms, it gets softer, and the watch loses
6 seconds a day for each degree Fahrenheit. A temperature change of more than
half a degree is already past the prize's limit of 3 seconds a day. On a voyage
from the tropics to the English cold, the animal and vegetable oils that
lubricated the watch went rancid in the heat and thickened in the cold.

[click]

Salt spray rusts ordinary steel, and stainless steel wasn't invented for another
200 years.

-->

<!--
Most famous living scientist.

No pendulum

[click] Heat weakens steel.

Animal/vegetable oils thicken/go rancid.
-->

---
# A picture on the left, and the words on the right (../docs/slide-layout.md).
# The click adds his wooden clocks, and the words before it dim. H1 is not
# here: the next slide starts with it. The painting's scan and its tones are
# in tasks/2026-11-12-harrison-portrait/PLAN.md. The painting is `in-figure`:
# the article's figure shows it alone (docs/article.md, "What a figure shows").
layout: full
class: john-harrison
clicks: 1
# Each click only adds: one page in the handout (docs/handout.md)
handoutPages: [1]
---

# John Harrison: A Carpenter’s Side Project

<img class="harrison-portrait bleed in-figure" src="/harrison/portrait.jpg" alt="John Harrison, seated, in a brown coat and a white wig, holding a watch, with a large clock in a glass case behind him, in a painting of about 1767.">
<CornerCredit at="photo">Painting: Thomas King, c. 1767</CornerCredit>

<div class="harrison-words side-text">
  <div class="harrison-paragraph text-dims">Village carpenter<br>Self-taught in clocks</div>
  <div v-click="1" class="harrison-paragraph text-dims">Wooden clock, 1722<br>Still running today</div>
</div>

<style>
/* The painting bleeds (the house's `bleed`), at its own shape. The title
   stands on the dark paint, in its outline. */
.slidev-layout.john-harrison {
  --photo-width: 443px;
}
.slidev-layout.john-harrison .harrison-words {
  left: 482px;
}
/* The house's text beside a picture (side-text). The click adds a
   paragraph, and the one before it dims (style.css, "TEXT DIMS"). */
.slidev-layout.john-harrison .harrison-paragraph + .harrison-paragraph {
  margin-top: 0.7em;
}
.slidev-layout.john-harrison
  .harrison-paragraph:has(~ .harrison-paragraph:not(.slidev-vclick-hidden)) {
  --text-dim: var(--text-dimmed);
}
</style>

<!-- article

[nofigure]

[click]

[figure: A painting of John Harrison, seated, with a watch in his hand. Behind
him, in the shadows, a large clock in a glass case.]

> [!credit]
> Painting by Thomas King, about 1767.
> [Public domain](<https://commons.wikimedia.org/wiki/File:John_Harrison_(Gem%C3%A4lde)_01.jpg>).

Around the time Parliament consulted Newton, John Harrison, a village carpenter
by trade, was teaching himself to build clocks. Starting in 1713 he built his
first clocks, almost entirely of wood. Clocks had to be stopped to be cleaned
and oiled, so he made the bearings from _lignum vitae_, a tropical hardwood that
oils itself.

> [!aside] What is in the painting?
>
> Behind him is his third attempt at a marine clock, in its traveling case. In
> his hand is a 1753 watch made to his design by John Jefferys.

In about 1722, he built a wooden clock for the tower at Brocklesby Park, in
Lincolnshire. Over 300 years later, it still runs without oil.

-->

<!-- handout

> [!credit]
> [John Harrison,](<https://commons.wikimedia.org/wiki/File:John_Harrison_(Gem%C3%A4lde)_01.jpg>)
> Thomas King, c. 1767. Public domain.

Around the time Parliament consulted Newton, John Harrison, a village carpenter
by trade, was teaching himself to build clocks. Starting in 1713, he built his
first clocks, almost entirely of wood. Clocks had to be stopped to be cleaned
and oiled, so he made the bearings from _lignum vitae_, a tropical hardwood that
oils itself.

[click]

In about 1722, he built a wooden clock for the tower at Brocklesby Park, in
Lincolnshire. Over 300 years later, it still runs without oil.

-->

<!--
It started as a side project, and it changed the world.

[click] over 300 years later.

IF ASKED: The portrait shows H3 behind him and a 1753 watch by John Jefferys in
his hand, not H4.

Began as side project; from 1737 the Board of Longitude paid him.
-->

---
# One bar to a clock, all on one scale of years (components/ClockBar.vue). Each
# photo shows large, then docks at the start of its bar: H1 alone, H2 and H3
# together, then H4 (docs/slide-patterns.md, "A timeline can be a slide's
# picture"). The large frames have each picture's own aspect ratio.
layout: full
class: four-clocks
clicks: 5
handoutReplaces: [3]
---

# Thirty Years, Four Tries

Same time, every tick, on a rolling ship

<script setup>
// The clocks, from the top row down. A clock dims when the next clocks after it
// show large, as the focus moves to them, so clocks that dock together stay
// bright together and dim together.
const clocks = [
  {
    picture: "harrison/h1.jpg", alt: "H1, a large brass machine.", from: 1730, to: 1735,
    credit: "H1. Mike Prince. CC BY 2.0",
    dockAt: 1, big: { left: 218, top: 124, width: 544, height: 408 },
    words: "Catches the navigator’s 70-mile error.",
  },
  {
    picture: "harrison/h2.jpg", alt: "H2, a tall brass frame.", from: 1737, to: 1739,
    credit: "H2. Mike Prince. CC BY 2.0",
    bigFrom: 2, dockAt: 3, big: { left: 168, top: 124, width: 306, height: 408 },
    words: "Design flaw.",
  },
  {
    picture: "harrison/h3.jpg", alt: "H3, a brass machine with a large arc.", from: 1740, to: 1759,
    credit: "H3. Tony Hisgett. CC BY 2.0",
    bigFrom: 2, dockAt: 3, big: { left: 498, top: 124, width: 314, height: 408 },
    words: "Never goes to sea.",
  },
  {
    picture: "harrison/h4.jpg", alt: "H4’s movement, round and engraved, like a large pocket watch.",
    credit: "H4. Mike Prince. CC BY 2.0",
    from: 1755, to: 1759, bigFrom: 4, dockAt: 5, big: { left: 218, top: 124, width: 544, height: 408 },
    words: "Sea trial.",
  },
];
function dimAt(clock) {
  const later = clocks
    .filter((other) => other.dockAt > clock.dockAt)
    .map((other) => other.bigFrom ?? 0);
  return later.length > 0 ? Math.min(...later) : undefined;
}
</script>

<div class="clock-rows">
  <ClockBar v-for="(clock, row) in clocks" :key="clock.picture" v-bind="clock" :row="row" :dim-at="dimAt(clock)" />
  <div v-click="1" class="clock-axis">
    <span style="--year: 1730">1730</span>
    <span style="--year: 1740">1740</span>
    <span style="--year: 1750">1750</span>
    <span style="--year: 1760">1760</span>
  </div>
</div>

<style>
/* The rows' parent covers the slide, so that a photo's large frame and its
   docked place are both in the slide's px. */
.slidev-layout.four-clocks .clock-rows {
  --first-year: 1730;
  --last-year: 1760;
  --px-a-year: 26px;
  --rows-left: 40px;
  --rows-top: 124px;
  --clock-rows: 4;
  --clock-photo-size: 76px;
  --clock-photo-gap: 16px;
  --clock-row-pitch: 88px;
  --clock-move: 0.8s;
  position: absolute;
  inset: 0;
}
/* The axis comes with H1's bar, when H1 has docked. */
.slidev-layout.four-clocks .clock-axis {
  position: absolute;
  top: calc(var(--rows-top) + var(--clock-rows) * var(--clock-row-pitch));
  left: calc(var(--rows-left) + var(--clock-photo-size) + var(--clock-photo-gap));
  width: calc((var(--last-year) - var(--first-year)) * var(--px-a-year));
  height: 48px;
  border-top: 2px solid var(--palette-ink);
  font-size: 22px;
  font-weight: 600;
  transition: opacity var(--text-fade);
}
.slidev-layout.four-clocks .clock-axis:not(.slidev-vclick-hidden) {
  transition-delay: var(--clock-move);
}
.slidev-layout.four-clocks .clock-axis > span {
  position: absolute;
  top: 14px;
  left: calc((var(--year) - var(--first-year)) * var(--px-a-year));
  transform: translateX(-50%);
}
</style>

<!-- article

[nofigure]

[click]

[nofigure]

In 1730, at 37 years old, Harrison began work on a clock for the Longitude
Prize, taking on Newton's obstacles. His first attempt took five years and, like
his wooden clocks, needed no oil. To see two of its weights swing gently in
mirror image, linked by a spring, watch this
[30-second clip](https://www.youtube.com/watch?v=_mRTMZ3pTtM).

In 1736, it was tested at sea on a voyage to Lisbon and back. It did poorly on
the way out, but on the way home, the ship's navigator thought they were 70
miles east of their actual position, while Harrison's clock got the longitude
right. That was promising enough that, from 1737, the Board of Longitude paid
him to build a better one. What started as a side project was now his day job.

[click]

[nofigure]

After two years on his second clock, he realized the time was affected by the
ship turning, which it did often while zigzagging into the wind (_tacking_). He
decided the best way to fix it was to start over. The second clock never sailed.

He spent 19 years, almost two decades, on his third clock. Along the way, he
invented the _bimetallic strip_, which solves the temperature problem by bonding
two different metals that expand at different rates. The strip bends with
temperature, compensating for the softening. He also invented the _caged roller
bearing_, which cuts friction by letting a spinning axle ride on spaced-apart
rollers instead of rubbing against its support. Both are still in wide use
today. But he couldn't get the clock to keep time reliably in all conditions.

[click:2]

[nofigure]

[click]

By 1755, after 25 years of heavy, table-sized _clocks_, the third was still not
right. But a _watch_ that John Jefferys had made to Harrison's design in 1753
showed him that a small timekeeper could work. A fast-beating balance wheel
resists a ship's motion far better than a slow one, and shrinking the wheel lets
it beat five times as fast.

So he began work on a watch, his fourth timekeeper, and kept working on the
third clock alongside it. The fourth was an oversized pocket watch, just five
inches across and three pounds in weight. He finished both in 1759. In 1761, the
watch went to sea.

[figure: A timeline from 1730 to 1760, with a bar for each clock, and its photo
at the start of its bar. The first clock's bar is 5 years long and the second's
is 2. The third's is 19, the longest. The fourth's is 4, the same 4 years as the
end of the third's.]

> [!credit]
> Photos of
> [First clock](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(32416544837).jpg>),
> [Second clock](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(46635402754).jpg>)
> and
> [Fourth timekeeper](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(32416554787).jpg>)
> by Mike Prince, and of
> [Third clock](<https://commons.wikimedia.org/wiki/File:Harrison_H3_Clock_(35491292866).jpg>)
> by Tony Hisgett, under
> [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).

-->

<!-- handout

> [!credit]
> [First clock,](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(32416544837).jpg>)
> Mike Prince. [CC BY 2.0.](https://creativecommons.org/licenses/by/2.0/)

At 37 years old, Harrison began work on a clock for the prize, taking on
Newton's obstacles. His first attempt took five years and, like his wooden
clocks, needed no oil.

[click]

[visual: The photo shrinks and moves to the left, to the start of a blue bar.
The bar is on a timeline from 1730 to 1760, and runs from 1730 to 1735.]

On a test at sea, it did poorly on the way out, but on the way home, it got the
longitude right when the ship's navigator was 70 miles off. That wasn't enough
to win the prize, but it was enough for the Board of Longitude to pay him to
build a better one. What started as a side project was now his day job.

[click]

> [!credit]
> [Second clock,](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(46635402754).jpg>)
> Mike Prince. [CC BY 2.0.](https://creativecommons.org/licenses/by/2.0/)

> [!credit]
> [Third clock,](<https://commons.wikimedia.org/wiki/File:Harrison_H3_Clock_(35491292866).jpg>)
> Tony Hisgett. [CC BY 2.0.](https://creativecommons.org/licenses/by/2.0/)

[visual: Two large photos, side by side, cover most of the timeline. The first
clock's bar turns gray.]

After two years on his second clock, he realized the time was affected by the
ship turning, which it did often while zigzagging into the wind (_tacking_). He
started over and the second clock never sailed.

[click]

> [!credit]
> [First](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(32416544837).jpg>)
> and
> [second clock,](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(46635402754).jpg>)
> Mike Prince.
> [Third clock,](<https://commons.wikimedia.org/wiki/File:Harrison_H3_Clock_(35491292866).jpg>)
> Tony Hisgett. [CC BY 2.0.](https://creativecommons.org/licenses/by/2.0/)

[visual: The two photos shrink, and each moves to the start of its own blue bar,
one row below the other. The second clock's bar is short, from 1737 to 1739. The
third's runs from 1740 to 1759, almost two-thirds of the timeline.]

He spent almost two decades on his third clock. Along the way, he invented the
_bimetallic strip_, which bends with temperature, compensating for the
hairspring's softening. He also invented the _caged roller bearing_, which cuts
friction. Both are still in wide use today. But he couldn't get the clock to
keep time reliably in all conditions.

[click]

> [!credit]
> [Fourth timekeeper,](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(32416554787).jpg>)
> Mike Prince. [CC BY 2.0.](https://creativecommons.org/licenses/by/2.0/)

[visual: One large photo covers the middle of the timeline. The bars of the
first three clocks are all gray now.]

After 23 years of heavy, table-sized _clocks_, the third was still not good
enough. Then in 1753, he found that a _watch_ could work. The smaller balance
wheel beat five times faster, and a fast-beating balance resists a ship's motion
far better.

[click]

So he built an oversized pocket watch, just five inches across. In 1761, the
watch went to sea.

-->

<!--
37 years old, began work.

[click] 5 years.

[click] 2 years on second, realized design flaw. Never sailed.

[click] 19 years on 3rd. Never sailed.

bimetallic strip, caged roller bearing.

[click] 1755, alongside H3: oversized pocket watch.

1753 Jefferys watch: small can work.

[click] 4 years. Finished with H3, 1759.
-->

---
# The two numbers in a punchline's type, and then how it ended
# (docs/slide-patterns.md, "A slide of words"). Click 3 is the punchline of
# the whole longitude story, over all of it
layout: full
class: h4-prize
clicks: 3
# The handout's text starts again at click 2, so click 1 has a page of its
# own; click 3 covers the slide, so it has one too (docs/handout.md)
handoutPages: [1, 2, 3]
handoutReplaces: [3]
---

# Did Harrison Win the Prize?

<div class="prize-words side-text">
  <div>
    <div class="prize-number">±2 min over 42 days</div>
    <div class="prize-caption">required</div>
  </div>
  <div v-click="1">
    <div class="prize-number prize-result">5 sec slow over 81 days</div>
    <div class="prize-caption">Harrison’s watch at sea</div>
  </div>
  <div v-click="2">King George III:<br>“By God, Harrison, I will see you righted!”<br>Last payment 43 years after start. Age 80.</div>
</div>

<BigWords v-click="3">A carpenter’s watch<br><em>solved longitude</em></BigWords>

<style>
.slidev-layout.h4-prize .prize-words {
  left: 70px;
  gap: 24px;
}
/* A punchline's type, as on the How Good a Watch slide. */
.slidev-layout.h4-prize .prize-number {
  @apply font-serif;
  font-size: 76px;
  line-height: 1.05;
}
.slidev-layout.h4-prize .prize-result {
  color: var(--palette-accent);
}
.slidev-layout.h4-prize .prize-caption {
  margin-top: 8px; /* clear of the y's descender */
  font-size: 28px;
  line-height: 1.2;
}
</style>

<!-- article

To win the top prize, a watch had to stay within 2 minutes over 6 weeks, or 3
seconds a day.

[nofigure]

[click]

[nofigure]

Harrison's watch sailed for Jamaica in November 1761. After 81 days, it was 5
_seconds_ slow, or 0.06 seconds a day.

[click]

[nofigure]

Suspecting the result was a fluke, the Board sent the watch for a second trial.
The watch passed again, and in 1765 the Board agreed it had met the Act's
strictest limit. Even then, it paid only half the prize, holding the rest until
Harrison proved his watch could be copied. Harrison handed over all four
timekeepers, and another watchmaker made a working copy of the fourth, but the
Board still stalled. Finally, Harrison appealed to King George III, who
declared, "By God, Harrison, I will see you righted!"

In the end, the Board never officially awarded the full prize to Harrison, or to
anyone else. Instead, in 1773, 43 years after he started, Harrison got his final
payment from Parliament. He was 80 years old. He died three years later.

[click]

[nofigure]

Watchmakers soon copied and simplified Harrison's design. Within a few decades,
sailors no longer had to run down the latitude, and longitude at sea was solved.

---

-->

<!-- handout

To win the top prize, a watch had to stay within 2 minutes over 6 weeks, or 3
seconds a day.

[click]

After an 81-day voyage to Jamaica, Harrison's watch was 5 _seconds_ slow, or
0.06 seconds a day.

Suspecting the result was a fluke, the Board sent the watch for a second trial.
The watch passed again, and the Board agreed it had met the Act's strictest
limit. Even then, it paid only half the prize, holding the rest until Harrison
proved his watch could be copied. Harrison handed over all four timekeepers, and
another watchmaker made a working copy of the fourth, but the Board still
stalled.

[click]

Finally, Harrison appealed to King George III. In the end, the Board never
awarded the full prize to Harrison, or to anyone. Instead, 43 years after he
started, Harrison got his final payment from Parliament. He was 80 years old. He
died three years later.

[click]

Watchmakers soon copied and simplified Harrison's design. Within a few decades,
sailors no longer had to run down the latitude, and longitude at sea was solved.

-->

<!--
[click] Jamaica, 1761.

[click] The Board pays only half.

He dies three years later.

Longitude at sea is solved.

Prize was never given to anyone.
-->

---
# A story map of southern New England over the whole slide, and its words
# in the right 40% (globe/maps.ts, NEW_ENGLAND). Boston, Worcester and
# Providence orient the audience; the state lines are dashed. Each click
# adds a paragraph, and none leaves. At click 2, a burst marks the crash:
# it flashes, and then "Head-on collision" fades in (after-watch). At
# click 3, the daguerreotype covers the slide, under the title and the words;
# the toll comes at click 4, and the slide ends on it: the photo with the
# toll is the punchline. The railroads' reforms are not on the slide (the
# next slide shows that they took time seriously). The title states the
# slide's point, so that the audience does not take it for one more
# longitude story, whose maps look like this one. The map names the towns,
# and the railroad is drawn as track, rails and ties (docs/globe.md, "The
# marks"). Not an oversight: no label says "Railroad", because a label there
# reads as one more town. The facts and the choices are in
# tasks/2026-11-08-railroad/PLAN.md
class: story-map railroad
articleTitle: "A Minute Was Life or Death, 1853"
art: [globe]
artView: new england
globeMarks: [towns, route, scale]
artClicks:
  2: { globeMarks: [towns, route, scale, crash], globeFlash: [crash] }
clicks: 4
# The handout's pages (docs/handout.md): clicks 0 to 2 only add; the photo
# covers the map at click 3, and click 4 adds
handoutPages: [2, 4]
handoutReplaces: [3]
---

# A Minute Is Life or Death, 1853

<MapLabel view="new england" :on="[-71.059, 42.36]" :offset="[-92, -16]">Boston</MapLabel>

<MapLabel view="new england" :on="[-71.802, 42.263]" :offset="[14, -16]">Worcester</MapLabel>

<MapLabel view="new england" :on="[-71.413, 41.824]" :offset="[-136, -16]">Providence</MapLabel>

<img v-click="3" class="crash-photo bleed in-figure" src="/railroad/valley-falls-1853.jpg" alt="A daguerreotype of the wreck in 1853: one locomotive reared up over the other, the cars behind them broken, and a crowd beside the track.">
<CornerCredit v-click="3" class="crash-credit" at="right">Attr. L. Wright, 1853</CornerCredit>

<div class="crash-words side-text">
  <div v-click="1" class="crash-paragraph text-dims">Conductor’s watch<br>2 min slow</div>
  <div v-click="2" class="crash-paragraph text-dims after-watch">Head-on collision</div>
  <div v-click="4" class="crash-paragraph text-dims"><em>14 dead</em><br>17 seriously injured</div>
</div>

<style>
/* The words are in the right 40%, in the house's type for text beside a
   picture (side-text), with the paper's outline of a story map's title: over
   the Atlantic, east of Cape Cod, and then over the photo. Each click adds a
   paragraph, none leaves, and the ones before the newest dim (style.css,
   "TEXT DIMS"), as on the Waltham slide. */
.slidev-layout.railroad .crash-words {
  left: 630px;
  /* Not centered, as the house's side-text is: as high as it can be
     without crowding the title, so that "Head-on collision" is as high as
     it can be in the photo's sky, above the trains (the user's request,
     tasks/2026-11-08-railroad/instructions.md, the twelfth message). */
  top: 100px;
  justify-content: flex-start;
  z-index: 2;
  -webkit-text-stroke: 6px var(--palette-background);
  paint-order: stroke fill;
}
.slidev-layout.railroad .crash-paragraph + .crash-paragraph {
  margin-top: 0.7em;
}
.slidev-layout.railroad
  .crash-paragraph:has(~ .crash-paragraph:not(.slidev-vclick-hidden)) {
  --text-dim: var(--text-dimmed);
}
/* The toll's number is the slide's one accent, in a punchline's type
   (components/BigWords.vue): with the photo, it is the slide's punchline
   (docs/slide-patterns.md, "Punchlines"). It dims with its paragraph. */
.slidev-layout.railroad .crash-paragraph em {
  @apply font-serif;
  font-style: normal;
  font-size: 76px;
  line-height: 1.05;
  color: color-mix(
    in srgb,
    var(--palette-accent),
    var(--palette-background) var(--text-dim)
  );
}
/* The photo bleeds (the house's `bleed`) across the whole slide, under the
   title and the words, which keep the paper's outline of a story map's
   title. */
.slidev-layout.railroad h1 {
  z-index: 2;
}
.slidev-layout.railroad .crash-photo {
  width: 100%;
  z-index: 1;
}
.slidev-layout.railroad .crash-credit {
  z-index: 1;
}
</style>

<!-- article

Eighty years after Harrison's success, an accurate watch was essential equipment
on a ship. Yet railroads expected their conductors to use their own everyday
pocket watches to time their trains. And every city used local noon to set its
clocks, so even nearby cities were a few minutes apart.

[figure 2: A map of southern New England, with Boston, Worcester and Providence,
and the state lines dashed. A railroad runs from Uxbridge, Massachusetts, down
the Blackstone River to Providence, Rhode Island. A burst marks the crash, just
south of Valley Falls, Rhode Island.]

On August 12, 1853, a train of the Providence and Worcester Railroad left
Uxbridge, Massachusetts, heading south. Eight cars carrying 475 people to the
beaches of Narragansett Bay, Rhode Island. Northbound and southbound trains
mostly shared a single track, and the conductor, Frederick Putnam, thought he
had enough time to reach the stretch with the double track where the trains
could pass each other. But his watch was two minutes slow.

Just south of Valley Falls, Rhode Island, his train collided head-on with a
northbound train.

[click:3]

[figure: A daguerreotype of the wreck: one locomotive reared up over the other,
the cars behind them broken, and a crowd beside the track.]

> [!credit]
> Daguerreotype attributed to L. Wright, 1853.
> [Public domain](https://commons.wikimedia.org/wiki/File:L._Wright_-_Train_wreck_on_the_Providence_Worcester_Railroad_near_Pawtucket,_Rhode_Island_-_Google_Art_Project.jpg).

[click]

[nofigure]

Fourteen people died, and seventeen were seriously injured.

> [!aside] The first train-wreck photograph
>
> A photographer from nearby Pawtucket, likely L. Wright, arrived ten minutes
> after the crash and took this daguerreotype. It's the first known photograph
> of a train wreck.

Three days earlier, another collision of two trains in New Jersey had killed
four people. The two crews' watches were two and a half minutes apart.

The public was outraged. Railroads set new standards for watches, requiring them
to be certified and paying for any repairs. All the railroads of New England
standardized on Boston time, synchronized by telegraph from the Harvard College
Observatory. In effect, the shared clock was America's first time zone.

-->

<!-- handout

On land, for the next 80 years, a minute here or there didn't matter. Then came
the railroads. On a ship, an accurate watch was essential equipment, yet
railroads expected their conductors to use their own everyday pocket watches to
time their trains. And every city used local noon to set its clocks, so even
nearby cities were often a few minutes apart.

[click]

On August 12, 1853, a train of the Providence and Worcester Railroad left
Uxbridge, Massachusetts, heading south. Eight cars carried 475 people to the
beaches of Narragansett Bay, Rhode Island. The conductor thought he had enough
time to reach the stretch with double track. But his watch was two minutes slow.

[click]

Just south of Valley Falls, Rhode Island, his train collided head-on with a
northbound train.

[click]

> [!credit]
> [Train wreck near Valley Falls,](https://commons.wikimedia.org/wiki/File:L._Wright_-_Train_wreck_on_the_Providence_Worcester_Railroad_near_Pawtucket,_Rhode_Island_-_Google_Art_Project.jpg)
> attributed to L. Wright, 1853. Public domain.

A photographer arrived ten minutes after the crash and took this daguerreotype.
It's the first known photograph of a train wreck.

[click]

Three days earlier, another collision of two trains in New Jersey had killed
four people. The two crews' watches were two and a half minutes apart.

The public was outraged. Railroads set new standards for watches and paid for
repairs. All the railroads of New England standardized on Boston time,
synchronized by telegraph from the Harvard College Observatory. In effect, the
shared clock was America's first time zone.

-->

<!--
80 years later

Train heads south. Another train is heading north.

[click:3] First known photograph of a train wreck.
-->

---
# The photo on the left, about 60% of the width, and the words on the right
# (../docs/slide-layout.md). Each click adds a paragraph, and the ones before
# it dim. The facts and the choices are in tasks/2026-11-08-waltham/PLAN.md.
# The photo is `in-figure`: the article's figure shows it alone
# (docs/article.md, "What a figure shows").
layout: full
class: watch-factory
clicks: 3
# Each click only adds: one page in the handout (docs/handout.md)
handoutPages: [3]
---

# Waltham Watch Company, 1850s–1870s

<img class="factory-photo bleed in-figure" src="/waltham/machine-room.jpg" alt="A long factory room with tall windows, in the 1870s: rows of young women at small machines, each driven by a belt from a pulley under the ceiling.">
<CornerCredit at="photo">Thomas R. Lewis, 1870s</CornerCredit>

<div class="factory-words side-text">
  <div class="factory-paragraph text-dims">Mass produced</div>
  <div v-click="1" class="factory-paragraph text-dims">±10 to 15 sec a day</div>
  <div v-click="2" class="factory-paragraph text-dims"><em>$150 → $25</em><br>~$5,000 → ~$800<br>today</div>
  <div v-click="3" class="factory-paragraph text-dims">Steam-powered<br>tools</div>
</div>

<style>
/* The photo bleeds (the house's `bleed`), 60% of the slide's width; its
   sides are cropped to fit. */
.slidev-layout.watch-factory {
  --photo-width: 588px;
}
.slidev-layout.watch-factory .factory-photo {
  width: var(--photo-width);
}
/* The house's text beside a picture (side-text). Each click adds a
   paragraph, and the ones before it dim (style.css, "TEXT DIMS"). */
.slidev-layout.watch-factory .factory-words {
  left: 626px;
}
.slidev-layout.watch-factory .factory-paragraph + .factory-paragraph {
  margin-top: 0.7em;
}
.slidev-layout.watch-factory
  .factory-paragraph:has(~ .factory-paragraph:not(.slidev-vclick-hidden)) {
  --text-dim: var(--text-dimmed);
}
/* The number to take home is the slide's one accent, and larger
   (../docs/slide-layout.md). */
.slidev-layout.watch-factory .factory-paragraph em {
  font-style: normal;
  font-size: 48px;
  line-height: 1;
  color: color-mix(
    in srgb,
    var(--palette-accent),
    var(--palette-background) var(--text-dim)
  );
}
</style>

<!-- article

A reliable watch, the kind railroads needed, cost $150 ($5,000 in 2026). Nearly
every good watch was handmade by a craftsman. If a part broke, a watchmaker had
to make a new one, also by hand.

[click:3]

[figure: A long factory room in the 1870s, with tall windows: rows of young
women at small machines, each driven by a belt from a pulley under the ceiling.]

> [!credit]
> Photo by Thomas R. Lewis, 1870s.
> [Public domain](<https://commons.wikimedia.org/wiki/File:Gezicht_op_een_ruimte_van_de_American_Watch_Company_in_Waltham,_Massachusetts,_waar_tandwielen_worden_gemaakt_Pinion_Finishing_Room,_Watch_Factory_(titel_op_object),_RP-F-2001-7-980-60.jpg>).

In the 1850s, the Waltham Watch Company pioneered the mass production of
precision watches using machines and standardized parts. Steam engines turned
long shafts under the ceilings, and belts from the shafts drove rows of machines
that cut brass and steel to tolerances finer than a hair. You could order
replacement parts by number. By 1876, the factory made 2,200 watches a week.

And the watches were good. Waltham's everyday watch, the P.S. Bartlett, kept
time to within 10 to 15 seconds a day. Before, only a watch fitted by hand kept
time that well. It was also cheap, just $25 ($800 in 2026). An accurate watch
became an everyday thing, for railroad workers, soldiers and the general public.

> [!aside] Watch City
>
> Waltham is still known as Watch City, and every Mother's Day weekend it hosts
> the [Watch City Steampunk Festival](https://www.watchcityfestival.com/).

-->

<!-- handout

> [!credit]
> [Waltham watch factory,](<https://commons.wikimedia.org/wiki/File:Gezicht_op_een_ruimte_van_de_American_Watch_Company_in_Waltham,_Massachusetts,_waar_tandwielen_worden_gemaakt_Pinion_Finishing_Room,_Watch_Factory_(titel_op_object),_RP-F-2001-7-980-60.jpg>)
> Thomas R. Lewis, 1870s. Public domain.

A reliable watch, the kind railroads needed, cost $150 ($5,000 in 2026). Each
was handmade by craftsmen.

In the 1850s, the Waltham Watch Company pioneered the mass production of
precision watches using machines and standardized parts. By 1876, the factory
made 2,200 watches a week.

[click]

And the watches were good. Waltham's everyday watch, the P.S. Bartlett, kept
time within 10 to 15 seconds a day.

[click]

It was also far cheaper, just $25 ($800 in 2026). An accurate watch became an
everyday thing.

[click]

Steam engines turned long shafts under the ceiling, and belts from the shafts
drove rows of machines that cut to tolerances finer than a hair. Waltham is
still Watch City, and every Mother's Day weekend it hosts the Watch City
Steampunk Festival.

-->

<!--
Existing watches, each part made by hand.

$150, $5,000 today.

[click:2] Railroad workers, soldiers, anyone could own one that kept good time.

[click] Watch City Steampunk Festival
-->

---
# A dark slide at the talk's turn (../docs/theme.md, "Dark palettes"): night
# on the Western Front. Only the case shows, dimmed into the night. At click 2
# the lume fades in, in the subject, which style.css sets to the paint's glow
# on this slide: at night, only the paint shows (docs/watch.md, "The Reading
# a Watch in the Dark slide"). The camera frames the case at every click. No
# part that moves shows, so the mechanism rests: the article's figures are
# then still, with no pause button
layout: full
class: palette-after-hours in-the-dark
art: &case [case band, lug, strap, crown]
artView: [case band, crown]
artDim: *case
watchAtRest: true
artClicks:
  2: { art: [*case, lume] }
clicks: 2
# The handout's pages (docs/handout.md): click 1 only adds; the lume comes
# on at click 2
handoutPages: [1, 2]
---

# World War I, Trenches at Night, 1917

<div class="dark-words side-text">
  <div v-click="1" class="dark-paragraph text-dims">Strike a match,<br>draw a sniper’s fire</div>
  <div v-click="2" class="dark-paragraph text-dims after-watch-fade">Undark:<br><em>radium paint</em></div>
</div>

<style>
/* The house's text beside a picture (side-text). Each click adds a
   paragraph, and the ones before it dim (style.css, "TEXT DIMS"). */
.slidev-layout.in-the-dark .dark-words {
  left: 580px;
}
.slidev-layout.in-the-dark .dark-paragraph + .dark-paragraph {
  margin-top: 0.7em;
}
.slidev-layout.in-the-dark
  .dark-paragraph:has(~ .dark-paragraph:not(.slidev-vclick-hidden)) {
  --text-dim: var(--text-dimmed);
}
/* The paint is the slide's one accent. */
.slidev-layout.in-the-dark .dark-paragraph em {
  font-style: normal;
  color: color-mix(
    in srgb,
    var(--palette-accent),
    var(--palette-background) var(--text-dim)
  );
}
</style>

<!-- article

[nofigure]

[click]

World War I made the synchronized assault routine, helping to popularize the
phrase "synchronize watches." Soldiers needed to tell time at a glance, which
pushed watches out of pockets and onto wrists. But in a dark trench at night,
striking a match invited a sniper's bullet.

[click]

[figure: A wristwatch in the dark: its case, crown and strap show, faint shapes
barely lighter than the night around them. Its hour markers and the hour and
minute hands glow a pale green, and they show the time.]

Watchmakers turned to self-glowing paint made with _radium_, a radioactive
element that Marie and Pierre Curie had discovered in 1898. A company later
named U.S. Radium sold its paint as _Undark_. On a watch's hands and hour
markers, it showed the time all night, without needing light to charge it first.
Demand for glowing watches and instruments surged during the war.

-->

<!-- handout

[visual: A dark slide with the faint outline of a wristwatch. Its hands and hour
marks are lost in the dark.]

World War I made the synchronized assault routine, helping to popularize the
phrase "synchronize watches." Soldiers needed to tell time at a glance, which
pushed watches out of pockets and onto wrists.

[click]

But in a dark trench at night, striking a match to read your watch invited a
sniper's bullet.

[click]

Watchmakers turned to self-glowing paint made with _radium_, a radioactive
element. A company later named U.S. Radium called its paint _Undark_. It glowed
constantly and showed the time all night. Demand for glowing watches and
instruments surged during the war.

-->

<!--
[click:2] Radium found by the Curies in 1898
-->

---
# The photo on the left, as on the Waltham Watch Company slide, and the words
# on the right (../docs/slide-layout.md). Each click adds a paragraph, and the
# ones before it dim. The photo is `in-figure`: the article's figure shows it
# alone (docs/article.md, "What a figure shows")
layout: full
class: lip-dip-paint title-beside
clicks: 3
# The handout's text starts again at click 2, so clicks 0 and 1 have a page of
# their own; each click only adds to the slide (docs/handout.md)
handoutPages: [1, 3]
handoutReplaces: [2]
---

# Lip, Dip, Paint

<img class="painters-photo bleed in-figure" src="/radium/painters.jpg" alt="A young woman in a work coat paints the numbers on an alarm clock’s dial with a fine brush, at a bench with tins of dials and small vials of paint. Two more women work behind her.">
<CornerCredit at="photo">Photo: Leslie Cardew, 1932. © Mirrorpix/SMG Images</CornerCredit>

<div class="painters-words side-text">
  <div class="painters-paragraph text-dims">People drink radium<br>water for health</div>
  <div v-click="1" class="painters-paragraph text-dims">Told to shape brush<br><em>with lips</em></div>
  <div v-click="2" class="painters-paragraph text-dims">Radium into bone</div>
  <div v-click="3" class="painters-paragraph text-dims">Company forges<br>Harvard’s report</div>
</div>

<style>
/* The photo bleeds (the house's `bleed`), 60% of the slide's width, as on
   the Waltham Watch Company slide. Its sides are cropped equally: the
   painters behind her and the vials of paint are cut at the edges, and none
   is lost. */
.slidev-layout.lip-dip-paint {
  --photo-width: 588px;
}
/* The house's text beside a picture (side-text). Each click adds a
   paragraph, and the ones before it dim (style.css, "TEXT DIMS"). */
.slidev-layout.lip-dip-paint .painters-words {
  left: 626px;
}
.slidev-layout.lip-dip-paint .painters-paragraph + .painters-paragraph {
  margin-top: 0.7em;
}
.slidev-layout.lip-dip-paint
  .painters-paragraph:has(~ .painters-paragraph:not(.slidev-vclick-hidden)) {
  --text-dim: var(--text-dimmed);
}
/* The rule that killed them is the slide's one accent. */
.slidev-layout.lip-dip-paint .painters-paragraph em {
  font-style: normal;
  color: color-mix(
    in srgb,
    var(--palette-accent),
    var(--palette-background) var(--text-dim)
  );
}
</style>

<!-- article

Thousands of young women were hired to paint watch and instrument dials. The
work was cleaner and better paid than most factory jobs.

[figure 3: A dial painter in Britain, 1932. A young woman paints the numbers on
an alarm clock's dial with a fine brush, beside tins of dials and small vials of
paint. Two more painters work behind her.]

> [!credit]
> Photo by Leslie Cardew for the _Daily Herald_, January 14, 1932. Daily Herald
> Archive, Science Museum Group,
> [© Mirrorpix/SMG Images](https://collection.sciencemuseumgroup.org.uk/objects/co8801010/daily-herald-photograph-clock-making).

At the time, people believed small amounts of radium were good for you. Doctors
sometimes prescribed it, and people drank radium water for health, the way we
drink mineral water today.

[click:3]

So the dial painters were told the paint was harmless. Some of the women even
painted their nails and teeth for fun, since they would glow in the dark after
work. Supervisors taught them to shape the brush to a fine point with their lips
before each stroke, a routine called _lip, dip, paint_. Each time, the women
swallowed a little more radium.

After a few years, they started to fall ill. The human body mistakes radium for
calcium and replaces some of the calcium in the bones with radium. Its radiation
kills the bone marrow that makes blood, and the cells that repair the bone.
Their teeth ached and came loose, their jaws rotted, and their hips and ankles
shattered under their own weight. Dozens died of severe anemia or bone cancer.

At first, U.S. Radium refused to believe the paint was to blame. It paid a team
of Harvard specialists to study the factory, but the team concluded that radium
really was the problem. So the company sent state regulators a doctored report
claiming that every woman was in "perfect condition." It blamed the deaths on
syphilis to smear the women's reputations, even after its own chief chemist died
of radium poisoning. In 1928, Undark's inventor, Sabin von Sochocky, died of it
too.

-->

<!-- handout

> [!credit]
> [Dial painter,](https://collection.sciencemuseumgroup.org.uk/objects/co8801010/daily-herald-photograph-clock-making)
> Leslie Cardew, 1932. © Mirrorpix/SMG Images.

Thousands of young women were hired to paint watch and instrument dials. It was
an elite factory job because the work was cleaner and better paid.

People knew large doses of radiation would kill you, but thought small amounts
of radium were good for you. Doctors sometimes administered it, and people drank
radium water for health, the way we drink mineral water today.

[click]

So the dial painters were told the paint was harmless. Some of the women even
painted their nails and teeth for fun, since they would glow in the dark after
work. Supervisors taught them to shape the brush to a fine point with their lips
before each stroke, a routine called _lip, dip, paint_. Each time, the women
swallowed a little more radium.

[click]

> [!credit]
> [Dial painter,](https://collection.sciencemuseumgroup.org.uk/objects/co8801010/daily-herald-photograph-clock-making)
> Leslie Cardew, 1932. © Mirrorpix/SMG Images.

After a few years, they started to fall ill. The human body mistakes radium for
calcium and replaces some of the calcium in the bones with radium. Its radiation
kills the bone marrow that makes blood, and the cells that repair the bone.
Their teeth ached and came loose, their jaws rotted, and their hips and ankles
shattered under their own weight. Dozens died of severe anemia or bone cancer.

[click]

At first, U.S. Radium didn't think the paint was to blame. It brought in a team
of Harvard specialists to study the factory, but the team concluded that radium
really was the problem. So the company doctored the report and sent it to state
regulators, claiming that every woman was in "perfect condition." It blamed the
deaths on syphilis to smear the women's reputations, even after its own chief
chemist died of radium poisoning. In 1928, Undark's inventor, Sabin von
Sochocky, died of it too.

-->

<!--
Elite factory job, clean and paid well

Doctors prescribed radium, "live to 100"

Painted nails & teeth, to glow after work

[click] Brush lost its point

Every day, a little more radium.

[click] Body thinks radium is calcium.

The teeth ache and come loose. Anemia, bone cancer.

[click] U.S. Radium paid Harvard doctor.

Every girl in "perfect condition," blamed syphilis

Chief chemist & inventor of Undark died of radium
-->

---
# The photo on the left and the words on the right
# (../docs/slide-layout.md): one list, a line more at each click. The
# portrait is `in-figure`: the article's figure shows it alone
# (docs/article.md, "What a figure shows")
layout: full
class: radium-girls
clicks: 3
# Each click only adds: one page in the handout (docs/handout.md)
handoutPages: [3]
---

# The Radium Girls

<div class="fryer-photo">
  <img class="in-figure" src="/radium/fryer.jpg" alt="Grace Fryer, a young woman with short dark waved hair and a pearl necklace, in a studio portrait.">
  <CornerCredit at="right">Grace Fryer, 1925</CornerCredit>
</div>

<div class="fryer-words side-text">
  <div class="fryer-paragraph text-dims">1927: Grace Fryer and<br>four others sue</div>
  <div v-click="1" class="fryer-paragraph text-dims">1928: too weak to take oath;<br>settle out of court</div>
  <div v-click="2" class="fryer-paragraph text-dims">1933: Grace Fryer dies, age 34</div>
  <div v-click="3" class="fryer-paragraph text-dims">Legacy: workers’ comp<br>for slow poisoning;<br>radiation limits</div>
  <!--  <div v-click="3" class="fryer-paragraph text-dims">Today: tritium, or<br>paint that stores light</div> -->
</div>

<style>
/* As wide as the portrait, so that its credit is in its corner. */
.slidev-layout.radium-girls .fryer-photo {
  position: absolute;
  top: 100px;
  left: 60px;
}
.slidev-layout.radium-girls .fryer-photo img {
  height: 420px;
  border-radius: 4px;
}
/* The house's text beside a picture (side-text). Each click adds a
   paragraph, and the ones before it dim (style.css, "TEXT DIMS"). */
.slidev-layout.radium-girls .fryer-words {
  left: 440px;
}
.slidev-layout.radium-girls .fryer-paragraph + .fryer-paragraph {
  margin-top: 0.7em;
}
.slidev-layout.radium-girls
  .fryer-paragraph:has(~ .fryer-paragraph:not(.slidev-vclick-hidden)) {
  --text-dim: var(--text-dimmed);
}
</style>

<!-- article

Former dial painter Grace Fryer fought back. Wearing a steel brace because
radium had weakened her spine, she sued U.S. Radium in 1927 along with four
co-workers. The press dubbed them the "Radium Girls."

[figure 3: Grace Fryer in a studio portrait. A young woman with short, dark,
waved hair and a pearl necklace.]

> [!credit]
> Photo by an unknown photographer, 1925.
> [Public domain](https://commons.wikimedia.org/wiki/File:Grace_Fryer.jpg).

[click:3]

At their first court appearance in 1928, two of them were bedridden, so they
couldn't appear in person, while the other three were too weak to raise their
arms to take the oath. Public outrage forced the company to settle out of court.
Each woman got $10,000 ($200,000 in 2026), as well as medical costs and a
pension of $600 a year ($12,000 in 2026) for life.

Grace Fryer died in 1933, age 34.

At the time, most states made companies liable for immediate accidents like a
lost finger. Cases like the Radium Girls' pushed states to pass laws making
companies liable for slow poisons as well.

Over a thousand former dial painters let scientists measure the radium in their
bodies, or study their bones after they died. Those findings are still used to
set safe limits for radioactive metals in bone.

-->

<!-- handout

> [!credit]
> [Grace Fryer, 1925.](https://commons.wikimedia.org/wiki/File:Grace_Fryer.jpg)
> Unknown photographer. Public domain.

Former dial painter Grace Fryer fought back. Wearing a steel brace because
radium had weakened her spine, she sued U.S. Radium in 1927 along with four
co-workers. The press dubbed them the "Radium Girls."

[click]

At their first court appearance in 1928, two of them were bedridden, so they
couldn't appear in person, while the other three were too weak to raise their
arms to take the oath. Public outrage forced the company to settle out of court.
Each woman got $10,000 ($200,000 in 2026), as well as medical costs and a
pension of $600 a year ($12,000 in 2026) for life.

[click:2]

At the time, most states made companies liable for immediate accidents like a
lost finger. Cases like the Radium Girls' prompted state laws making companies
liable for slow poisons as well.

Over a thousand former dial painters let scientists measure the radium in their
bodies, or study their bones after they died. Those findings are still used to
set safe limits for radioactive metals in bone.

-->

<!--
Papers: the Radium Girls.

[click:3] Before, only immediate problems, like lost finger.

Studying their bones: safe limit for radiation in body. Manhattan Project.
-->

---
# The photo on the left, as on the Lip, Dip, Paint slide, and the words on
# the right (../docs/slide-layout.md). Each click adds a paragraph, and the
# ones before it dim. The photo is `in-figure`: the article's figure shows it
# alone (docs/article.md, "What a figure shows")
layout: full
class: after-radium title-beside
clicks: 2
# Each click only adds: one page in the handout (docs/handout.md)
handoutPages: [2]
---

# After Radium

<img class="lume-photo bleed in-figure" src="/lume/c3-lume.jpg" alt="A diver’s watch in the dark. Its hour markers, its hands and the numbers on its bezel glow green.">
<CornerCredit at="photo">Watchdives WD1680Q. Francis Flinch, 2024. CC0</CornerCredit>

<div class="lume-words side-text">
  <div class="lume-paragraph text-dims">1960s: Tritium paint<br>replaces radium</div>
  <div v-click="1" class="lume-paragraph text-dims">1990s: Paint that<br>stores light for<br>3–5 hrs</div>
  <div v-click="2" class="lume-paragraph text-dims">1990s: Tritium gas<br>in tubes</div>
</div>

<style>
/* The photo bleeds (the house's `bleed`), 60% of the slide's width, as on
   the Lip, Dip, Paint slide. The dial is left of the photo's middle, so the
   crop takes more from the right: the dial is in the middle of the slide's
   picture. */
.slidev-layout.after-radium {
  --photo-width: 588px;
}
.slidev-layout.after-radium .lume-photo {
  object-position: 12% 50%;
}
/* The house's text beside a picture (side-text). Each click adds a
   paragraph, and the ones before it dim (style.css, "TEXT DIMS"). */
.slidev-layout.after-radium .lume-words {
  left: 626px;
}
.slidev-layout.after-radium .lume-paragraph + .lume-paragraph {
  margin-top: 0.7em;
}
.slidev-layout.after-radium
  .lume-paragraph:has(~ .lume-paragraph:not(.slidev-vclick-hidden)) {
  --text-dim: var(--text-dimmed);
}
</style>

<!-- handout

> [!credit]
> [C3 lume on a diver's watch,](https://commons.wikimedia.org/wiki/File:C3_lume_on_a_Rolex_Submariner_date_style_Watchdives_WD680Q_homage_watch.jpg)
> Francis Flinch, 2024. CC0.

Radium paint was still used for 40 years after the Radium Girls sued. In the
1960s, watchmakers switched to tritium, a radioactive form of hydrogen. It's
used in hydrogen bombs, and there are only trace amounts in nature, so it's made
in nuclear reactors.

Radium was largely safe for _wearers_ of watches, but unsafe for the _makers_.
Tritium is much safer, because its radiation is very weak and the body disposes
of it in days or weeks, while radium stays in bones for life. There are no
documented cases of people getting sick from working with tritium paint.

[click]

In 1993, non-radioactive, light-storing pigments finally became bright enough
for watches, and by the late 1990s had replaced tritium paint. But they only
glow for 3 to 5 hours, well short of an 8-hour night.

[click]

Tritium survives, not in paint, but as a gas sealed inside tiny glass tubes
glued onto dials and hands. They glow continuously without charging.

-->

<!-- article

[figure 2: A dive watch with paint glowing green in the dark.]

> [!credit]
> Photo by Francis Flinch, 2024.
> [CC0](https://commons.wikimedia.org/wiki/File:C3_lume_on_a_Rolex_Submariner_date_style_Watchdives_WD680Q_homage_watch.jpg).

_Tritium_, a radioactive isotope of hydrogen, eventually replaced radium. There
are only trace amounts in nature, so we make it in nuclear reactors. Tritium was
produced at scale from the 1950s for hydrogen bombs, and in the 1960s tritium
paint replaced radium paint, 40 years after the Radium Girls sued.

Radium was largely safe for people _wearing_ watches, but not for those _making_
them. Tritium is much safer because its radiation is a lot weaker, and because
the body gets rid of it in days or weeks, unlike radium, which stays in bones
for life. There are no documented cases of someone getting sick from working
with tritium.

[click] Glow-in-the-dark paints, which absorb light during the day and glow at
night, had been around for decades. In 1993 new pigments glowed ten times
brighter and longer, and by the late 1990s had replaced tritium paint. Ten
minutes of indoor light charges the paint, which then glows for 3 to 5 hours.
That's useful, but well short of an 8-hour night.

[click] Tritium is no longer mixed into paint, but it's still used in some
watches. Manufacturers seal tritium gas inside tiny glass tubes, then glue the
tubes onto dials as hour markers and onto watch hands. The tubes glow
continuously without charging.

Watches saved lives at sea, on trains, and in trenches. But the glow that kept
soldiers safe in the dark cost many dial painters their lives, while the laws
and science they left behind still protect people today.

-->

<!--
- ³H radioactive, hydrogen w/ 2 neutrons.

- Made in nuclear reactors.

- Much safer than radium, no documented cases of illness.

[click] - LumiBrite & Super-LumiNova.

- Only 10 min of indoor light gives 3–5 hrs. Not enough for 8-hour night.

[click] Tubes glow all night, no charging.
-->

---
# The cover's picture, as on Mechanical Marvels and Meant Life or Death. The
# After Radium slide before it shows no watch, so the camera jumps to
# the cover's view and the watch fades in (docs/watch.md, "The one rule").
layout: section
side: left
eyebrow: PART 3
art: all
artView: cover
article:
  0:
    view: centred cover
articleDescription: "Why wear a mechanical watch today, when your phone keeps better time?"
---

# Look Good on Your Wrist

<!-- handout

[visual: The whole watch, running: its wheels, its balance wheel and its hands,
inside the case.]

For centuries, watches were expensive tools and status symbols for the rich.
Once ordinary people could afford one, watches became part of how you dressed,
and soon part of how you wanted to be seen.

-->

<!--
placeholder
-->

---
# The heading of the men's watches, up to the Time Is Money slide, as Women's
# Fashion is of the women's: without it, nothing says that Part 3 starts with
# the men's
layout: subsection
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# Men’s Fashion

---
# One photo at a time, across the whole slide (../docs/slide-layout.md),
# under the title, which stands on it in the paper's outline: the watch on
# its chain, then, at click 1, the watch pocket of jeans covers it. Part 3
# has no article (docs/article.md, "The pages").
layout: full
class: pocket-watch
clicks: 1
# The click changes the photo, so its handout text replaces the last
# (docs/handout.md)
handoutReplaces: true
# Not in the article until its article text gives each figure its alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# The Affordable Pocket Watch, 1850s–1870s

<img class="vest-photo bleed" src="/pocket-watch/vest.jpg" alt="A gold pocket watch hangs from a hand on its chain, in front of a pinstriped vest. The chain runs to a button of the vest.">
<CornerCredit at="right">Photo: Sam Mgrdichian, 2018. Unsplash</CornerCredit>

<img v-click="1" class="jeans-photo bleed" src="/pocket-watch/jeans.jpg" alt="The small watch pocket of a pair of blue jeans, with a rivet at each of its top corners.">
<CornerCredit v-click="1" at="right">rawpixel. CC0</CornerCredit>

<style>
/* Each photo covers the slide (the house's `bleed`). The vest's file is
   cropped to the slide's shape; the jeans' file is wider than the slide's
   shape, so its top and bottom are cropped (public/pocket-watch/README.md).
   The jeans come later in the page, so they cover the vest. */
.slidev-layout.pocket-watch .bleed {
  width: 100%;
}
</style>

<!-- handout

> [!credit]
> [Pocket watch on a vest,](https://unsplash.com/photos/person-holding-round-gold-colored-pocket-watch-MiyP6ezrPfw)
> Sam Mgrdichian, 2018. Unsplash License.

Thanks to the Waltham Watch Company, pocket watches became affordable for the
middle class (2--4 weeks' wages).<sup>1</sup>

1. Jacques David,
   ["American and Swiss Watchmaking in 1876,"](https://watkinsr.id.au/david.pdf)
   trans. Richard Watkins, 2003, pp. 26--27.

[click]

> [!credit]
> [Watch pocket of blue jeans,](https://www.rawpixel.com/image/5910411)
> rawpixel. CC0.

In 1873, merchant Levi Strauss and tailor Jacob Davis patented the _riveted work
pants_ which they called "waist overalls," later called blue jeans.<sup>1</sup>

The small pocket was for a pocket watch.<sup>2</sup> I've worn jeans my whole
life and didn't know what that pocket was for until I was researching this talk.

1. Joseph Stromberg,
   ["The Origin of Blue Jeans,"](https://www.smithsonianmag.com/smithsonian-institution/the-origin-of-blue-jeans-89612175/)
   Smithsonian magazine, September 26, 2011.
2. Tracey Panek,
   ["The Story Behind the Official Fifth Pocket,"](https://www.levistrauss.com/2021/05/03/the-story-behind-the-official-fifth-pocket/)
   Levi Strauss & Co., May 3, 2021.

-->

<!--
- Waltham Watch Company made pocket watches affordable by the middle class (2–4
  weeks' wages).

[click] - In 1873, Levi Strauss and Jacob Davis patented _riveted work pants_
which they called "waist overalls".

- Little pocket for pocket watch.
- Wore jeans my whole life, didn't know purpose of pocket until researching this
  talk.
-->

---
# The picture alone, with no title on the slide: it runs from the slide's top
# edge to its bottom edge, and keeps its shape, centred (`bleed-centred` in
# style.css; ../docs/slide-layout.md, "When to leave the default": the
# picture is the whole slide). Waltham, which made the pocket watch affordable
# (the Waltham Watch Company slide), sells the wristwatch to men in 1914. The
# picture and its source: public/pocket-to-wrist/README.md.
layout: full
title: The Wristlet Waltham, 1914
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

<img class="bleed bleed-centred" src="/pocket-to-wrist/waltham-1914.jpg" alt="A 1914 newspaper advertisement headed “HE would like this Wristlet Waltham”. A drawing of a round watch on a strap with a buckle, and text that offers it to a man at the front or on the sea, or to a civilian.">
<CornerCredit at="right" on="light">Waltham ad, 1914</CornerCredit>

<!-- handout

> [!credit]
> [Waltham advertisement,](https://archive.org/details/countygentlemanl02belluoft)
> _The County Gentleman and Land & Water_, December 19, 1914, p. 163. Public
> domain.

Before WWI, wearing a watch on the wrist was seen as feminine, like wearing a
bracelet.<sup>1</sup> But digging a watch out of a pocket and opening it was
awkward, especially while holding a rifle, and synchronized attacks made it
imperative to tell time at a glance. Soldiers took to
wristwatches.<sup>1,2</sup> After the war, veterans kept wearing them, inspiring
civilians to wear wristwatches too.<sup>1</sup>

1. David Boettcher,
   ["First World War Trench Watches,"](https://vintagewatchstraps.com/trenchwatches.php)
   Vintage Watchstraps.
2. Jeff Schogol,
   ["How World War I soldiers gave America the wristwatch,"](https://taskandpurpose.com/culture/world-war-i-wristwatches/)
   Task & Purpose, December 28, 2023.

-->

<!--
- Before WWI, bracelets, seen feminine
- Digging out of pocket awkward, tell time at glance.
- After war, grew in popularity among civilians.
-->

---
# On the left, Cary Grant looks at the rectangular watch on his wrist, and on
# the right a Cartier Tank of about 1920 from the front, both from the start:
# not his watch. The title is over the watch, not over Grant's head. Both
# pictures are private (stem-private/watches/media/README.md); with none, their
# alt text shows.
layout: full
class: cary-grant title-beside
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# 1920s–1930s: Art Deco

<PrivatePicture class="bleed" file="cary-grant-crop.jpg" alt="A black-and-white portrait of Cary Grant in a light double-breasted suit, his fist raised, looking down at the rectangular watch on his wrist." />
<CornerCredit at="left" is-private>Cary Grant, c. 1941. Studio still</CornerCredit>

<PrivatePicture class="tank-front" file="1920-cartier-tank-transparent.webp" alt="A Cartier Tank of about 1920 from the front: a rectangular gold watch with Roman numerals on a cream dial, blue hands, a blue stone in the crown and a black leather strap." />
<CornerCredit at="right" on="light" is-private>Cartier Tank, c. 1920.<br>Sotheby’s</CornerCredit>

<style>
/* The photo at its own shape, at the slide's full height: 441 px wide. */
.cary-grant {
  --photo-width: 441px;
}
/* The strap runs off the slide's top and bottom. The case is 236 px wide,
   without the crown, as on the Pilot Watch slide. Its middle, not the file's,
   is in the middle of the room beside the photo. */
.cary-grant .tank-front {
  position: absolute;
  top: 0;
  left: 584px;
  height: 100%;
  border-radius: 0;
}
</style>

<!-- handout

> [!credit]
> Cary Grant, c. 1941. Studio publicity still (archive code CG-60).

> [!credit]
> [Cartier Tank, c. 1920.](https://www.sothebys.com/buy/d06f6849-d64f-49ce-a2f7-eb17f0715b40/lots/2f327211-2300-413b-b385-53c0d758ce4b)
> Sotheby's. Not Grant's watch.

In the 1920s and 1930s, men's watches were mostly small, in Art Deco style, in
shapes like rectangles, squares and barrels.<sup>1</sup> By 1934, more
wristwatches were made than pocket watches.<sup>1</sup>

1. Randy Jaye,
   ["Progression of Wristwatch Styles, Part 2,"](https://www.historyspeak.com/_files/ugd/d18b88_bfab23c7950d435da490e26103a9abc5.pdf)
   NAWCC Watch & Clock Bulletin, January/February 2018.

-->

<!--
- rectangles, squares, barrels
- 1934: passed pocket watches.
-->

---
# The heading of the numbered styles after it: count those that show. Racing is
# the last, so that the Moon landing, July 1969, leads to the quartz watch of
# Christmas 1969. The Timex slide is among them with no number: it is a change
# in what men valued, not a style
layout: subsection
class: watch-styles
title: Six Watch Styles Men Still Wear
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# <em>Six</em> Watch Styles Men Still Wear

<style>
.watch-styles h1 em {
  font-style: normal;
  color: var(--palette-accent);
}
</style>

---
# On the left, a clip that loops: soldiers set their watches together, in The
# Battle of San Pietro (public/field-watch/README.md); the P key pauses it. On
# the right, the A-11 from the front, at the slide's full height, so its strap
# runs off the top and bottom edges. Both show from the start. The title is over
# the clip, which is wide enough for it; the room over the watch is not. The
# watch is a private photo (stem-private/watches/media/README.md); with none, its
# alt text shows.
layout: full
class: field-watch
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# 1. Field Watch, World War II

<LoopingClip class="bleed soldiers" file="field-watch/san-pietro-1945" alt="A film clip from 1945: the hands of five soldiers in a circle, each setting the watch on his wrist." />
<CornerCredit at="photo"><em>The Battle of San Pietro</em>, John Huston, U.S. Army, 1945</CornerCredit>

<PrivatePicture class="a11-front" file="1944-elgin-a11-transparent.webp" alt="An A-11 of World War II: a round steel watch with a ridged bezel and a black dial, with large numerals 1 to 12 and a minute track, on an olive canvas strap." />
<CornerCredit at="right" on="light" is-private>Elgin A-11.<br>Intl. Military<br>Antiques</CornerCredit>

<style>
/* The clip is 4:3, so at the slide's height it would be 735 px wide. Its sides
   are cropped to leave room for the watch; all five watches stay in. */
.field-watch {
  --photo-width: 640px;
}
.field-watch .soldiers {
  width: var(--photo-width);
  object-position: 42% 50%;
}
.field-watch h1 {
  margin-right: 340px;
}
/* The middle of the watch, crown included, is in the middle of the room beside
   the clip. */
.field-watch .a11-front {
  position: absolute;
  top: 0;
  left: 526px;
  height: 100%;
  border-radius: 0;
}
/* With no private photo, the panel fills the room beside the clip. */
.field-watch .picture-stand-in {
  left: var(--photo-width);
  width: calc(100% - var(--photo-width));
}
</style>

<!-- handout

> [!credit]
> [_The Battle of San Pietro_,](https://archive.org/details/the-battle-of-san-pietro-1945)
> John Huston, U.S. Army, 1945. Public domain.

> [!credit]
> [Elgin A-11, 1944.](https://www.ima-usa.com/products/original-u-s-wwii-1944-type-a-11-usaaf-wrist-watch-by-elgin-fully-functional)
> International Military Antiques.

In 1942, the War Production Board halted the manufacture of civilian
wristwatches in the United States. Instead, companies made _field watches_ to
U.S. military standards.<sup>1</sup> Pulling out the crown to set the time
stopped the second hand, allowing watches to be synchronized to the
second.<sup>1</sup> That feature is called _hacking_.

Meanwhile, Switzerland traded with both the Axis and the Allies, and came to
dominate the global wristwatch market.<sup>1</sup> Watchmaking's share of Swiss
exports went from 15% at the start of the war to 33% by the end.<sup>2</sup>

1. Randy Jaye,
   ["Progression of Wristwatch Styles, Part 3,"](https://www.historyspeak.com/_files/ugd/d18b88_168aea2c21834b6b87916006328945c8.pdf)
   NAWCC Watch & Clock Bulletin, March/April 2018.
2. Swiss Federal Council,
   ["Message concernant l'industrie horlogère suisse,"](https://swissvotes.ch/vote/198.00/botschaft-fr.pdf#page=12)
   1960, p. 1500, Table X.

-->

<!--
- 1942, U.S. halted making civilian watches
- Made _field watches_ to military standards.
- Hacking.
- Switzerland was neutral, traded with both the Axis and Allies, dominating
  watch market.
- 15% to 33% of Swiss exports were watches.
-->

---
# In thirds: an airman with a B-Uhr of Type A on his wrist, alone; at click 1,
# that type from the front; at click 2, Type B. Type A from the front stands between the two so that
# Type B does not pass for a better picture of the airman's watch. The photo
# bleeds on the left; the two watches, both by Lange and both from the war, are
# cut out of their white backgrounds. The title is over them, not at the
# slide's left, where it would cover the airman's face. The watches are private
# photos (stem-private/watches/media/README.md); with none, their alt text shows.
layout: full
class: pilot-watch title-beside
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
hide: true
---

# Pilot Watch, World War II

<img class="bleed type-a" src="/pilot-watch/der-adler-1943.jpg" alt="A wartime photo of a German airman fastening his flying helmet. On his wrist is a big watch with a black dial and one ring of large numerals: a B-Uhr, Type A." />
<CornerCredit at="photo">Photo: PK Speck, <em>Der Adler</em>, 1943</CornerCredit>

<PrivatePicture v-click="1" class="watch type-a-front" file="1942-lange-b-uhr-type-a-transparent.webp" alt="A B-Uhr, Type A, made by A. Lange & Söhne in about 1942, from the front: a steel watch with a brown leather strap. Its black dial has the hours, 1 to 11, in one large ring, and a triangle at 12." />
<CornerCredit v-click="1" class="type-a-credit" at="left" on="light" is-private>Lange Type A, c. 1942. Bonhams</CornerCredit>

<PrivatePicture v-click="2" class="watch type-b-front" file="1941-lange-b-uhr-type-b-transparent.webp" alt="A B-Uhr, Type B, made by A. Lange & Söhne in 1941: a steel watch with a big crown and a brown leather strap. Its black dial has the minutes, 5 to 55, in a large outer ring, and the hours in a small inner ring." />
<CornerCredit v-click="2" at="right" on="light" is-private>Lange Type B, 1941. Bonhams</CornerCredit>

<style>
/* The photo keeps its shape, 1658 × 2496, so at the slide's height it is 366
   px wide. The title and the two watches share the rest. */
.pilot-watch {
  --photo-width: 366px;
}
/* Both cases are 236 px wide, without the crown, and the hands of both turn
   about a point 292 px down. Each file has its own scale and its own length of
   strap, so each watch has its own height and top. */
.pilot-watch .watch {
  position: absolute;
}
.pilot-watch .type-a-front {
  top: 111px;
  left: 394px;
  height: 394px;
}
.pilot-watch .type-b-front {
  top: 138px;
  left: 692px;
  height: 354px;
}
/* Under Type A; Type B's credit is under that watch, in the slide's corner. */
.slidev-layout.pilot-watch .type-a-credit {
  left: 420px;
}
/* With no private pictures: two panels side by side. */
.pilot-watch .picture-stand-in {
  width: 270px;
}
</style>

<!-- handout

> [!credit]
> [Airman with a Type A B-Uhr,](https://www.39-45.org/files3945c/8079_pl16.JPG)
> PK Speck, _Der Adler_, 1943.

A huge 55mm watch, a pocket watch on the wrist.<sup>1</sup>

1. SJX Watches,
   ["A Brief History of the IWC Pilot's Watch,"](https://watchesbysjx.com/2021/09/history-iwc-pilots-watches.html)
   September 6, 2021.

[click] Type A.

> [!credit]
> [Lange Type A, c. 1942.](https://www.bonhams.com/auction/26686/lot/123/a-lange-and-sohne-an-oversized-german-military-steel-manual-wind-observation-wristwatch-circa-1942/)
> Bonhams.

[click] Type B, introduced in 1941.

> [!credit]
> [Lange Type B, 1941.](https://www.bonhams.com/auction/25281/lot/1084/a-lange-and-sohne-a-very-rare-oversized-stainless-steel-military-wristwatch-with-ceritifcate-and-copy-of-original-receipt)
> Bonhams.

-->

<!--
- Huge 55mm, a pocket watch on the wrist.

[click:2] - Introduced 1941.
-->

---
# On the left, Paul Newman with a dress watch on his wrist, and on the right a
# clip that loops, of a watch of its kind: from the front, at an angle, and its
# movement as it runs, which the audience knows from Part 1. Both are there from
# the start. It is not the same watch. The P key pauses the clip. The title is
# in the middle of the slide, over the edge between the two, clear of Newman's
# face. Both are private (stem-private/watches/media/README.md); with none, their
# alt text shows.
layout: full
class: dress-watch
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# 2. Dress Watch

<PrivatePicture class="bleed" file="paul-newman.jpg" alt="A black-and-white portrait of Paul Newman, from about 1958, in a white shirt with rolled sleeves and a dark tie, his arms crossed. On his wrist is a thin, round watch with a light dial and a leather strap." />
<CornerCredit at="left" is-private>Paul Newman, c. 1958</CornerCredit>

<LoopingClip class="dress-watch-clip" file="1960-bulova-23" is-private alt="A film clip of a Bulova 23 of 1960, a round gold-colored watch with a pale dial and a dark brown strap: from the front, at an angle, and from the back with its case open, its balance wheel swinging." />
<CornerCredit at="right" is-private>Bulova 23, 1960.<br>BhamWatchCo, Etsy</CornerCredit>

<style>
/* The photo covers 520 px of the slide's width: a little of its top and more of
   its bottom are cropped, so that the watch on his wrist is large. */
.dress-watch {
  --photo-width: 520px;
}
.dress-watch .bleed {
  width: var(--photo-width);
  object-position: 50% 15%;
}
/* The clip fills the room beside the photo. It is 720 × 1280, taller than
   that room, so its top and bottom are cropped. The crop puts the strap's end
   at the slide's bottom edge, which hides most of the stand. */
.dress-watch .dress-watch-clip {
  position: absolute;
  top: 0;
  left: var(--photo-width);
  width: calc(100% - var(--photo-width));
  height: 100%;
  border-radius: 0;
  object-fit: cover;
  object-position: 50% 60%;
}
</style>

<!-- handout

> [!credit]
> Paul Newman, c. 1958. Source unknown.

> [!credit]
> [Bulova 23, 1960.](https://www.etsy.com/listing/4638173401/1960-bulova-23-jewel-watch)
> BhamWatchCo, Etsy.

Thin and gold with simple markings, the dress watch was the classic prestige
watch,<sup>1</sup> often given to employees after 25 years at a
company<sup>2</sup> or upon retirement.<sup>1</sup>

1. Josh Sims,
   ["The revival of the gold watch,"](https://www.acollectedman.com/blogs/journal/revival-gold-watch)
   A Collected Man, February 18, 2021.
2. ["Fort Worth National Bank,"](https://mavmatrix.uta.edu/specialcollections_startelegram1950s/7413)
   Fort Worth Star-Telegram, December 21, 1950, UT Arlington Libraries: six
   employees with their 25-year watches.

-->

<!--
- Thin, gold, simple markings.
- classic prestige watch
- gifted to employees, 25+ years
- retirement
-->

---
# On the left, the whole page of a Timex ad of 1953, at the slide's full height;
# on the right, a Timex 100 on a wrist, which fills the rest. Both are there
# from the start. It is not the watch in the ad. The title, the slogan, is over
# the wrist: the ad is all type. Both are private
# (stem-private/watches/media/README.md); with none, their alt text shows.
layout: full
class: timex title-beside
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# “Takes a Licking and Keeps On Ticking”

<PrivatePicture class="bleed" file="1953-timex-mickey-mantle.jpg" alt="A Timex ad of 1953, headed “Amazing test by Mickey Mantle proves Timex watches are really rugged…”. Mantle swings a bat with a watch taped to it, then looks at the watch, still ticking. Below are two watches, at $9.95 and $11.95." />
<CornerCredit at="photo" on="light" is-private>Timex, 1953. The Vintage Wristwatch</CornerCredit>

<PrivatePicture class="timex-wrist" file="timex-100-brightened-lower.webp" alt="A round Timex 100 with a pale dial, a gold-colored case and a brown leather strap, on a man’s wrist, beside a striped shirt cuff." />
<CornerCredit at="right" is-private>Timex 100</CornerCredit>

<style>
/* The whole ad, not cropped: 2094 × 2860 at the slide's height is 404 px wide.
   The photo fills the rest, and its file has that shape. In it, the watch is in
   the middle of the room between the title and the slide's bottom. */
.timex {
  --photo-width: 404px;
}
.timex .timex-wrist {
  position: absolute;
  top: 0;
  left: var(--photo-width);
  width: calc(100% - var(--photo-width));
  height: 100%;
  border-radius: 0;
  object-fit: cover;
}
</style>

<!-- handout

Before the 1950s, watches were usually bought from a jeweler, who typically
doubled the price.<sup>1</sup> Then Timex turned toughness and cheapness into
selling points through print and TV ads built around torture tests.<sup>1</sup>
It offered only a 50% markup,<sup>1</sup> and most jewelers refused to carry its
watches.<sup>2</sup> So Timex sold through drugstores, hardware stores, tobacco
stands and department stores.<sup>1,2</sup> By the end of the 1950s, one in
three watches sold in the U.S. was a Timex.<sup>1</sup>

1. Jack Doyle,
   ["Keeps on Ticking, 1950s--1990s,"](https://pophistorydig.com/topics/keeps-on-ticking-1950s-1990s/)
   The Pop History Dig, August 17, 2009.
2. Scott Lewis and Charity Anne Dorgan,
   ["Timex Corporation,"](https://www.encyclopedia.com/books/politics-and-business-magazines/timex-corporation)
   International Directory of Company Histories, Encyclopedia.com.

> [!credit]
> [Timex advertisement with Mickey Mantle,](https://thevintagewristwatch.com/pages/print-ads-timex) 1953.
> The Vintage Wristwatch.

> [!credit]
> Timex 100, undated. Source unknown.

-->

<!--
- Watches were jewelry, jewelers doubled price.
- Cheapness and Toughness selling points.
- Print and TV ads, torture tests.
- Jewelers refused, so drugstores, hardware stores, tobacco stands and
  department stores.
- By end of 1950s, 1 in 3 watches in U.S. was Timex.
-->

---
# Two frames of one scene of Goldfinger, 1964, split by a diagonal: on the left,
# Bond looks at his watch by the light of his lighter; on the right, the watch,
# a Rolex Submariner. Both are there from the start. The title is in the middle,
# over the split, clear of his face and of the watch. Both are private
# (stem-private/watches/media/README.md); with none, their alt text shows.
layout: full
class: dive-watch
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# 3. Dive Watch

<PrivatePicture class="bleed dive-watch-bond" file="1964-goldfinger-bond-brightened.webp" alt="Sean Connery as James Bond in a bar at night, in an ivory dinner jacket with a red carnation, a cigarette in his mouth. He holds a lighter over his wrist to read his watch." />

<PrivatePicture class="bleed dive-watch-rolex" file="1964-goldfinger-submariner-brightened.webp" alt="The watch on his wrist: a Rolex Submariner with a black dial, large pale markers and a black bezel marked in minutes, on a striped fabric strap." />
<CornerCredit at="photo" is-private><em>Goldfinger</em>, Eon Productions, 1964</CornerCredit>
<CornerCredit at="right" is-private>Bond’s Rolex Submariner</CornerCredit>

<!-- handout

The dive watch is another style valued for its toughness. It was popularized by
James Bond in _Goldfinger_ (1964), 1970s scuba culture, and 1980s yacht and golf
clubs.<sup>1</sup>

The most popular style of men's watch,<sup>2</sup> wearable with everything
except a suit,<sup>3</sup> unless you're James Bond.

It's water resistant to a depth of at least 100 meters, with a bold,
high-contrast, easy-to-read face and large hands and hour markers.

The ring around the dial (_bezel_) rotates. When you start your dive, you turn
it so the zero mark points at the minute hand. From then on, the minute hand
points to how many minutes you've been underwater, so you can tell when you're
getting low on air. The bezel only turns counterclockwise, so bumping it can
only make it look like you've been underwater longer, so you surface early
instead of running out of air.

1. Allen Farmelo,
   ["Rolex, Blancpain, and the ascent of dive watches,"](https://fortune.com/longform/dive-watches-luxury-timepieces/)
   Fortune, January 22, 2020: Connery's Submariner in _Goldfinger_, the Doxa SUB
   as "a totem of 1970s scuba culture," and gold Rolexes at 1980s yacht and golf
   clubs.
2. Dannielle Beardsley,
   ["These are the top 10 most popular watches for men right now,"](https://themanual.com/fashion/most-popular-watches-for-men)
   The Manual, February 4, 2024: the most-Googled watches of 2023, with the
   Rolex Submariner first, at over 8.4 million searches, and the Omega Seamaster
   fifth.
3. Ashley Weston,
   ["3 Watches Every Man Should Have,"](https://youtu.be/NRjywTKB9ZA?t=95) Mens
   Fashioner, YouTube, October 15, 2016, at 1:35: a dive watch is not for a
   suit.

> [!credit]
> [Sean Connery in _Goldfinger_,](https://screenmusings.org/movie/blu-ray/Goldfinger/) 1964.
> Eon Productions.

> [!credit]
> Bond's Rolex Submariner, from the same scene.

-->

<!--
speaker notes
-->

<style>
/* Each frame fills a box 588 px wide, 60% of the slide. The boxes overlap by
   196 px, and the diagonal runs across the overlap, from its top left to its
   bottom right. Each frame stops 1.5 px short of it: the line between them is
   the paper. `object-position` puts Bond, and the watch, in their halves. */
.dive-watch {
  --photo-width: 588px;
}
.dive-watch .bleed {
  width: var(--photo-width);
}
.dive-watch .dive-watch-bond {
  clip-path: polygon(0 0, 390.5px 0, 586.5px 100%, 0 100%);
  object-position: 45% 50%;
}
.dive-watch .dive-watch-rolex {
  left: 392px;
  clip-path: polygon(1.5px 0, 100% 0, 100% 100%, 197.5px 100%);
  object-position: 0% 50%;
}
</style>

---
# The watch for two time zones: a Glycine Airman on a map, whose dial and ring
# both have 24 hours. The photo fills the slide. It is private
# (stem-private/watches/media/README.md); with none, its alt text shows.
layout: full
class: travel-watch
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# 4. Travel Watch

<PrivatePicture class="bleed" file="glycine-airman-map.jpg" alt="A Glycine Airman on a map of South America: a steel watch with a striped fabric strap and two crowns. Its black dial has the hours 1 to 24, and so does the steel ring around it." />
<CornerCredit at="right" on="light" is-private>Glycine Airman.<br>Analog:Shift</CornerCredit>

<style>
/* The photo is taller than the slide: cut at its bottom only, it leaves room
   for the title over the watch. */
.travel-watch .bleed {
  width: 100%;
  object-position: 50% 0;
}
</style>

<!-- handout

The modern travel watch was invented in 1953. On this one, the hour hand turns
once every 24 hours, not 12, and there are two rings of numbers 1 through 24,
one on the dial and the other on a bezel you can turn, like on a dive watch, to
set a second time zone. It was popular among pilots.

> [!credit]
> [Glycine Airman.](https://www.analogshift.com/products/glycine-airman-as01325)
> Analog:Shift.

-->

<!--
- 1953
- Popular among pilots.
-->

---
# On the left, a drawing of a diver's helmet; on the right, a Royal Oak of about
# 1972, the year that Audemars Piguet launched it, cut out of its photo. Its
# steel bracelet narrows away from the case and runs off the top and bottom
# edges. Its dial was replaced in a service: the first ones had the logo at 6. Its designer, Gérald Genta, said that he
# had in mind a helmet that he saw as a child in Geneva, with eight bolts and a
# rubber seal (https://apchronicles.audemarspiguet.com/en/article/birth-of-an-icon).
# This is not that helmet. Both are there from the start. The drawing is by S. G.
# Smith, cropped to one of its two helmets; its signature stays. The title is on
# one line across both parts, over the helmet, and over the bracelet. Both are
# private (stem-private/watches/media/README.md); with none, their alt text shows.
layout: full
class: royal-oak
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# 5. Integrated-Bracelet Sports Watch

<div class="bleed royal-oak-helmet">
  <PrivatePicture file="siebe-gorman-helmet-sg-smith-crop.jpg" alt="A pencil drawing of an old copper diving helmet, turned a little to the right: a round front window, a barred side window, and bolts around the collar that clamps it to the diver’s suit." />
</div>
<CornerCredit at="left" on="light" is-private>Stewart G. Smith, 2025. North Art</CornerCredit>

<div class="bleed royal-oak-watch">
  <PrivatePicture file="1972-audemars-piguet-royal-oak-transparent.webp" alt="An Audemars Piguet Royal Oak of about 1972, a steel watch with a dark blue dial. Its eight-sided bezel has eight screws in view, and its steel bracelet runs straight out of the case and narrows away from it." />
</div>
<CornerCredit at="right" on="light" is-private>Royal Oak,<br>c. 1972.<br>Sotheby’s</CornerCredit>

<style>
/* Each part of the slide bleeds (the house's `bleed`) and crops its picture. */
.royal-oak .bleed {
  overflow: hidden;
}
/* The drawing's own flat yellow, so its part goes on above the drawing, where
   the title is. Its right edge leans the way the watch does, between the
   helmet's collar and the watch. */
.royal-oak .royal-oak-helmet {
  width: 540px;
  background: rgb(255 236 180);
  clip-path: polygon(0 0, 440px 0, 100% 100%, 0 100%);
}
.royal-oak .royal-oak-watch {
  left: 440px;
  width: 540px;
}
.royal-oak .bleed img {
  position: absolute;
  width: auto;
  max-width: none;
  border-radius: 0;
}
/* With no private pictures: no panels, which would hide the slanted edge. */
.royal-oak .picture-stand-in {
  background: none;
  border: none;
}
.royal-oak .royal-oak-helmet img {
  top: 73px;
  left: 30px;
  height: 485px;
}
/* The photo's top edge is at the slide's, because the photo cuts the bracelet
   there. The dial is then 39 px above the middle of the space under the title.
   A watch large enough for the middle would lose its lower bracelet. */
.royal-oak .royal-oak-watch img {
  top: -1px;
  left: 61px;
  height: 660px;
}
</style>

<!-- handout

Integrated-Bracelet sports watches arrived in the 1970s<sup>1</sup> and were
designed to go from sport to evening wear.<sup>2</sup> This first one, inspired
by the bolts and seal of a diving helmet,<sup>2</sup> was a stainless steel
watch that cost more than a gold one.<sup>2</sup> Exposed screws, angular
geometry, alternating brushed and polished surfaces<sup>3,4</sup> and the
bracelet flowing out of the case<sup>4</sup> turned industrial design into men's
jewelry.<sup>2,4</sup>

1. Ross Povey,
   ["We're All One: The Integrated Bracelet Sports Watch Story,"](https://revolutionwatch.com/were-all-one-the-integrated-bracelet-sports-watch-story/)
   Revolution, September 13, 2021.
2. ["Birth of an Icon,"](https://apchronicles.audemarspiguet.com/en/article/birth-of-an-icon)
   AP Chronicles, Audemars Piguet: CHF 3,300 for the steel Royal Oak in 1972,
   and CHF 2,990 for a gold Audemars Piguet.
3. ["The First Royal Oak Cases,"](https://apchronicles.audemarspiguet.com/en/article/the-first-royal-oak-cases)
   AP Chronicles, Audemars Piguet.
4. ["Royal Oak Bracelets,"](https://apchronicles.audemarspiguet.com/en/article/royal-oak-bracelets)
   AP Chronicles, Audemars Piguet.

> [!credit]
> [Siebe Gorman Diving Helmet, 2025.](https://north.art/product/siebe-gorman-diving-helmet/)
> Stewart G. Smith, North Art.

> [!credit]
> [Audemars Piguet Royal Oak, reference 5402ST, c. 1972.](https://www.sothebys.com/en/buy/auction/2025/fine-watches-5/reference-5402st-jumbo-royal-oak-a-series-a)
> Sotheby's.

-->

<!--
speaker notes
-->

---
# The racing watch that went to the Moon. On the left, an Omega Speedmaster, ST
# 105.012, from the front: the one that NASA gave to Neil Armstrong for Apollo 11.
# At click 1, Buzz Aldrin on the Moon, with the same model on his right wrist.
# At click 2, a ring around that watch.
# Armstrong took the photo. The title is over the strap: on the right, it would
# cover the visor. The watch is a private photo
# (stem-private/watches/media/README.md); with none, its alt text shows.
layout: full
class: racing-chronograph
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
# The click shows another photo, so its handout text replaces the last
# (docs/handout.md)
handoutReplaces: true
# Click 2 only adds the ring
handoutPages: [0, 2]
---

# 6. Racing Chronograph

<PrivatePicture class="bleed" file="1969-armstrong-speedmaster.webp" alt="Neil Armstrong’s Omega Speedmaster from the front: a steel watch with three small dials on its black dial, two buttons beside its crown, a black bezel marked “Tachymètre” and a dark Velcro strap." />
<CornerCredit at="photo" is-private>Armstrong’s Speedmaster. Smithsonian</CornerCredit>

<img v-click="1" class="aldrin" src="/racing-chronograph/aldrin-apollo-11-1969.webp" alt="Buzz Aldrin on the Moon in his white spacesuit, his gold visor reflecting Neil Armstrong and the lunar module. On his right wrist, outside the suit, is a watch on a black strap." />
<CornerCredit v-click="1" at="right">Buzz Aldrin. Photo: Neil Armstrong, NASA, 1969</CornerCredit>

<div v-click="2" class="watch-ring"></div>

<style>
/* Each file has the shape of its room: 460 px wide for the watch, and the rest
   for Aldrin. */
.racing-chronograph {
  --photo-width: 460px;
}
/* Centred on the watch's photo, from edge to edge: the slide's padding would
   push the title's end off the photo. */
.slidev-layout.racing-chronograph h1 {
  position: absolute;
  left: 0;
  width: var(--photo-width);
}
.racing-chronograph .aldrin {
  position: absolute;
  top: 0;
  left: var(--photo-width);
  width: calc(100% - var(--photo-width));
  height: 100%;
  border-radius: 0;
  object-fit: cover;
}
/* An oval around the watch and its strap, at their tilt. */
.racing-chronograph .watch-ring {
  position: absolute;
  top: 305px;
  left: 579px;
  width: 72px;
  height: 43px;
  border: 4px solid var(--palette-accent);
  border-radius: 50%;
  outline: 2px solid var(--palette-background);
  rotate: -5deg;
}
</style>

<!-- handout

> [!credit]
> [Neil Armstrong's Apollo 11 watch.](https://airandspace.si.edu/collection-objects/chronograph-armstrong-apollo-11/nasm_A19731247000)
> Smithsonian.

Racing-style watches, with built-in stopwatches called _chronographs_, became
icons in the 1960s.<sup>1</sup> The stopwatch uses three hands: the big center
hand counts seconds, the right subdial minutes, and the bottom one
hours.<sup>2</sup> The left subdial is the watch's normal second hand.

On the ring around the dial (_bezel_) is a _tachymeter_, showing 3,600 (the
number of seconds in an hour) divided by the elapsed seconds. If you time how
long something takes to go one mile, the center second hand points to the speed
in miles per hour.<sup>2,3</sup>

1. Johnny Brayson,
   ["The Most Iconic Chronograph Watches of All Time,"](https://www.gearpatrol.com/watches/iconic-chronograph-watches/)
   Gear Patrol, February 29, 2024.
2. Lee Bailham and Eric M. Jones,
   ["Omega Speedmaster Watches,"](https://apollojournals.org/alsj/omega.html)
   Apollo Lunar Surface Journal, 2004.
3. ["How to Use a Chronograph and Tachymeter on a Wristwatch,"](https://www.artofmanliness.com/style/accessories/use-chronograph-tachymeter-wristwatch/)
   The Art of Manliness, November 22, 2016.

[click]

This particular watch, an Omega Speedmaster, went **to the moon** with Neil
Armstrong, the first person to set foot on it. Armstrong left his inside the
lunar module as a backup timer, and this photo shows his crewmate Buzz Aldrin
wearing his own on a moonwalk.<sup>1,2</sup>

During Apollo 13 in April 1970, astronaut Jack Swigert used the Speedmaster's
chronograph to time a critical 14-second engine burn after onboard computers
were powered down.<sup>3</sup>

1. Brice Goulard,
   ["Exclusive: the truth about the real Armstrong's and Aldrin's Speedmaster references and how the Omega Speedmaster became the Moonwatch,"](https://monochrome-watches.com/exclusive-truth-real-armstrong-aldrin-speedmaster-references-how-omega-speedmaster-became-moonwatch/)
   Monochrome Watches, September 25, 2014.
2. Lee Bailham and Eric M. Jones,
   ["Omega Speedmaster Watches,"](https://apollojournals.org/alsj/omega.html)
   Apollo Lunar Surface Journal, 2004.
3. Mal James,
   ["Apollo 13's crew timed a fourteen-second engine burn with a wristwatch,"](https://scienceblog.com/apollo-13s-crew-timed-fourteen-second-engine-burn/)
   ScienceBlog, August 14, 2026.

> [!credit]
> [Neil Armstrong's Apollo 11 watch.](https://airandspace.si.edu/collection-objects/chronograph-armstrong-apollo-11/nasm_A19731247000)
> Smithsonian.

> [!credit]
> [Buzz Aldrin, July 1969.](https://commons.wikimedia.org/wiki/File:Aldrin_Apollo_11_original.jpg)
> Neil Armstrong, NASA. Public domain.

-->

<!--
speaker notes
-->

---
layout: subsection
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# Time Is Money

---
# Six watches in a row, with their makers' flags: each stands for a sixth of
# what the line over the row counts (docs/slide-patterns.md, "A share as a row
# of watches"). Clicks 1 and 2 change the row, click 3 adds a line under it,
# and click 4 is the slide's punchline, over all of it. The numbers, their
# sources, and why these are drawings and not photos of real watches:
# tasks/2026-12-22-swiss-win-the-war/PLAN.md.
layout: full
class: swiss-win
clicks: 4
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
# Clicks 1 and 2 change the row, and click 4 covers it, so each has a page, and
# its handout text replaces the last; click 3 only adds (docs/handout.md)
handoutReplaces: true
handoutPages: [0, 1, 3, 4]
---

# The Swiss Won the War

<script setup>
const makers = [
  { name: "American", flag: "usa" },
  { name: "Others", flag: "none" },
  { name: "Swiss", flag: "switzerland" },
];
// The shares are in percent. A "good" watch is a jeweled one: with the cheap
// ones, Timex's and others', American factories still had about half of the
// American market (48% over 1946 to 1959).
// - Before the war, 1938 to 1941: American, 39% to 40%; the rest imported,
//   virtually all Swiss. Not an oversight: it was half (53%) in 1935, but a
//   trade agreement cut the tariff in 1936, before the war.
// - After it, 1946: American, 17%; the rest imported, virtually all Swiss.
// - 1946, worldwide: Swiss, 67.5% (but 50% by 1948); American, 22.5%; five
//   others, 10%. The others are in the middle, where they fill America's second
//   watch, so the Swiss have four whole ones.
const steps = [
  { of: "Before WWII: good watches sold in America", shares: [40, 0, 60] },
  { of: "After WWII: good watches sold in America", shares: [17, 0, 83] },
  { of: "After WWII: all watches made worldwide", shares: [22.5, 10, 67.5] },
];
</script>

<WatchRow :makers="makers" :steps="steps" :length="6" />

<p v-click="3" class="after-row">1948: Waltham Watch Company goes bankrupt</p>

<!-- The six stopped making wristwatches in America; the two left are Timex,
     and Bulova, which made a few until the late 1970s (PLAN.md, as above). -->

<BigWords v-click="4">1969: <em>6 of 8</em><br>U.S. watch companies<br>are gone</BigWords>

<style>
.swiss-win .watch-row {
  width: 800px;
  margin: 12px auto 0;
}
/* The type of text beside a picture (../docs/slide-layout.md), centred under
   the row. */
.slidev-layout.swiss-win .after-row {
  margin: 18px 0 0;
  font-size: 35px;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
  white-space: nowrap;
}
</style>

<!-- handout

[visual: A row of six watches stands for all the good watches sold in America.
Almost two and a half have the American flag as a dial, and the rest are red
with a white Swiss cross.]

A "good" watch uses jewels in its mechanism, reducing friction, which makes it
more accurate and last longer than a cheap (_pin-lever_) watch.

Before WWII, 60% of the jeweled watches sold in America were
Swiss.<sup>1,2</sup>

1. U.S. Senate, Committee on Armed Services,
   ["American Horological Industry,"](https://www.govinfo.gov/app/details/CHRG-88shrg37241)
   hearing, August 17, 1964, p. 257, Table 1: about 40% of the good watches (two
   or more jewels inside) sold in the U.S. each year from 1938 to 1941 had
   American-made works, or _movements_.
2. U.S. Tariff Commission,
   ["Watch Movements,"](https://www.usitc.gov/publications/tea/pub102.pdf#page=19)
   July 1963, p. 15: before 1953, virtually all imported movements came from
   Switzerland.

[click]

[visual: Now only one of the six watches is American, and the other five are
Swiss.]

Remember that during the war American companies made watches for the military to
fixed standards, but the Swiss traded with both sides and kept innovating.
Between that and much cheaper labor in Switzerland, the Swiss made five of every
six good watches sold in the U.S.<sup>1,2</sup>

1. U.S. Senate, Committee on Armed Services,
   ["American Horological Industry,"](https://www.govinfo.gov/app/details/CHRG-88shrg37241)
   hearing, August 17, 1964, p. 257, Table 1: 17% of the good watches (two or
   more jewels inside) sold in the U.S. in 1946 had American-made works, or
   _movements_.
2. U.S. Tariff Commission,
   ["Watch Movements,"](https://www.usitc.gov/publications/tea/pub102.pdf#page=19)
   July 1963, p. 15: before 1953, virtually all imported movements came from
   Switzerland.

[click]

[visual: The six watches now stand for all the watches made in the world. Four
are Swiss, about one and a third are American, and the rest of the second watch,
in gray, is all other countries.]

And two of every three watches made worldwide.<sup>1</sup>

1. U.S. Tariff Commission,
   ["Watches, Watch Movements and Watch Parts,"](https://www.usitc.gov/publications/337/pub177.pdf#page=108)
   June 1966, Statistical Appendix, Table 1: 67.5% of the watch movements made
   worldwide in 1946 were Swiss, and 22.5% were American.

[click]

2. U.S. Court of Appeals for the First Circuit,
   [_Reconstruction Finance Corp. v. Kaplan_,](https://static.case.law/f2d/185/html/0791-01.html)
   185 F.2d 791, December 21, 1950: the Waltham Watch Company filed for
   bankruptcy on December 28, 1948, and again on February 3, 1950, the day it
   shut down.

[click]

"Gone" means no longer making wristwatches in America. Some, like Hamilton,
continued as companies but made their watches in Switzerland.<sup>1</sup> Timex
and Bulova were the two still manufacturing in the U.S.<sup>2,3</sup>

1. Erik Slaven, Monochrome,
   ["The ABCs of Time: The History of American Watchmaking"](https://monochrome-watches.com/the-history-of-american-watchmaking-abcs-of-time/):
   Hamilton's U.S. operations ended in 1969.
2. U.S. Tariff Commission,
   ["Watch Movements,"](https://www.usitc.gov/publications/tea/pub150.pdf#page=22)
   March 1965, p. 18: eight companies were making watches in the U.S. in 1954.
3. U.S. International Trade Commission,
   ["The Effectiveness of Escape Clause Relief in Promoting Adjustment to Import Competition,"](https://www.usitc.gov/publications/332/pub1229.pdf#page=72)
   March 1982, p. 62: of the seven that had asked for a higher tariff, only
   Timex was still making wristwatches in the U.S. by 1968. The eighth, Bulova,
   went on making a small number until the late 1970s.

-->

<!--
speaker notes
-->

---
# The first quartz watch, the Seiko Quartz-Astron of 1969. Its photo, on the
# left, has a vignette: grey around the watch, darker to its edges. The slide
# goes on with that vignette, a radial gradient with the same centre and
# colours, so that the photo seems to fill the slide. The photo is the left
# 60%, and the text is in the right 40%, in the gradient's dark
# (../docs/slide-layout.md). The title is on one line across the slide, in
# the paper's outline: in the right 40%, it took four lines. The slide is in
# After-Hours, whose ink reads on the dark. The photo is private
# (stem-private/watches/media/README.md); with none, its alt text shows.
layout: full
class: quartz-astron palette-after-hours
clicks: 3
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
# Each click only adds: one page in the handout (docs/handout.md)
handoutPages: [3]
---

# The First Quartz Watch, Christmas Day 1969

<PrivatePicture class="bleed" file="1969-seiko-quartz-astron.jpg" alt="A gold Seiko Quartz-Astron on a dark brown crocodile strap: a round dial, pale gold with thin black markers, in a wide cushion-shaped case with a textured finish. The dial says SEIKO and Quartz-Astron." />
<CornerCredit at="photo" is-private>Quartz-Astron, 1969. Seiko, via Teddy Baldassarre</CornerCredit>

<div class="side-text astron-rail">
  <p v-click="1" class="astron-line text-dims">Ten years’ research</p>
  <p v-click="2" class="astron-line text-dims">±5 sec per <em>month</em></p>
  <p v-click="3" class="astron-line text-dims">$11,400<br>(2026 dollars)<br>almost the price<br>of a car</p>
</div>

<style>
/* The photo's vignette, measured on the file (its centre is at 1020, 860 of
   2000 × 1500), at the photo's scale on the slide (552 / 1500). The photo
   puts the dial's centre (1001 on the file) in the middle of the room left
   of the text, at 313 px, and so the vignette's at 320, 316: 736 px wide at
   the slide's height, the photo starts 55 px left of the slide. It ends at
   the text, and its last 150 px fade into the same gradient. */
.slidev-layout.quartz-astron {
  background: radial-gradient(
    circle at 320px 316px,
    #acafb1 184px,
    #8a9291 221px,
    #6d7977 258px,
    #536060 294px,
    #3e4b4c 331px,
    #2d3a3a 368px,
    #1b292a 405px,
    #0b181c 442px,
    #03070b 478px
  );
}
.slidev-layout.quartz-astron {
  --photo-width: 626px;
}
.quartz-astron .bleed {
  width: var(--photo-width);
  object-position: -55px 0;
  mask-image: linear-gradient(to right, #000 476px, transparent);
}
/* With no private picture: no fade, which would show a part of the vignette. */
.quartz-astron .picture-stand-in {
  mask-image: none;
}
/* The house's text beside a picture (side-text), at the left of the other
   photo slides' text (the After Radium slide). Each click adds a paragraph,
   0.7 em below the last, and the ones before it dim (style.css, "TEXT
   DIMS"). */
.quartz-astron .astron-rail {
  left: 626px;
}
.slidev-layout.quartz-astron .astron-line {
  margin: 0;
}
.slidev-layout.quartz-astron .astron-line + .astron-line {
  margin-top: 0.7em;
}
.slidev-layout.quartz-astron
  .astron-line:has(~ .astron-line:not(.slidev-vclick-hidden)) {
  --text-dim: var(--text-dimmed);
}
</style>

<!-- handout

> [!credit]
> [Seiko Quartz-Astron, 1969.](https://teddybaldassarre.com/blogs/watches/seiko-astron-guide)
> Seiko, via Teddy Baldassarre.

1. ["The Story of 1969 Quartz Astron and GPS solar Astron,"](https://www.seikowatches.com/my-en/products/astron/special/story_qa50th_1)
   Seiko Watch Corporation: the Seiko Quartz Astron, "the first quartz watch in
   the world to be released on to the market," on December 25, 1969; the "59A
   Project" of 1959; and ±5 seconds a month.

[click:2]

The Longitude Prize needed ±3 sec per _day_.

[click]

In Japan it was about the price of a Toyota Corolla.<sup>2,3</sup>

2. ["Stage 3 (1960s--1980s),"](https://museum.seiko.co.jp/en/seiko_history/company/company/003/)
   The Seiko Museum Ginza: ¥450,000, about the price of a car.
3. [Yomiuri Shimbun, November 13, 2005,](https://web.archive.org/web/20110917112838/http://www.yomiuri.co.jp/atcars/nichiyou/20051113ni_01.htm)
   via the Internet Archive: the Toyota Corolla's price at its launch in 1966,
   ¥432,000.
4. ["Consumer Price Index,"](https://www.bls.gov/cpi/) U.S. Bureau of Labor
   Statistics: the price in 2026 dollars (CPI-U), at ¥360 to the dollar.

-->

<!--
speaker notes
-->

---
# The price of a quartz watch with hands, from the Astron to 1986, in 2026
# dollars, beside a cheap Swiss mechanical watch's (docs/slide-patterns.md, "A
# price that falls"). The first click moves the chart's year, and the scale
# follows the falling quartz price until it nears the Swiss watch's. Then the
# lines dim, and bars over the same years show the Swiss watch companies, and
# then the jobs, in 1970 and 1985.
layout: full
class: price-fall
clicks: 3
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
# Each click changes the chart, so it has a page of its own, and its handout
# text replaces the last (docs/handout.md)
handoutReplaces: true
---

# “Someday All Watches Will Be Made This Way”

<script setup>
// Two kinds of watch, the cheapest men's of each, in 2026 dollars (US CPI-U;
// a price in yen or pounds at that year's exchange rate first). Most prices are
// from the Sears Christmas catalogs (archive.org; "Sears 1969" is the 1969
// Sears Christmas Wish Book), read on the scanned page, at the regular price,
// not a sale's. Where a year has no men's watch of a kind, the cheapest adult
// one. The sources are in tasks/2026-12-18-wristwatch-pictures/PLAN.md,
// section 18.
// - Mass-market Swiss, the cheapest Swiss movement: Sears 1969 $12.99, 1972
//   $9.99 ("from Switzerland"), 1975 $13.99. From 1977 the men's pages have
//   none: Japanese 7-jewel watches take their place. ASSUMED: the line stays
//   at 1975's price (the user's choice: unsold stock), so that it can be
//   compared.
// - Quartz with hands: 1969 the Astron, ¥450,000; 1971 Seiko 38SQ, ¥135,000;
//   1974 Seiko 38SQW, about ¥150,000 (a collector's blog; at 1971's rate);
//   1978 Argos, £22.75; then Sears 1982 $59.95, 1983 $49.95, 1984, 1985
//   $29.95, 1986 $24.95.
const swiss = {
  name: "Mass-market\nSwiss", role: "second",
  points: [
    { year: 1969, price: 119 }, { year: 1972, price: 80 }, { year: 1975, price: 87 }, { year: 1986, price: 87 },
  ],
};
const quartz = {
  name: "Quartz", role: "accent",
  points: [
    { year: 1969, price: 11400 }, { year: 1971, price: 3100 }, { year: 1974, price: 3000 },
    { year: 1978, price: 224 }, { year: 1982, price: 209 }, { year: 1983, price: 169 }, { year: 1984, price: 97 },
    { year: 1985, price: 94 }, { year: 1986, price: 77 },
  ],
};
// The quartz line last, on top.
const lines = [swiss, quartz];
// The Swiss watch industry, 1970 and the mid-1980s, drawn at 1985 (the
// sources in tasks/2026-12-18-wristwatch-pictures/PLAN.md, section 18):
// companies, over 1,600 in 1970 and 600 in 1985 (Seiko Museum: "fewer than
// 600" by the mid-1980s); jobs, 90,000 in 1970 and 33,000 in 1985 (Donzé;
// Seiko Museum: 1984).
const companies = {
  role: "second", top: 1800, ticks: [500, 1000, 1500], label: "Swiss companies",
  bars: [{ year: 1970, value: 1600 }, { year: 1985, value: 600 }],
};
const jobs = {
  role: "second", top: 100000, ticks: [25000, 50000, 75000], label: "Swiss jobs",
  bars: [{ year: 1970, value: 90000 }, { year: 1985, value: 33000 }],
};
</script>

<PriceChart :lines="lines" :scale="{ follows: quartz, highest: 13000, lowest: 240, label: '2026 dollars' }" :plot="{ left: 120, top: 150, width: 690, height: 330 }" :years="{ from: 1969, to: 1986 }" :year-ticks="[1970, 1975, 1980, 1985]" :click-years="[1969, 1986, 1986, 1986]" :seconds-a-year="0.5" :click-bars="[null, null, companies, jobs]" />

<!-- handout

[visual: The start of a chart of watch prices, in 2026 dollars, with the years
1969 to 1986 along the bottom. There are only two dots, both at 1969: a quartz
watch near the top, at $11,400, and a mass-market Swiss watch almost at the
bottom, at $119.]

The title is the advertising slogan used by Seiko for its quartz
watches.<sup>1</sup>

Quartz watches started out fabulously expensive, but over the next 15 years,
their price dropped. _A lot._

1. ["The Astron History,"](https://www.seikowatches.com/uk-en/products/astron/astron-history)
   Seiko Watch Corporation: "Someday all watches will be made this way," Seiko's
   words at the Astron's launch.
2. Pierre-Yves Donzé,
   ["The History of Quartz Weekend: Part 1 -- The Seiko Revolution,"](https://www.watchonista.com/articles/history/history-quartz-weekend-part-1-seiko-revolution)
   Watchonista, June 8, 2018: the Seiko Astron, ¥450,000 (1969).
3. [Sears Christmas catalog, 1969:](https://archive.org/details/1969-sears-christmas-wish-book_202208)
   the cheapest men's watch with a Swiss movement, $12.99.
4. ["Consumer Price Index,"](https://www.bls.gov/cpi/) U.S. Bureau of Labor
   Statistics: the prices in 2026 dollars (CPI-U), at ¥360 to the dollar.

[click]

[visual: A line chart of watch prices from 1969 to 1986, in 2026 dollars. The
price of a quartz watch falls from $11,400 to $77, and the scale zooms in to
follow it down. A mass-market Swiss watch goes from $119 to $87. The quartz
watch becomes the cheaper one between 1985 and 1986.]

The price dropped over 99%. And the quartz watch is far more accurate than the
mass-market Swiss watch and never needs winding.

1. Pierre-Yves Donzé,
   ["The History of Quartz Weekend: Part 1 -- The Seiko Revolution,"](https://www.watchonista.com/articles/history/history-quartz-weekend-part-1-seiko-revolution)
   Watchonista, June 8, 2018: the Seiko Astron, ¥450,000 (1969), and the Seiko
   38SQ, ¥135,000 (1971).
2. ["Seiko Superior -- The quartz crisis begins,"](https://www.vintageseikos.nl/the-projects/superior)
   VintageSeikos.NL: the steel Seiko 38SQW, ¥150,000 (1974).
3. [Argos catalog No. 10, 1978--79,](https://www.radios-tv.co.uk/Argos/No.10%201978-79%20Argos%20Catalogue.pdf#page=36)
   page 36: a men's quartz watch with hands, £22.75.
4. Sears Christmas catalogs, the cheapest men's watches:
   [1969](https://archive.org/details/1969-sears-christmas-wish-book_202208),
   [1972](https://archive.org/details/1972-sears-christmas-wishbook) and
   [1975](https://archive.org/details/1975-sears-christmas-wishbook), Swiss
   movements; [1977](https://archive.org/details/1977-sears-christmas-wishbook)
   and [1979](https://archive.org/details/1979-sears-christmas-wishbook), no
   Swiss watch on the men's pages;
   [1982](https://archive.org/details/1982-sears-christmas-wishbook-catalog),
   [1983](https://archive.org/details/1983-sears-christmas-wishbook-catalog),
   [1984](https://archive.org/details/1984-sears-christmas-book),
   [1985](https://archive.org/details/1985-sears-christmas-wishbook-catalog) and
   [1986](https://archive.org/details/1986-sears-christmas-wishbook-catalog),
   quartz with hands.
5. ["Consumer Price Index,"](https://www.bls.gov/cpi/) U.S. Bureau of Labor
   Statistics: the prices in 2026 dollars (CPI-U), at ¥360 to the dollar and
   $1.92 to the pound.

[click]

[visual: The price lines dim, and two bars show the number of Swiss watch
companies: 1,600 in 1970 and 600 in the mid-1980s.]

Two-thirds of Swiss watch companies closed or merged.

1. ["The Quartz Crisis and Recovery of Swiss Watches,"](https://museum.seiko.co.jp/en/knowledge/relation_11/)
   The Seiko Museum Ginza: over 1,600 Swiss watch companies in 1970, fewer than
   600 by the mid-1980s.

[click]

[visual: The bars change to the number of Swiss watch jobs: 90,000 in 1970 and
33,000 in the mid-1980s.]

Two-thirds of Swiss watch jobs were lost. This became known as the _quartz
crisis_.

1. ["The Quartz Crisis and Recovery of Swiss Watches,"](https://museum.seiko.co.jp/en/knowledge/relation_11/)
   The Seiko Museum Ginza: 90,000 Swiss watch jobs in 1970, 33,000 in 1984.

-->

<!--
- Seiko's ad slogan for quartz

[click] - Quartz more accurate & never needs winding.

[click] - 2/3 of companies

[click] - 2/3 of jobs lost.

- What saved Swiss in next section.
-->

---
layout: subsection
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# Women’s Fashion

<!-- handout

Women's watches haven't entered mainstream consciousness the way men's have. For
example, in many period dramas, a man will occasionally dig out a pocket watch,
open its cover, and read it, but women almost never do. In media depictions,
when women's watches appear, they're jewelry.

-->

<!--
speaker notes
-->

---
# Two sides of a trend (docs/slide-patterns.md): the cheap watches on the
# left, the dear ones on the right, and a photo across the slide where one
# watch was the whole trend. Each photo bleeds, and the year of the newest is
# at the bottom middle. The photos are private (stem-private/watches/media/);
# with none, each frame shows the watch's name. The heading slide before it
# shows the title
layout: full
class: womens-fashion
title: Women’s Fashion
clicks: 9
# Not in the article until its article text gives each figure its alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
# Each click changes a watch, so its handout text replaces the last
# (docs/handout.md)
handoutReplaces: true
---

<script setup>
// The photos, in the order that they show. `aspect` is the file's width over
// its height (components/PhotoSides.vue checks it). A `focus` is where the
// watch is in its file, in px over the file's size: the dainty watch's face,
// the middle three Swatches.
const dress = {
  file: "dainty-dress-watch.jpg", name: "Dainty dress watch", year: "1920s–1970s", aspect: 1,
  credit: "Montrose",
  covers: true, focus: { x: 825 / 1588, y: 908 / 1588 },
  alt: "A small gold watch with an oval face, on a thin gold mesh bracelet, on a woman’s wrist.",
};
const swatches = {
  file: "1985-swatches-collection.jpg", name: "Swatches", year: "1985", aspect: 2048 / 1362,
  credit: "“All my pretty (working) (S)watches,” srgpicker. CC BY 2.0",
  focus: { x: 1118 / 2048, y: 681 / 1362 },
  alt: "Five plastic Swatches side by side on brown paper, with bright straps: rainbow stripes, cartoon hippos, a starry sky, colored squares and a girl with an ice cream.",
};
const panthere = {
  file: "1985-cartier-panthere-pm-two-tone-transparent.webp", name: "Cartier Panthère", year: "1985", aspect: 831 / 1834,
  credit: "Cartier Panthère, 1985. Chrono24",
  cutout: { height: 0.8 },
  alt: "A small Cartier Panthère in steel and gold, with a square face and a bracelet of three rows of small bricks.",
};
const fossil = {
  file: "1992-fossil-watch-and-tin-transparent.webp", name: "Fossil, with its tin", year: "1992", aspect: 980 / 1104,
  credit: "Fossil watch and tin, 1992",
  cutout: { height: 1 },
  alt: "A flat tin that says FOSSIL BRAND CLASSIC WATCHES, with a 1950s woman and man smiling at each other, above a small gold Fossil watch on a black braided strap.",
};
const j12 = {
  file: "2003-white-chanel-j12-transparent.webp", name: "Chanel J12", year: "2003", aspect: 1728 / 2048,
  credit: "Chanel J12, 2003",
  cutout: { height: 0.8 },
  alt: "A white ceramic Chanel J12 on a white bracelet.",
};
const razr = {
  file: "2005-motorola-razr-v3-pink-transparent.webp", name: "Motorola Razr", year: "2005", aspect: 1676 / 2162,
  credit: "Motorola Razr V3, 2005",
  cutout: { height: 0.8 },
  alt: "A pink Motorola Razr flip phone, closed, with the time on its small outer screen.",
};
const kors = {
  file: "2012-michael-kors-bradshaw-transparent.webp", name: "Michael Kors", year: "2012", aspect: 1842 / 2019,
  credit: "Michael Kors Bradshaw. Jomashop",
  cutout: { height: 0.85 },
  alt: "A large gold Michael Kors chronograph on a gold bracelet.",
};
// The photo shows a Series 1 (2016), which looks like the first Apple Watch. The
// year is the first one's, because the slide is about its arrival.
const apple = {
  file: "2015-apple-watch-transparent.webp", name: "Apple Watch", year: "2015", aspect: 1276 / 1582,
  credit: "Apple Watch Series 1. Apple",
  cutout: { height: 0.8 },
  alt: "An Apple Watch in silver, with a white sport band.",
};
const tank = {
  file: "2023-cartier-tank-transparent.webp", name: "Small Cartier Tank", year: "2023", aspect: 493 / 1615,
  credit: "Small Cartier Tank, 2023",
  cutout: { height: 0.8 },
  alt: "A small Cartier Tank in gold, on a black leather strap.",
};
// The dainty watch again, in fashion again: a photo of its own, with its year.
const dressAgain = { ...dress, year: "2026" };
// A step for each click: the cheap side on the left, the dear side on the
// right, or one photo across the slide.
const steps = [
  { full: dress },
  { left: swatches, right: dress },
  { left: swatches, right: panthere },
  { left: fossil, right: panthere },
  { left: fossil, right: j12 },
  { left: razr, right: j12 },
  { left: kors, right: j12 },
  { full: apple },
  { left: apple, right: tank },
  { full: dressAgain },
];
</script>

<PhotoSides :steps="steps" />

<!-- handout

> [!credit]
> Gold Montrose watch. Source unknown.

For six decades, women mostly wore dainty dress watches.<sup>1,2</sup>

1. Celine Yap,
   ["History and evolution of watch design: How ladies watches changed through the decades from the 1900s until 2019 -- Part 1,"](https://robbreport.com.sg/history-and-evolution-of-watch-design-ladies-watches-from-1900s-until-2019-part-1/)
   Robb Report Singapore, October 24, 2019.
2. Sotheby's,
   ["When Watches Became Jewelry: The History of the Women's Jewelry Watch,"](https://www.sothebys.com/articles/when-watches-became-jewelry-the-history-of-the-womens-jewelry-watch)
   October 8, 2026.

[click]

> [!credit]
> ["All my pretty (working) (S)watches,"](https://www.flickr.com/photos/srgblog/2373551769/)
> srgpicker, 2008. [CC BY 2.0.](https://creativecommons.org/licenses/by/2.0/)

> [!credit]
> Gold Montrose watch. Source unknown.

Then, in the mid-1980s, Swatch, the Swiss answer to the quartz
crisis,<sup>1</sup> started selling cheap quartz watches to teenage girls and
young women.<sup>2</sup> The market split into a low end of fun, cheap fashion
accessories and a high end of status symbols.<sup>3</sup>

1. Jake Rossen,
   ["A Timeless History of the Swatch Watch,"](https://www.mentalfloss.com/article/581875/swatch-watch-history)
   Mental Floss, July 3, 2019.
2. Ellen Steese,
   ["Watch It! High-tech, high-art wrist fashions (that tell time, too),"](https://www.csmonitor.com/1986/0425/hwatch.html)
   The Christian Science Monitor, April 25, 1986.
3. Celine Yap,
   ["History and evolution of watch design: How ladies watches have changed through the decades from the 1900s until 2019 -- Part 2,"](https://robbreport.com.sg/history-and-evolution-of-watch-design-for-women-part-2/)
   Robb Report Singapore, October 31, 2019.

[click]

> [!credit]
> ["All my pretty (working) (S)watches,"](https://www.flickr.com/photos/srgblog/2373551769/)
> srgpicker, 2008. [CC BY 2.0.](https://creativecommons.org/licenses/by/2.0/)

> [!credit]
> [Cartier Panthère, 1985.](https://www.chrono24.com/cartier/panthere--id49867425.htm)
> Chrono24.

Cartier and Rolex became the "it" brands for independent, career-minded
women.<sup>1,2</sup>

1. Ceri David,
   ["Introducing: The new Panthère de Cartier -- an ’80s icon back on the prowl,"](https://timeandtidewatches.com/?p=2091)
   Time+Tide, January 20, 2017.
2. Celine Yap,
   ["History and evolution of watch design: How ladies watches have changed through the decades from the 1900s until 2019 -- Part 2,"](https://robbreport.com.sg/history-and-evolution-of-watch-design-for-women-part-2/)
   Robb Report Singapore, October 31, 2019.

[click]

> [!credit]
> Fossil watch and tin, 1992. Source unknown.

> [!credit]
> [Cartier Panthère, 1985.](https://www.chrono24.com/cartier/panthere--id49867425.htm)
> Chrono24.

At the lower end, fashion brands took off, including Guess<sup>1</sup> and
Fossil watches in collectible tins.<sup>2</sup>

1. Joyce M. Rosenberg,
   ["’80s Culture Has Reset Function of Watches,"](https://www.latimes.com/archives/la-xpm-1995-10-24-fi-60697-story.html)
   Associated Press, in the Los Angeles Times, October 24, 1995.
2. ["Fossil, Inc. Company History,"](https://company-histories.com/Fossil-Inc-Company-History.html)
   from the International Directory of Company Histories, vol. 17, 1997.

[click]

> [!credit]
> Fossil watch and tin, 1992. Source unknown.

> [!credit]
> White Chanel J12, 2003. Source unknown.

The white ceramic Chanel J12 was an instant luxury hit,<sup>1,2</sup> with
cheaper lookalikes at the mall by about 2010.<sup>3</sup>

1. Chanel,
   ["2000s,"](https://www.chanel.com/us/about-chanel/the-house-of-chanel/2000/)
   its history of the House of Chanel: the J12 in 2000, and the white J12
   in 2003.
2. Châm Khanh,
   ["Icon of Icons: Chanel J12 Watch,"](https://www.tatlerasia.com/style/watches/icon-of-icons-chanel-j12)
   Tatler Asia, July 12, 2025.
3. Jessica Lee,
   ["Tame That Trend: Crisp, Clean White Watches for Every Wardrobe,"](https://www.self.com/story/tame-that-trend-crisp-clean-wh)
   SELF, May 17, 2011.

[click]

> [!credit]
> Motorola Razr V3, 2005. Source unknown.

> [!credit]
> White Chanel J12, 2003. Source unknown.

Cell phones meant watches weren't needed to tell time.<sup>1</sup> Watches
became accessories more than tools.<sup>2</sup> By the mid-2000s, teens and
young adults were abandoning watches.<sup>3</sup>

1. Pew Research Center,
   ["Mobile Device Ownership Over Time,"](https://www.pewresearch.org/chart/device-ownership-over-time/)
   June 10, 2015.
2. Martha Irvine,
   ["Watches lose ground to cell phones,"](https://www.nbcnews.com/news/amp/wbna17189064)
   Associated Press, February 16, 2007.
3. Bob Jamieson,
   ["In the iPod and Cell Phone Age, Who Needs a Watch?"](https://abcnews.go.com/Technology/story?id=1518077)
   ABC News, January 18, 2006.

[click]

> [!credit]
> [Michael Kors Bradshaw, MK5605.](https://www.jomashop.com/michael-kors-mens-watch-mk5605.html)
> Jomashop.

> [!credit]
> White Chanel J12, 2003. Source unknown.

This was the peak of the fashion watch.<sup>1</sup> Michael Kors' oversized
"boyfriend watch" went mainstream.<sup>2,3</sup>

1. Fossil Group,
   ["Fossil Group, Inc. Reports Fourth Quarter and Fiscal Year 2014 Results,"](https://sec.gov/Archives/edgar/data/883569/000110465915011261/a15-4716_1ex99d1.htm)
   February 17, 2015.
2. Jane Larkworthy,
   ["We Heart This Watch,"](https://www.wmagazine.com/story/watching-out) W
   magazine, September 24, 2008.
3. Diane Haithman,
   ["Women Execs Warm to Men's Watches,"](https://labusinessjournal.com/style/women-execs-warm-mens-watches/)
   Los Angeles Business Journal, November 15, 2019.

[click]

> [!credit]
> [Apple Watch Series 1, 2016.](https://support.apple.com/en-us/111985) Apple.

The Apple Watch arrived,<sup>1</sup> and people loved getting notifications on
their wrist.<sup>2</sup> Fashion watch sales slumped starting
in 2016.<sup>3</sup>

1. Apple,
   ["Apple Watch Available in Nine Countries on April 24,"](https://www.apple.com/newsroom/2015/03/09Apple-Watch-Available-in-Nine-Countries-on-April-24/)
   March 9, 2015.
2. Shannon Williams,
   ["Apple Watch proving popular with users, new research finds,"](https://itbrief.co.nz/story/apple-watch-proving-popular-users-new-research-finds)
   IT Brief New Zealand, September 16, 2015: a 451 Research survey.
3. Fossil Group,
   ["Fossil Group, Inc. Reports Fourth Quarter and Fiscal Year 2016 Results,"](https://www.sec.gov/Archives/edgar/data/883569/000088356917000003/q42016ex991.htm)
   February 14, 2017.

[click]

> [!credit]
> [Apple Watch Series 1, 2016.](https://support.apple.com/en-us/111985) Apple.

> [!credit]
> Small Cartier Tank, 2023. Source unknown.

Cartier reclaimed the high end,<sup>1,2</sup> Rolex never left.<sup>3</sup>

1. Oliver R. Müller,
   ["Morgan Stanley And LuxeConsult Publish Swiss Watch Industry's Top 50 Companies For 2023,"](https://revolutionwatch.com/morgan-stanley-luxeconsult-2024/)
   Revolution, February 28, 2024.
2. Cam Wolf,
   ["How Tiny Watches Became the Biggest Trend of 2023,"](https://www.yahoo.com/lifestyle/tiny-watches-became-biggest-trend-125500825.html)
   GQ, December 8, 2023.
3. Andy Hoffman and Bloomberg,
   ["Rolex posts a record $11.5bn in sales,"](https://fortune.com/europe/2024/02/29/rolex-record-sales-more-than-5-competitors-combined-morgan-stanley-luxury-brand-dominant-position/)
   Fortune, February 29, 2024.

[click]

> [!credit]
> Gold Montrose watch. Source unknown.

Tiny "Grandma watches" are cool again among Gen Z women.<sup>1,2</sup> They love
that the watches _can't_ get notifications.<sup>3</sup>

1. Bloomberg,
   ["Gen Z can't get enough of teensy 'Grandma' watches,"](https://www.bworldonline.com/bloomberg/2026/05/04/747014/gen-z-cant-get-enough-of-teensy-grandma-watches/)
   May 4, 2026, reprinted by BusinessWorld.
2. Leah Dolan,
   ["Gen Z's love for retro watches has little to do with keeping time,"](https://ktvz.com/entertainment/cnn-style/2026/04/01/gen-zs-love-for-retro-watches-has-little-to-do-with-keeping-time/)
   CNN, April 1, 2026, reprinted by KTVZ.
3. Deena Campbell,
   ["Did Gen Z Kill the Smartwatch?"](https://www.purewow.com/fashion/gen-z-grandma-watch-trend)
   PureWow, July 28, 2026.

-->

<!--
Speaker notes.
-->

---
# A wall of small brands' logos (docs/slide-patterns.md, "A wall of
# logos"). The logos are private (stem-private/watches/media/); with none, each
# shows the brand's name.
layout: full
class: small-brands
# Not in the article until its article text gives its figure alt text
# (a [figure: …] marker; docs/article.md, "Which clicks get a figure")
articleHidden: true
---

# Small Brands and the Internet

<script setup>
// In the order that the user gave them. `aspect` is each file's width over
// its height (components/LogoWall.vue checks it).
const logos = [
  { file: "logo-sinn.svg", name: "Sinn", aspect: 4.101 },
  { file: "logo-doxa.png", name: "Doxa", aspect: 3.051 },
  { file: "logo-daniel-wellington.png", name: "Daniel Wellington", aspect: 14.509 },
  { file: "logo-mvmt.svg", name: "MVMT", aspect: 5.567 },
  { file: "logo-baltic.svg", name: "Baltic", aspect: 5.38 },
  { file: "logo-christopher-ward.png", name: "Christopher Ward", aspect: 5.296 },
  { file: "logo-studio-underd0g.svg", name: "Studio Underd0g", aspect: 2.123 },
  { file: "logo-furlan-marri.svg", name: "Furlan Marri", aspect: 13 },
  { file: "logo-serica.png", name: "Serica", aspect: 1.67 },
  { file: "logo-san-martin.png", name: "San Martin", aspect: 0.859 },
  { file: "logo-merkur.jpg", name: "Merkur", aspect: 3.534 },
  { file: "logo-boderry.png", name: "Boderry", aspect: 2.042 },
  { file: "logo-sea-gull.png", name: "Sea-Gull", aspect: 3.59 },
  { file: "logo-parnis.png", name: "Parnis", aspect: 1.962 },
  { file: "logo-pagani-design.png", name: "Pagani Design", aspect: 2.932 },
  { file: "logo-formex.png", name: "Formex", aspect: 1.653 },
  { file: "logo-traska.png", name: "Traska", aspect: 1.515 },
  { file: "logo-lorier.svg", name: "Lorier", aspect: 1.871 },
  { file: "logo-addiesdive.png", name: "Addiesdive", aspect: 1.651 },
  { file: "logo-islander.png", name: "Islander", aspect: 6.82 },
];
</script>

<LogoWall class="small-brand-logos" :logos="logos" :size="{ area: 5200, maxHeight: 72 }" />
<CornerCredit at="right" on="light" is-private>Watch brands’ logos: trademarks of their owners</CornerCredit>

<style>
/* The wall fills the slide under the title, with its rows in the middle. */
.small-brands .small-brand-logos {
  position: absolute;
  inset: 110px 50px 30px;
  align-content: center;
}
</style>

<!-- handout

Online shopping has let smaller brands thrive. Hundreds of microbrands took off
starting in 2012 thanks to crowdfunding, social media and factories taking small
orders.<sup>1,2</sup> In 2012 only two watch projects succeeded on Kickstarter,
but by 2015, 87 did.<sup>3</sup> Founders used Instagram, forums and watch blogs
to reach buyers directly.<sup>1,3</sup>

1. Kristin Pryor,
   ["The Internet and the Rise of Microbrand Watches,"](https://tech.co/news/technology-birth-micro-brands-2016-05)
   Tech.co, May 23, 2016: microbrands rose thanks to crowdfunding; Bill McDowell
   reached his backers through Facebook, Instagram, watch blogs and forums.
2. F. Jacquerye,
   ["Two pivotal changes that enabled the micro-brands boom,"](https://blog.watchprojects.com/insight/2022/05/two-pivotal-changes-that-enabled-the-micro-brands-boom)
   Watch Projects, May 3, 2022: factories opened up to outside clients, and one
   assembly line serves ten or more microbrands.
3. Stefan Herrick,
   ["The times they are a-changing,"](https://www.anz.com.au/bluenotes/2016/02/the-times-they-are-a-changing/)
   ANZ BlueNotes, February 29, 2016: watch projects on Kickstarter, two in 2012
   and 87 in 2015.

-->

<!--
- No connection to any brands in talk.
-->

---
layout: full
class: tk-timekeepers
# Hidden: not in the talk. It stays as the example of every slide pattern
# (docs/slide-patterns.md) and of 2D SVG animation, to compare palettes.
hide: true
---

# Before clocks, time was a flow

<script setup>
// One card per click, in this order; the takeaway comes after the last card.
const cards = [
  {
    name: "Sundial", date: "c. 1500 BCE", img: "timekeepers/sundial.svg",
    stat: "±16 min", unit: "the Sun vs. a steady clock", problem: "No sun, no time",
  },
  {
    name: "Water clock", date: "c. 1400 BCE", img: "timekeepers/water-clock.svg",
    stat: "~15 min", unit: "per day, the best ones", problem: "Freezes in winter",
  },
  {
    name: "Candle", date: "9th c. CE", img: "timekeepers/candle.svg",
    stat: "?", unknown: true, unit: "no good data found", problem: "Drafts speed it up",
  },
  {
    name: "Hourglass", date: "by 1338", img: "timekeepers/hourglass.svg",
    stat: "?", unknown: true, unit: "no good data found", problem: "Someone must flip it",
  },
];
</script>

<div class="tk-grid">
  <TimekeeperCard v-for="(card, i) in cards" :key="card.name" v-bind="card" v-click="i + 1" />
</div>

<div v-click="cards.length + 1" class="tk-takeaway">
  Their rate is set by the outside world. <span>A clock sets its own.</span>
</div>

<style>
/* Colours come from the palette, and type from the house theme. Layout stays here. */
.tk-timekeepers {
  padding: 52px 65px 36px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.tk-timekeepers h1 {
  margin: 0; /* the flex gap spaces it */
}
.tk-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px 16px;
}
/* While a card is being discussed, dim the cards before it. v-click marks the
   current click's element slidev-vclick-current and earlier ones
   slidev-vclick-prior. The takeaway is outside the grid, so it un-dims them. */
.tk-grid:has(> .slidev-vclick-current) > .slidev-vclick-prior {
  opacity: 0.35;
}
.tk-grid > .slidev-vclick-prior {
  transition: opacity 0.35s ease; /* the reveal keeps Slidev's 0.1s */
}
@media (prefers-reduced-motion: reduce) {
  .tk-grid > .slidev-vclick-prior { transition: none; }
}
.tk-takeaway { font-size: 20px; font-weight: 500; }
.tk-takeaway span { color: var(--palette-accent); }

</style>

<!--
Before clocks, people told time by watching something flow.

[click] Sundials go back to about 1500 BCE, and a good one reads to within a few
minutes. But no sun, no time. And even a perfect one can be off by up to 16
minutes from a steady clock, because the Sun itself doesn't keep steady time.

[click] Water clocks work at night, but they slow down as they drain, and they
freeze in winter. The best managed about 15 minutes a day.

[click] Alfred the Great burned four-hour candles, until drafts made them burn
out early. How accurate? I couldn't find anyone who measured it.

[click] Hourglass sand flows at a constant rate and doesn't mind a rolling ship.
But someone has to flip a half-hour glass 48 times a day.

[click] Every one of these runs at a rate set by the outside world. A clock sets
its own. Remember 15 minutes a day: the first mechanical clocks probably didn't
beat it.

IF ASKED: Rome's first public sundial was war loot from Sicily; Pliny says
Romans followed its wrong hours for 99 years (the latitude explanation is
debated). Roman hours were 1/12 of daylight, about 45 min in winter to 75 in
summer. Sailors shook the glass to end a watch early: "flogging the glass."
-->

---
layout: full
class: questions
# Not in the article: there, each photo's credit is under its figure
# (docs/article.md, "The pages")
articleHidden: true
# The titles show only with no private file of song lines, as on the publish run,
# and not in the handout (components/SongLines.vue; docs/slide-patterns.md,
# "Words that run on their own").
songTitles:
  - Rock Around the Clock
  - My Grandfather’s Clock
  - The Windmills of Your Mind
  - Time
  - Clocks
  - Does Anybody Really Know What Time It Is?
  - Time After Time
  - TiK ToK
  - Stay
  - In the End
  - 4 Minutes
  - Lose Yourself
secondsATitle: 4
---

# Questions?

<div class="questions-credits">
  <div>Made with Slidev</div>
  <div>CC BY 2.0: creativecommons.org/licenses/by/2.0</div>
</div>

<SongLines class="questions-songs" :titles="$frontmatter.songTitles" :seconds-a-title="$frontmatter.secondsATitle" />

<style>
/* In the bottom corners, at the floor size for words that the back row reads
   (../docs/legibility.md, "Text sizes"). */
.slidev-layout.questions .questions-credits {
  position: absolute;
  right: 40px;
  bottom: 20px;
  left: 40px;
  display: flex;
  justify-content: space-between;
  font-size: 17px;
  line-height: 1.3;
}
/* Two lines at most, just above the credits. */
.slidev-layout.questions .questions-songs {
  position: absolute;
  right: 0;
  bottom: 60px;
  left: 0;
}
</style>

<!--
Thank you. Questions? The song lines run by themselves, so this slide can stay
up for the rest of the evening.

IF ASKED: The lines are an Easter egg, so the slide does not name them: Rock
Around the Clock (Freedman and Myers), My Grandfather's Clock (Henry Clay Work),
The Windmills of Your Mind (Legrand and the Bergmans), Time (Pink Floyd), Clocks
(Coldplay), Does Anybody Really Know What Time It Is? (Chicago), Time After Time
(Cyndi Lauper), TiK ToK (Kesha), Stay (Zedd and Alessia Cara), In the End
(Linkin Park), 4 Minutes (Madonna, with Justin Timberlake and Timbaland), and
Lose Yourself (Eminem).
-->

---
# A backup slide, after the closing slide, for questions about how the
# escape wheel's energy reaches the balance. A close-up of the pallet fork
# with both its ends. Arrows show which part pushes which, live, as the
# parts touch (watchPushes, components/PushArrows.vue). Clicks 0 to 2 build
# the lock up: the tooth's push; its line and the way that it turns the fork;
# and the pin that holds the fork. Each later click plays one phase of a tick, 50 times
# slower, and stops (watchSlow). The last click runs the ticks slowly and
# the free swing between them at full speed. In the article, an appendix at
# the end of Part 1, where the escapement is (docs/watch.md, "The Keeps Swinging
# slide"; docs/article.md, "The pages"). The figure of click 3 starts at the
# stop before, with a button that plays the step; the figure of clicks 3 to
# 6 plays a step at each step forward, and has no button
title: How the Hairspring Keeps Swinging
class: keeps-swinging after-watch
articleAppendix: 1
# a backup: not in the handout (docs/handout.md)
handoutHidden: true
art:
  [
    escape wheel,
    escape arbor,
    pallet fork,
    banking pins,
    roller,
    impulse jewel,
    balance wheel,
    balance staff,
    hairspring,
    collet,
    stud,
  ]
artView: keeps swinging
artTilt: 20
watchSlow: locked
watchPushes: [tooth on stone]
artClicks:
  1:
    watchPushes: [tooth on stone, line, turn]
  2:
    watchPushes: true
  3:
    watchSlow: unlock
    watchTimeScale: true
  4:
    watchSlow: cross
  5:
    watchSlow: impulse
  6:
    watchSlow: drop
  7:
    watchSlow: landed
  8:
    watchSlow: run
clicks: 8
article:
  3:
    button: slow motion
---

# How the Hairspring Keeps Swinging

<script setup>
// the caption at each click, in order, as HTML: `<em>` for italics (the
// strings are shown with v-html, so Markdown's `_` does not work here)
const captions = [
  "The tooth presses the stone.",
  "Its push would turn the fork counterclockwise.",
  "A pin stops it. The fork stays locked.",
  "Jewel pushes fork. Escape wheel actually turns backwards.",
  "Tables turned, wheel turns fork <em>clockwise</em>.",
  "The tooth pushes the stone, and the fork pushes the jewel.",
  "Nothing touches: the wheel turns free to the other stone.",
  "Locked again: the next tooth presses the other stone.",
];
</script>

<!-- Each caption shows at its click only, when the slow motion has stopped
there (after-watch). The first is apart, because Slidev reads a range that
starts at click 0 as one that starts at click 1. The run (the last click) has
no caption: the time scale shows its speed. The captions are in a <div>: a
<p> right after the title is the theme's subtitle (`h1 + p`), in muted. -->

<div>
  <p
    v-click.hide="1"
    class="keeps-swinging-step keeps-swinging-caption after-watch"
    v-html="captions[0]"
  />
  <p
    v-for="index in captions.length - 1"
    :key="index"
    v-click="[index, index + 1]"
    class="keeps-swinging-step keeps-swinging-caption after-watch"
    v-html="captions[index]"
  />
</div>
<style>
/* The balance's rim runs behind the title: the paper's outline keeps it
   legible, as on the Gear Train slide. */
.slidev-layout.keeps-swinging h1 {
  -webkit-text-stroke: 6px var(--palette-background);
  paint-order: stroke fill;
}
/* At the bottom, in ink with the paper's outline, as the Whole Watch slide's
   captions: the picture is the whole slide. Between the left edge and the
   time scale in the lower right corner, as there. */
.slidev-layout.keeps-swinging .keeps-swinging-step {
  transition-property: opacity;
  transition-duration: var(--text-fade);
}
.slidev-layout.keeps-swinging .keeps-swinging-caption {
  position: absolute;
  left: 150px;
  right: 150px;
  bottom: 20px;
  margin: 0;
  text-align: center;
  font-size: 22px;
  line-height: 1.25;
  -webkit-text-stroke: 6px var(--palette-background);
  paint-order: stroke fill;
}
</style>

<!-- article

The way the pallet fork locks the escape wheel, the jewel knocks the fork loose,
and then the wheel flings the fork back into the jewel is a crowning achievement
of watchmaking. Thomas Mudge invented this kind of escapement, the _lever
escapement_, around 1755, and nearly every mechanical watch still uses one. It's
also far more complex than anything else on this page, which is why I relegated
it to an appendix.

The _pallet stone_ is angled so that, when the bottom stone catches a tooth, the
tooth pushes along a line to the _left_ of the pallet fork's pivot. That force
tries to turn the pallet fork counterclockwise, so we add a pair of _banking
pins_ to stop it, locking everything in place. Step through the next figure to
see the geometry.

[figure 0-2: The escape wheel caught and locked by the pallet stone. An arrow
shows the direction of the force, a dashed line traces it to the left of the
pivot, a curved arrow shows the direction the pivot is trying to rotate, and a
pair of banking pins limit its travel, the bottom one stopping the fork.]

[click:3]

When the _impulse jewel_ strikes the pallet fork, it turns the fork clockwise.
Because of the stone's angle, that pushes the escape wheel slightly backward,
fighting it. Press the button under the next figure to see this happen.

[figure: The jewel strikes the pallet fork, which starts to move.]

[click] Once the side of the stone clears the tooth, the _edge_ of the escape
wheel's tooth pushes on the _end_ of the stone. Now the line of force shifts to
the other side of the pivot, pushing the pallet fork _clockwise_ instead. That
accelerates the pallet fork in the direction it was traveling. The fork now
moves faster than the impulse jewel, so the back side of the notch catches up to
the jewel and pushes it. The tables have turned. First the jewel pushed the
pallet fork to unlock the wheel, and now the pallet fork is pushing the jewel.
This adds momentum back to the jewel, balance wheel, and hairspring, making up
for what was lost to friction and to striking the pallet fork.

[figure 3-6: The pallet fork moves, the contact between the escape wheel and
stone switches, the pallet fork accelerates and pushes the jewel, adding
momentum to the balance wheel.]

[click:3]

Finally, the upper stone catches a tooth on the opposite side of the escape
wheel, and the wheel is locked again, just like at the start. All of this
happens in a hundredth of a second.

[figure: The upper stone has caught the escape wheel, locking it.]

[click]

The next figure shows the whole sequence as a loop.

[figure 8: The whole lever escapement sequence, as a loop.]

-->

<!--
placeholder
-->
