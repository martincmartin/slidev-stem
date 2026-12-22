# The globe and the story maps

**Covers:** Part 2's globe and its story maps: the land and state-line data, the
globe's meshes and levels, its views, the flight between them, how the globe
joins the watch's scene, the marks of each story map and their keys (`globeLeg`,
`globeMarks`, `globeFlash`), the labels on the globe and the maps, and the Noon
Comes Later slide. **Read before** you change `globe/`, `watch/art.ts`,
`art/earth-data.ts`, `art/fetch-earth.sh`, `components/StoryMaps.vue`,
`components/MapLabel.vue`, or the globe's frontmatter. The rules for WebGL art
in any talk are in [`stem/docs/webgl.md`](../../docs/webgl.md). **Tasks:**
[`2026-10-31-part-2-production`](../tasks/2026-10-31-part-2-production/PLAN.md)
(the plan: WebGL for the globe, SVG for the story maps, HTML for the words),
[`2026-10-30-part-2-visual-language`](../tasks/2026-10-30-part-2-visual-language/PLAN.md)
(the mockup, and the design of the slides),
[`2026-10-28-globe-planning`](../tasks/2026-10-28-globe-planning/PLAN.md) (the
globe in the house renderer, and the disc that hides the far side),
[`2026-11-08-railroad`](../tasks/2026-11-08-railroad/PLAN.md) (the New England
map and its state lines).

## The data

`globe/earth.json` is Natural Earth's land, in the public domain, at three
scales, one level each (`globe/earth.ts` reads and checks it):

- **1:110m and 1:50m: the whole Earth,** to 0.01° (1.1 km).
- **1:10m: only near the stories,** in boxes (`FINE` in `art/earth-data.ts`):
  one for Cape Noir and Juan Fernández, one for the English Channel and the
  Isles of Scilly, and one for southern New England. Each is cut 2° outside its
  box, so the cut's edges are not on the box; the globe cuts again at the box.
  It is to 0.001°, and a point within 0.5 km of the last is dropped. The whole
  Earth at 1:10m would be 10 MB.

A level is a list of polygons, each an outline and its holes, each ring a flat
list of longitudes and latitudes. There is no separate coast: the globe takes
the coast from the rings, less the data's cuts at 180° and at the South Pole.
The file is about 1.3 MB, 0.4 MB compressed.

**The state lines** (`borders`) are Natural Earth's 1:10m admin-1 lines, public
domain, at the same commit, only near the stories whose maps show them
(`BORDERED`: New England), and only those on land: a line that the data names on
both sides. A line in the water (Long Island Sound, Mount Hope Bay) has no
names. Each line is an open, flat list of points, written as the 1:10m land is.
They are today's lines, not those of the story's year: they orient the audience.

To make it again (in `watches/`):

```bash
sh art/fetch-earth.sh NE_DIR          # downloads, at the commit in the file
node art/earth-data.ts NE_DIR         # writes globe/earth.json
node art/earth-data.ts NE_DIR --check # fails if the file is not what NE_DIR makes
```

Validation does not run `--check`: it needs the downloads. `globe/earth.test.ts`
checks the file itself: it parses, the levels are in order, 1:10m has the Juan
Fernández Islands, the Isles of Scilly and Narragansett Bay, its land is near
its boxes, and the state lines are New England's.

## The globe

`globe/globe.ts` makes the globe's meshes at load, from the data:

