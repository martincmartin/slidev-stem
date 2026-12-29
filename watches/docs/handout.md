# The handout: a short text under each click, as a PDF and on the web

**Covers:** the handout of the talk, or of one part of it, for people who did
not see it or who want to remember it: a PDF with the slide on top and its text
so far under it. How this talk writes the handout text, its sources, its photos'
captions and its descriptions of the drawings, which clicks share a page, how to
put it on the web for the few people who have its address, how to see who opened
it there, how to export its text, with what the slides show, and count its
words, and what this talk's handout shows in its own way. **Read before** you
change a slide's handout text (only when the user asks), mark a slide
`handoutHidden`, `handoutReplaces` or `handoutPages`, check or make a handout,
publish it on the web, look for its readers in the site's log, or export its
text. **Tasks:**
[`tasks/2026-12-10-handout/`](../tasks/2026-12-10-handout/PLAN.md) (the name,
the layout, the crop, and how the PDF is made),
[`tasks/2026-12-26-slide-in-handout-text/`](../tasks/2026-12-26-slide-in-handout-text/PLAN.md)
(what the slides show, in the text export),
[`tasks/2026-12-28-handout-on-the-web/`](../tasks/2026-12-28-handout-on-the-web/PLAN.md)
(where the web copy is, and why).

**The tool is shared by all the user's Slidev talks**: the addon
`slidev-addon-handout`, from the repo
[slidev-tools](https://github.com/martincmartin/slidev-tools/tree/main/handout).
Its
[`docs/handout.md`](https://github.com/martincmartin/slidev-tools/blob/main/handout/docs/handout.md)
has the markers, the frontmatter keys, the command, the live page, a page's
layout, and how the PDF is made. This doc has only what is this talk's own. How
to change the tool, or move the talk to a newer version:
[`../../docs/talks.md`](../../docs/talks.md), "The shared Slidev tools".

## Why

The talk is in the minimalist (Lessig) style: the slides do not stand on their
own. The handout gives, with each click, a rough guide to what the speaker says
there. The article (`article.md`) is the long form, written for publication; the
handout is the short form, under the slides.

## The handout text

**The handout text is for readers, not for the room, and it is the user's to
write** ([`../../AGENTS.md`](../../AGENTS.md), "Two destinations: the room and
the web"). It is an HTML comment, `<!-- handout ... -->`, **before** the slide's
speaker notes, as the article text is. A slide can have both an article comment
and a handout comment, in either order. If the handout comment is the slide's
last, Slidev takes it as the note, and the tool fails. You can also see it when
you save: Prettier formats the last comment as the note, so it moves `handout`
to the line after `<!--`. Then add the speaker notes after it.

```md
<!-- handout

The balance swings back and forth, but the hands must turn one way only.

[click]

The _escape wheel_ turns one way, a tooth at a time.

-->

<!--
The speaker's cues, as before.
-->
```

- **The handout text is a rough guide to what the speaker says, in full
  sentences,** not bullet points. It captures the spirit and the nuance of the
  talk, not its exact words. It is not held to the standard of a published
  article or blog post: one short sentence can be all that a click needs.
- **The handout text adds to the slide, and does not repeat it.** The reader
  reads the slide first, above it, and text that says the same again annoys
  them. It covers what the speaker says at that click, also what the speaker
  will remember and the notes leave out (`slide-patterns.md`, "Speaker notes").
- **A part is Markdown**, rendered as the article text is: `--` is an en dash,
  and quotes are smart. A link works in the PDF.
- **Sources are optional.** The user decides if a claim gets one. A source makes
  the handout stronger, and a claim without one is also correct. Do not ask for
  a source, and do not report a claim because it has none. Before you review the
  text, read the points that the user has settled
  ([slide-patterns.md](slide-patterns.md#settled-facts)).
- **A source goes in the part that it supports.** Put a superscript number after
  the claim (`<sup>1</sup>`, or `<sup>1,2</sup>` for two), and a numbered list
  of the sources under the part's text: the author, the title as a link, the
  outlet and the date, with the comma inside the quotes. On a slide with
  `handoutReplaces: true`, a page shows one part, so each part numbers from 1;
  on another slide, number through the slide, so that no page shows a number
  twice, and start from 1 again at a click that clears the text. Women's Fashion
  is the example.
- **A numbered list is a list of sources,** with marks or without: the text
  export leaves it out of the prose ("Export the text"). If the text needs
  another list, use bullets for it.
- **A mark is a `<sup>` tag, not a superscript character.** Not an oversight:
  the house font's Latin subset has `¹`, `²` and `³` only, so `⁴` would show in
  another font. A `<sup>` raises the font's own digits, so any number looks the
  same. The page gives it no line height, so that it does not push its line
  apart.
- **A photo's caption is a `> [!credit]` block**, as in the article text
  ([A photo's caption](#a-photos-caption)).
- **A `[visual: …]` marker describes a drawing** for the text export, and the
  PDF does not show it ([Export the text](#export-the-text)).
- Case does not matter in the comment's first word or in a marker. Prettier
  wraps the text as Markdown and writes the first word in lower case
  (`../../docs/talks.md`, "Add a deck file"). The spelling check reads it.

**`handoutReplaces: true`** is for a slide where each click changes the picture,
such as Women's Fashion, where each click changes a watch. **A list, such as
`handoutReplaces: [6]`**, is for a click that starts a new topic on the slide,
such as the return of the Escapement slide's balance. The column clears at the
click even if the click has no part, so give it one.

### A photo's caption

**A `> [!credit]` block in a part is the caption of a photo that shows from the
part's click on:** what the photo shows, when, who made it or who has it, and
its licence, with a link to its source. The page shows it small, between the
slide and the text. The article uses the same block (`article.md`, "A photo's
credit"). The Women's Fashion slide is an example.

```md
<!-- handout

> [!credit]
> [Elgin A-11, 1944.](https://example.org/a11) A dealer.

> [!credit]
> [Another photo.](https://example.org/other) Public domain.

The text, as before.
-->
```

- **One block for each photo, in order from left to right**, with an empty line
  between two blocks. The row puts the first at the left and the last at the
  right, so each of two is under its photo. If it would not be clear which photo
  a caption is for, name the thing in it ("Type A").
- **Keep the captions of a page to one line.** The line stands in the column's
  top padding, so it does not move the text. A longer row wraps, and moves the
  text down. A row holds about 135 characters, for all its captions.
- **The captions add up over the clicks**, as the photos do. On a slide with
  `handoutReplaces: true`, a page shows only the captions of the click whose
  text it shows, so each click gives the caption of every photo on the slide
  then, also of one that the click before it had. A click in a `handoutReplaces`
  list clears the captions too, so it does the same.
- A click can have a caption and no text of its own: the text so far stays in
  ink.
- **Give each photo on a slide a caption, or none.** On a slide with a caption,
  the photos do not show their own credits, because the caption gives them. On a
  slide with none, they do (`components/CornerCredit.vue`; `slide-patterns.md`,
  "A photo's credit").
- If a photo's source is not recorded, the caption says so. A caption gives
  credit; it is not permission to publish the photo.

## One page for clicks that only add

**Each click gets a page, and `handoutPages` joins the clicks that only add to
the slide**: nothing leaves, moves, changes or is covered, so the page's click
shows all that the clicks before it did.

```yaml
handoutPages: [4, 6] # Gears: one page for clicks 0 to 4, one for 5 and 6
```

- A flash is not a change: it ends. A camera's move, a photo that covers the
  slide, a callout that goes, or a mechanism that moves to a new state, is.
  Waltham Watch Company has one page (`[3]`): each click adds a paragraph beside
  the photo. Hour Hand has three (`[1, 4, 5]`): clicks 2 and 5 move the camera.
- **Nothing on the slide dims on a page of more than one click**, because the
  page shows them at once, so no text is the newest: `style.css` sets
  `--text-dimmed` to 0% under the tool's class `handout-merged`, as in the
  article's figures (`style.css`, "TEXT DIMS").
- The tool fails if the list does not end at the slide's last click, so a click
  that you add later makes you look at the pages again. `last`, which is also
  one page, does not. A slide's frontmatter comment says why its pages are where
  they are.

## See it, check it and make it

```bash
pnpm dev                     # prints the URL of the live page, /handout
pnpm handout:check           # the whole talk; --part 3 for a part
pnpm handout                 # writes handout.pdf
pnpm handout --part 3        # writes handout-part-3.pdf
pnpm handout --out other.pdf
pnpm handout:publish         # puts it on the web, at its secret address
pnpm handout:log "2026-12-29 09:18"  # who opened it there, since a time
pnpm handout:token           # once on each computer, for handout:log
```

- The backup slide after Questions? has `handoutHidden: true`.
- The box under the slide is on every page, and always the same size, unless the
  text does not fit: also on a slide with no handout text. The command lists
  these slides.
- Validation runs `handout:check`, quick and full (`../../docs/talks.md`, "Check
  your work"): a change to handout text alone needs only a quick run, and can
  put a part after the slide's last click.
- The slides, and so the pages, can change after each edit: make the PDF again
  from the commit that you send.

## The handout on the web

**`pnpm handout:publish` puts the live page on martincmartin.com,** for the few
people who have its address, such as the organizers of an event. It is the whole
talk: the live slides, each above its handout text, with the private photos and
clips, and with the song lines of the Questions slide.

- **The address is a secret.** It is in `watches/handout-address.txt` of the
  private repo `stem-private` (`../../docs/talks.md`, "Private files"). This
  repo is public: never write the address here, in a task or in a commit's
  message. Do not link to it from a public page.
- **Nothing lists it.** Each page asks search engines not to list it, and asks
  the browser not to tell its address to the sites that it links to (`unlisted`
  in `wordpress/handout-site.ts`). The server does not list a directory's files.
  Do not add the address to the site's `robots.txt`, which anyone can read.
- **It has no password.** Anyone who has the address can open it and pass it on.
  The deck itself is in it too, and so are its presenter view and the speaker
  notes.
- **It is static files.** The slide and the click are in the address's hash
  (`#/handout/27?clicks=3`), so the server needs no code and no rule for them.
  How the tool makes them: its doc, "The live page as static files".
- **The command publishes the working tree's deck,** also edits that are not
  committed. It fails without the private files. It takes about 45 seconds.
- **For about three minutes after that, the address can still show the copy
  before:** the site keeps a page in its cache. A reader can also have an
  earlier page open. So the command keeps in `assets/` the files of each copy
  that the address had in the last day (`stillNeeded` in
  `wordpress/handout-site.ts`), and no older ones. A file's date on the server
  is that of the last copy that had it: do not change it by hand.
- **To take something off the web at once,** such as a photo, first delete the
  directory on the server: `ssh martincmartin.wordpress.com@ssh.wp.com`, then
  `rm -rf` its path in `/srv/htdocs/decks/`. Then publish the deck without it.
- **To change the address,** delete the directory, write another name in the
  file, and publish. `parseAddress` checks the name's form.
- **To look at it first,** `node wordpress/handout-site.ts --out DIR` only
  builds it. Serve `DIR` at the address's path.

### Who opened it

WordPress.com keeps a log of the requests to the site's web server for 30 days.
This gets it, from a time until now:

```bash
pnpm handout:log "2026-12-29 09:18"
```

It prints each request for the page and for the files under its address, the
oldest first: the time, the IP address, its country, the path and the browser
(`wordpress/handout_log.py`). Times are in the computer's time zone. It needs a
token ("The log's token", below).

- **The log comes from the API of WordPress.com's own dashboard,** which its
  documentation does not describe, so it can change with no notice. If it does,
  the dashboard shows the same log: Logs, "Web server".
- **The script asks for six hours at a time, and asks again after an
  error 500.** The API often fails, and then works. One answer has at most
  10,000 entries, and six hours have far fewer.
- **The log does not have each request.** WordPress.com's cache answers many of
  them, and the log has only those that reach the site's server. The cache keeps
  the page for about three minutes, and a file in `assets/` for much longer,
  once it has been asked for several times. Nor does the log have what a
  reader's own browser kept.
- **A visit with scripts and no pictures was probably short.** Slidev loads the
  slide on the screen and its neighbors, and all the other slides 3 seconds
  later (`SlidesShow.vue` in `@slidev/client`). Their pictures load after their
  scripts, so a reader who leaves in the first seconds asks for none, and one
  who stays asks for nearly all of them, also without a move to another slide.
- **The page reports each slide that a reader stops at,** with a request for the
  empty file `slide.txt` (`reportSlides` in `wordpress/handout-site.ts`; only
  the published copy has it). It looks once a second, so it leaves out most
  slides that a reader only goes past. `pnpm handout:log … | grep slide.txt`
  shows only these requests. The time between two of them is how long a slide
  was open, but nothing shows when a reader left the last one. Without these
  requests, the log would not say how much a reader read: a few seconds after it
  opens, the whole handout is in the browser.
- **A report can show that an address was passed on.** It has the name in the
  address (`for`), the screen's size, the time zone and the language. The same
  name with another screen or time zone is another device: another person, or
  the same person's phone. A phone that turns can swap its screen's two numbers.
- **To know who a reader is,** give each one their own address, with a name
  after it: `?for=alice`. The cache keeps each such page apart, so the log has
  the first time that each is opened.
- **Never commit a log.** It has the secret address, readers' IP addresses and
  the site's signed tokens, and this repo is public. `.gitignore` has the name
  of a file that you download from the dashboard.

### The log's token

`handout:log` reads a WordPress.com token from the macOS Keychain. SSH's key
does not work there. To get a token, on a new computer or if the log answers
with an error 401 or 403, run `pnpm handout:token` in a terminal
(`wordpress/log_token.py`). It asks for:

- **The client ID and the client secret:** of the app that the user registered,
  on its page at
  [developer.wordpress.com/apps](https://developer.wordpress.com/apps/) (not the
  page where you edit it).
- **The username, and an application password:** of the user's WordPress.com
  account. Make the password at
  [my.wordpress.com/me/security/two-step-auth](https://my.wordpress.com/me/security/two-step-auth),
  "Application passwords", with the computer's name. The Application Passwords
  in the site's own Users, Profile are for the site, and do not work here.

Do not copy the token from another computer: make a new one. It can give access
to more of the account than the log, so keep it out of files. When you stop
using a computer, remove its application password on the same page. That may not
stop its token: to stop it, disconnect the app in the account's security
settings, Connected Applications.

## Export the text

```bash
pnpm handout:text > handout.md            # the whole handout, in about 8 seconds
pnpm handout:text --part 3                # one part
pnpm handout:text --section "2. dress"    # one slide's text
pnpm handout:text --live                  # click by click, as the live page, not the PDF's pages
pnpm handout:text --no-slides             # without what the slides show, at once
pnpm handout:text --missing               # the drawings that have no description
pnpm handout:text --count                 # each part's words, and the time to read them
pnpm handout:text --help                  # the options
pnpm handout:prose --part 1               # only your prose, on the clipboard: for an AI-text detector
pnpm handout:review --part 1              # the message for a chat's review, on the clipboard
```

The command is the article's, with the same options
([article.md](article.md#export-the-text) says how each works; `--through`,
`--list-sections` and `--copy` too) and three of its own. `handout:prose` is
`--authored --copy`, and `handout:review` is in
[article.md](article.md#a-review-in-a-chat). It gives each slide's title, and
then, for each page of the PDF, what the slide shows, and the page's handout
text with its sources, and each photo's caption after "Credit:". The handout
tool's own code reads the text (`watch/handout-text.ts`), so the export has the
slides, the parts and the pages of the PDF.

**What the slide shows** is in square brackets, for a reader that cannot see the
slide, such as a chatbot: the handout text adds to the slide, and does not make
sense without it. The first page of a slide has `[Slide: …]`, and each later
page has `[Slide changes: …]`, with only what differs from the page before. A
page where nothing changes has none.

**Click by click** (`--live`): the live page shows one click at a time, but a
page of the PDF can join some clicks (`handoutPages`). With `--live`, each click
that has text or changes the slide has its own block, such as
`[Click 2. Slide changes: …]`. If the drawing changes at a click with no
description, and a later click of the same PDF page has one, the click says
"described at click 4". A review in a chat uses this form.

- **The words** come from the slide on the screen, not from `slides.md`: many
  are in components and in `<script setup>`. So this part of the export needs a
  build, the PDF's own, and a browser (`watch/seen-slides.ts`).
- **`Picture:`** is the alt text of a photo, a clip or a labelled drawing.
- **`Visual:`** describes what is drawn: the watch, a map, a chart. It is the
  page's `[visual: …]` marker, or else the alt text of the article's figure of
  the same click, if the page has no new photo. "Not described" means that there
  is neither. `--missing` lists those pages: a slide on each line, with their
  clicks.
- **Big words that cover the whole slide** (`BigWords`, but not on a card) are
  all that the export gives of it: `Big words cover the whole slide: "…"`. What
  is under them does not show, so the page needs no `[visual: …]`.
- **The numbers of a scale are left out:** a chart's prices, a clock's hours.
  They have the attribute `data-scale` in their component. Give it to the
  numbers of a new scale.
- **`--authored` and `--count` never have what the slide shows,** so they need
  no build.

**To describe a drawing,** put a `[visual: …]` marker in the handout text, after
the `[click]` where the drawing changes to what it describes, or at the top if
the slide opens with it. Not at a later click of the same page that only adds
words: the PDF's text is the same, but with `--live` the description then comes
too late. It is the user's to write, as the handout text is. The PDF does not
show it, and the live page does not either. Its words have no `[` or `]`. If a
page has a marker, the export does not use the article's description: write one
where the article's names a control that the slide does not have, such as a
slider or a button.

```md
[click]

[visual: The fork rocks once, and one tooth of the escape wheel gets past it.]

Each rock lets one tooth _escape_.
```

- **A slide with the title of the slide before it goes on with that slide's
  section,** with no second heading: Women's Fashion is a heading slide and the
  slide after it.
- **`--authored` and `--count` leave out the sources, their marks and the
  captions,** as the article's leave out its photos' credits: they are not
  prose. The sources are the numbered lists, and a mark is a `<sup>` tag with
  only numbers in it. The titles count.

The options that decided this design (the label, the marker's place, a block for
each page) are in
[`tasks/2026-12-26-slide-in-handout-text/`](../tasks/2026-12-26-slide-in-handout-text/PLAN.md).

## This talk's rules

For the PDF, the tool builds the deck with `VITE_HANDOUT_BUILD=1`, and the
talk's code reads it. In the web build the variable is `web`, and the slides are
as in the room, but for the credits on the photos.

- **The handout follows the talk's rules, credits included:** it shows the
  photos of the Women's Fashion slide, each photo's credit (in its caption, or
  else on the photo), and the Questions slide's credits (`slide-patterns.md`,
  "Borrowed assets"). `pnpm handout` fails if the private photos' folder is not
  there (`watch/check-private-media.ts`; `../../docs/talks.md`, "Private
  files"): without it, each frame would show the photo's name, with no error.
  `pnpm handout:publish` fails too. A missing photo, or one of the wrong shape,
  is a component's error, which fails the tool. `pnpm handout:check` needs no
  private photos: they do not change a slide's clicks.
- **The PDF's pages do not move**, so the Questions slide shows no song lines
  and no song titles (`slide-patterns.md`, "Words that run on their own"), and a
  clip does not play (`components/LoopingClip.vue`): the tool goes through the
  slides too fast, and would stop the clip before its first frame, which is a
  page error.

Unchecked: how the pages look in each PDF viewer's default zoom and in
continuous scrolling (Chrome's, Firefox's, Safari's or Preview). Check it on the
first real handout.
