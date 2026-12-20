// The P key pauses and resumes the clip on the current slide. setup/shortcuts.ts
// counts the presses, and components/LoopingClip.vue watches the count: a
// shortcut cannot reach a component on a slide directly.
import { ref } from "vue";

export const pausePresses = ref(0);