- **The sea** is a disc through the globe's center, in the water's wash. Its
  group (`DISC_GROUP`) turns it to face the camera at each frame
  (`globeMatrices` in `globe/matrices.ts`, from the frame's pose). The camera is
  orthographic, so the disc hides exactly the far half of the globe, and its rim
  is the true limb. Its rim is the limb's line.
- **The land** is in the paper, over the sea. Each level's polygons are cut into
  triangles (`earcut` and its `refine`), then along a grid of 3°, so that each
  face stays near the sphere at the limb, and along the boxes' edges. The land
  needs no lift: every face on the near half is in front of the disc. So it is
  not an overlay (`Mesh.overlay`). Not an oversight: a polygon offset grows with
  a face's slope, and the line test reads it. On the slanted land of a whole
  globe, it hid bits of the coast, and the bits changed as the globe turned.
- **The coast** is each ring of the land, less the data's cuts at 180° and at
  the South Pole: the subject's line at 3 px, as a story map's.

No mark is in a new role: the sea is the water's wash, the land the paper, the
coast and the limb the subject ([`stem/docs/theme.md`](../../docs/theme.md),
"The roles").

**The levels.** Each of Natural Earth's scales is made for a number of km to a
slide px (`KM_PER_PX`). A view draws the level whose number is nearest its own,
on a log scale: each level is a mesh drawn in its own range of the view's scale
(`Mesh.scales`, `scaleRanges`). 1:10m has land only in its boxes, so at its
zooms the globe draws 1:10m in the boxes and 1:50m outside them. 1:50m is two
meshes for this: the part in the boxes, drawn at 1:50m's zooms only, and the
part outside them, drawn from 1:50m's zooms on. A level change pops.

**The cost.** The globe is about 166,000 triangles, and Node makes it in 240–270
ms (2026-11-20), at each load of the slides or of an article page that shows it.
Its data and code are a chunk of their own, 1.3 MB, 0.43 MB compressed: a page
that does not show the globe does not load them ("The globe in the deck",
below). The browsers' times are not yet measured (the production task, phase 8).

**The far place.** The globe's center (`CENTRE`) is far from the watch, so that
neither is in the other's views. Its radius is 500 world units.

## The views

`globe/views.ts` gives the globe's views, which a slide names in `artView`. Each
looks straight down at a place, north up. Its pivot is the globe's center, and
it has the angles that face the place (`View.angles`): a slide that names the
view and sets no `artTilt` or `artTurn` gets them. A story map's view (Cape
Noir, Juan Fernández, Scilly, New England) is the camera that fits the map best
("The story maps"). South America and the Channel fit a list of places into the
band under the title. The three views of the Longitude From Time slide are its
own ("The Longitude From Time slide").

## The story maps

`globe/maps.ts` holds Part 2's story maps: a flat map of each story's place,
drawn over the globe at rest. A map's parallels are straight, and the globe's
are not: on the globe, a parallel bows 23 px across the Juan Fernández map, so a
leg due west would curve. Each map has its own projection: plate carrée, with
longitude shortened by the cosine of its centre's latitude, so that shapes near
its centre are true. A map is `StoryMap` data: its centre, the slide point where
the centre shows, and its px for a degree of latitude.

- **Its land** (`mapLand`) is made at load from the 1:10m level, as an SVG path
  in slide px, cut a little outside the slide (`MARGIN`, in `globe/maps.ts`) so
  that the cut's edges do not show at the map's view. As the map fades out, it
  shows smaller than the slide, so StoryMaps.vue clips the land halfway between
  the slide and the cut: the coast line along the cut never shows. Its sea ends
  at the slide, in the globe's sea color, so its edge does not show. Not an
  oversight: a wider cut, as far as the fade can shrink the map (about 325 px),
  made Cape Noir's land 80% larger, and the clip adds nothing. A map can draw
  small islands apart, larger about their own centre, so that they show
  (`StoryMap.islands`: the Juan Fernández Islands, twice their size); a picture
  can show them later than the rest. Its state lines, if the data has any near
  it, are open paths, clipped with the land, in muted, dashed and dotted
  (`.story-border`).
- **Its globe view** is the camera, north up, whose globe brings the coast
  nearest to the map's (`fitCamera`): by least squares over the place that the
  camera looks down at, where it shows, and the scale, on an even sample of at
  most 500 of the coast's points on the slide. The best place is not the map's
  centre: it is where the globe's bow is least over the coast that shows. Not an
  oversight: a camera that turns in the slide's plane, as the mockup's fit had,
  fits no better, and the house camera has no such turn. The gaps (median / 95th
  percentile / most, slide px): Juan Fernández 2.7 / 6.8 / 12.8, Cape Noir 2.6 /
  7.3 / 14.0, Scilly 0.4 / 0.8 / 0.9, New England 0.6 / 1.1 / 2.3
  (`globe/maps.test.ts` holds limits).

