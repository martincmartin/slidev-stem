// The site's server, over SSH (WordPress.com's SFTP/SSH access): its
// commands, and copies to it. The frozen decks (freeze-deck.ts) and the
// featured SVG (draft.ts) use it; docs/article.md, "A part as a blog post".

import { execFileSync } from "node:child_process";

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
