# Plan: one format for the article

Started 2026-12-09. The request: `instructions.md`. The code before this task
is commit `e5ee6076`.

## The problem: two layouts

The article has two renderers, and so two layouts to keep in step:

- **The deck's article page** (`addons/article/views/ArticlePage.vue`, page
  mode): the dev server's `/article/<n>/`, and the static pages that the
  prerender writes for GitHub Pages. Its CSS: 258 lines in `ArticlePage.vue`
  and 34 in `ArticleQuote.vue`.
- **The post** (`tasks/2026-12-08-wordpress-part-1/tools/wordpress-draft.ts`):
  WordPress blocks, with the post's CSS (about 100 lines, much of it copied
  from the page's), a loader script that also fits the pull quotes (a copy of
  `ArticleQuote.vue`'s fit), and the contents' markup (a copy of the page's).
  The deck draws the figures into it in host mode.

What the user sees while writing (the dev server) is not what readers see
(the post). Every layout fix is made twice, and the post's layout is checked
only by a mock with the live site's CSS, online.

## The goal

One layout, the post's. The dev server shows the part as the post shows it,
offline. One generator writes the post's HTML, for WordPress and for the
local page. The deck runs in host mode in both. The deck's own article layout
goes.

## Options

1. **A local post page from the same generator.** The generator
   (now `postContent` in the task's tool) moves into the addon as a module
   that takes the page model (`PageBlock[]`) and returns the post's blocks.
   A local page wraps them in a copy of the site's single-post page (its
   header, title and footer, and its CSS, in the repo), with the loader, and
   the deck draws the figures as in the post. The tool, the dev server and
   the prerender all use it.
   - The dev server serves the page at `/article/<n>/`. The deck's CSS must
     be scoped there too, or it styles the theme's header: in dev, Vite adds
     the CSS as `<style>` elements, which the scoper does not see now. To be
     measured in a spike.
   - WordPress draws some blocks on the server: the date, the category, the
     "More" block. The local page needs its own small rendering of them.
2. **The Vue page renders the post's HTML (chosen).** The same generator runs in the
   browser, and the page shows its HTML with the copied theme CSS; host mode
   draws into the boxes once the page has rendered them. Live updates on
   each save, as now. But the generator must run in both Node and the
   browser, and the dev page still needs the deck's CSS scoped.
3. **Keep two layouts, and share their CSS.** Rejected: it keeps two
   renderers, against the goal.

## Decisions (the user's, 2026-12-09)

- **GitHub Pages has no article page of its own.** A published part's
  `/article/<n>/` forwards to its post. A part that is not published has no
  public page: drafts are read on the dev server and through WordPress's
  preview link. GitHub Pages keeps the slides and the embed build. Option
  (b), a public preview in the post's layout, would be a second public copy.
- **The preview follows an edit in about a second, as now.** So option 2:
  option 1 with a rebuild on each save takes about 10 s (the deck's build:
  6.7 s in full validation).

## The steps

Each step leaves the talk working, and is checked before the next.

1. **Spike: the riskiest parts, on Part 1.** The generator in the addon,
   run in the browser from the page model; the dev page with the copied
   theme CSS and the post's HTML; the deck's CSS scoped in dev (Vite's
   `<style>` elements); host mode drawing into boxes that the page itself
   renders. Abort criteria: the deck's CSS cannot be scoped in dev without
   changes to Slidev; or the theme's CSS needs the WordPress page's own
   structure in ways that the Vue page cannot give.
2. **The theme's copy:** a script that fetches the site's single-post page
   and its CSS into the talk, with a README for the licences
   (GPL-2.0-or-later, OFL-1.1). The fonts that the talk does not have yet:
   Manrope.
3. **The tool moves into the talk** and uses the addon's generator. Its
   `--dry-run` output for Parts 1 and 2 must stay the same but for the
   intended changes.
4. **The checks** (phone, stills, private browsing) read the local post
   page.
5. **GitHub Pages:** forwarding pages for published parts, no other article
   page. The prerender keeps only what the posts need (the stills).
6. **The deck's own article layout goes:** `ArticlePage.vue`'s page mode,
   its CSS, `ArticleQuote.vue`'s fit, `static-page.ts`'s page parts.
7. **Smaller items from the reviews:** the media lookups in one request; a
   figure measures its own width.

## What goes, if all is done (estimates)

- `ArticlePage.vue`'s page mode and most of its 258 lines of CSS,
  `ArticleQuote.vue`'s fit, the prerender's static article pages
  (`static-page.ts`'s page parts), and the post's copies of the page's CSS,
  quote fit and contents in the tool.
- The checks that read the deck's article page (the phone check, the
  stills, private browsing) move to the local post page: then they check the
  layout that readers get.
