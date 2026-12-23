"""How many watches must the row have, so that few of them are cut?

For each length of the row, this gives the fewest cut watches that keep every
share within 3 points (if two ways cut as few, the one where fewer makers have a
part of a watch, then the one with the smaller error), and the largest error if no watch is cut. Run it with
`python3 splits.py`.
"""

from itertools import product

# American, others and Swiss, in percent, at clicks 0, 1 and 2.
STEPS = ((40.0, 0.0, 60.0), (17.0, 0.0, 83.0), (22.5, 10.0, 67.5))
TOLERANCE = 3.0

# The two borders between the three makers, in tenths of a watch.
Borders = tuple[int, int]


def watches(borders: Borders, length: int) -> tuple[float, float, float]:
    first, second = borders
    return first / 10, (second - first) / 10, length - second / 10


def error(borders: Borders, length: int, shares: tuple[float, float, float]) -> float:
    parts = watches(borders, length)
    return max(
        abs(100 * part / length - share)
        for part, share in zip(parts, shares, strict=True)
    )


def cut_watches(borders: Borders) -> int:
    return len({border // 10 for border in borders if border % 10})


def borders_inside(borders: Borders) -> int:
    return sum(border % 10 != 0 for border in borders)


def main() -> None:
    for length in range(3, 13):
        cuts = 0
        rows: list[str] = []
        whole_errors: list[float] = []
        for shares in STEPS:
            marks = range(10 * length + 1)
            every = [pair for pair in product(marks, marks) if pair[0] <= pair[1]]
            near = [pair for pair in every if error(pair, length, shares) <= TOLERANCE]
            best = min(
                near,
                key=lambda pair: (
                    cut_watches(pair),
                    borders_inside(pair),
                    error(pair, length, shares),
                ),
            )
            cuts += cut_watches(best)
            rows.append("-".join(f"{part:g}" for part in watches(best, length)))
            whole = [pair for pair in every if cut_watches(pair) == 0]
            whole_errors.append(min(error(pair, length, shares) for pair in whole))
        print(
            f"{length:2} watches: {cuts} cut ({', '.join(rows)}); "
            f"with none cut, {max(whole_errors):.1f} points off"
        )


if __name__ == "__main__":
    main()
