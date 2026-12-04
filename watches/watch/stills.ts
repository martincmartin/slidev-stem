// Stills of the watch, for the pages that must not animate: print and export,
// the overview, the presenter's "next" pane. One hidden renderer draws them
// all (webgl/stills.ts).

import { Stills } from "../webgl/stills.ts";
import type { PoseGroups } from "../webgl/stage.ts";
import type { Palette } from "../webgl/scene.ts";
import type { Timing } from "./design.ts";
import type { Watch } from "./generate.ts";
import { linePose, runningSpringPose, stagePose } from "./mainspring.ts";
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
      const beats = this.motion.beats(time);
      const barrelAngle = this.motion.barrelAngle(beats);
      // A running spring is wound at the posed barrel position.
      const spring = state.unwind
        ? runningSpringPose(barrelAngle, barrelAngle)
        : state.mainspring === null
          ? linePose(0)
          : stagePose(state.mainspring);
      renderer.updateMesh(this.watch.spring, this.motion.springGeometry(swing));
      renderer.updateMesh(
        this.watch.mainspring,
        this.motion.mainspringGeometry(spring),
      );
      renderer.render({
        view: stage.view,
        tilt: stage.tilt,
        turn: stage.turn,
        groupMatrices: new Map([
          ...this.motion.matrices(
            time,
            swing,
            beats,
            spring.arbor,
            state.escapeHand
              ? escapeHandBeats(beats, beats - STILL_GHOST_BEATS)
              : undefined,
          ),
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
