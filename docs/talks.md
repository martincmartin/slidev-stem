# Talks as projects: versions, upgrades and checks

**Covers:** each talk as its own project: the layout, setting up a clone, why
each talk keeps its own versions, how to change a house item or a shared Slidev
tool, how to give a talk, how to upgrade a talk's packages, and how to publish a
talk on GitHub Pages. **Read before** you set up a clone, upgrade, validate,
give, tag, retire, build or publish a talk, start a new talk, add a deck file,
or change a house item or a shared Slidev tool. **Tasks:**
[`tasks/2026-09-28-per-talk-dependencies/`](../tasks/2026-09-28-per-talk-dependencies/PLAN.md),
[`tasks/2026-09-28-validate/`](../tasks/2026-09-28-validate/PLAN.md),
[`tasks/2026-10-06-validation-speed/`](../tasks/2026-10-06-validation-speed/PLAN.md),
[`tasks/2026-10-07-validation-reuse/`](../tasks/2026-10-07-validation-reuse/PLAN.md),
[`tasks/2026-10-10-cloud-validation/`](../tasks/2026-10-10-cloud-validation/README.md),
[`tasks/2026-10-27-publish-on-push/`](../tasks/2026-10-27-publish-on-push/PLAN.md),
[`tasks/2026-11-08-dependency-upgrade/`](../tasks/2026-11-08-dependency-upgrade/PLAN.md),
[`tasks/2026-12-26-spelling-with-cspell-only/`](../tasks/2026-12-26-spelling-with-cspell-only/PLAN.md).

Each talk is a separate project, with its own package versions. A talk that you
gave is tagged, and a talk that you retired is frozen. This page tells you why,
and how to work in that setup. The rules themselves are in
[`../AGENTS.md`](../AGENTS.md): "Given talks, retired talks and versions" and
"Working in this repo".

## The layout

| Project        | Holds                                                                | Its lockfiles and environments                                             |
| -------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `stem/`        | the house: `tools/`, `docs/`, the theme and the palettes (`themes/`) | `pnpm-lock.yaml`, `uv.lock`, `.venv`, `node_modules` (Prettier, the theme) |
| `stem/<talk>/` | one talk: `slides.md`, `components/`, `public/`, `art/`, `docs/`     | `pnpm-lock.yaml`, `uv.lock`, `.venv`, `node_modules`                       |

Each project pins its Node and pnpm versions (`devEngines` in `package.json`)
and its Python version (`.python-version`). pnpm downloads the pinned Node for
the talk's scripts. uv installs the pinned Python.

A talk that has TypeScript (`watches/` has) also has its own `tsconfig.json` and
`eslint.config.js`. Copy them from that talk when a new talk needs them, with
the packages in its `package.json` (`typescript` at `^6.0`: typescript-eslint
does not yet accept TypeScript 7).

## Start a new talk