The fits take about 50 ms at load in Node, and the maps' land 10 ms.

**Over the globe.** `components/StoryMaps.vue` draws each map as an SVG over the
canvas: the slide's rectangle in the water's wash, and the land in the paper
with its coast in the subject, 3 px at every zoom
(`vector-effect: non-scaling-stroke`). The map's sea covers the globe. A map
rides the camera on its plane, which touches the globe at its view's place
(`PlacedMap.plane`, `mapOnSlide`), and shows only near its view: it fades out as
the camera zooms 1.25 times, or pans 80 px at the map's scale, from it. So a
flight hands over from the map to the globe in about the first tenth of its
progress, and back in the last, as the mockup did; in between, the coast shows
twice, a few px apart. Not an oversight: the fade depends on the pose alone, not
on a clock, so a still at rest shows its map whole, and a slide shows a map by
naming its view. The live layer (`global-bottom.vue`) and an article's figure
(`FigureLayer.vue`) move the maps after each frame of their stage (`onFrame`); a
printed page's still (`slide-bottom.vue`) gives its pose.

## The marks

`globe/stories.ts` holds each story map's marks, in the map's slide px: the
places come from the sources, in degrees, and the map projects them (`project`);
a few are slide px off a place, so that a ship does not hide what it is near. A
story (`Story`) has:

- **Its voyage's legs** (`Leg`): a route that draws itself as a track over the
  leg's seconds, a dot where it starts and at the end of each day at sea
  (`DAY_SECONDS`, 0.7 s a day), and the way that the ship faces. The ship sails
  along the leg; a leg of one point is a place where the ship shows.
- **Its other marks** (`Mark`): the dashed ship where the crew thought they were
  (`estimated`), the dashed parallel, the bracket over the gap, the scale in
  statute miles, the wind (gusts that loop, masked to the sea), and the islands
  that show when they are sighted. On the New England map: the towns' dots; the
  railroad, drawn as track, two rails and their ties (`track`, `TRACK`), with a
  dot where the excursion started; and a burst where the trains met. Each mark
  fades in and out.

**The railroad is drawn as track.** Not an oversight: as one line, it read as a
voyage's track, and a label "Railroad" read as one more town. The track follows
a smooth curve (`smoothThrough`) through some of the towns that the line passed,
and near the others: through all of them, it bent so tightly that the ties met
on the inside of the bend. `globe/stories.test.ts` checks that the back row can
see the gap between them.

A mark can flash, to say "look here", on the step forward into a click
(`globeFlash`). A flash recolors a part in the second's colors
([`stem/docs/illustrations.md`](../../docs/illustrations.md), "Flash"), but the
burst is in those colors already, so a mark's flash hides it instead: once the
step's marks have faded in, it hides in each "on" half of the flash and shows in
each "off" half, with the watch's timing (`FLASH_*` in `webgl/timeline.ts`). Its
opacity stays at 1, so `slideState` sees no jump. A step back, a jump and a
still do not flash. A click's text that comes after the flash has the class
`after-watch` (the railroad slide's "Head-on collision"): the voyage's change
ends with the flash.

A story can have no legs: the railroad crash has only marks.

The colors are roles that every palette has (the production task, section 7):
ink for the track, the dots, the parallel, the bracket, the scale, the towns and
the railroad; the subject for the ship, with its wash for the sails and the
second color for the pennant; the paper for the dashed ship and the gusts; the
second, "look here", for the burst's lines, and its wash for the burst's face.

A slide names each click's target in its frontmatter, with the click keys of
`docs/watch.md` ("The keys"):

```yaml
art: [globe]
artView: juan fernandez
globeLeg: south
globeMarks: [scale]
artClicks:
  1: { globeLeg: start, globeMarks: [scale, parallel] }
```

- `globeLeg`: the last leg that shows, with the ship at its end; the legs before
  it show too.
- `globeMarks`: the marks that show.
- `globeFlash`: of those, the marks that flash on the step forward into that
  click; a step key, so it does not carry on to later clicks.

The names are those of the story whose map is the slide's view (`voyageFor` in
`watch/state.ts`, then `voyageTarget`); an invalid name throws.

