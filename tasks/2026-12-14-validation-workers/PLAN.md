# Validation workers, and a time limit for each check

## The request

On 2026-12-14 the handout check joined quick validation, and a quick run of
`watches/` went from about 13.7 s to about 15.7 s
(`../../watches/tasks/2026-12-10-handout/PLAN.md`, "Runs"). The user, verbatim:

> Can we add more workers? How many workers leads to diminishing returns?

> I mean we have 12 cores, we should be able to use more than 4 workers.

> Can we schedule on specific cores or something? You'd hope, once fast running
> things are done, and there are < 6 things going in parallel, they'd all be
> scheduled on the fast cores. But we could schedule small/fast things on the
> efficiency cores (preference, not constraint), you'd think that would be
> better than not running them in parallel at all. E.g. run the new handout task
> on an efficiency core, or anything else that's smaller/faster.

Then "yes" to: the scheduling-class experiment, full mode at 4 and 5 workers,
and a time limit for each check.

## The machine

12 cores: 6 performance and 6 efficiency (`sysctl hw.ncpu`,
`hw.perflevel0.physicalcpu`). Several checks use more than one core each: the
build (Vite), lint, the type check, and the handout check's Chromium.

## Measurements

Wall-clock seconds of `uv run ../tools/validate.py` in `watches/`, every check
passing, the rounds interleaved so that drift reaches every variant alike.

**Quick mode, by worker count:**

| Workers | Runs | Mean |
| --- | --- | --- |
| 4 | 15.8, 15.6, 16.1 | 15.8 |
| 5 | 14.8, 14.8, 14.8, 14.7, 15.4, 14.8 | 14.9 |
| 6 | 14.9, 16.7, 15.0 | 15.5 |
| 8 | 15.5, hung, 17.0 | |

Lint, the longest check, sets the wall time. It takes longer as workers are
added (13.6 s with 4, 14.4 s with 5, 15.4–16.9 s with 8), as the other checks
take the fast cores. One run with 8 workers hung: `watch/article.test.ts`,
under `test`, ran for 29 minutes. Alone, it passes in 1–2 s, three times of
three; the hang did not come again.

**Quick mode, the short checks at utility class** (`taskpolicy -c utility`: the
scheduler gives the performance cores to normal-class work first). Lowered:
Prettier, generated, typecheck, palette, spelling, scenecheck, the four Python
checks, vue roots, talk setup, doccheck and artcheck. Lint, test, the build and
the handout check stayed at normal class (one round with the handout check
lowered too: it took 13–14 s and ended after lint).

| Workers | Lowered | Runs | Mean |
| --- | --- | --- | --- |
| 5 | no | 14.7, 15.4, 14.8 | 15.0 |
| 5 | yes | 16.2, 16.2, 16.1 | 16.2 |
| 6 | yes | 15.2, 15.4, 15.3 | 15.3 |
| 8 | yes | 14.9, 14.9, 14.8 | 14.9 |

Lint gets about 1 s faster, but the lowered checks then end after it.

**Full mode:**

| Workers | Runs | Mean |
| --- | --- | --- |
| 4 | 88.9, 87.1 | 88.0 |
| 5 | 90.6, 89.6 | 90.1 |

The checks of the built deck are one chain (the build, print at 42 s, private
browsing at 12 s, phone at 7 s), and smoke navigation (18 s) runs alone after
it: about 88 s with any number of workers. A fifth worker only competes for
the CPU.

Runs that the laptop's sleep interrupted are left out: they took minutes.

## Decisions

1. **5 workers in both modes** (`DEFAULT_WORKERS`), the user's choice ("Ok
   good, go with 5 for both"). In quick mode, 5 is about 1 s faster than 4,
   and steady; 6 and 8 are no faster, vary more, and 8 hung once. In full
   mode, 5 is about 2 s slower than 4 (90.1 s against 88.0 s); the proposal
   was 5 for quick and 4 for full.
2. **No lowered scheduling class.** No variant beat plain 5 workers, and it
   would add a list of checks to keep up to date.
3. **A time limit of 300 s for each check** (`CHECK_TIMEOUT_S`), about 15
   times the longest check: a hung check now fails with a message, where it
   held a run for ever. The limit kills every process under the check: a child
   that outlives the check's own process keeps its output open, and the run
   would wait for it.

A quick run is now about 14.9 s, where lint alone takes about 14 s: to go
faster, lint itself must be faster.
