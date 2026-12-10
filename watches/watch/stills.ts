// Stills of the watch, for the pages that must not animate: print and export,
// the overview, the presenter's "next" pane. One hidden renderer draws them
// all (webgl/stills.ts).

import { Stills } from "../webgl/stills.ts";
import type { PoseGroups } from "../webgl/stage.ts";
import type { Group, Mesh, MeshGeometry, Palette } from "../webgl/scene.ts";
import type { Timing } from "./design.ts";
import type { Watch } from "./generate.ts";
import { linePose, runningSpringPose, stagePose } from "./mainspring.ts";
import type { MainspringPose } from "./mainspring.ts";
import { Motion, escapeHandBeats, stillPose } from "./model.ts";
import { stageState } from "./state.ts";
import type { WatchState } from "./state.ts";

/** s: a pose with nothing at a keyframe. */
const STILL_TIME = 0.37;
/** Beats since the escape wheel's hand and its ghost pointed at 12, in a
 *  still: a still of that moment would show the hand alone, over the
 *  ghost. */
const STILL_GHOST_BEATS = 5;

/** The mechanism's time (s) and the balance's swing (degrees) that a still
 *  of `state` shows: what else a still draws on the watch (the pushes'
 *  arrows) is at the same moment. */
export function stillMoment(
  timing: Timing,
  state: WatchState,
): { time: number; swing: number } {
  return stillPose(timing, state.settled, STILL_TIME, state.rocks, state.slow);
}

/** The mainspring's pose in a still of `state`, with the barrel at
 *  `barrelAngle` degrees: a running spring is wound at the barrel's place. */
function stillSpringPose(
  state: WatchState,
  barrelAngle: number,
): MainspringPose {
  if (state.unwind) return runningSpringPose(barrelAngle, barrelAngle);
  return state.mainspring === null ? linePose(0) : stagePose(state.mainspring);
}

/** The mechanism of a still of `state` at `time`, with the balance at
 *  `swing`: the matrices of its groups, and its springs' geometries. The
 *  stills draw it at their moment (`stillMoment`); the featured SVG at each
 *  moment of a loop (wordpress/featured.ts). */
export function stillFrame(
  watch: Watch,
  motion: Motion,
  state: WatchState,
  time: number,
  swing: number,
): {
  readonly groupMatrices: Map<Group, Float32Array>;
  readonly geometries: Map<Mesh, MeshGeometry>;
} {
  const beats = motion.beats(time);
  const spring = stillSpringPose(state, motion.barrelAngle(beats));
  return {
    groupMatrices: motion.matrices(
      time,
      swing,
      beats,
      spring.arbor,
      state.escapeHand
        ? escapeHandBeats(beats, beats - STILL_GHOST_BEATS)
        : undefined,
    ),
    geometries: new Map<Mesh, MeshGeometry>([
      [watch.spring, motion.springGeometry(swing)],
      [watch.mainspring, motion.mainspringGeometry(spring)],
    ]),
  };
}

export class WatchStills {
  private readonly watch: Watch;
  private readonly poseGroups: PoseGroups;
  private readonly motion: Motion;
  private readonly stills: Stills;

  /** `poseGroups`: the matrices of the scene's groups that follow the
   *  camera (`withPoseGroups`). */
  constructor(watch: Watch, poseGroups: PoseGroups) {
    this.watch = watch;
    this.poseGroups = poseGroups;
    this.motion = new Motion(watch);
    this.stills = new Stills(watch.scene);
  }

  /** Free the renderer and revoke the stills' URLs. */
  dispose(): void {
    this.stills.dispose();
  }

  /** A slide's state as a picture (an object URL) in the slide's palette, at
   *  the still time, or at rest: the slide's size in device px. */
  of(state: WatchState, palette: Palette): Promise<string> {
    const { design, scene } = this.watch;
    const ratio = window.devicePixelRatio || 1;
    const size: [number, number] = [
      Math.round(scene.slide[0] * ratio),
      Math.round(scene.slide[1] * ratio),
    ];
    const key = JSON.stringify([
      state.view,
      state.tilt,
      state.turn,
      state.show,
      state.fit,
      state.right,
      state.band,
      state.spin,
      state.settled,
      state.mainspring,
      state.rocks,
      state.slow,
      state.unwind,
      state.escapeHand,
      state.dim,
      state.hide,
      size,
    ]);
    return this.stills.of(key, palette, (renderer) => {
      const { time, swing } = stillMoment(design.timing, state);
      const stage = stageState(this.watch, state);
      const frame = stillFrame(this.watch, this.motion, state, time, swing);
      for (const [mesh, geometry] of frame.geometries) {
        renderer.updateMesh(mesh, geometry);
      }
      renderer.render({
        view: stage.view,
        tilt: stage.tilt,
        turn: stage.turn,
        groupMatrices: new Map([
          ...frame.groupMatrices,
          ...this.poseGroups(stage),
        ]),
        keep: stage.shown,
        rest: 0,
        ...(stage.dim ? { dim: stage.dim } : {}),
        size,
      });
    });
  }
}
