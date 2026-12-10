# An SVG of the opening watch: plan

2026-12-10. **Status: done.** Part 1's post has carried the SVG since
2026-12-10. The request is in [instructions.md](instructions.md). What was
built, and what it measured: section 7; the reviews: section 9.

The goal: an animated SVG of the watch, face-on (tilt 0, turn 0). It is the
featured image of the posts on martincmartin.com, with no WebGL, no script and
no other file. A casual viewer must not be able to tell it from the first
figure of Part 1 or Part 2.

## Summary

- **The source of truth stays in TypeScript.** A new exporter reads the scene
  that `makeArt` makes (`watch/art.ts`) and the group matrices that
  `Model.frame` gives. It projects them at tilt 0. No second model, no Python.
  This keeps the fence in `../../docs/webgl.md`, "When to use it": "one 3D model
  is the only source ... so there are no two outputs to keep equal".
- **Draw back to front (painter's order), by height**, as the instructions
  suggest. At tilt 0 every face is flat and faces the camera, so the order by
  height is exact. One `<path>` per face gives its fill and its outline.
- **Animate with keyframes only: SMIL `animateTransform`, with
  `accumulate="sum"`.** One 2 s loop then turns every wheel and hand without
  end, and nothing teleports. The hairspring is a `d` morph between Bézier
  frames. The 2D SVG of September did both (below).
- **Can it be the featured image? Yes, with no plugin: tested on the live
  site.** The web upload refuses SVG, but `scp` copies the file to the
  uploads, and one `wp eval` (`wp_insert_attachment()`) makes its attachment.
  WordPress then writes a plain `<img>` with the file's own URL. No sanitizer
  runs, so the SMIL stays as written. A check refuses any script in the file
  (section 1).
- **Link previews keep a PNG.** Two ways, both tested: give the SVG no size in
  its metadata (Jetpack then skips it for `og:image`), and set Jetpack Social's
  attached media (`_wpas_options`) to the PNG still, which wins for
  `og:image` and `twitter:image` in every case.
- **Will it animate on the home page? Yes: tested in Chromium, Firefox and
  WebKit, on the live home page.** An SVG in an `<img>` runs SMIL and CSS
  animation in all three. It never runs script, and it never loads other files.
  So "keyframes only, no JavaScript" is not only a preference: it is the only
  way that works in an `<img>`.

## What exists

- **The September SVG** (`public/cover/skeleton-watch.svg`, removed in
  0af598d6 "Draw the watch live in WebGL; remove its SVG"; written by
  `art/skeleton_watch.py`). It was 46 KB, with 11 `animateTransform` rotations
  and one `d` morph. Each wheel had a 2 s loop with
  `values="0;0;-12;-12;-24;-24"`, `keyTimes="0;0.2233;0.2767;0.7233;0.7767;1"`
  and `accumulate="sum"`: it holds at lock, moves on each tick, and adds the
  loop's turn to each next loop. The hairspring morphed through 25 frames of
  cubic Béziers. Its Python model is out of date: the layout has turned since
  then, and paper discs, club teeth, the motion works and the strap came later.
  It is a precedent for the method, not a source of shapes.
- **The SVG planning task**
  ([`2026-09-27-canvas-2d-planning`](../2026-09-27-canvas-2d-planning/PLAN.md)).
  Its hard part was a tilt. At tilt 0 the problems it measured do not occur.
- **The mechanism** (`watch/model.ts`, `watch/design.json`). The period is
  2.0 s and the amplitude is 150°. The balance, the fork and the escape wheel's
  angle within a tooth repeat each period. The train's turn in each tick comes
  from `watch/escapement.json`. `springPoints(spring, swing)` gives the
  hairspring as 480 points in 2D, at a balance angle. Only two meshes are
  dynamic: `hairspring 1` and `barrel 2` (the mainspring).
- **The cover's scene, measured** (the pieces in `art: all`, globe excluded):
  1,036 lines with 21,478 points, 37,564 triangles, 4 holdouts, 14 groups.
- **The site.** The `host-header` is `WordPress.com`, and `x-ac` says
  `_atomic`. The home page uses a Query Loop: for each post, a
  `wp-block-post-featured-image` `<img>` (`width:100%`, `aspect-ratio:3/2`,
  `object-fit:cover`, so it crops the square still), then the title and the
  excerpt (`wp-block-post-excerpt`, which is text only). The post's
  `og:image` and `twitter:image` are the featured image, through the Photon CDN
  (`i0.wp.com`).

## 1. The featured image on WordPress.com

### What the server's code says (read on 2026-12-10, nothing changed)

SSH (`martincmartin.wordpress.com@ssh.wp.com`, as `wordpress/freeze-deck.ts`
uses it) gives a shell with WP-CLI. Jetpack is 16.5. No SVG plugin is
installed. The uploads are in `/srv/htdocs/wp-content/uploads`.
`ALLOW_UNFILTERED_UPLOADS` is not defined.

- **The upload check is only at upload.** The web interface, the REST API's
  `/wp/v2/media` and `wp media import` all check the file's type against the
  allowed types, and SVG is not one. `wp_insert_attachment()` does not check
  the type.
- **An SVG attachment counts as an image.** `wp_attachment_is()` returns true
  when the attachment's `post_mime_type` starts with `image/`. Then
  `image_downsize()` gives the file's URL, with the width and height from the
  attachment's metadata, or with no `width` and `height` if the metadata has
  none (`image_hwstring()`). The featured-image block on the home page sets
  `width:100%`, `aspect-ratio:3/2` and `object-fit:cover`, so it does not need
  them.
- **The CDN leaves it alone.** Jetpack's image CDN takes only `gif`, `jpg`,
  `jpeg`, `png`, `webp` and `heic` (`Image_CDN::$extensions`). An SVG keeps its
  own URL, with no `srcset`.
- **The server sends `.svg` as `image/svg+xml`**: checked on
  `/decks/watches/2026-12-09-a57c191190/diving-board.svg`. A browser draws an
  SVG in an `<img>` only with that type.
- **`og:image`: Jetpack skips a small featured image.**
  `Images::from_thumbnail()` (`jetpack-post-media`) returns no image if the
  metadata's width or height is missing or below 200. So an SVG attachment with
  no size in its metadata is not the `og:image`. I expect Jetpack then to take
  the first image in the content, the first figure's PNG still. That is not
  tested: the order of its other sources is still to be read, and the result
  checked on a test draft.

### Tests on the live site: the rule

The user allows brief changes to the live site for tests, if they are
reverted, and if they send no email to subscribers, add nothing to the RSS
feed and send no other notification. Jetpack's subscription emails and its
social shares run on `transition_post_status` (`modules/subscriptions.php`,
`class-publicize-base.php`): the email only on a post's first publish. So:

- **Allowed:** a post's meta (`_thumbnail_id`, `_wpas_options`), attachments,
  and drafts. A draft does not show on the home page, but it shows the same
  `<img>` (`get_the_post_thumbnail()`), and Jetpack's choice of `og:image` can
  be read with `wp eval`.
- **Not allowed:** publish or schedule a post, or change a published post's
  status or date.
- **The home page itself:** only published posts show there, so test it with a
  brief meta-only change on a published post, as below.

### The live test (2026-12-10, reverted)

With your go-ahead, on post 632 ("How I Found A 55 Year Old Bug In The First
Lunar Lander Game"), which had no featured image. The files are in
[evidence/site-test/](evidence/site-test/), and the browser script is
[tools/featured-shots.mjs](tools/featured-shots.mjs).

1. **Upload.** `scp` of `svg-test-rotating-shapes.svg` to
   `/srv/htdocs/wp-content/uploads/2026/12/` worked; the SHA-256 on the server
   matched. The site serves it as `image/svg+xml`.
2. **Attachment and featured image.** `wp_insert_attachment()` with
   `post_mime_type` `image/svg+xml` made attachment 864.
   `wp_attachment_is_image(864)` was true, and `set_post_thumbnail()` worked.
   The home page's `<img>` had the SVG's own URL, with no `srcset`, no width
   and no height, and the theme's `aspect-ratio:3/2;width:100%`.
3. **Animation.** The test file turns a square by SMIL `animateTransform`, a
   triangle by CSS `@keyframes`, and bends a curve by SMIL `animate` of `d`.
   Two screenshots of the home page's image, 0.75 s apart, in each engine
   (Chromium 159, Firefox 159, WebKit 27.2): each of the three shapes changed,
   with 5,000 to 7,400 pixels changed per shape in each engine.
4. **`og:image`.**
   - SVG with no size in its metadata: unchanged, the post's first content
     image (a PNG).
   - SVG with a size (1200 x 800): the SVG became `og:image` and
     `twitter:image`. Previews would break.
   - Also `_wpas_options` = `{"attached_media":[{"id":771}]}` (the PNG still):
     `og:image` and `twitter:image` became the PNG, through the CDN.
5. **The feed** (`/feed/`) did not contain the SVG. It may have been a cached
   copy: not conclusive.
6. **Reverted.** `_wpas_options` and `_thumbnail_id` deleted, attachment 864
   deleted with its file (now 404). Post 632's metadata is the same as the
   backup taken before (`post632-meta-before.json`, `-after.json`), and its
   `og:image` is the original PNG.

### The options, ranked

1. **Copy the SVG over SSH, make its attachment with WP-CLI, and set Jetpack
   Social's attached media to the PNG still. No plugin.** The file stays as
   written. The PNG is the link preview, whatever the SVG's metadata. Keep the
   SVG's metadata without a size as well, so that the preview stays a PNG even
   if the attached media is cleared. Cost: a step in `wordpress/draft.ts` (the
   copy, one `wp eval`, and the post's meta). The site's rule against SVG
   uploads is there because an SVG opened by itself, as a page, can run script
   on the site's origin. Our file is made by our code, and a check refuses
   `<script>`, `on…` attributes, `<foreignObject>` and any link to another
   file. **Recommended.**
2. **Safe SVG.** Its sanitizer runs at upload, and I do not know if it keeps
   `<animate>`, which the hairspring needs. It writes the size into the
   metadata, so the attached media is then needed for the previews. Not
   needed now.
3. **An animated WebP or APNG.** No SSH step, but the seconds hand needs a 60 s
   loop: I expect a few MB (not measured), and raster lines.
4. **No change:** the PNG still. The fallback.

### Safe SVG, then uninstalled

From the code above, the featured image stays. The attachment post, its file,
its metadata and the post's `_thumbnail_id` are in the database and on the
disk, and a plugin's removal does not delete them. Core still counts the
attachment as an image by its type. What goes: new SVG uploads. Not checked:
Safe SVG's own uninstall code, which I have not read. The file on the disk is
the sanitized copy, so the sanitizer's question stays.

### Emails and the Reader

Gmail and Outlook do not show SVG images. Jetpack's emails and the
WordPress.com Reader may use the featured image. Not tested: the test changed
a published post, which sends no email. For a new post (Part 2): publish with
the PNG as the featured image, and change to the SVG after; or test the email
first.

## 2. Making the picture

### Options

- **A. An exporter that reads the scene and the model's frames (TypeScript).**
  The one source makes both pictures. A change to `watch/` or `design.json`
  changes the SVG at its next build. **Chosen.**
- **B. Bring back `art/skeleton_watch.py`.** It is a second model of the watch,
  three months out of date. That is the fence above. Rejected.
- **C. A general SVG renderer in `webgl/` for any tilt.** This is the 2026-09-27
  task's slab order and morphs: megabytes for a tilt. Only tilt 0 is needed.
  Rejected.
- **D. A trace of the WebGL picture** (for example, potrace). The lines are not
  exact, and the result has no parts to animate. Rejected.

### How the exporter draws (option A)

The exporter is `watch/svg.ts`. It has no DOM and no WebGL, so `node --test`
can test it. Its inputs, as parameters: the scene, the view and the crop of the
Part 1 article's first figure (`centred cover`; `pictureBox` in
`watch/article.ts`), a palette, and the model.

- **Which meshes.** The meshes of the pieces that the figure shows at click 0
  (`art: all`). A part that the cover does not show (the one-step wheel, the
  hidden motion works) is not in the file.
- **Faces.** For each mesh, the triangles that face up (normal $+z$), in groups
  by height. The edges that only one triangle has are the face's outline. Join
  them into rings, and write one `<path>` with `fill-rule="evenodd"`. This works
  for every extrusion, with no change to `webgl/`. The walls are edge-on at
  tilt 0, so they have no area, and they are left out.
- **Lines.** Project each `Line` to slide px. At tilt 0, a face's top and bottom
  outlines fall on the same place. Keep the top one only: two lines at 0.5
  opacity would make a darker line. Where a line follows a face's outline, put
  the stroke on the face's `<path>`, so the outline is written once. A
  silhouette edge is vertical, so at tilt 0 it is a point: leave it out. The
  stroke widths are in slide px, as in WebGL, with round caps and joins
  (`webgl/renderer.ts`).
- **The order.** Sort by height, low first. At one height, fills come before
  lines-only meshes (decals, seams), and `lineOrder` breaks ties. A holdout is
  a fill in the paper's colour at its height. Painter's order cuts a covered
  line at the edge of the face over it. The renderer cuts it where the line's
  centre goes under that edge. These differ by at most half a line's width
  (2 px or less), on lines that a face covers.
- **Colours.** Hex values from the reference palette, Ledger
  (`art/reference_palette.py`, which works out each recipe as the browser does).
  A fill below opacity 1 is mixed with the paper into an opaque colour, as the
  renderer does (`../../docs/webgl.md`, "Colours"). The paper is a full
  `<rect>` under the watch, the same as the PNG still.
- **Size, estimated.** About half of the 21,478 line points are bottom
  outlines, so about 11,000 remain. At about 9 bytes a point (relative
  coordinates, 1 decimal), that is about 100 KB, and about 30 KB with gzip. The
  September file was 46 KB. If the file is too large, the next steps are: leave
  out the parts that a paper disc covers completely, and simplify each polyline
  to 0.1 px (Ramer–Douglas–Peucker).

## 3. The animation

### Rigid parts

Each group is a `<g>`. The exporter samples the group's matrix over one period,
at 240 frames a second. It checks that each matrix is a turn about $z$ through
one fixed point, and fails if it is not. Then:

- **Keyframes.** Fit the angle $\theta(t)$ over one period with straight
  segments. A segment ends where the part's outer point is 0.2 px from the true
  path. A wheel holds at lock, so it gets few keyframes. The balance's swing
  needs about 24, as in September.
- **One loop for every wheel: `accumulate="sum"`.** The exporter checks that
  $\theta(t + 2\,\text{s}) - \theta(t)$ is the same at every $t$. Then the loop
  from $\theta(0)$ to $\theta(2\,\text{s})$, with `accumulate="sum"`, turns the
  part for ever. This holds for the escape wheel and its pinion, the train, the
  barrel and the hands. So nothing teleports: the hour hand moves 1/43,200 of a
  turn per period, as in WebGL. The instructions' fallback (teleport once a
  second) is not needed.
- **The draw and the recoil** are in the frames. A fit to 0.2 px keeps them only
  where they move a part's outer point by more than that, at no cost in work.

### The hairspring

The spring's shape depends only on the balance's angle (`springPoints`).

- **SMIL `d` morph (chosen).** Fit the 480
  points of each frame with the same number of cubic Béziers (for example, 4
  per turn). Then each frame has the same commands, and SMIL can blend them.
  Choose the frames at the times of the balance's keyframes, and add frames
  until the blend is within 0.3 px of the true spring. September used 25 frames.
  Estimate: about 0.5 KB a frame, about 12 KB in all.
- **CSS `d: path()` animation.** Chrome and Firefox support it. Safari, as far as
  I know, does not. Rejected for that reason.
- **A flip-book: one `<path>` per frame, each shown at its times** (CSS
  `@keyframes` on `visibility`, with `step-end`). It works in all three
  engines, and through a sanitizer that keeps `<style>`. Each frame is shown
  as it is, with no blend, so it needs more frames: about 2.2 KB each as
  480-point polylines, or 0.5 KB as Béziers. The fallback.
- **A hairspring that turns as one part.** It is wrong to the eye: the outer
  end is fixed. Rejected.

### If a sanitizer removes SMIL (Safe SVG, option 2 in section 1)

Use CSS `@keyframes` in a `<style>`. CSS has no `accumulate`. Give each wheel
two nested `<g>`s instead: the outer one turns by one loop's angle at each
period (`steps()` over a full turn), and the inner one plays the loop. The
loops wrap during lock, when the wheel does not move. So if the two disagree
for one frame, the wheel does not move. The hairspring is then the flip-book.

## 4. Checks

- **The same picture.** Draw the SVG and the WebGL still at the same mechanism
  times: at lock, at an impulse, and at the balance's extreme and its centre.
  In Chromium, Firefox and WebKit, load the SVG as a document, pause it with
  `pauseAnimations()` and `setCurrentTime()`, and compare it with the still.
  Report the share of pixels that differ by more than a threshold, and keep
  side-by-side PNGs for your eye. The limit is to be set from the first
  results.
- **It animates in an `<img>`.** A page with `<img src="watch.svg">`, in all
  three engines: two screenshots 0.5 s apart must differ at the balance. They
  must be the same where nothing moves.
- **The house checks.** `tools/artcheck.py`, `barroom.py` and `motion.py` on the
  SVG, as on any illustration (`../../docs/illustrations.md`).
- **Tests** (`node --test`): each group is a pure turn; the loop's angle is the
  same in each period; no part is in the file that the figure does not show;
  the size is within a budget.

## 5. Where it lives

Build the SVG, and do not commit it, as with the PNG stills. `pnpm article`
writes it to `dist/post/<part>/figures/` with the stills. `wordpress/draft.ts`
uploads it with a hash in its name, as for a still, and sets it as
`featured_media`. A post that has no SVG keeps the PNG. Both parts start with
the same view, so both use the same file, which goes up once.

Docs to change in the same change: `../../docs/webgl.md` ("When to use it": one
model, and this SVG made from it), `docs/article.md` ("The featured image"),
`docs/watch.md` ("The files"), and `docs/README.md` if a doc is added.

## 6. Stages

0. **Test the site. Done** (section 1, "The live test").
1. **A still at time 0**, with the comparison against WebGL.
2. **The rigid parts' animation.**
3. **The hairspring.**
4. **The build, the upload in `draft.ts`, and the docs.**

## 7. What was built, and what it measured (2026-12-10)

The code: `webgl/svg.ts` (the scene face-on as SVG, no talk names),
`wordpress/featured.ts` (the figure's picture, the palette, `checkSafe`),
`art/featured-check.ts` (`pnpm art:featured`), and the upload in
`wordpress/draft.ts`. Copies as built: [tools/snapshot/](tools/snapshot/). The
doc: `docs/article.md`, "The featured image".

**The file** ([evidence/featured.svg](evidence/featured.svg)): 206,150 bytes,
59 KB gzipped; the site serves SVG with Brotli. The PNG still it replaces is
322 KB. 64 meshes drawn; 43 rotations (a group's rotation is repeated in each
run of its parts in the painter's order); the hairspring a morph of 28 cubic
curves through 83 keyframes, 80 KB of the file. It takes 2.5 s to make.

**Against the live watch** (`art/featured-check.ts`,
[evidence/comparison/](evidence/comparison/)): 12 moments (the loop, the
middles of both ticks, and the ticks 1, 15 and 30 loops on), in Chromium,
Firefox and WebKit, against the renderer's frame in the probe. Of all pixels,
0.67% to 0.80% differ by more than 64 of 255 in a channel: the lines'
antialiasing. Counting only pixels with no match within one device px, at most
0.026%, scattered along overlapping lines (at most 12 in any 40 px square).

**Two fixes the comparison found:**

- A cylinder on its side (the crown, the balance screws): its outline edges are
  below its top, so the painter's order put them under its own fill, at half
  width ([before](evidence/comparison/before-fix-crown.png),
  [after](evidence/comparison/after-fix-crown-and-screw.png)). Now a sloped
  mesh's own lines go after its fill.
- The hairspring's curves first needed 64 curves for 0.05 px: the end tangent
  was a first-order difference, off by half a step's turn. A second-order one
  needs 28.

**On the live site** (the rule in section 1; all reverted):

- A test draft of Part 1 by `draft.ts --create`: its featured image was the
  SVG's attachment (`image/svg+xml`, with alt text), its
  `jetpack_social_options` kept their settings and gained `attached_media` (the
  PNG still), and Jetpack's preview image for it was the PNG. Draft and
  attachment then deleted; the file then answered 404.
- The SVG as post 632's featured image for a few minutes: on the home page it
  animated in all three engines
  ([evidence/home-page/](evidence/home-page/)), and 632's `og:image` stayed its
  own PNG. Its meta was then the same as before.

**What it costs a reader** ([evidence/cost/results.txt](evidence/cost/results.txt)):
while it shows, about 32% of a core with a GPU and 65% without, and about 40 MB;
the PNG, 0.1%. Any running SMIL animation makes the browser draw the whole image
at each frame: the morph alone costs as much as everything, and discrete
keyframes cost the same. Below the fold, nothing.

**Changes to the plan:**

- The SVG is made by `draft.ts` when it uploads, not by `pnpm article`: it
  needs no build, and 2.5 s.
- Its name has only a hash of its bytes (`watches-animated-<hash>`): the three
  parts start with the same picture, and share one file.
- A dynamic mesh that does not change (the mainspring on the cover) is a still
  path, not a morph.

**Open, for the user:** whether to set it on Part 1's published post
(`draft.ts --post 800 --published`).

## 8. Decisions after the build (2026-12-10)

**The reader's CPU: it runs for ever** (the user's decision, of: stop after a
time, run for ever, keep the PNG, simpler geometry). Measured since: fewer
points do not lower the cost (thinned to 0.5 px: 29% of a core, against 27% at
0.05 px), and the article's live WebGL figures cost more: 39% to 77% of a core
with a GPU, 4 to 9 cores without
([evidence/cost/results.txt](evidence/cost/results.txt)).

**The faces from the meshes' plans, not from their triangles** (the user's
choice, of: store the outline from above on the mesh when it is made; keep
rebuilding outlines from the triangles; describe the parts in 2D apart). The
reconstruction counted the edges that one triangle has, chained them into
outlines and matched each mesh's levels: about 90 lines that assumed
bit-identical shared vertices, no overlapping triangles and no T-junctions.
Now `extrude` keeps its closed rings at its top as `Mesh.plan`, the paper discs
give theirs, and `transformMesh` drops it; a mesh with none (the crown, the
screws) keeps the hull and its convexity check. Copies as built:
[tools/snapshot-plan/](tools/snapshot-plan/).

- The same 208 paths in the same order; each fill point within 0.055 px of the
  old file's outline (the 0.05 px thinning, and rounding; the plan's points are
  doubles, the triangles' floats): not byte-identical, so compared by geometry
  ([evidence/plan-refactor/fills-old-vs-new.txt](evidence/plan-refactor/fills-old-vs-new.txt),
  [tools/compare_fills.py](tools/compare_fills.py)).
- Against the live watch, as before: at most 0.026% of pixels differ beyond a
  device px ([evidence/plan-refactor/report.json](evidence/plan-refactor/report.json)).

**Arcs stay straight segments**, as the model makes them and as WebGL draws
them. SVG arcs would need the ring generators to record them in the plan; they
would make the file smaller, not cheaper to draw, and a smaller file is not a
goal (the user's decision).

## 9. The reviews (2026-12-10)

**The general review** (`/code-review`) found five problems, each fixed with a
test:

- The slow wheels drifted: SMIL adds an accumulating animation's last value,
  as written, at each loop. At 2 decimals the hour wheel's 1/60 degree was
  "0.02", 20% fast, 6 degrees an hour. Now `loopNumbers` writes the decimals
  that keep a part within `motion` for `SvgSettings.horizon` (a day).
- The line test multiplied the height gap by the view's scale; the renderer's
  depth has none. Right only at scale 1, which the cover is.
- The preview image was set only with an SVG, so a later still-only write
  kept the old one. Now each write sets it.
- The SVG took Ledger whatever palette the talk loads; now the talk's
  (`paletteCss`), as the post's colours.
- `checkSafe` let through a link that SMIL sets (`<set attributeName="href">`).
  Now an allowlist of the elements and attributes that `sceneSvg` writes.

**The simplicity review** (`/simplify`: reuse, simplification, efficiency,
altitude), on the fixed code. Fixed: one Douglas–Peucker (`keptSamples`, in
`polygon.ts`, which `art/escapement-motion.ts` now calls too), the shared area,
colour and blend helpers, one `stillFrame` for the stills and the SVG, an
allowlist of the states that run freely (`RUNS_FREELY`), `Face` without
`holdout` and `sloped`, a geometry's lines worked out once, the SSH helpers in
`wordpress/server.ts`, the preview image in the post's one write, the check's
probe and engines at once. The SVG stayed byte-identical through all of it,
and so did `watch/escapement.json`; the SVG takes 1.5 s, not 1.95 s, and the
check 11.9 s, not 13.7 s.

Not done, with the reason:

- The Bézier evaluator of `watch/path.ts`: it picks its steps from the
  watch's flatness, to draw; `svg.ts` measures an error, and a file in
  `webgl/` must not import the talk's code.
- One reader of the palette CSS for the post's colours and the SVG's: the
  post's reader is older than this work, and the addon would have to run uv.
- `--json` of `art/reference_palette.py`, which changes nothing: the house
  rule asks for a machine-readable flag.
- Fewer SSH connections in an upload (5 on a first upload, 0 after): not
  measured.

Later the same day: REST lists SVG attachments by slug (both, 868 and 870),
so the PHP lookup of the attachment by name went. The two refactors that wait
are in `docs/cleanups.md`: one frame of the mechanism for the live figure and
the SVG, and one reader of a palette's CSS.

The fixed SVG has new bytes, so a new name (`watches-animated-3f762f80e0`,
attachment 870), tested on a draft that was then deleted, then set on Part
1's post (`draft.ts --post 800 --published`; its content, status and date
unchanged; link previews still the PNG). Attachment 868, the first, is no
post's featured image now.

**Three errors on Part 1's post, in Chromium** (2026-12-10): WordPress.com's
Likes iframe throws "[object Object]", "ready" and "cookie-auth-missing" is not
valid JSON. Its `wpcom-proxy-request.js` posts `{}` to itself and takes the
first message of any sender as the answer to whether objects pass; when the
page's own string message comes first (the Likes iframe starts at 4.4 s on this
post, 0.1 s on post 632), it reads the proxy's messages as JSON, and they are
not. Not the deck's code, not from this change (the content was byte-identical
before and after); the Likes counts are right (0 and 8). The rule for checks of
the live site: `docs/article.md`, "Tests on the live site".
