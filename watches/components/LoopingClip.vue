<script setup lang="ts">
// A film clip that loops, with no sound, while its slide shows
// (docs/slide-patterns.md, "A clip that loops"). Slidev's SlidevVideo plays it
// from its start each time the slide shows, stops it when the slide leaves, and
// prints its poster. The P key pauses and resumes it (watch/clip-pause.ts). The
// presenter view and the audience's window are two pages, so the one that gets
// the key tells the other, and both stop at the same frame. A pause lasts until
// the slide leaves: a slide's settled state depends only on the slide and the
// click (../docs/navigation.md).
import { useNav, useSlideContext } from "@slidev/client";
import {
  onMounted,
  onUnmounted,
  useTemplateRef,
  watch,
  type ComponentPublicInstance,
} from "vue";
import { pausePresses } from "../watch/clip-pause.ts";
import { privateMediaUrl } from "../watch/private-media.ts";
import PictureStandIn from "./PictureStandIn.vue";

const props = defineProps<{
  /** The clip's path in public/, with no leading slash and no extension: the
   *  clip is an .mp4, and its first frame, the poster, a .jpg beside it. */
  file: string;
  /** Whether the two files are private: `file` is then their name in the
   *  private media folder (watch/private-media.ts). With no such folder, as on
   *  the publish run, a panel shows the clip's `alt`. */
  isPrivate?: boolean;
  /** What the clip shows. */
  alt: string;
}>();

/** What one window tells the others when its viewer presses the key. */
interface Pause {
  file: string;
  paused: boolean;
  /** Where the clip is, in seconds. */
  time: number;
}

/** The address of the clip's file with `extension`, or undefined for a
 *  private one that is not here. */
function addressOf(extension: string): string | undefined {
  const name = `${props.file}.${extension}`;
  if (props.isPrivate) return privateMediaUrl(name, "LoopingClip");
  // A build does not put its base before a component's `poster`.
  return `${import.meta.env.BASE_URL}${name}`;
}

const clipAddress = addressOf("mp4");
const posterAddress = addressOf("jpg");
// The handout's pages do not move, and its tool goes through the slides too
// fast to play a clip: a stop before the first frame is a page error, which
// fails the tool (docs/handout.md, "This talk's rules").
const inHandout = import.meta.env.VITE_HANDOUT_BUILD === "1";
const player = useTemplateRef<ComponentPublicInstance>("player");
const { $page, $renderContext } = useSlideContext();
const { currentSlideNo, isPrintMode } = useNav();

/** The clip's element, if it is the one that shows: not a slide's copy that
 *  waits to show, in the overview, in the presenter's next slide or in print. */
function shownClip(): HTMLVideoElement | undefined {
  const shows =
    !isPrintMode.value &&
    ["slide", "presenter"].includes($renderContext.value) &&
    $page.value === currentSlideNo.value;
  const element: unknown = player.value?.$el;
  return shows && element instanceof HTMLVideoElement ? element : undefined;
}

function apply(clip: HTMLVideoElement, { paused, time }: Pause): void {
  clip.currentTime = time;
  if (paused) clip.pause();
  else void clip.play();
}

let channel: BroadcastChannel | undefined;
onMounted(() => {
  channel = new BroadcastChannel("looping-clip");
  channel.onmessage = ({ data }: MessageEvent<Pause>) => {
    const clip = shownClip();
    if (clip && data.file === props.file) apply(clip, data);
  };
});
onUnmounted(() => {
  channel?.close();
});

watch(pausePresses, () => {
  const clip = shownClip();
  if (!clip) return;
  const pause: Pause = {
    file: props.file,
    paused: !clip.paused,
    time: clip.currentTime,
  };
  apply(clip, pause);
  channel?.postMessage(pause);
});
</script>

<template>
  <SlidevVideo
    v-if="clipAddress"
    ref="player"
    :autoplay="!inHandout"
    autoreset="slide"
    loop
    muted
    playsinline
    preload="auto"
    :poster="posterAddress"
    :aria-label="alt"
  >
    <source :src="clipAddress" type="video/mp4" />
  </SlidevVideo>
  <PictureStandIn v-else :alt="alt" />
</template>