**What a frame shows** is a pure function of the step and the frame's clock
(`voyageAt`, `globe/voyage.ts`). The live layer and article figures use
`nextVoyage` to make a step from the last target, or jump at once. On a step
forward within a story, the new legs sail one after the other once the camera
has come (the stage's `viewEndAt`), and the new marks fade in then; the marks
that go fade out at once. A step back is the step forward reversed: the legs
that go sail back, from the last, and the ship with them
([`stem/docs/navigation.md`](../../docs/navigation.md), a story animation). A
step that leaves a story keeps its map's voyage whole, and its marks fade out:
the map itself fades as the camera leaves. A jump and a still show the target at
once. The live layer runs on the stage's clock, and an article's figure on its
own, which stands while the figure is paused. The voyage's change ends when its
legs have sailed, its marks have faded and its flash has ended (`voyageEndAt`);
a step that changes neither ends at once, so a slide with no story map waits for
nothing. Until then, a press jumps, and a figure is busy. A still shows its
click's target, and its wind stands, drawn.

`globe/voyage.test.ts` checks the names, the order of the legs, the dots, the
ship's place and heading, the marks' fades, and a mark's flash.
`globe/stories.test.ts` checks the railroad's track.

## The words

A label of Part 2 is `components/MapLabel.vue`, in the slide's Markdown, with
the `v-click` range of the clicks that show it:

```md
<MapLabel v-click="[1, 3]" class="after-watch" view="cape noir" mark="estimated" :offset="[-105, -76]" :dimmed="$clicks >= 2">Estimated
position</MapLabel>
```

- **Where:** it names its view, and an anchor of that view: a place (`on`,
  degrees), a dashed ship (`mark`) or the end of a leg (`leg`), named as
  `globeMarks` and `globeLeg` name them; then `offset` px to its top left, or to
  its centre with `centred`. With no anchor, `offset` is its top left on the
  slide. `pointsTo` (degrees) draws a leader that stops `stop` px short (the
  Channel's "Isles of Scilly").
- **What is under it:** each view is a picture (`Picture`, `globe/labels.ts`), a
  map from a place to a slide point and back: a story map's own projection
  (`project` and `unproject` in `globe/maps.ts`), or the globe's camera.
  `overSea` tests a grid of points in the label's box against the land (1:10m on
  a story map, 1:50m elsewhere). Where only the sea is under it, its words are
  in the paper, with no outline; else in ink, with the paper's outline. Off the
  globe, the paper is under it.
- **When:** `onLaidOut` in `components/laid-out.ts` measures labels after layout
  and font loading, as it does for watch callouts. A label at a click's start
  waits for that click's change, the voyage too (`after-watch`:
  `--watch-end-delay` includes the voyage). A label that names a mark, at the
  click that fades the mark in, has no `after-watch`: it fades in with the mark,
  as the legs sail. Both fade in 0.4 s (`--text-fade`, `MARK_FADE_SECONDS`), at
  once if the camera does not move (the Hunt for Juan Fernández slide's "Sail to
  latitude"). A label from click 0 uses `v-click.hide="n"`: Slidev does not
  start a range at 0. A label that stays dims at a later click: `:dimmed`, a
  prop, as `v-click.hide` gives no class to dim by. A dimmed label mixes halfway
  toward what is under it: ink toward the paper, the paper toward the sea
  (1.99:1 on Ledger's sea, under 3:1: it is no longer the focus). A label with
  the class `lingers` leaves at its range's end only when that click's change
  ends, with the new labels (style.css).

The count of the scurvy deaths is a mark (`Mark.count`): `perDay` times the days
at sea that the voyage shows (`VoyageFrame.days`), so it ticks at each dot, in
the live layer, a figure and a still alike. The punchline is a screen
(`components/BigWords.vue`; `slide-patterns.md`, "Punchlines").

`globe/labels.test.ts` checks the pictures both ways, the land, the sea under a
box, and the anchors.

## The flight

`artMove: fly` flies the camera over the globe, between two of its views
(`webgl/flight.ts`, [`stem/docs/webgl.md`](../../docs/webgl.md), "Motion and
slides"): it zooms out as far as the pan needs, pans along the great circle, and
zooms in. It is paced by what the eye sees: after a ramp up of 1 s, the ground
at the slide's middle and the zoom at the slide's edge move at one speed, half a
slide's width a second, and then it slows down for 1 s. So a flight's time is
its length: the Juan Fernández map to the Channel takes 7 s, the others 3–3.6 s.
The speed is the one at which the flight across the Atlantic was tuned by eye.
Not an oversight: the house's ease, on van Wijk and Nuij's own pace, barely
moved for the first and last second, and then swept the ground past at up to
1,750 px/s (`FLIGHT` in `webgl/flight.ts`; the production task's progress,
"2026-11-01, the flights' pace"). For `navcheck`, `slideState` gives a flight's
camera as its progress, from its start to its target by the share of its time
(`flightProgress` in `watch/slide-state.ts`): the flight's zoom out would break
the rule that a `continuous` number stays between its ends.

## The globe in the deck

The globe is in the watch's scene, seen by the one camera (the globe task,
section 11): `withGlobe` (`watch/art.ts`) adds its meshes, its group, its views
and its piece, `globe`. The page's art, `loadedArt()` (`watch/instance.ts`), is
that scene. `artModel` gives the stage and the article's views a model that adds
the disc's matrix to each frame (`withPoseGroups`), and the stills add it too.

**A page loads the globe only if it shows it.** `globe/model.ts` is the only
module that imports `earth.json`, and the page imports it with `import()`
(`loadArt` in `watch/instance.ts`), so Vite makes the two a chunk of their own.
The app's setup (`setup/main.ts`) makes the art before the app mounts: the
slides ask for the globe; an article page asks for it only if one of its slides
names a piece of the globe at some click (`showsGlobe` in `watch/art.ts`, from
the frontmatter alone; `watch/deck.test.ts` checks it against what the stage
draws). Without the globe, `loadedGlobe()` is `null`, and the story maps have no
stories. A page keeps the art it started with: the router loads the page anew to
go from a page without the globe to one with it. Keep every other import of
`globe/model.ts` a type import, or the globe is in every page again: the build's
largest chunk is then `index-*.js`, not `model-*.js`. A slide shows the globe as
it shows a part of the watch:

```yaml
art: [globe]
artView: cape noir
artMove: fly
```

`art: all` leaves the globe out. The globe's pieces have no extent, so a slide
that shows one names its view.

## The Longitude From Time slide

`globe/noon.ts` holds what this slide adds to the globe. The camera stays with
the Sun, 30° above the Equator, and the Earth turns under both. So the Earth's
turn is a move of the camera along a parallel, between three views at one place
on the slide (`noon in greenwich`, `noon an hour later`, `noon at the ship`),
with `artMove: together`: the turn changes, and nothing else does. Each click is
one hour: the Earth turns by one meridian, and the minute hand goes around once.

- **On the globe,** in the piece `noon`: a meridian every 15°, over the land and
  the sea, and Greenwich's dot, in the paper's halo. The dot stands off the
  globe, so that it hides the lines under it. A meridian is solid ink: at 0.5, a
  dark dot shows at each join, and solid `muted` is only 1.43:1 on the sea. It
  stops at 80°, because 24 solid lines make a black star at the pole.
- **The labels and the ship ride the globe.** "Greenwich" and the degrees are
  not `MapLabel`s, which stand still at a view, but text in
  `components/StoryMaps.vue` (`NOON_LABELS`). The ship is the story maps' icon,
  smaller and facing west, with its lines kept at 2 px. The layer moves them
  after each frame, to where the frame's camera puts their places
  (`noonMarksAt`), in the live layer, a figure and a still alike. They show only
  while the camera is on this turn, so a slide needs no key for them. The labels
  cross land and sea, so they are always in ink, with the paper's outline. So
  "Greenwich" can run past the globe's edge at the last clicks, and stay
  legible.
- **The degree labels** are on their meridians, south of the ship (`LABEL_LAT`),
  with a gap in the line for each (`LABELLED`, `LABEL_GAP`), at 20 px, as these
  meridians are less than 50 px apart there. The noon line has the same gap,
  because each label crosses it at that latitude.
- **The noon line** is a mesh in the second (a mark of lines alone,
  [`stem/docs/webgl.md`](../../docs/webgl.md), "Colours"). It is in a group of
  its own, whose matrix follows the camera's turn (`noonMatrix`), so the Earth
  turns under it and Greenwich's dot passes over it. Not an oversight: an SVG
  line would be over the canvas, and so over the dot.
- **Over the canvas,** because neither moves: the Sun and the night
  (`components/NoonSky.vue`). The renderer has no transparent face, which the
  night needs. The slide's text fades, so they fade with it.
- **The clock** keeps Greenwich's time. It is a pocket watch, in the room at the
  globe's upper left, near the ship and Greenwich (`NOON_CLOCK_AT`). A sailor
  carries a watch, and it leads to the watch of the next slides. A plain dial
  looked like a school's wall clock (the
  [Greenwich clock task](../tasks/2026-12-21-greenwich-clock/PLAN.md)).
  - **Its parts** are in `CLOCK_PARTS` (`globe/noon.ts`): a case, a bow, a
    pendant and a crown in the watch case's colours (the muted wash, with muted
    lines), a dial in the paper's colour with a track and a mark at each five
    minutes, and hands in blued steel, the subject's navy: a spade for the hours
    and a slim poker for the minutes. The track is solid muted: ink at 0.5 shows
    a dark dot at each join of a circle. Each five-minute mark ends square
    against the track: its round end stops at the track's centre, and the track,
    drawn after the marks, hides it.
  - **The hands, the pivot and the hour hand's eye have an edge,** a 2 px line
    in their own navy (`STEEL_EDGE`), around a face 1 px smaller. The renderer
    antialiases a line but not a face, so without it their edges are jagged.
  - **On the canvas,** in the piece `noon`: the case and its parts, the dial and
    the hands. Their groups draw in slide px, facing the camera (`clockMatrix`),
    and their matrices come from the camera's turn (`hoursAt`). So the minute
    hand goes around once in each 15° of the turn, in either direction, and a
    jump or a printed page shows the time of its click. Each part stands more
    than `HIDDEN_LINE_TOLERANCE` above the part behind it (`CLOCK_HEIGHTS`), so
    that it hides that part's lines.
  - **Over the canvas,** in `components/NoonSky.vue`: the numerals, in the
    title's Fraunces, and the word "Greenwich" under the case, both at 17 px. So
    the hands stop short of the numerals: a hand would pass under them.
  - **Not an oversight: it has no movement.** The talk's watch, with its gears,
    is too busy at this size (the visual-language task's README).
  - **In an article's figure,** the clock is left of the globe, 4 px inside the
    slide's left edge, near Greenwich's height: up from it as far as gives the
    case 20 px to the globe (`FIGURE_CLOCK_AT`, `FIGURE_CLOCK_GAP`). Level with
    Greenwich, the case is 11 px from the globe. The figure shows no title, so a
    clock above the globe only makes the figure taller.
    `components/FigureLayer.vue` gives the figure's model that place
    (`figureModel`), and `NoonSky.vue` puts the numerals and the word there in a
    figure. A box with no paint in `NoonSky.vue` holds the clock's place from
    its bow to its case (`CLOCK_EXTENT`), so that the figure's crop keeps all of
    it.
- **The Sun is not where the real Sun is.** At 30° above the Equator, the real
  Sun is behind the audience. The slide puts it under the globe to fit, and
  keeps the night that the real Sun gives: a crescent, with the North Pole on
  its inner edge.

`globe/globe.test.ts` checks that the noon line stays at the slide's middle,
that the two places reach it at one point, that the clock's hands follow the
turn and stop short of its numerals, and that the labels ride it.

`globe/globe.test.ts` checks that a view puts its place at its slide point with
north up, that the disc faces the camera and hides the far side, that the coast
leaves out the cuts, that each land face is in one cell and on one side of each
box's edge, and that at each scale the land is drawn once.
