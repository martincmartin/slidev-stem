<script setup lang="ts">
// One picture from the private photos (watch/private-media.ts), or, with
// none, as on the publish run, a public picture in its place: `fallback`, a
// path in public/, with no leading slash (the build puts its base before it).
// With no `fallback` either, a panel shows the picture's `alt`.
// The slide's `class` goes on the root. No comment in the
// template: one outside the root makes a second root in a build, and the
// class is dropped (the slidev-practices skill).
import { privateMediaUrl } from "../watch/private-media.ts";
import PictureStandIn from "./PictureStandIn.vue";

const props = defineProps<{
  /** The file's name in the private media folder. */
  file: string;
  /** A path in public/, with no leading slash, shown when there are no
   *  private photos. */
  fallback?: string;
  /** What the picture shows. */
  alt: string;
}>();

const source =
  privateMediaUrl(props.file, "PrivatePicture") ??
  (props.fallback && `${import.meta.env.BASE_URL}${props.fallback}`);
</script>

<template>
  <img v-if="source" :src="source" :alt="alt" />
  <PictureStandIn v-else :alt="alt" />
</template>
