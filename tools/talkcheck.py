#!/usr/bin/env python3
"""Is a talk set up so that pnpm and Prettier cannot fail without an error?

    uv run tools/talkcheck.py watches

Three mistakes give no error (`docs/talks.md`, "Start a new talk", "Add a deck
file" and "The shared Slidev tools"), so this tool looks for them:

  * a talk with no `pnpm-workspace.yaml`: pnpm then uses the root's workspace,
    installs nothing for the talk, and says nothing;
  * a deck file that Prettier would not read with the Slidev parser. A deck
    file is a Markdown file of the talk that starts with `---` (frontmatter),
    other than the docs, the tasks and the READMEs. Prettier's Markdown parser
    reads a slide's frontmatter as a thematic break and a paragraph, and
    rewrites it, so the slide breaks. `.prettierrc` must list the file;
  * a package that `pnpm link` replaced with a working copy, in the talk or at
    the root: the link's path is only on this computer, and pnpm installs a link
    to a missing folder with no error.

Prettier says which parser it uses (`prettier --file-info`, in the talk's own
project, with its own settings). Needs the talk's `pnpm install`. It exits
non-zero on a failure.
"""

import argparse
import json
import pathlib
import re
import subprocess
import sys
from collections.abc import Callable

import lib

SLIDEV_PARSER = "slidev"
# Not deck files, even if one starts with `---`.
SKIPPED_DIRECTORIES = frozenset({"node_modules", "dist", "docs", "tasks", ".venv"})
SKIPPED_FILES = frozenset({"README.md", "AGENTS.md"})
# A line of `overrides` in pnpm-workspace.yaml, as `pnpm link` writes it. The
# theme's and the palettes' links are in package.json, inside the repository.
LINKED = re.compile(r"""^\s+["']?(?P<name>[^\s"']+)["']?:\s*["']?link:""", re.MULTILINE)


def deck_files(talk: pathlib.Path) -> list[pathlib.Path]:
    """The Markdown files of `talk` that start with frontmatter, apart from the
    docs, the tasks and the READMEs."""
    return sorted(
        file
        for file in lib.walk_files(talk, SKIPPED_DIRECTORIES)
        # An editor's lock file, such as Emacs's `.#slides.md`, can be a symlink
        # to nothing.
        if file.name.endswith(".md")
        and file.is_file()
        and file.name not in SKIPPED_FILES
        and file.read_text().startswith("---\n")
    )


def prettier_parser(talk: pathlib.Path, file: pathlib.Path) -> str:
    """The parser that the talk's Prettier uses for `file`."""
    result = subprocess.run(
        ["pnpm", "exec", "prettier", "--file-info", str(file)],
        cwd=talk,
        capture_output=True,
        text=True,
        check=True,
    )
    return str(json.loads(result.stdout)["inferredParser"])


def linked_packages(workspace: pathlib.Path) -> list[str]:
    """What is wrong with the links of `workspace`, a pnpm-workspace.yaml: one
    problem for each package that is linked to a working copy."""
    return [
        f"{workspace} links {match['name']} to a working copy, whose path is "
        f"only on this computer: run `pnpm unlink {match['name']}`"
        for match in LINKED.finditer(workspace.read_text())
    ]


def problems(
    talk: pathlib.Path,
    parser_of: Callable[[pathlib.Path], str],
) -> list[str]:
    """What is wrong with the talk's setup. `parser_of` says which Prettier
    parser reads a file."""
    found = []
    workspace = talk / "pnpm-workspace.yaml"
    if workspace.is_file():
        found += linked_packages(workspace)
    else:
        found.append(
            f"{workspace} is missing: pnpm would use the root's "
            "workspace and install nothing for the talk"
        )
    for file in deck_files(talk):
        parser = parser_of(file)
        if parser != SLIDEV_PARSER:
            found.append(
                f"{file} starts with frontmatter but Prettier reads it with the "
                f"{parser!r} parser, which breaks its slides: add it to the "
                f"`files` of the {SLIDEV_PARSER!r} override in .prettierrc"
            )
    return found


def main() -> int:
    parser = argparse.ArgumentParser(description=(__doc__ or "").split("\n")[0])
    parser.add_argument("talk", type=pathlib.Path, help="the talk's directory")
    arguments = parser.parse_args()
    talk: pathlib.Path = arguments.talk
    if not talk.is_dir():
        sys.exit(f"{talk} is not a directory")
    found = [
        *problems(talk, lambda file: prettier_parser(talk, file)),
        *linked_packages(lib.ROOT / "pnpm-workspace.yaml"),
    ]
    for problem in found:
        print(f"FAIL  {problem}")
    if not found:
        print(
            f"ok    {talk}: has pnpm-workspace.yaml, with no linked package; "
            f"{len(deck_files(talk))} deck file(s) use the {SLIDEV_PARSER} parser"
        )
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
