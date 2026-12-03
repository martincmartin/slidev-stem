<script setup lang="ts">
// The Energy slide's pushes at a stop of slow motion: an arrow at each
// contact, the way that one part pushes another, and, for a push between a
// tooth and a stone, its line past the fork's pivot, dashed (docs/watch.md, "The Energy slide"). The marks
// come from `pushMarks` (watch/pushes.ts), in slide px. The arrow's tip is
// where the parts touch, and its shaft lies on the part that pushes: an arrow
// that started at the contact would run across a thin part that is pushed
// (a tooth's prong) onto the next one, and seem to push that. It is a mark
// that says "look here", in the second. The line is a reference mark, in muted,
// dashed as the rest shapes are (REST_DASH in watch/generate.ts). The shaft
// is 4 px, as a leader is (../../docs/illustrations.md, "Leaders").
import { computed } from "vue";
import type { PushMark } from "../watch/pushes.ts";

const props = defineProps<{ marks: readonly PushMark[] }>();

/** Slide px: an arrow's length, from its tail to its tip at the contact. */
const ARROW_LENGTH = 46;
/** Slide px: the head's length and half its width. */
const HEAD_LENGTH = 18;
const HEAD_HALF = 10;

const drawn = computed(() =>
  props.marks.map((mark, index) => {
    const tip = mark.at;
    const [wayX, wayY] = mark.way;
    const [x, y] = [tip[0] - wayX * ARROW_LENGTH, tip[1] - wayY * ARROW_LENGTH];
    const base: [number, number] = [
      tip[0] - wayX * HEAD_LENGTH,
      tip[1] - wayY * HEAD_LENGTH,
    ];
    const side: [number, number] = [-wayY * HEAD_HALF, wayX * HEAD_HALF];
    return {
      key: index,
      // the shaft ends in the head, so its round end does not show past
      // the tip
      shaft: `M ${String(x)} ${String(y)} L ${String(base[0] + wayX * 4)} ${String(base[1] + wayY * 4)}`,
      head: `M ${String(tip[0])} ${String(tip[1])} L ${String(base[0] + side[0])} ${String(base[1] + side[1])} L ${String(base[0] - side[0])} ${String(base[1] - side[1])} Z`,
      line: mark.line
        ? `M ${String(mark.line[0][0])} ${String(mark.line[0][1])} L ${String(mark.line[1][0])} ${String(mark.line[1][1])}`
        : null,
    };
  }),
);
</script>

<template>
  <svg class="push-arrows in-figure" viewBox="0 0 980 552" aria-hidden="true">
    <!-- in-figure: an article's figure shows the arrows over the picture,
         and makes room for them. The lines first, under every arrow. -->
    <path
      v-for="mark in drawn.filter((each) => each.line !== null)"
      :key="`line-${String(mark.key)}`"
      class="push-line"
      :d="mark.line ?? ''"
    />
    <g v-for="mark in drawn" :key="mark.key">
      <path class="push-shaft" :d="mark.shaft" />
      <path class="push-head" :d="mark.head" />
    </g>
  </svg>
</template>

<style scoped>
.push-arrows {
  position: absolute;
  inset: 0;
  width: 980px;
  height: 552px;
  pointer-events: none;
  overflow: visible;
}
.push-line {
  fill: none;
  stroke: var(--palette-muted);
  stroke-width: 3;
  stroke-dasharray: 8 6;
  stroke-linecap: round;
}
.push-shaft {
  fill: none;
  stroke: var(--palette-second);
  stroke-width: 4;
  stroke-linecap: round;
}
.push-head {
  fill: var(--palette-second);
  stroke: var(--palette-second);
  stroke-width: 2;
  stroke-linejoin: round;
}
</style>
