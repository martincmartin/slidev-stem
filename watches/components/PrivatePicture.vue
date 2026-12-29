<script setup lang="ts">
// One picture from the private photos (watch/private-media.ts). With none, as
// on the publish run, a panel shows the picture's `alt`.
// The slide's `class` goes on the root. No comment in the
// template: one outside the root makes a second root in a build, and the
// class is dropped (the slidev-practices skill).
import { privateMediaUrl } from "../watch/private-media.ts";
import PictureStandIn from "./PictureStandIn.vue";

const props = defineProps<{
  /** The file's name in the private media folder. */
  file: string;
  /** What the picture shows. */
  alt: string;
}>();

const source = privateMediaUrl(props.file, "PrivatePicture");
</script>

<template>
  <img v-if="source" :src="source" :alt="alt" />
  <PictureStandIn v-else :alt="alt" />
</template>
