// A wall of logos, in rows that wrap (components/LogoWall.vue;
// docs/slide-patterns.md, "A wall of logos"). Each logo gets the same area,
// so that a long wordmark and a square badge look as big as each other, but
// none is taller than the wall's limit.

/** A logo on the wall. */
export interface WallLogo {
  /** The file's name in the private media folder (watch/private-media.ts). */
  readonly file: string;
  /** The brand's name: the alt text, and the text shown with no file. */
  readonly name: string;
  /** The file's width over its height. */
  readonly aspect: number;
}

/** How big each logo is, in CSS px of the slide. */
export interface WallSize {
  /** The area that each logo covers. */
  readonly area: number;
  /** The height that no logo goes over: a square badge would be tall. */
  readonly maxHeight: number;
}

/** The width and height of a logo on the wall. */
export function logoSize(
  aspect: number,
  size: WallSize,
): { width: number; height: number } {
  if (!(aspect > 0)) throw new Error(`LogoWall: aspect ${String(aspect)}`);
  if (!(size.area > 0 && size.maxHeight > 0))
    throw new Error(
      `LogoWall: area ${String(size.area)}, maxHeight ${String(size.maxHeight)}`,
    );
  const height = Math.min(Math.sqrt(size.area / aspect), size.maxHeight);
  return { width: height * aspect, height };
}
