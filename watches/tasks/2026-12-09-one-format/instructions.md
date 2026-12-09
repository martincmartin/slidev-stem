# Instructions

From the user, 2026-12-09:

> When that's all done, start with the "one format" for articles change.

Earlier, the same day:

> Part 2 isn't ready yet, so we'll do the one format before its launch.

> No need to forward github pages yet, we can do that as part of the single
> article format change.

The goal, from the user on 2026-12-08 (`../2026-12-08-wordpress-part-1/
instructions.md`): "one canonical place to view the article, and only maintain
one layout, debug one set of CSS and other layout issues". GitHub Pages can
keep the deck's files.

Decided in `../2026-12-08-wordpress-part-1/PLAN.md`, and not open here: one
layout, WordPress's; the dev server's article shows it with a copy of the
site's styles in the repo, so that the article can be written with no
internet; a script refreshes that copy; the theme's licences in a README.

Left for this change by the reviews of 2026-12-09:

- the GitHub Pages article pages forward to the posts;
- the tools move from the task into the talk, and lose the post's copies of
  the deck's CSS, script and markup (`postStyle`, `fitQuote`,
  `contentsBlock`), `PALETTE_CSS`'s regex, and the embed build's command in
  four places;
- the media lookups in one request;
- a figure measures its own width.
