// Freeze the embed build on the WordPress.com site: build the deck at a
// commit, with its base on the site, and copy it over SSH to
// /srv/htdocs/decks/watches/<name>/, served at
// https://martincmartin.com/decks/watches/<name>/. <name> is the commit's
// date and hash. A published post's figures then depend on neither GitHub
// nor later changes to the deck. A frozen copy never changes: the script
// refuses a name that is on the site already.
//
//   node tasks/2026-12-08-wordpress-part-1/tools/freeze-deck.ts COMMIT
//
// It builds from `git archive COMMIT`, not from the working tree, so the
// copy is exactly the commit's. SSH logs in with the user's key
// (martincmartin.wordpress.com@ssh.wp.com). The server refuses rsync, so the
// copy goes as a tar stream; then the script compares every file's SHA-256
// on the server with the build's, and fetches index.html over HTTPS.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const SSH_TARGET = "martincmartin.wordpress.com@ssh.wp.com";
const SSH_OPTIONS = ["-o", "BatchMode=yes", "-o", "StrictHostKeyChecking=accept-new"];
const SITE = "https://martincmartin.com";
/** Where the frozen copies are, on the server and on the site. */
const SERVER_ROOT = "/srv/htdocs";
const DECKS_PATH = "/decks/watches/";

const USAGE = "usage: node freeze-deck.ts COMMIT";

function run(command: string, args: readonly string[], options: { cwd?: string; env?: NodeJS.ProcessEnv } = {}): string {
  return execFileSync(command, args, { ...options, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
}

/** A command on the server; `script` must quote what it uses. */
function remote(script: string): string {
  return run("ssh", [...SSH_OPTIONS, SSH_TARGET, script]);
}

/** Each file under `dir`, by its path from `dir`, with its SHA-256. */
async function checksums(dir: string): Promise<Map<string, string>> {
  const sums = new Map<string, string>();
  for (const entry of await readdir(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    sums.set(relative(dir, path), createHash("sha256").update(await readFile(path)).digest("hex"));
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
  const repo = fileURLToPath(new URL("../../../..", import.meta.url));
  const hash = run("git", ["-C", repo, "rev-parse", "--short=10", `${commit}^{commit}`]).trim();
  const date = run("git", ["-C", repo, "show", "-s", "--format=%cs", hash]).trim();
  const name = `${date}-${hash}`;
  const serverDir = `${SERVER_ROOT}${DECKS_PATH}${name}`;
  const base = `${SITE}${DECKS_PATH}${name}/`;

  if (remote(`test -e '${serverDir}' && echo exists || true`).trim() === "exists") {
    throw new Error(`${base} is on the site already: a frozen copy never changes`);
  }

  const work = await mkdtemp(join(tmpdir(), "freeze-deck-"));
  console.error(`building ${hash} in ${work}`);
  execFileSync("bash", ["-o", "pipefail", "-c", `git -C "$1" archive "$2" | tar -x -C "$3"`, "_", repo, hash, work], {
    stdio: "inherit",
  });
  const talk = join(work, "watches");
  run("pnpm", ["install", "--frozen-lockfile", "--prefer-offline"], { cwd: work });
  run("pnpm", ["install", "--frozen-lockfile", "--prefer-offline"], { cwd: talk });
  const out = join(work, "embed");
  run("pnpm", ["exec", "slidev", "build", "--base", base, "--out", out], {
    cwd: talk,
    env: { ...process.env, ARTICLE_EMBED: "1" },
  });
  const local = await checksums(out);

  console.error(`copying ${String(local.size)} files to ${serverDir}`);
  // into a new directory beside it, then renamed: no half copy at the address
  execFileSync(
    "bash",
    [
      "-o",
      "pipefail",
      "-c",
      `COPYFILE_DISABLE=1 tar -C "$1" -cf - . | ssh ${SSH_OPTIONS.join(" ")} "$2" "mkdir -p '$3.part' && tar -xf - -C '$3.part' && mv '$3.part' '$3'"`,
      "_",
      out,
      SSH_TARGET,
      serverDir,
    ],
    { stdio: "inherit" },
  );

  const listed = remote(`cd '${serverDir}' && find . -type f -exec sha256sum {} +`);
  const onServer = new Map(
    listed
      .trim()
      .split("\n")
      .map((line) => {
        const [sum = "", path = ""] = line.split(/\s+/, 2);
        return [path.replace(/^\.\//, ""), sum] as const;
      }),
  );
  const wrong = [...local].filter(([path, sum]) => onServer.get(path) !== sum).map(([path]) => path);
  const extra = [...onServer.keys()].filter((path) => !local.has(path));
  if (wrong.length > 0 || extra.length > 0) {
    throw new Error(`the copy differs: ${[...wrong, ...extra].slice(0, 10).join(", ")}`);
  }
  const index = await fetch(`${base}index.html`);
  const served = Buffer.from(await index.arrayBuffer());
  if (!index.ok || !served.equals(await readFile(join(out, "index.html")))) {
    throw new Error(`${base}index.html: HTTP ${String(index.status)}, not the build's`);
  }
  console.error(`${String(local.size)} files, each the build's (SHA-256), and index.html served`);
  console.log(base);
}

if (import.meta.main) {
  await main();
}
