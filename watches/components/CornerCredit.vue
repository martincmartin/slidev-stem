<script setup lang="ts">
// A credit, small and quiet, in a bottom corner of a photo or of the slide
// (docs/slide-patterns.md, "A photo's credit"). The slot is the credit. Put a
// photo's credit right after its picture, with the picture's `v-click`. A later
// picture that covers this one then covers its credit too.
//
// Not in an article's figure, nor in the handout on a slide whose handout text
// has captions: the caption under the picture gives the credit there, with its
// link.
import { useNav, useSlideContext } from "@slidev/client";
import { onMounted, useTemplateRef } from "vue";
import { HAS_PRIVATE_MEDIA } from "../watch/private-media.ts";

const props = withDefaults(
  defineProps<{
    /** Where it is on the bottom edge of the slide, or of the positioned
     *  element that holds it: at the `left`, at the `right`, or at the right
     *  edge of a `photo` that starts at the slide's left and is as wide as the
     *  slide's `--photo-width`. */
    at: "left" | "photo" | "right";
    /** What it is on: a `dark` picture, or a `light` one or the paper. */
    on?: "dark" | "light";
    /** Whether the picture is private. With no private photos, as on the
     *  publish run, the credit does not show. */
    isPrivate?: boolean;
  }>(),
  { on: "dark" },
);

const { isEmbedded } = useNav();
const { $frontmatter } = useSlideContext();
// The live page embeds the deck; the PDF's pages come from a build of its own.
const inHandout =
  isEmbedded.value || import.meta.env.VITE_HANDOUT_BUILD === "1";
// The handout's addon puts a slide's handout text here (docs/handout.md, "A
// photo's caption").
const handoutText = $frontmatter["handoutText"];
const inCaption =
  inHandout &&
  typeof handoutText === "string" &&
  handoutText.includes("[!credit]");
const shown = !inCaption && (!props.isPrivate || HAS_PRIVATE_MEDIA);

const credit = useTemplateRef("credit");
// Without the width, `right` is not valid, and the credit would be at the
// slide's left with no error.
onMounted(() => {
  if (props.at !== "photo" || !credit.value) return;
  if (!getComputedStyle(credit.value).getPropertyValue("--photo-width"))
    throw new Error("CornerCredit: at a photo, the slide needs --photo-width");
});
</script>

<template>
  <div ref="credit" class="corner-credit" :data-at="at" :data-on="on">
    <!-- `data-`, not `:class`: a bound class drops the classes of a `v-click`.
    This comment is inside the root: before it, a build gives the component
    two roots (the slidev-practices skill). -->
    <slot v-if="shown" />
  </div>
</template>

<style scoped>
/* For a viewer who looks for it, so not held to the back row's size
   (../../docs/legibility.md, "Text sizes"). No `z-index`: a photo that comes
   later on the page covers it. */
.corner-credit {
  position: absolute;
  bottom: 6px;
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  white-space: nowrap;
}
.corner-credit[data-at="left"] {
  left: 10px;
}
.corner-credit[data-at="photo"] {
  right: calc(100% - var(--photo-width) + 10px);
}
.corner-credit[data-at="right"] {
  right: 10px;
}
.corner-credit:not([data-at="left"]) {
  text-align: right;
}
/* White, not the paper: a photo does not change with the palette. The shadow
   does not show on a dark photo, and holds the words on a grey or a textured
   one (the jeans). */
.corner-credit[data-on="dark"] {
  color: rgb(255 255 255 / 72%);
  text-shadow:
    0 0 3px rgb(0 0 0 / 60%),
    0 0 7px rgb(0 0 0 / 60%);
}
.corner-credit[data-on="light"] {
  color: color-mix(in srgb, var(--palette-ink) 62%, transparent);
}
:global(.article-figure .corner-credit) {
  display: none;
}
</style>