A new talk needs its own `pnpm-workspace.yaml` (the `slidev-practices` skill,
"pnpm", says why; `tools/talkcheck.py`, run by the talk's `validate.py`, fails
without it). Copy these files from the newest talk: `pnpm-workspace.yaml`,
`pyproject.toml`, `.python-version`, `.prettierignore`, `tsconfig.json`,
`eslint.config.js`, `cspell.json` without the other talk's `words`
([The spelling check](#the-spelling-check)), and `package.json` with its
`devEngines` and its `preinstall` and `check:spelling` scripts. Then run
`pnpm install` and `uv sync` in the new talk's directory. A talk links the theme
with `"slidev-theme-house": "link:../themes/house"`, and each palette with
`"slidev-addon-palette-<name>": "link:../themes/palettes/<name>"`. A talk that
has a handout also adds that tool
([The shared Slidev tools](#the-shared-slidev-tools)).

## Add a deck file

`.prettierrc` loads one Prettier plugin, `slidev-prettier`, which the user's
talks in other repos use too
([The shared Slidev tools](#the-shared-slidev-tools)). What it does to a deck,
and what it refuses, is in its
[`docs/format.md`](https://github.com/martincmartin/slidev-tools/blob/main/prettier/docs/format.md).
`.prettierrc` sends each deck to its Slidev parser (the `parser: "slidev"`
override). All other Markdown goes to Prettier's normal Markdown parser, which
breaks a slide's frontmatter with no error (the `slidev-practices` skill,
"Prettier").

The plugin reads each deck with the Slidev parser of the talk that holds it.
Each talk has `@slidev/parser` in its `devDependencies`, at its Slidev's
version. The root has the plugin for its own files, and each talk has it too,
because Prettier looks for a plugin from the directory where it runs. Keep the
two at the same commit.

The override globs are `slides.md`, `slides-*.md` and `**/pages/*.md`, in any
talk. If a new deck file does not match them, add its name to the `files` array
in `.prettierrc` in the same change, and to `files` in the talk's `cspell.json`,
or its spelling is not checked. If you format a deck without that entry,
Prettier corrupts it. `tools/talkcheck.py` fails if a Markdown file of a talk
that starts with frontmatter (other than the docs, the tasks and the READMEs)
does not get the Slidev parser.

The plugin refuses a file with `*` in its math: write `\ast`. In a file that is
not a deck, it also refuses a code fence that is indented too far: in a list
item, indent it 2 spaces more than the `-`.

The plugin wraps the prose of a slide's speaker notes, its article text
(`<!-- article … -->`) and its handout text (`<!-- handout … -->`) at the print
width. A line can run one word past it, where a wrap would turn a word into
Markdown syntax. If a reader would still see the text otherwise, the format
fails: rewrite the text.

Other comments are not wrapped: they are notes for whoever edits the deck, and
some hold lists or sketches that a wrap would join. The decision and its check
are in
[`tasks/2026-11-28-wrap-comments/`](../tasks/2026-11-28-wrap-comments/PLAN.md).

Prettier wraps all other Markdown at the print width too (`proseWrap: "always"`,
in `.prettierrc`): write a paragraph at any width. A deck file keeps
`"preserve"`. Not an oversight: on a slide, a wrap splits a component's markup
and the frontmatter's long values, where a line break can be syntax for Slidev
or Vue. A commit that only reflows text goes in `.git-blame-ignore-revs`, so
that `git blame` skips it ([Install the projects](#install-the-projects)).

## Set up a clone

The steps for a new clone or worktree, on macOS or Linux. Windows is untested. A
Claude Code cloud session does them with its own hook
([Cloud sessions](#cloud-sessions)).

### What to install first

- **git.**
- **pnpm 12 or later.** pnpm then downloads the Node and the pnpm that each
  project pins (`devEngines` in its `package.json`), so you need no Node of your
  own. An older pnpm cannot read the lockfiles. pnpm's standalone script needs
  no Node:

  ```bash
  curl -fsSL https://get.pnpm.io/install.sh | sh -
  ```

  With a Node, `npm install --global pnpm@latest` works too. Other ways, such as
  a package manager, are in [pnpm's guide](https://pnpm.io/installation).

- **uv.** uv downloads the Python that each project pins (`.python-version`). An
  old uv may not know that version: then run `uv self update`. uv's standalone
  script:

  ```bash
  curl -LsSf https://astral.sh/uv/install.sh | sh
  ```

  `pip install --user uv` and `pipx install uv` work too. Other ways are in
  [uv's guide](https://docs.astral.sh/uv/getting-started/installation/).

- **On Linux, the browsers' system libraries.** Playwright's browsers (for
  `slidev export`, and for the checks) need libraries that a Linux system may
  not have. After the steps below, on Debian or Ubuntu, run this at the root. It
  uses `sudo` and `apt`:

  ```bash
  uv run python -m playwright install-deps
  ```

  It also installs Xvfb, the X server that the checks start for headless Firefox
  where there is no display ([Cloud sessions](#cloud-sessions)). `install-deps`
  knows only `apt`. On another distribution, install the libraries that a
  browser's error message names, and Xvfb, with its own package manager.
  Playwright supports only some Linux versions
  ([its system requirements](https://playwright.dev/docs/intro#system-requirements)).

### Install the projects

At the root, and then in each talk that you work on:

```bash
pnpm install    # at the root: the theme's fonts, the house tools in TypeScript
cd watches
pnpm install    # the talk's packages
pnpm dev        # the deck, at http://localhost:3030
```

Run both installs again after each pull or rebase. A talk's `pnpm install` also
installs the root first (`pnpm install --frozen-lockfile` at the root, the
talk's `preinstall` script), but only when the talk's own packages change. When
the talk is up to date, pnpm runs no script, so a new package of the root's is
missing. Not an oversight: on 2026-10-27 a worktree that installed only in the
talk had no `cspell`, which was then the root's package, and its spelling check
could not run.

The theme's fonts are the root's packages, so a talk does not build without
them. So are the packages of the house tools in TypeScript
(`../tools/README.md`). The installs also download the browser engines: the
root's three, for the house's deck checks, and Chromium for `slidev export`,
from the talk's `playwright-chromium` package, with the other engines of a talk
whose own checks use them (`playwright-firefox`, `playwright-webkit`).

The Python needs no setup step. `uv run` makes the project's `.venv` first. The
Python tools that render install their required browser engines the first time
they run (`tools/browsers.py`).

Playwright keeps its browsers in one cache for your user:
`~/Library/Caches/ms-playwright` on macOS, `~/.cache/ms-playwright` on Linux.
All checkouts and worktrees share it, so a new one downloads no browser.

Once in each clone (its worktrees share the setting), tell `git blame` to skip
the commits that only reflow text (`.git-blame-ignore-revs`; GitHub reads the
file itself):

```bash
git config blame.ignoreRevsFile .git-blame-ignore-revs
```

To check the setup, run quick validation in the talk
(`uv run ../tools/validate.py --quick`), and then full validation, which also
starts the browsers ([Check your work](#check-your-work)).

A coding agent also needs the user-level instructions and skills from
[agent-house](https://github.com/martincmartin/agent-house): run its `install`
once on each machine. The `AGENTS.md` files here send the agent to its
`slidev-practices` skill before it edits a deck.

### Private files

A talk can show in the room what it must not publish. These files are in a
separate private repo, `stem-private`, and most work does not need them. If you
have access, clone it beside the checkout, in the folder that holds your
worktrees:

```bash
gh repo clone stem-private    # beside the checkout: ../stem-private from the root
```

One clone serves all sibling worktrees. Commit and push in that repo when a file
changes.

- **With no such repo, a deck builds with no error** and shows a public
  alternative. So on the machine that gives the talk, check that the slide shows
  the private content before the talk.
- **A local build or export can hold the private content.** Do not publish it or
  copy it into a task. The publish run has no private repo, so a published deck
  does not hold it. A talk's docs can name an output that holds some of it on
  purpose: the watches handout holds its photos, and its copy on the web, at a
  secret address, holds all of it (`watches/docs/handout.md`).
- **The public repo does not link to it.** Not an oversight: with a submodule,
  the public repo records the private URL, each worktree needs its own copy, and
  a clone must cope with a URL that it cannot read. See
  [`watches/tasks/2026-10-30-part-2-visual-language/PLAN.md`](../watches/tasks/2026-10-30-part-2-visual-language/PLAN.md),
  section 23.

What each talk keeps there is in that talk's docs (for `watches/`,
`docs/slide-patterns.md`).

### Cloud sessions

A Claude Code cloud session runs `.claude/hooks/session-start.sh` when it
starts. It installs what a laptop already has: pnpm 12 (it reads the lockfiles,
and then runs each project's pinned pnpm), a uv that knows the pinned Python,
each project in progress from its lockfiles, the three Playwright engines, and
the system libraries WebKit needs. A laptop needs none of this.

On Linux, headless Firefox has WebGL only with an X display: it then draws in
software, with Mesa. Without one, it draws no watch, and the privacy check fails
in Firefox. So where there is no display, each check that starts Firefox starts
an X server (Xvfb, which the hook's `playwright install-deps` installs) of its
own for it, and stops it with the browser (`withBrowser` in `tools/browser.ts`,
and in the watches talk's `art/browser.ts`). This is not an oversight: a
session-start hook that started one X server for the session lost it when the
container restarted, and its `DISPLAY` did not reach the shells after the
restart.

The hook updates uv with `uv self update`, or else from PyPI: the image's uv may
not come from Astral's installer, and the network policy may block `astral.sh`.
If a step fails, the hook stops and says so in Claude's context, so that Claude
tells the user. Claude Code adds a session-start hook's stdout to Claude's
context only when the hook exits 0, and shows its stderr only to the user, as a
hook error notice.

The environment's network policy must allow `cdn.playwright.dev` and
`playwright.download.prss.microsoft.com`, where Playwright downloads its
browsers. To lock a new Node version, pnpm also needs
`unofficial-builds.nodejs.org`, for the checksums of the builds that
`nodejs.org` does not publish.

The user-level instructions and skills come from the environment's own setup
script, which installs
[agent-house](https://github.com/martincmartin/agent-house#claude-code-cloud-sessions).
An environment without it gives no error. So the hook checks for
`~/.claude/CLAUDE.md` first: without it, it tells Claude to warn the user before
anything else.

A cloud session has the [private files](#private-files) only if you attach
`stem-private` to it as a second repo. Do this only for work on those files. A
session with several repos does not load repo hooks, so the environment's setup
script must then do the hook's work. The folder layout of such a session is not
tested. To check it, run `pwd; ls` in the session. If `stem-private` is not
beside the checkout, make a symlink to it in the setup script.

## Why each talk is its own project

The usual life of a talk is: write it, give it, tag it, and never touch it
again. An upgrade for the next talk must not make you edit a talk that you gave.

A shared workspace cannot do that:

- A uv workspace has one resolution for all its members. If one talk needs
  Pillow 12, all talks get Pillow 12.
- The pnpm workspace had one hoisted `node_modules` (`shamefullyHoist`, which
  Slidev needs). Before the split, the root held 442 packages, and `watches/`
  held 5 of its own. Two talks on different Slidev versions would get whichever
  version of each shared package the root happened to hold.

So each talk has its own lockfiles, and the git tag of a given talk
(`given/<talk>/<date>`) holds everything needed to rebuild it. `main` has to
support only the talks in progress: a talk that you gave can still change, but a
retired talk (`retired/<talk>/<date>`) does not.

The house items (the theme, `tools/`, `docs/`, `.prettierrc`) have one live
copy, which all talks use. You make every change to them yourself, so you can
find the talks in progress that use an item before you change it. The tag
records the version that each given talk used.

## Change a house item

Before you change a house item, find the talks in progress that use it.

Sometimes a talk in progress must not get a breaking change, for example because
it is a week from its date. Then copy the item to a new directory with a version
number, for example `themes/house-2/`. Make the change in the copy, and point
only the other talk at it. When no talk in progress uses the old copy, delete
it. The tags keep it.

## The shared Slidev tools

A tool that the user's talks in other repos use too is not a house item. It is
in the public repo
[slidev-tools](https://github.com/martincmartin/slidev-tools), and a talk gets
it from GitHub, as a normal dependency at a fixed commit. So `pnpm install` is
all that a clone needs, and a talk changes only when you move it. There are
three:

- `slidev-addon-handout`, the handout, in the watches talk
  ([`watches/docs/handout.md`](../watches/docs/handout.md));
- `slidev-prettier`, the Prettier plugin, at the root and in each talk
  ([Add a deck file](#add-a-deck-file));
- `slidev-cspell`, the spelling rules, in each talk
  ([The spelling check](#the-spelling-check)).

To work with them:

- **To move to a newer version**, run in the talk's directory, with the commit's
  full hash:

  ```bash
  pnpm add "github:martincmartin/slidev-tools#<commit>&path:/handout"
  pnpm add -D "github:martincmartin/slidev-tools#<commit>&path:/prettier"
  pnpm add -D "github:martincmartin/slidev-tools#<commit>&path:/cspell"
  ```

  For the second, run it at the root too.

- **To change the tool**, change it in its own repo (`~/Develop/slidev/tools/`
  on the user's laptop), and push it. Then move each talk that needs the change.
- **To try a change on a talk before you push it**, link the talk to the working
  copy, and unlink it after:

  ```bash
  pnpm link ~/Develop/slidev/tools/work1/handout
  pnpm unlink slidev-addon-handout
  ```

  The link changes `pnpm-workspace.yaml` and `pnpm-lock.yaml`, with a path that
  is only on your computer, so do not commit it. `tools/talkcheck.py` fails
  while it is there, in the talk or at the root.

## Give a talk

Do these steps for each talk that you give, in this order.

1. **Check and tag the talk** before the day ("Tag, rebuild or retire a talk").
   To publish the version that you give, push the tag ("Publish a talk").
2. **Make the PDF fallback,** if the talk has live art ([`webgl.md`](webgl.md),
   "Stills"). Do not publish it: it can hold private content ("Private files").
3. **Present a local build** on the laptop that gives the talk. Build it from
   the tagged commit, with no uncommitted changes, so that the tag rebuilds what
   the room saw. At the root:

   ```bash
   uv run tools/pages_preview.py <talk>
   ```

   Open the URL that it prints, and put that window on the projector. On the
   laptop's screen, open the same URL with `presenter/1` after it, for example
   `http://127.0.0.1:8400/slidev-stem/watches/presenter/1`. The presenter view
   shows the slide, the next slide and the speaker notes. The two windows stay
   at the same click.

4. **Check the private content** on that laptop ("Private files"). Then do the
   talk's own checks: its `AGENTS.md` index names the doc that lists them, under
   "give the talk".

Why a local build:

- **It is the deck that validation checks.** The build, the print check and the
  private-browsing check all run on a built deck. No check runs on `pnpm dev`,
  and `pnpm dev` reloads the deck when a file changes on disk.
- **It needs no network.** The published site needs the venue's network, and it
  has no private content.

Rehearse with the local build too: `slidev dev` can show a page right that a
build shows wrong ("Publish a talk").

Tested on 2026-11-14 in Chromium, on a local build of `watches` from
`pages_preview.py`: the presenter view showed the slide, the next slide and the
notes; a slides window followed the presenter's click; and the private song
lines showed.

## Tag, rebuild or retire a talk

- **Tag a talk that you give.** Make an annotated tag,
  `given/<talk>/<YYYY-MM-DD>`, with the date of the talk. For example,
  `git tag -a given/watches/2026-10-15`. Put the event and the venue in the tag
  message. If you give a talk again, make one more tag with the new date. Always
  include the date: git cannot have a `given/watches` tag and a
  `given/watches/…` tag at the same time. Before you tag, check that the talk
  builds from its lockfiles, in the talk's directory:
  `pnpm install --frozen-lockfile && uv sync --locked && pnpm build`, and run
  `uv run ../tools/validate.py --print`. Before you tag, also do the milestone
  review of the `learn-from-corrections` skill.
- **Tag a version that you post.** When you post a talk's page or article to a
  site, such as Hacker News, make an annotated tag,
  `posted/<talk>/<YYYY-MM-DD>`, with the date of the post, on the commit that
  the site then showed. Put the site and the publish run in the tag message. The
  publish run that built the commit is the check: it built the talk from its
  lockfiles. A push of this tag does not publish the talk.
- **Rebuild the version that you gave.** Make a worktree at its tag:
  `git worktree add ../watches-given given/watches/2026-10-15`. Then, in the
  worktree's talk directory, run `pnpm install --frozen-lockfile` and
  `uv sync --locked`.
- **Retire a talk.** Make an annotated tag, `retired/<talk>/<YYYY-MM-DD>`, on
  the last commit that changes the talk, with the date that you retire it.
  Before you retire it, check that it builds and validates, as before a talk is
  given.

## Publish a talk

The talks are on GitHub Pages, at
`https://martincmartin.github.io/slidev-stem/`. Each talk has its own directory
there: `<talk>/` for the slides, and what the talk's `prerender` script adds
(for the watches talk, `article/` pages that forward to its blog posts, and the
`embed/` build that the posts load). The site's own pages are in `site/`: the
root page `index.html`, and `404.html`.

**A push to `main` publishes each talk whose pages it can change.**
`tools/publish_plan.py` chooses the talks; the workflow
`.github/workflows/publish.yml` builds them from `main` and publishes them. Look
at its run in the repository's Actions tab. A talk is published when:

- **The talk is in progress, and a file that its pages read changed since its
  last build.** That is a file of the talk, or a house file outside the talks,
  such as `themes/` or `site/`. Docs, tasks, tests, Python, a talk's `art/` and
  Markdown other than the deck files do not count. The lists are `TALK_UNREAD`
  and `HOUSE_UNREAD` in the script: anything that they do not name counts, so a
  new kind of file publishes until it is listed.
- **The talk is retired, and the push changes a file of the talk that its pages
  read.** A house change does not publish a retired talk: `main` need not build
  it, so its page keeps its last build and can go stale. A change to the talk
  itself means that someone changed a frozen talk, so the run tries a build. If
  the build fails, the page keeps its last build, and the next push does not try
  again unless it changes the talk too.

**Look before you push.** At the root, run
`uv run tools/pages_preview.py <talk>`, and open the URL that it prints. It
builds the talk as the workflow does. Click through the slides, and open a link
to one slide: `slidev dev` can show a page right that a build shows wrong.

**Publish the version that you give.** Tag the talk, as in "Tag, rebuild or
retire a talk": the checks first, then `git tag -a given/<talk>/<YYYY-MM-DD>`.
Push `main`, then the tag: `git push origin main given/<talk>/<YYYY-MM-DD>`. The
workflow builds the talk at the tag and publishes it. The next push to `main`
that changes the talk's pages replaces it: the tag still rebuilds the version
that you gave.

**Publish by hand.** In the Actions tab, choose "Publish talks", then "Run
workflow". Give the talk's directory and a ref (`main`, a tag or a commit). With
the GitHub CLI: `gh workflow run publish.yml -f talk=<talk> -f ref=main`. A run
by hand, or by tag, refuses a retired talk, except from its `retired/` tag.

**The first time a talk is published,** add it to `site/index.html` on `main`. A
run copies that page from the default branch, not from the ref that it builds.

How a run works, and why:

- **It builds each talk from the files of its ref.** The house theme, the tools
  and the lockfiles come from the ref. For each talk it runs
  `pnpm build --base /<repo>/<talk>/`, then the talk's `prerender` script if it
  has one, with the site's origin (`--origin`), and publishes the talk's
  `dist/`. Before a prerender it installs Chromium, unless the talk's
  `package.json` says that its prerender needs no browser
  (`"prerenderBrowser": false`): a tag from before that key can need one. Each
  talk builds in a shell of its own: a talk that fails does not stop the others,
  and the run fails after it publishes the rest.
- **It changes only the directories of the talks that it builds.** The site is
  the `gh-pages` branch. A talk that a run does not build keeps the build that
  it was last published with.
- **Each talk's directory records its build,** in `<talk>/build.json`: the ref
  and the commit. A push compares a talk in progress with that commit, not with
  the commit before the push. So when GitHub cancels a pending run, because a
  newer push replaces it, the newer run still sees its changes. A talk with no
  `build.json` is published.
- **The plan runs with the runner's `python3`,** not with uv: the script uses
  only the standard library, and Ruff checks it as Python 3.12
  (`per-file-target-version` in `pyproject.toml`).
- **`gh-pages` holds one commit.** Each run force-pushes the whole site as a new
  commit, so the branch does not grow with each publish. Each published version
  can be built again from its ref.
- **The speaker notes are published,** in the presenter view of the slides. The
  article is the version for readers.
- **The code is minified, with source maps beside it** (`build.sourcemap` in
  `themes/house/vite.config.mts`). A reader downloads only the minified code,
  and a map only when the browser's developer tools are open; they then show
  each file of the talk as written, with its comments. The maps hold the source,
  which is public in this repository anyway. Each map names a file by its path
  in the repository, so that under the site's base the developer tools show the
  files as GitHub does (`sourcemapPathTransform`). Slidev's own plugins drop the
  maps of the slides' chunks (`md-*.js`), so those stay minified. Rolldown warns
  `SOURCEMAP_BROKEN` for each file that they rewrite, as in any Slidev project
  with source maps on; the theme's `onLog` drops these warnings from Slidev's
  plugins only.
- **A build lists the third-party packages that it serves, with their
  licences,** in `licenses.txt` beside `index.html`: the minifier removes their
  licence comments, and MIT, the SIL Open Font License and the like ask for the
  notice in each copy. Vite lists the packages that the JavaScript bundles
  (`build.license`, as JSON); `themes/house/vite-licenses.mts` adds the files
  that the build copies from `node_modules`, such as the fonts, drops the talk's
  own entry, and writes the list in Vite's Markdown format. An article links to
  the list at its end.
- **Links to one slide work,** for example `<talk>/5`. GitHub Pages serves the
  site's `404.html` for a path that has no file, and that page loads the talk's
  `index.html` in its place. GitHub Pages uses only the `404.html` at the site's
  root, not the one that `slidev build` writes in `dist/`. A run copies
  `site/404.html` from the default branch, as it does the root page.

The repository's Pages setting is "Deploy from a branch", with the `gh-pages`
branch and the `/ (root)` folder.

## Browser support

Talks support Chrome, Firefox, and Safari in regular and private or incognito
windows. They must work offline with default privacy protections enabled.

Full validation walks the built deck in Playwright Chromium, Firefox, and
WebKit. The three independent walks run together after other checks finish. In
these walks and in the print and privacy checks, Chromium draws WebGL on the GPU
(`gpu` in `tools/chromium-args.json`, which `tools/browser.ts` and
`tools/browsers.py` read, and its copy in the watches talk's `art/browser.ts`),
as Chrome does in a talk. The checks compare states and positions, not pixels,
so the renderer does not change their results. This is not an oversight:
headless Chromium otherwise draws WebGL in software (SwiftShader), on the CPU,
which made the print check about 3 times slower (the dated note in the
[validation-speed task](../tasks/2026-10-06-validation-speed/README.md)).
Without a GPU (Linux without `/dev/dri`, such as a cloud container), Chromium
draws in software either way, and gets `noGpu`, ANGLE's SwiftShader backend: the
checks are the same, but slower. There it drew the watch about 4.8 times as fast
as Chromium's default software path (8.2 against 1.7 frames a second), and the
print check took 94 s instead of 117 s (median of five runs each, all passing;
the [cloud-validation task](../tasks/2026-10-10-cloud-validation/README.md)).
With Chromium 141 the same flag made the print check fail at the Hairspring
slide's curl click three times out of three: the live capture of that click
depends on frame timing. If the print check fails only without a GPU, suspect
this first. The PNG stills (`art:stills`) stay in software, because the
legibility and motion checks measure their pixels. Each walk uses a fresh
non-persistent browser context, with no saved cookies, storage, or permissions.
These are
[incognito-like contexts](https://playwright.dev/python/docs/browser-contexts).
The walk also blocks 2D canvas pixel reads. The watches talk also checks that
its live watch mounts in each engine under that restriction. A talk must not
need those reads to resolve theme colours or start its live art.

Headless Chromium and WebKit refuse a screen wake lock. At a secure origin
(https or localhost), Slidev asks for one as it starts and does not catch a
refusal, so the page throws. So a check that drives a deck supplies a stand-in
`navigator.wakeLock` that grants it (`tools/browser.ts`, and the watches talk's
`art/browser.ts`). The house's deck checks serve a built deck at an https
origin, as GitHub Pages does, so they need it too. Every other page error still
fails the check. So does an error that the page logs (`console.error`): a
production Vue build logs an error in a render or a watcher, and goes on, so the
page throws nothing. The few third-party errors that every deck logs, and that
do no harm, are listed with their reasons (`KNOWN_LOGGED_ERRORS` in
`tools/browser.ts`). The stand-in is a standard web API, not a Slidev setting,
so it works with any Slidev version.

Playwright WebKit is an engine check. It is not the installed Safari browser,
and its contexts do not reproduce all Safari private-window protections. For a
Safari-specific failure or a change to privacy-sensitive APIs, also test Safari
directly in regular and private windows when it is available. State which tests
were run and identify any test that could not be run. Do not disable privacy
protection to make a test pass.

**Slidev's icons.** The buttons of the navigation bar and of the drawing toolbar
take their icons from UnoCSS, which writes each one into the deck's CSS from an
installed package, so they need no network. UnoCSS writes none, with no error,
when the environment variable `VSCODE_ESM_ENTRYPOINT` says that it runs in VS
Code's extension host. Claude Code's VS Code extension passes that variable to
its commands, so the house theme removes it for each dev server, build and
export (`iconsUnderVsCode` in `themes/house/vite.config.mts`). The smoke check
fails if an icon shows nothing.

**Android.** Playwright's engines are the newest, and the phone sizes that a
talk's check gives them are emulation. The Android emulator runs a real Chrome
for Android, of the version that its system image has, often older: it finds
what an older Chromium does differently. Install Android Studio with a device
(Device Manager), then start it with software graphics:

```bash
~/Library/Android/sdk/emulator/emulator -avd <device> -gpu swiftshader_indirect
```

With the host's GPU (`-gpu host`, the default on a Mac), the emulator's Chrome
shows no WebGL canvas, even a plain clear: a fault of the emulator, not of the
talk. On the first start, allow USB debugging in the emulator, and skip Chrome's
welcome screens. `adb reverse tcp:8400 tcp:8400` lets the emulator's Chrome open
the Pages preview (`tools/pages_preview.py`) at `http://localhost:8400`, a
secure context. `adb forward tcp:9333 localabstract:chrome_devtools_remote` lets
Playwright drive that Chrome
(`chromium.connectOverCDP("http://localhost:9333")`).

The renderer and print diagnostics accept `--browser webkit` where documented.
The supported names are `ENGINES` in `tools/browser.ts` (for the watches talk's
art checks, in `art/browser.ts`); commands are in
[the tools index](../tools/README.md).

## Check your work

The validation policy is in
[`../AGENTS.md`](../AGENTS.md#validate-before-you-commit). Full mode remains the
default. Each tool and command is in [`../tools/README.md`](../tools/README.md).

For routine edits, use `uv run ../tools/validate.py --quick` in the talk. This
runs source checks, generated-file checks, the build, and the talk's handout
check (`handout:check`, below), if it has one. It omits the other browser
checks, rendered legibility, motion, print, and navigation. During work, run
full mode only after changes that could affect its results. Before each commit,
require a successful full run for each changed project. If the project has not
changed since its last successful full run, reuse that result. This includes
changes to shared tools, themes, dependencies, and configuration used by the
project. Quick mode does not satisfy the full-validation requirement, with one
exception. If all changes since the last successful full run are to docs only
(`docs/`, `tasks/`, a README or an `AGENTS.md`), a successful quick run is
enough. No build and no check reads these files, except `doccheck` and Prettier,
and quick mode runs both.

The same holds for a change to the prose of a slide's article text, handout text
or speaker notes: words inside the comment, which no slide shows. Quick mode
builds the deck, runs the tests that read the article text, checks the spelling,
and checks the handout's parts against the slides' clicks. A changed line that
is not prose needs a full run: a marker (`[click]`, `[figure …]`, `[nofigure]`,
`[endcaptions]`), the first line of a `> [!aside]`, `> [!quote]` or
`> [!credit]` block, or HTML. A mistake there shows only in a browser: the
article's figures and controls. Check the diff, not your memory of it.

Full validation runs every check and exits non-zero if any check fails:

- **The root run** checks `tools/` with ruff (format and lint), mypy (strict)
  and pyright, the TypeScript in `tools/` with `tsc`, ESLint and its tests, and
  the house theme's TypeScript with `tsc`. It checks the shared files with
  Prettier, runs the tests in `tools/` (pytest), checks the docs with
  `doccheck`, and checks the palette's gates. It checks that no Vue component in
  `themes/` has a comment beside its one root element (`vuecheck`): a build then
  drops the class and `v-click` that a slide gives it, and `slidev dev` does not
  show this. `vuecheck` also checks each lint disable in a template, as a talk's
  `lint` does in a script (below).
- **A talk's run** checks the talk's Python with the same four tools, in the
  talk's own venv. It runs the talk's `typecheck`, `lint` and `test` scripts, if
  it has them. Its `lint` fails on a warning, and on a lint disable that is not
  as narrow as it can be: a block disable with no enable for its rules (even at
  the end of the file), a disable that names no rule or gives no reason, or one
  that suppresses nothing (`eslint.config.js`; `vuecheck` for a Vue template's
  comments; ruff's `PGH` and `RUF100` for Python). It checks the talk with
  Prettier, its docs with `doccheck`, and every SVG in its `public/` with
  `artcheck`, `barroom` and `motion`. It checks that the talk sets the palette
  only for a slide class (in any of its source files), and that each such
  palette passes the gates. After the build, it runs the talk's `article:posts`
  script on the built deck, if the talk has one: it writes pages that the art
  checks read. It runs the talk's `art:privacy` startup check, and its
  `art:phone` check of the pages at a phone's size, if the talk has them. It
  runs the print check (`art:print`, below). It runs the talk's check of its
  handout text (`handout:check`), if it has one. It checks that files generated
  by the talk's scripts match what the scripts write (`art:generated`). It
  checks the two silent traps in `../AGENTS.md`, a missing `pnpm-workspace.yaml`
  and a deck file that `.prettierrc` misses, and that no package is linked to a
  working copy (`talkcheck`), and the talk's Vue components with `vuecheck`, as
  the root run does. It runs the talk's spelling check (`check:spelling`,
  below), and fails if the talk has none. It builds the deck, and then walks
  every slide and click in Chromium, Firefox, and WebKit with `smokecheck.ts`,
  with every outside request blocked.

### The spelling check

`pnpm check:spelling`, in a talk's directory, checks the text that the audience
and the readers see: no word that US English does not know, and no British
spelling. It is cspell alone, as in the user's other talks.

- **The talk's `cspell.json`** names its deck files (`files`) and holds its own
  correct words that cspell does not know, such as names (`words`).
- **`slidev-cspell`**, a package that each talk's file imports, holds the rules
  that the user's talks in other repos share: US English, the British spellings
  and the likely typos that cspell accepts, and named patterns for the parts of
  a deck that do not show ([The shared Slidev tools](#the-shared-slidev-tools)).
  `ignoreRegExpList` in the talk's file names the patterns that the talk uses.
- **To allow a word that the shared rules refuse**, such as a "Centre" in a
  name, put it in `ignoreWords` in the talk's `cspell.json`.
- **When you add a frontmatter key whose value shows**, add it to the
  frontmatter pattern in the talk's `ignoreRegExpList`. Without it, its value is
  not checked, with no error. In the watches talk,
  `watches/watch/spelling.test.ts` tests that pattern.

It does not check the text that a component or the talk's code writes (a
slider's label, a button's word). Why there is no second checker, and the check
of the patterns on each version of the watches deck:
[`tasks/2026-12-26-spelling-with-cspell-only/`](../tasks/2026-12-26-spelling-with-cspell-only/PLAN.md).

### The print check

The print check (`art:print`) checks the pages of an export: each printed page's
watch must be the live slide's at the same click. It is the slowest check, and
an export is the only thing it guards: the live talk does not use it. So full
validation runs it only when it can find something new:

- **With `--print`.** Run `uv run ../tools/validate.py --print` before you
  export a talk, before you tag it, and before you give it.
- **When the working tree changes a print input**: staged, unstaged or
  untracked, against `HEAD` (`git status`). A talk lists its print inputs in its
  `pyproject.toml` (`print-inputs` in `[tool.validate]`): the files with code
  that only printed pages run, the check itself, and the Slidev version.

Otherwise the summary says `skip  print`, and the run passes. A talk that lists
no print inputs runs the check every time. So does a run where git cannot say
what changed. This is not an oversight: on a laptop with a GPU the check takes
about 18 s, but on a machine without one about 195 s, three quarters of a full
run ([cloud-validation task](../tasks/2026-10-10-cloud-validation/README.md)).
The cost is a later warning: a change to shared code or to `slides.md` that
breaks only the printed pages fails at `--print`, not at the commit.

**Full validation reuses successful print and smoke navigation checks when their
inputs are unchanged.** The key is computed by `deck_key` in
`tools/validate.py`. It includes the built deck, checker code, and dependency
pins. The record is `<talk>/.validate/passes.json`; git ignores it. Only
successful checks are recorded. A new key replaces the previous record.
`--no-reuse` runs print and smoke navigation again. It never invokes exhaustive
navigation.

Docs and some source comments leave the built deck unchanged. Comments in Vue
files or `slides.md` can change it because the build retains source and speaker
notes. The
[validation-reuse task](../tasks/2026-10-07-validation-reuse/README.md) records
the key and build comparisons.

Full validation uses a fast forward smoke walk in each supported engine, with
outside requests blocked. It checks startup, page errors and logged errors,
navigation stalls, and the declared final position. It does not compare settled
states or sample animation continuity.

Exhaustive navigation is a diagnostic tool for an actual or suspected problem.
No validation mode runs it. Do not run it routinely, including before commits or
after ordinary navigation changes. See [navigation.md](navigation.md).

Both modes use bounded parallel preparation. Each source check is a group of its
own, so the source checks run in parallel, the longest first. Smoke navigation
runs after preparation. Use `--jobs 1` for serial preparation. Lint runs without
ESLint's `--cache`. This is not an oversight: the typed rules read the types of
other files, and the cache does not see a change to them
([parallel-source-checks task](../tasks/2026-11-15-parallel-source-checks/PLAN.md)).
A talk's `.prettierignore` names the tool caches (`.mypy_cache/`,
`.ruff_cache/`). Prettier runs at the same time as mypy and ruff, and it fails
on a cache file that it lists and that is deleted before it reads it. `--fix`
first runs ruff's fixes and `pnpm format` (in place of `pnpm format:check`),
then checks the files that they wrote. They run at the same time, because ruff
writes only Python, and Prettier has no parser for it. No other check starts
until both end; then the other checks run in parallel, as without `--fix`. So
before a commit, `--fix` replaces a separate `pnpm format`. Every check prints
its elapsed time. `--json` gives machine-readable results. Timing measurements
and their limits are in the validation-speed and parallel-source-checks tasks.

## Upgrade a talk's packages

Upgrade only a talk in progress. In the talk's directory:

1. **Record the state before.** Build the deck, and list the resolved JS
   packages:

   ```bash
   pnpm build --out /tmp/deck-before
   pnpm list --depth Infinity --json > /tmp/before.json
   ```

2. **Upgrade.**

   ```bash
   uv lock --upgrade && uv sync        # Python packages
   pnpm update --latest                # the JS packages in package.json
   rm pnpm-lock.yaml node_modules/.pnpm/lock.yaml
   pnpm install                        # and every package below them
   ```

   Delete both lockfiles. pnpm keeps a copy of the lockfile in
   `node_modules/.pnpm/lock.yaml`. If only `pnpm-lock.yaml` is gone, pnpm
   rebuilds it from that copy, says "resolution step is skipped", and does not
   upgrade the packages below the ones in `package.json`.

   To keep a package at its version (for a peer requirement), exclude it:
   `pnpm update --latest '!typescript'`.

   Keep the house's Python `playwright` (the root's `uv.lock`) and the talk's JS
   `playwright-chromium` (and its `playwright-firefox` and `playwright-webkit`,
   in `package.json`) on the same Playwright driver. Then `slidev export` and
   the tools that render use the same browser builds, and the cache holds one
   copy. The Python release number can differ from the JS release number of its
   driver: for example, Python 1.65.2 contains the driver of JS 1.65.1. Compare
   the driver, not the release number:

   ```bash
   uv run --project .. python -c "import json, pathlib, playwright; print(json.loads((pathlib.Path(playwright.__file__).parent / 'driver/package/package.json').read_text())['version'])"
   node -p "require('playwright-core/package.json').version"
   ```

   Pin the JS packages to the version that the first command prints.

   To move Node or pnpm, change the versions in `devEngines` in `package.json`.
   To move Python, run `uv python pin <version>`. Use stable releases only.

3. **Check.** Run `uv run ../tools/validate.py`. Then see what changed:

   ```bash
   pnpm list --depth Infinity --json > /tmp/after.json
   uv run --project .. ../tools/flatten_pnpm_list.py /tmp/before.json > /tmp/before.txt
   uv run --project .. ../tools/flatten_pnpm_list.py /tmp/after.json > /tmp/after.txt
   diff /tmp/before.txt /tmp/after.txt
   pnpm build --out /tmp/deck-after
   uv run --project .. ../tools/compare_dist.py /tmp/deck-before /tmp/deck-after
   ```

   `compare_dist.py` ignores Vue's scoped-CSS ids and the content hashes in file
   names. Both change when the path of `node_modules` changes, so a build that
   differs only in them is the same deck. Without the hash, many files have one
   name (one `md` chunk for each slide): it compares them as a group. It skips
   the source maps, which name their sources by their paths in `node_modules`.

Some advisories from `pnpm audit` cannot be fixed by an upgrade. On 2026-09-28,
all 8 of them were in packages that Slidev's own dependencies pin or limit:
`lodash-es` (from `chevrotain`, through `mermaid`), `dompurify` (from
`monaco-editor`) and `image-size` (from `pptxgenjs`). A pnpm `overrides` entry
can force a newer version. Do this only if you then test the part of Slidev that
uses the package.
