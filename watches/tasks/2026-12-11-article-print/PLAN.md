# A part of the article on paper

## The request

The user printed `/article/2/` from Firefox, in a private window, and reported
three faults (2026-12-11):

- A figure split by a page break is blank on the second page: the cover watch,
  the New England map, the train crash, the WWI watch and the British dial
  painter. The blank part has the page's background colour (dark for the WWI
  watch).
- The text is very large and takes the whole width, so the print takes many
  pages.
- The figures are cut off at the left and right: the "7" of "70 miles" and the
  "s" of "35 miles".

The user then asked for the fix, and for checks of Part 1 and of the other
browsers. `docs/article.md` listed "a print stylesheet" under "Not done yet".

## The causes

Found by printing with the real Firefox through WebDriver BiDi
(`tools/bidi-print.mjs`), at 100% scale and at "shrink to fit", with a window
1,440 and 1,900 px wide. Private browsing is not a cause: no part of the
print depends on it.

1. **The blank part.** Firefox does not split a canvas, or a slide that a CSS
   transform scales, across pages: it prints the part on the first page and
   drops the rest. The page's background shows there.
2. **The cut-off sides.** A figure's width is in px, from a `ResizeObserver` on
   its box on the screen (`views/ArticlePage.vue`), and its scale is computed
   from it (`components/ArticleFigure.vue`). A print lays the page out again at
   the paper's width but runs no script, so the figure kept its screen width,
   wider than the paper, and the page clipped it.
3. **The size.** The site's screen styles: body text at the theme's "large"
   size (22 px at 1,440 px wide), figures up to 80% of the window's height, and
   the site's header, footer, comments and "More posts". There was no print
   style.
4. **A fourth fault, found on the way:** a figure that was never near the screen
   printed blank, with only its labels (the Juan Fernández maps). The shared
   renderer draws only the figures near the screen (`webgl/shared.ts`).

Evidence: `evidence/firefox-part2-before-100.jpg` (25 Letter pages at 100%: cut
sides, blank parts), `evidence/firefox-part2-before-shrink.jpg` (20 pages at
"shrink to fit": small, but still the blank parts).

## The options

For the figures' size on paper:

- **A. A second scale for paper, set before the print, in CSS (chosen).** The
  frame carries both scales as CSS variables, and `@media print` takes the
  print one. It needs no script at print time, so it works in every engine and
  in every way to print. Its cost: the column on paper has a fixed width,
  `PRINT_FIGURE` (624 px, 6.5 in), not the paper's own. That width fits Letter
  and A4 inside every browser's default margins (Letter at 0.5 in: 720 px; A4
  at 0.5 in: 698 px), and a browser's "shrink to fit" handles smaller paper.
- **B. Measure again at `beforeprint`.** At that event the layout is still the
  screen's, so the script cannot measure the paper's column; it would have to
  assume a width anyway, and it relies on Vue's update and the canvas's redraw
  ending before the browser copies the page. Rejected: A gives the same result
  with no timing to rely on.
- **C. CSS alone, from the box's width (`cqw` / px).** A scale from the box's
  width needs a length divided by a length, which Firefox does not support yet.
  Rejected.
- **D. Print the stills, not the live figures.** The dev page's stills are a
  1 px placeholder (`PLACEHOLDER_STILL`), so the dev page would print nothing.
  Rejected.

For the type and the page: a print section in the post's own style
(`postStyle`), which goes to WordPress with the post, so the blog and the dev
page print the same. It sets the theme's content and wide sizes to the column,
the body to 11 pt, the headings in pt, hides the site's header and footer,
what follows the post's content, the "More posts" list and the "Pause all
figures" line, and keeps each figure and image on one page
(`break-inside: avoid`).

For the blank figures far from the screen: the shared stage draws every view
once at `beforeprint`. A view's canvas is a 2D canvas that keeps its picture,
and only the scale changes on paper, so it needs no second draw.

## The result

Printed at 100% scale, Letter, after the change:

- Firefox (real, WebDriver BiDi): Part 1, 22 pages; Part 2, 14 pages (25
  before).
- Chromium (Playwright `page.pdf`, 0.4 in margins): Part 1, 16 pages; Part 2,
  13 pages.
- WebKit (Playwright): no PDF in Playwright, and Safari's WebDriver has no print
  command (`POST /session/{id}/print`: "unknown command", Safari 27.2). So the
  check is WebKit's layout with print media, at Letter width, after a
  `beforeprint` event: the header hidden, the paragraphs at 11 pt, the widest
  figure 624 px and the tallest 432 px, all figures drawn
  (`evidence/webkit-part2-print-media.jpg`). Safari's own page breaks were not
  checked.

In every engine, each figure is whole on one page, and no figure is cut off.
The screen is unchanged: each figure's width and scale match the old ones in
the three engines (`tools/screen-check.mjs`), and three figures of Part 1 are
pixel-identical to those of the old code in Chromium (`tools/shot.mjs`).
