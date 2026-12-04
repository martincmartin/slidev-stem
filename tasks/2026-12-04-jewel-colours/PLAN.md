# The jewels' two colours

## The problem

The impulse jewel and the pallet stones of the `watches` talk's watch are solid
`subject` (navy), with no outline (`JEWEL_INK` in `watches/watch/generate.ts`).
So each jewel draws as one flat shape: its top and its walls in one colour. Two
results:

- **The jewel does not look 3D.** The interior corners of its plan, and its
  wall at the tilt, do not show.
- **At the impulse, the fork's prong seems to dig into the jewel.** The prong's
  wall stands in front of part of the jewel's shape, and nothing on the jewel
  shows its edge. The model keeps them 0.05 px apart in plan
  (`watches/watch/pushes.ts`, `TOUCH`): the look is the paint's, not the
  geometry's.

The Escapement slide's "Jewel strikes pallet" click has the same flat jewel, so
the problem is the main talk's too, not only the Energy appendix's.

## The options

Each was mocked with a temporary switch in the page (`tools/apply_mock.py`) on
the same views: the Energy slide at the unlock (the arrow on the jewel) and at
the impulse (the prong under the jewel), its stones, the Escapement slide at
click 6, and the cover (0° tilt, every part small). The grids are in
`evidence/`.

| Option | Line | Fill | Result |
| --- | --- | --- | --- |
| Now | none | `subject` | flat; the prong digs in |
| Light lines | `subject-wash`, 2.5 px | `subject` | a halo; on the cover the stones almost vanish |
| Muted lines | `muted`, 2.5 px | `subject` | 3D up close; on the cover the stones turn grey-brown |
| Thin | `muted`, 2 px | `subject` | as muted; at the 2 px floor; the line 2.1:1 on the navy |
| Pins | `muted` | `muted-wash` | 3D at every size; the jewels look like the banking pins (context) |
| Hands | `subject` | `muted` | the jewel's navy line merges with the prong's at the contact |
| Ruby | a dark red | a pale red | 3D at every size; the contact is clear; true to life |

`evidence/jewel-lines-muted.png` and `evidence/jewel-paints.png` hold the first
six. The ruby went through three rounds:

1. **Hot pink** (`#9B111E` on `#F0D0D6`, `evidence/jewel-ruby.png`). The user
   found the pink "hot", against the muted rest of the talk.
2. **Hue and darkness** (`evidence/jewel-ruby-shades.png`). The pink's hue was
   magenta (h 5); at h 25, and less chroma, it is a dusty rose. The darker the
   pair, the better it looked to the user.
3. **Toward purple** (`evidence/jewel-purple.png`), because the jewel drew the
   eye more than the orange arrows. Purpler is quieter, but nearer the navy:

   | Line | Hue | ΔE to `subject` | colour-blind ΔE to `subject` | colour-blind ΔE to `second` |
   | --- | --: | --: | --: | --: |
   | `#860E1B` | 30 | 73 | 47 | 30 |
   | `#7E1938` | 10 | 56 | 29 | 47 |
   | `#772243` | 0 | 47 | 23 | 55 |
   | `#6C2A51` | 345 | 37 | 15 | 64 |
   | `#63375E` | 330 | 27 | 12 | 66 |

   The user chose the crimson (h 10), then asked for it darker
   (`evidence/jewel-dark-crimson.png`), with and without a paper outline on
   the arrows.

**Chosen: the darkest crimson, by the user. Line `#5D1429`, fill `#D5BBBE`, no
outline on the arrows.** The jewel's fill is darker than the steel's face, so it
reads as another material, and the prong stops at the jewel's edge. On the
cover the jewels are small dark-wine marks, beside the navy.

What the user accepted, with the numbers:

- **The fill is not a face.** It is 1.68:1 on the background, past a face's
  1.5:1 at most. It is a material, as the water's wash is (below).
