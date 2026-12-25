<script setup lang="ts">
// What shows in the place of a private picture or clip that is not here, as on
// the publish run: a panel of the picture's size, with the picture's `alt` in
// its middle, clear of the title. PrivatePicture and LoopingClip use it. The
// slide's `class` goes on the root, so the slide's own CSS places the panel as
// it places the picture. Not a `p`: the theme styles a `p` after the title as
// the subtitle.
defineProps<{
  /** What the picture shows. */
  alt: string;
}>();
</script>

<template>
  <div class="picture-stand-in">
    <div class="stand-in-text">{{ alt }}</div>
  </div>
</template>

<style scoped>
.picture-stand-in {
  display: grid;
  place-content: center;
  box-sizing: border-box;
  height: 100%;
  padding: 16px;
  background: var(--palette-panel);
  border: 1px solid var(--palette-border);
}
/* A picture that bleeds can take its width from its file. The panel has none,
   so it takes the slide's --photo-width. `:where` lets the slide's own width
   win. */
.picture-stand-in:where(.bleed) {
  width: var(--photo-width, 100%);
}
/* Narrow enough to stay clear of a slanted or faded edge. */
.stand-in-text {
  max-width: 320px;
  font-size: 20px;
  line-height: 1.3;
  text-align: center;
  color: var(--palette-ink);
}
</style>
