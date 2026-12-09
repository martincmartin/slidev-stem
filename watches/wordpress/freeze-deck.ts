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
// (martincmartin.wordpress.com@ssh.wp.com). The server refuses rsync, so the
// copy goes as a tar stream into `<name>.part`, a new directory beside the
// address; the script compares every file's SHA-256 there with the build's,
// then renames it to its address, and fetches index.html over HTTPS. A
// `<name>.part` that a failed run left stops the next run: remove it by hand.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempDisposable, readFile, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const SSH_TARGET = "martincmartin.wordpress.com@ssh.wp.com";
const SSH_OPTIONS = [
  "-o",
  "BatchMode=yes",
  "-o",
  "StrictHostKeyChecking=accept-new",
];
export const SITE = "https://martincmartin.com";
/** Where the frozen copies are, on the server and on the site. */
const SERVER_ROOT = "/srv/htdocs";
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

function run(
  command: string,
  args: readonly string[],
  options: { cwd?: string; env?: NodeJS.ProcessEnv } = {},
): string {
  return execFileSync(command, args, {
    ...options,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "inherit"],
  });
}

/** A command on the server; `script` must quote what it uses. */
function remote(script: string): string {
  return run("ssh", [...SSH_OPTIONS, SSH_TARGET, script]);
}

/** Each file under `dir`, by its path from `dir`, with its SHA-256. */
async function checksums(dir: string): Promise<Map<string, string>> {
  const sums = new Map<string, string>();
  for (const entry of await readdir(dir, {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    sums.set(
      relative(dir, path),
      createHash("sha256")
        .update(await readFile(path))
        .digest("hex"),
    );
  }
  return sums;
}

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
  run("pnpm", ["exec", "slidev", "build", "--base", base, "--out", out], {
    cwd: talk,
    env: { ...process.env, ARTICLE_EMBED: "1" },
  });
  const local = await checksums(out);

  const part = `${serverDir}.part`;
  console.error(`copying ${String(local.size)} files to ${part}`);
  // `mkdir` without -p: a `.part` left by a failed run is an error, not
  // reused
  execFileSync(
    "bash",
    [
      "-o",
      "pipefail",
      "-c",
      `COPYFILE_DISABLE=1 tar -C "$1" -cf - . | ssh ${SSH_OPTIONS.join(" ")} "$2" "mkdir '$3' && tar -xf - -C '$3'"`,
      "_",
      out,
      SSH_TARGET,
      part,
    ],
    { stdio: "inherit" },
  );

  // checked before the rename: a bad copy never reaches the address
  const listed = remote(`cd '${part}' && find . -type f -exec sha256sum {} +`);
  const onServer = new Map(
    listed
      .trim()
      .split("\n")
      .map((line) => {
        const [sum = "", path = ""] = line.split(/\s+/, 2);
        return [path.replace(/^\.\//, ""), sum] as const;
      }),
  );
  const wrong = [...local]
    .filter(([path, sum]) => onServer.get(path) !== sum)
    .map(([path]) => path);
  const extra = [...onServer.keys()].filter((path) => !local.has(path));
  if (wrong.length > 0 || extra.length > 0) {
    throw new Error(
      `the copy in ${part} differs: ${[...wrong, ...extra].slice(0, 10).join(", ")}`,
    );
  }
  remote(`test ! -e '${serverDir}' && mv '${part}' '${serverDir}'`);

  const index = await fetch(`${base}index.html`);
  const served = Buffer.from(await index.arrayBuffer());
  if (!index.ok || !served.equals(await readFile(join(out, "index.html")))) {
    throw new Error(
      `${base}index.html: HTTP ${String(index.status)}, not the build's`,
    );
  }
  console.error(
    `${String(local.size)} files, each the build's (SHA-256), and index.html served`,
  );
  console.log(base);
}

if (import.meta.main) {
  await main();
}
