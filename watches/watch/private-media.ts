// The private photos and clips: files that the talk shows in the room, but that the
// public repo cannot hold (../../docs/talks.md, "Private files"). They are in
// stem-private/watches/media/, beside the checkout. With no such folder, as on
// the publish run, there are none, and each user shows something public
// instead. The embed build never has them; the handout's build has them
// (docs/handout.md).

const FOLDER = "../../../stem-private/watches/media/";
const MEDIA: Readonly<Record<string, string>> = import.meta.env.ARTICLE_EMBED
  ? {}
  : import.meta.glob<string>(
      "../../../stem-private/watches/media/*.{avif,jpg,mp4,png,svg,webp}",
      { eager: true, query: "?url", import: "default" },
    );

/** True if the private photos and clips are here. */
export const HAS_PRIVATE_MEDIA = Object.keys(MEDIA).length > 0;

/** The URL of a private photo or clip, by its file name in the folder, or
 *  undefined when there are none. If the folder is here but the file is
 *  not, it throws: a name with a typo must not pass as a missing repo.
 *  `user` names the caller in the error. */
export function privateMediaUrl(
  file: string,
  user: string,
): string | undefined {
  if (!HAS_PRIVATE_MEDIA) return undefined;
  const url = MEDIA[`${FOLDER}${file}`];
  if (url === undefined) throw new Error(`${user}: no ${file} in ${FOLDER}`);
  return url;
}
