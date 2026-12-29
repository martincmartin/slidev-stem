# Plan: the handout on the web, for the people who have its address

The requests are in [instructions.md](instructions.md). The page must show the
whole talk, with its private photos, to a few people (the organizers of Lectures
On Tap), and nobody else must find it. How it works now is in
[`docs/handout.md`](../../docs/handout.md), "The handout on the web".

No earlier task had a note about this. The live page was on the dev server only:
its routes, the handout text in the slides, and the deck's nav that it reads
(`window.__slidev__`) were not in a build.

## Where it is

1. **A directory with a random name on martincmartin.com (chosen).** For: the
   user has the site, and the frozen decks of the article are there already, so
   the copy over SSH, with its checksums, existed. The server sends the files as
   they are, and does not list a directory (HTTP 403). A page can ask search
   engines not to list it. The copy can be deleted at any time. Against: it has
   no password, so anyone who gets the address can open it and pass it on.
2. **The PDF, by email.** For: it is on no server. Against: it has no live
   slides, no clips and no song lines, and the user asked for the live page. A
   PDF of the whole talk was 23 MB on 2026-12-17.
3. **A post with a password on martincmartin.com, with the page in a frame.**
   Against: the password protects the post, not the files in the frame, so the
   files need a secret address too. It adds a step for the reader, and little
   protection.
4. **GitHub Pages from a private repo of its own,** which the user suggested. It
   hides the files' source, but not the site: GitHub's docs say that a Pages
   site is public also when its repo is private, so it needs a secret name in
   its address too. For: a push publishes it, and git keeps each version.
   Against: it needs a paid GitHub plan (Pro, Team or Enterprise); it is one
   more repo to keep; and its history keeps a photo after a deletion. It gives a
   reader no more protection than option 1.
5. **GitHub Pages from the talk's repo.** Against, and this decides it: the repo
   is public, so the directory's name, the private photos and the song lines
   would be in it for all to read.

## How an address names a slide

1. **In the hash, `#/handout/27?clicks=3` (chosen).** The server gets one
   address for all the slides, so it needs no rule. A reload, a bookmark and a
   link to a slide work.
2. **A file for each slide, `handout/27/index.html`.** Against: on this server,
   an address with no last slash redirects (301) to `http://`, not `https://`. A
   browser blocks that in a frame of an `https://` page (mixed content), and the
   slide is in a frame.
3. **A rule on the server that sends `index.html` for each address.** Against:
   WordPress.com has no setting for it. It would need PHP.

## The site's cache

The first publish step deleted the old copy when the new one took its address.
The site's cache then still sent the old `index.html` (`x-ac: … HIT`), whose
scripts were gone (HTTP 404), so the page was blank. The cache sent the new page
2 minutes and 34 seconds after the change, and in a second measurement 2 minutes
and 33 seconds. It keeps a copy for each kind of compression, so `curl` can get
the new page while a browser still gets the old one. WP-CLI on the server has no
command that clears this cache. A query (`?check=…`) gets past it.

So a new copy keeps the scripts of the copies before it. Their names have the
hash of their content, so none replaces another. A change to one component of
the tool left 92 old files of 534, 5.8 MB of 54 MB.

## The song lines

The docs said that song lines must not be in a published build, so the first
build showed the songs' titles. The user decided that the page is private, so it
has the lines.

## Checks

On the address itself, on 2026-12-28, with `tools/live.ts` in Playwright's
Chromium, Firefox and WebKit: the first slide showed after about 2 seconds, two
clips played, the song lines showed, and nothing was missing or came from
another site. At a phone's size (390 × 750 px), swipes stepped the slides. Not
checked: a real phone, and Safari itself.

The checks found one fault of the deck, which the dev server has too: after
Longitude From Time, the text of each slide with no watch or globe came in about
2.5 seconds late, because `--watch-text-delay` kept its last value
(`global-bottom.vue`). It is not part of this task.
