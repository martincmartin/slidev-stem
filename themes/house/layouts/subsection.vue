<script setup lang="ts">
import { useNav, useSlideContext } from "@slidev/client";
import { partLabel } from "../utils/part";
import Section from "./section.vue";

// The title of a section inside a part, centred under the part's own label
// (utils/part.ts). It is a layout of its own because a `section` slide starts a
// part.
const { slides } = useNav();
const { $page } = useSlideContext();
</script>

<template>
  <Section class="subsection" :eyebrow="partLabel(slides, $page)">
    <slot />
  </Section>
</template>
