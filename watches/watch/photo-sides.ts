// Photos on the two sides of a slide, or one across it, by click
// (docs/slide-patterns.md, "Two sides of a trend"). The slide gives a step for
// each click: the photo across the slide, or the photo on each side. This
// finds where each photo is at a click, when it fades and moves, and the year
// that the slide shows.

export interface SidePhoto {
  /** The file's name in the private media folder (stem-private/watches/media/). */
  readonly file: string;
  /** What it shows, in a few words: the stand-in's text, when the build has no
   *  private files. */
  readonly name: string;
  readonly alt: string;
  /** Its credit (components/CornerCredit.vue). */
  readonly credit: string;
  /** When it came into fashion: the slide's year from the click where it
   *  arrives. */
  readonly year: string;
  /** Its width over its height, for its frame before the picture loads. The
   *  component checks it against the picture. */
  readonly aspect: number;
  /** Alone, it covers the slide, cropped at the top and bottom; on a side, it
   *  keeps that size, and its sides are cropped more. For a photo with a lot
   *  of background. Without it, a photo alone keeps its shape, in the
   *  middle. */
  readonly covers?: boolean;
  /** How much larger than the smallest size that fills its frame (or, with
   *  `covers`, the slide): 1 or more. 1 if not given. */
  readonly zoom?: number;
  /** The point that matters (the watch's face), as shares of the picture's
   *  width and height from its top left: it is at the frame's middle, as far
   *  as the picture reaches. The picture's middle if not given. */
  readonly focus?: { readonly x: number; readonly y: number };
  /** Its background is transparent, so the paper shows around it, and its
   *  file is trimmed to the watch: the picture is drawn whole, `height` times
   *  the slide's height, at its frame's middle. Its size is a choice, not the
   *  frame's: watches side by side have the same height. Not with `covers`,
   *  `zoom` or `focus`. */
  readonly cutout?: { readonly height: number };
}

/** A click's photos: one across the slide, or one on either side or both. */
export type SideStep =
  | { readonly full: SidePhoto }
  | { readonly left?: SidePhoto; readonly right?: SidePhoto };

export type Place = "full" | "left" | "right";

export interface Pose {
  /** Where it is. A photo that is not shown keeps the place where it shows
   *  next, or last showed: it fades in and out there. */
  readonly place: Place;
  readonly shown: boolean;
}

/** The ratio of a picture's sizes that the check allows: a rounded `aspect`. */
const ASPECT_TOLERANCE = 0.02;

export function placeAt(
  steps: readonly SideStep[],
  photo: SidePhoto,
  click: number,
): Place | undefined {
  const step = steps[click];
  if (step === undefined) return undefined;
  if ("full" in step) return step.full === photo ? "full" : undefined;
  if (step.left === photo) return "left";
  if (step.right === photo) return "right";
  return undefined;
}

/** Each photo once, in the order that they first show. A photo shows for one
 *  run of clicks; it does not come back. */
export function photosOf(steps: readonly SideStep[]): readonly SidePhoto[] {
  const photos = [
    ...new Set(
      steps.flatMap((step) =>
        "full" in step ? [step.full] : [step.left, step.right],
      ),
    ),
  ].filter((photo) => photo !== undefined);
  for (const photo of photos) {
    const clicks = steps
      .map((_, click) => placeAt(steps, photo, click))
      .flatMap((place, click) => (place === undefined ? [] : [click]));
    const first = clicks[0] ?? 0;
    if (clicks.some((click, index) => click !== first + index))
      throw new Error(
        `${photo.name} shows twice: it must show for one run of clicks`,
      );
    checkCrop(photo);
  }
  return photos;
}

export function poseAt(
  steps: readonly SideStep[],
  photo: SidePhoto,
  click: number,
): Pose {
  const place = placeAt(steps, photo, click);
  if (place !== undefined) return { place, shown: true };
  const clicks = steps.map((_, index) => index);
  const next = clicks.find(
    (index) => index > click && placeAt(steps, photo, index) !== undefined,
  );
  const last = clicks.findLast(
    (index) => index < click && placeAt(steps, photo, index) !== undefined,
  );
  const kept = placeAt(steps, photo, next ?? last ?? -1);
  if (kept === undefined) throw new Error(`${photo.name} never shows`);
  return { place: kept, shown: false };
}

/** The photos that show at this click and not at the click before. */
export function arrivalsAt(
  steps: readonly SideStep[],
  click: number,
): readonly SidePhoto[] {
  return photosOf(steps).filter(
    (photo) =>
      placeAt(steps, photo, click) !== undefined &&
      placeAt(steps, photo, click - 1) === undefined,
  );
}

/** The slide's year at this click: that of the photos that arrived last. None
 *  before the first photo. */
export function yearAt(
  steps: readonly SideStep[],
  click: number,
): string | undefined {
  for (let index = click; index >= 0; index--) {
    const years = new Set(arrivalsAt(steps, index).map((photo) => photo.year));
    if (years.size > 1)
      throw new Error(
        `the photos that arrive at click ${String(index)} have different years`,
      );
    const [year] = years;
    if (year !== undefined) return year;
  }
  return undefined;
}

/** Each year that the slide shows, once, in order. */
export function yearsOf(steps: readonly SideStep[]): readonly string[] {
  return [...new Set(steps.map((_, click) => yearAt(steps, click)))].filter(
    (year) => year !== undefined,
  );
}

/** Whether a photo moves from its place at the click before: then the photos
 *  that arrive at this click wait for the move. */
export function movesAt(steps: readonly SideStep[], click: number): boolean {
  return photosOf(steps).some((photo) => {
    const before = placeAt(steps, photo, click - 1);
    const now = placeAt(steps, photo, click);
    return before !== undefined && now !== undefined && before !== now;
  });
}

/** A zoom below 1 would leave paper in the frame, and a focus outside the
 *  picture has no meaning. A cutout is drawn whole, so nothing crops it. */
function checkCrop(photo: SidePhoto): void {
  if (photo.cutout !== undefined) {
    if (
      photo.covers !== undefined ||
      photo.zoom !== undefined ||
      photo.focus !== undefined
    )
      throw new Error(`${photo.name}: a cutout has no covers, zoom or focus`);
    const { height } = photo.cutout;
    if (!(height > 0 && height <= 1))
      throw new Error(`${photo.name}: a cutout's height must be 0 to 1`);
    return;
  }
  if (photo.zoom !== undefined && !(photo.zoom >= 1))
    throw new Error(`${photo.name}: zoom must be 1 or more`);
  const { x, y } = photo.focus ?? { x: 0.5, y: 0.5 };
  if (!(x >= 0 && x <= 1 && y >= 0 && y <= 1))
    throw new Error(`${photo.name}: focus must be inside the picture, 0 to 1`);
}

/** Whether a picture of these sizes has the photo's `aspect` (also a logo's,
 *  watch/logo-wall.ts). */
export function fitsAspect(
  photo: { readonly aspect: number },
  width: number,
  height: number,
): boolean {
  return Math.abs(width / height / photo.aspect - 1) <= ASPECT_TOLERANCE;
}
