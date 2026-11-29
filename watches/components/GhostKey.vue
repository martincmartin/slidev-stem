<script setup lang="ts">
// The key to the Escapement slide's ghost hand: a small copy of the ghost,
// dashed in muted as the ghost is, beside its label. It names the ghost by
// its look, with no leader: the ghost turns, and a leader would point at it
// only part of the time (docs/watch.md, "The hand on the escape wheel"). The
// slide places it (`left`, `top`, its top left corner in slide px) and
// decides when it appears (`v-click`): do not bind `:class` on the root, as
// `v-click` puts its classes there.
import { computed } from "vue";
import { LABEL_LINE_HEIGHT, LABEL_SIZE } from "../watch/callouts.ts";
import {
  escapeGhostOutline,
  GHOST_DASH,
  REST_DASH,
} from "../watch/generate.ts";

const props = defineProps<{ left: number; top: number }>();

/** Slide px a model unit: the copy is about three lines of the label tall. */
const KEY_SCALE = 2.5;
/** Slide px around the outline, so that its stroke is not cut. */
const MARGIN = GHOST_DASH.width;

const outline = escapeGhostOutline();
const xs = outline.map(([x]) => x);
const ys = outline.map(([, y]) => y);
const [minX, minY] = [Math.min(...xs), Math.min(...ys)];
const width = (Math.max(...xs) - minX) * KEY_SCALE + 2 * MARGIN;
const height = (Math.max(...ys) - minY) * KEY_SCALE + 2 * MARGIN;
const path = `M${outline
  .map(([x, y]) =>
    [(x - minX) * KEY_SCALE + MARGIN, (y - minY) * KEY_SCALE + MARGIN].join(
      " ",
    ),
  )
  .join(" L")} Z`;

const place = computed(() => ({
  left: `${String(props.left)}px`,
  top: `${String(props.top)}px`,
}));
</script>

<template>
  <div class="ghost-key in-figure">
    <!-- in-figure: an article's figure shows it over the picture. This
    comment is inside the root: before it, the build gives the component two
    roots, and the slide's class and v-click do not reach it. -->
    <div class="ghost-key-row" :style="place">
      <svg
        :width="width"
        :height="height"
        :viewBox="`0 0 ${String(width)} ${String(height)}`"
        aria-hidden="true"
      >
        <path
          :d="path"
          :stroke-width="GHOST_DASH.width"
          :stroke-dasharray="`${String(REST_DASH.dash)} ${String(REST_DASH.gap)}`"
        />
      </svg>
      <div
        class="ghost-key-label"
        :style="{
          fontSize: `${String(LABEL_SIZE)}px`,
          lineHeight: String(LABEL_LINE_HEIGHT),
        }"
      >
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* The copy is in muted, the ghost's colour, with the ghost's dash and width;
   the label is a callout's (WatchCallout.vue). Each colour mixes toward the
   paper by --text-dim, so a slide can dim the key (style.css, "TEXT DIMS"). */
.ghost-key {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.ghost-key-row {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 16px;
}
path {
  fill: none;
  stroke: color-mix(
    in srgb,
    var(--palette-muted),
    var(--palette-background) var(--text-dim)
  );
}
.ghost-key-label {
  color: color-mix(
    in srgb,
    var(--palette-ink),
    var(--palette-background) var(--text-dim)
  );
  font-weight: 600;
  white-space: nowrap;
}
</style>
