<script setup lang="ts">
// Logos in rows that wrap, each of the same area (watch/logo-wall.ts;
// docs/slide-patterns.md, "A wall of logos"). The logos are private files
// (watch/private-media.ts). With none, as on the publish run, each shows the
// brand's name at its size.
import { fitsAspect } from "../watch/photo-sides.ts";
import { logoSize, type WallLogo, type WallSize } from "../watch/logo-wall.ts";
import { privateMediaUrl } from "../watch/private-media.ts";

const props = defineProps<{
  logos: readonly WallLogo[];
  size: WallSize;
}>();

const shown = props.logos.map((logo) => ({
  logo,
  source: privateMediaUrl(logo.file, "LogoWall"),
  ...logoSize(logo.aspect, props.size),
}));

/** Each logo takes its size from its `aspect` before it loads, so a file of
 *  another shape would be squashed with no error. */
function checkAspect(logo: WallLogo, event: Event): void {
  const picture = event.currentTarget;
  if (!(picture instanceof HTMLImageElement)) return;
  if (!fitsAspect(logo, picture.naturalWidth, picture.naturalHeight))
    throw new Error(
      `LogoWall: ${logo.file} is ${String(picture.naturalWidth)} × ${String(picture.naturalHeight)}, not of aspect ${String(logo.aspect)}`,
    );
}
</script>

<template>
  <div
    class="logo-wall"
    :data-waitfor="shown.some((item) => item.source) ? 'img' : undefined"
  >
    <!-- This comment is inside the root: before it, a build gives the
    component two roots (the slidev-practices skill). `data-waitfor` makes
    `slidev export` wait for the logos, as PhotoSides does. -->
    <template v-for="(item, index) in shown" :key="index">
      <img
        v-if="item.source !== undefined"
        class="wall-logo"
        :src="item.source"
        :alt="item.logo.name"
        :style="{ width: `${item.width}px`, height: `${item.height}px` }"
        @load="checkAspect(item.logo, $event)"
      />
      <div
        v-else
        class="wall-logo wall-stand-in"
        :style="{ width: `${item.width}px`, height: `${item.height}px` }"
      >
        {{ item.logo.name }}
      </div>
    </template>
  </div>
</template>

<style scoped>
/* The rows wrap, and each is centred, with the logos on its middle line. */
.logo-wall {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 34px 44px;
}
.wall-logo {
  flex: none;
}
/* With no file, the brand's name, in the slide's ink, at the floor size for
   text that must be read (../../docs/legibility.md). */
.wall-stand-in {
  display: grid;
  place-items: center;
  font-size: 17px;
  line-height: 1.1;
  text-align: center;
  color: var(--palette-ink);
}
</style>
