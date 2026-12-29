// Freeze the embed build on the WordPress.com site: build the deck at a
// commit, with its base on the site, and copy it over SSH to
// /srv/htdocs/decks/watches/<name>/, served at
// https://martincmartin.com/decks/watches/<name>/. <name> is the commit's
// date and hash. A published post's figures then depend on neither GitHub
// nor later changes to the deck. A frozen copy never changes: the script
// refuses a name that is on the site already.
//
//   node wordpress/freeze-deck.ts COMMIT
//
// It builds from `git archive COMMIT`, not from the working tree, so the
// copy is exactly the commit's, in a temporary directory that it removes at
// the end. SSH logs in with the user's key
// (martincmartin.wordpress.com@ssh.wp.com). The copy goes into `<name>.part`
// (`uploadPart`, server.ts), which the script then renames to its address, and
// it fetches index.html over HTTPS.
import { execFileSync } from "node:child_process";
import { mkdtempDisposable } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { buildEmbed } from "../addons/article/embed.ts";
import {
  checkServed,
  remote,
  run,
  SERVER_ROOT,
  SITE,
  uploadPart,
} from "./server.ts";

/** Where the frozen copies are, on the server and on the site. */
const DECKS_PATH = "/decks/watches/";

/** A frozen copy's name, from its commit's date (YYYY-MM-DD) and hash (10
 *  hex digits). */
function frozenName(date: string, hash: string): string {
  return `${date}-${hash}`;
}

/** A frozen copy's address on the site and its commit, from its name. */
export function frozenDeck(name: string): { url: string; commit: string } {
  const commit = /^\d{4}-\d{2}-\d{2}-([0-9a-f]{10})$/.exec(name)?.[1];
  if (commit === undefined)
    throw new Error(`${name}: not a frozen deck's name (date-hash)`);
  return { url: `${SITE}${DECKS_PATH}${name}/`, commit };
}

const USAGE = "usage: node wordpress/freeze-deck.ts COMMIT";

async function main(): Promise<void> {
  const { positionals } = parseArgs({ allowPositionals: true });
  const [commit] = positionals;
  if (positionals.length !== 1 || commit === undefined) {
    console.error(USAGE);
    process.exitCode = 2;
    return;
  }
  const repo = fileURLToPath(new URL("../..", import.meta.url));
  const hash = run("git", [
    "-C",
    repo,
    "rev-parse",
    "--short=10",
    `${commit}^{commit}`,
  ]).trim();
  const date = run("git", [
    "-C",
    repo,
    "show",
    "-s",
    "--format=%cs",
    hash,
  ]).trim();
  const name = frozenName(date, hash);
  const serverDir = `${SERVER_ROOT}${DECKS_PATH}${name}`;
  const base = frozenDeck(name).url;

  if (
    remote(`test -e '${serverDir}' && echo exists || true`).trim() === "exists"
  ) {
    throw new Error(
      `${base} is on the site already: a frozen copy never changes`,
    );
  }

  // removed at the end, also after an error
  await using workDir = await mkdtempDisposable(join(tmpdir(), "freeze-deck-"));
  const work = workDir.path;
  console.error(`building ${hash} in ${work}`);
  execFileSync(
    "bash",
    [
      "-o",
      "pipefail",
      "-c",
      `git -C "$1" archive "$2" | tar -x -C "$3"`,
      "_",
      repo,
      hash,
      work,
    ],
    {
      stdio: "inherit",
    },
  );
  const talk = join(work, "watches");
  run("pnpm", ["install", "--frozen-lockfile", "--prefer-offline"], {
    cwd: work,
  });
  run("pnpm", ["install", "--frozen-lockfile", "--prefer-offline"], {
    cwd: talk,
  });
  const out = join(work, "embed");
  buildEmbed(talk, base, out);

  const { part, files } = await uploadPart(out, serverDir);
  remote(`test ! -e '${serverDir}' && mv '${part}' '${serverDir}'`);

  await checkServed(base, out);
  console.error(
    `${String(files)} files, each the build's (SHA-256), and index.html served`,
  );
  console.log(base);
}

if (import.meta.main) {
  await main();
}
