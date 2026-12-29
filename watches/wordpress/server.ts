// The site's server, over SSH (WordPress.com's SFTP/SSH access): its
// commands, and copies to it. The frozen decks (freeze-deck.ts), the featured
// SVG (draft.ts) and the handout (handout-site.ts) use it; docs/article.md, "A
// part as a blog post".

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { join, relative } from "node:path";

export const SITE = "https://martincmartin.com";

/** The site's SSH login: its key is the user's. */
export const SSH_TARGET = "martincmartin.wordpress.com@ssh.wp.com";
export const SSH_OPTIONS = [
  "-o",
  "BatchMode=yes",
  "-o",
  "StrictHostKeyChecking=accept-new",
];
/** The site's files on the server. */
export const SERVER_ROOT = "/srv/htdocs";

/** A command's output; its errors go to ours. `input`: its standard input. */
export function run(
  command: string,
  args: readonly string[],
  options: { cwd?: string; env?: NodeJS.ProcessEnv; input?: string } = {},
): string {
  return execFileSync(command, args, {
    ...options,
    encoding: "utf8",
    stdio: [options.input === undefined ? "ignore" : "pipe", "pipe", "inherit"],
  });
}

/** A command on the server; `script` must quote what it uses. `input`: its
 *  standard input. */
export function remote(script: string, input?: string): string {
  return run("ssh", [...SSH_OPTIONS, SSH_TARGET, script], {
    ...(input === undefined ? {} : { input }),
  });
}

/** Copies the file `local` to `target` on the server. */
export function copyToServer(local: string, target: string): void {
  run("scp", [...SSH_OPTIONS, local, `${SSH_TARGET}:${target}`]);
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

/** Copies the files of the directory `local` to `<serverDir>.part`, a new
 *  directory on the server, and compares every file's SHA-256 there with
 *  `local`'s. The caller then renames it to its address, so a bad copy never
 *  reaches the address. The server refuses rsync, so the copy goes as a tar
 *  stream. A `.part` that a failed run left stops the next one: remove it by
 *  hand. */
export async function uploadPart(
  local: string,
  serverDir: string,
): Promise<{ readonly part: string; readonly files: number }> {
  const sums = await checksums(local);
  const part = `${serverDir}.part`;
  console.error(`copying ${String(sums.size)} files to ${part}`);
  // `mkdir` without -p: a `.part` left by a failed run is an error, not
  // reused. `chmod`: tar gives the new directory the mode of `local`, and only
  // its owner can read a temporary directory, so the web server would send a
  // 404 for each file.
  execFileSync(
    "bash",
    [
      "-o",
      "pipefail",
      "-c",
      `COPYFILE_DISABLE=1 tar -C "$1" -cf - . | ssh ${SSH_OPTIONS.join(" ")} "$2" "mkdir '$3' && tar -xf - -C '$3' && chmod 755 '$3'"`,
      "_",
      local,
      SSH_TARGET,
      part,
    ],
    { stdio: "inherit" },
  );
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
  const wrong = [...sums]
    .filter(([path, sum]) => onServer.get(path) !== sum)
    .map(([path]) => path);
  const extra = [...onServer.keys()].filter((path) => !sums.has(path));
  if (wrong.length > 0 || extra.length > 0) {
    throw new Error(
      `the copy in ${part} differs: ${[...wrong, ...extra].slice(0, 10).join(", ")}`,
    );
  }
  return { part, files: sums.size };
}

/** Fetches the page at `url`, a directory's address, over HTTPS, and throws
 *  if it is not the index.html of `local`. The site's cache can have an
 *  earlier page at `url`, so the query makes the address a new one. */
export async function checkServed(url: string, local: string): Promise<void> {
  const index = await fetch(`${url}?check=${String(Date.now())}`);
  const served = Buffer.from(await index.arrayBuffer());
  if (!index.ok || !served.equals(await readFile(join(local, "index.html")))) {
    throw new Error(`${url}: HTTP ${String(index.status)}, not the build's`);
  }
}