- **The line looks like ink to a red-green colour-blind viewer** (colour-blind
  ΔE 7). The user: the whole mechanism is outlined in a near-black navy, so a
  near-black outline fits it. The jewel keeps its fill, its wall and its shape.
- **The orange arrow on the fill is 2.50:1**, under the 3:1 floor. On today's
  navy it is 2.47:1. A paper outline on the arrows lifts it, but cuts into the
  prong's line at the impulse: not taken.
- **No rule keeps the jewels from a flash.** A jewel flashed orange draws the
  eye, as a flash should.

## The roles

Two new roles, a material pair, as `water` and `water-wash` are
(`docs/theme.md`, "The pairs": a material colour is a role where two materials
sit side by side and their colours tell them apart; here, a ruby on steel):

- `jewel`: the jewel's line.
- `jewel-wash`: the jewel itself, its fill. Not in `WASH_PAIRS`: it is stronger
  than a face, as the water's wash is.

Each is a value in each palette, not a recipe of the other, so that a palette
can tune each.

## The gates

The gates check what the choice depends on, not the user's taste:

| Check | Threshold | Why | Ledger |
| --- | --- | --- | --: |
| `jewel` on `jewel-wash` | ≥ 3:1 | a line on its own fill | 7.31 |
| `jewel-wash` on `subject-wash` | ≥ 1.15:1 | the jewel is another material than the steel it sits on | 1.29 |
| `jewel` vs `subject` | ≥ ΔE 30 | the jewel must not look like the subject | 48 |
| `jewel`, `jewel-wash` hue | h 330–30 | the jewel reads as a ruby: wine to crimson | 10, 11 |

Not gated, on purpose: `jewel` against `ink` for colour-blind viewers, and
`second` on `jewel-wash`. The user accepted both (above).

## The values

Ledger takes the chosen pair. Each other palette takes the same steps
(`tools/jewel_roles.py`, `evidence/jewel_roles.txt`):

- `jewel-wash`: the chosen fill's hue and chroma, at its contrast on the
  background (1.68:1), on the side away from the paper.
- `jewel`: the chosen line's hue and chroma, at its contrast on the fill
  (7.31:1), on the side away from the paper.

On dark paper the line is a pale rose and the fill a dark wine, as a dark
palette's subject is pale. **Electric Terracotta's subject is a red-brown
(h 42)**: at h 10 its jewel is ΔE 26 from it, under 30. So the hue steps
toward purple, 10° at a time, until the gate passes: at h 0 it is ΔE 31
(`evidence/jewel_roles.txt` has the steps to h 340, ΔE 43). The house's
values are what `tools/derive_palette.py` gives (`jewel_pair`), which takes
the same steps, for a new palette too.

## The change

The talks in progress that use the house: `watches` only. So no versioned copy
of the palettes (`docs/talks.md`, "Change a house item").

- `themes/palettes/*/palette.css`: the two roles, in each of the seven.
- `tools/lib.py`: `ROLES`, the gates, `HUE_GATES`, the roles' descriptions.
  `tools/derive_palette.py` and its test: the steps above.
- `watches/webgl/scene.ts`: the inks `jewel` and `jewelWash`, and
  `FLASH_INKS` (`jewel` to `second`, `jewelWash` to `secondWash`).
  `watches/watch/palette.ts`: their variables.
- `watches/watch/generate.ts`: the jewels' paint, a line in `jewel` (2.5 px, as
  the stones' line is now) on a fill in `jewel-wash`, for the impulse jewel and
  both stones. `JEWEL_INK` goes.
- The docs: `docs/theme.md` (the roles, the pairs, the gates, Ledger's
  values), `docs/webgl.md` (the inks), `watches/docs/watch.md` (the jewels'
  paint).
- The checks: full validation at the root and in `watches`. The watch reads
  the new variables from the page, so a browser check of the Energy,
  Escapement and cover slides in Chrome, Firefox and Safari.
