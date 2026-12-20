<script setup lang="ts">
// The handout page on the dev server, at /handout/<slide>?clicks=<click>
// (../docs/handout.md, "The handout page"): the live deck above the column
// of its handout text, as a page of the PDF (pdf.ts) shows them, and beside
// them the status of the slide and a list of the handout's problems. The PDF is the handout; this page is for
// writing it, with no wait.
//
// - THE SLIDE is the deck itself, in an iframe, at the pixels it fills: it
//   steps with its own keys, or with this page's, which are the deck's. The
//   page reads where the deck is, and steps it, through its `$slidev`
//   (view.ts), and keeps its own address in step, so a reload comes back to
//   the same click. The deck's keys for its overview open the page's own
//   chooser of a slide (HandoutChooser.vue), in the page or in the deck.
// - THE COLUMN is the PDF page's own HTML and style (page.ts), at the
//   page's size in CSS px, scaled. A save of the handout text shows at once:
//   the text comes in the slide's frontmatter (../setup/preparser.ts). A long
//   text makes the page taller, as in the PDF (`pageHeight`), and the page is
//   then drawn smaller, to fit the window.
// - THE PROBLEMS: each slide whose handout text does not parse. A part after
//   its slide's last click shows for the slide on the page: Slidev counts a
//   slide's clicks only as it draws it.
import { useNav } from "@slidev/client";
import {
  useEventListener,
  useIntervalFn,
  useStyleTag,
  useWindowSize,
} from "@vueuse/core";
import {
  computed,
  nextTick,
  ref,
  shallowRef,
  useTemplateRef,
  watch,
} from "vue";
import { CANVAS, PAGE, PAGE_STYLE, pageHeight, slidelessPage } from "./page.ts";
import HandoutChooser from "./HandoutChooser.vue";
import {
  MERGED_CLASS,
  columnAt,
  lateParts,
  mergedPage,
  pageOf,
  pagesEndAt,
} from "./text.ts";
import {
  deckPlace,
  moveDeck,
  opensChooser,
  stepOf,
  talkHandout,
} from "./view.ts";
import type { ChooserRow, DeckPlace, DeckStep } from "./view.ts";

const props = defineProps<{
  /** The slide that the page starts at, and its click. */
  no: number;
  clicks: number;
}>();

/** CSS px beside the page for the status and the list of problems: the
 *  page is as tall as the window, and a window is wider than the page. */
const STATUS_WIDTH = 280;
/** ms between reads of where the deck is: the deck is another document,
 *  whose changes this page's Vue does not see. */
const READ_MS = 100;

useStyleTag(PAGE_STYLE);
const { slides } = useNav();
const handout = computed(() => talkHandout(slides.value));

const base = import.meta.env.BASE_URL;
/** The deck's address, once: a new one would load the deck again. */
const deckSrc = `${base}${String(props.no)}?embedded=true${props.clicks > 0 ? `&clicks=${String(props.clicks)}` : ""}`;
const frame = useTemplateRef<HTMLIFrameElement>("frame");
const shown = useTemplateRef<HTMLElement>("shown");

/** Where the deck is, or `null` while it loads. */
const place = shallowRef<DeckPlace | null>(null);
useIntervalFn(() => {
  const now = deckPlace(frame.value?.contentWindow ?? null);
  const was = place.value;
  if (
    now?.no !== was?.no ||
    now?.clicks !== was?.clicks ||
    now?.clicksTotal !== was?.clicksTotal
  ) {
    place.value = now;
  }
}, READ_MS);
watch(place, (now) => {
  if (now === null) return;
  const query = now.clicks > 0 ? `?clicks=${String(now.clicks)}` : "";
  history.replaceState(
    history.state,
    "",
    `${base}handout/${String(now.no)}${query}`,
  );
});

function move(name: DeckStep | "go", ...args: number[]): void {
  void moveDeck(frame.value?.contentWindow ?? null, name, ...args);
}

/** Whether the chooser of a slide is open. */
const choosing = ref(false);
function choose(no: number): void {
  choosing.value = false;
  move("go", no, 0);
}
useEventListener(window, "keydown", (event: KeyboardEvent) => {
  if (choosing.value) return;
  if (opensChooser(event)) {
    event.preventDefault();
    choosing.value = true;
    return;
  }
  const step = stepOf(event);
  if (step === undefined) return;
  event.preventDefault();
  move(step);
});
// The deck's own keys for its overview would open it in the frame, too
// small to read: open the page's chooser instead. Before the deck's
// listener, which is on its window too. A reload of the deck is a new window.
useEventListener(frame, "load", () => {
  frame.value?.contentWindow?.addEventListener(
    "keydown",
    (event) => {
      if (!opensChooser(event)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      choosing.value = true;
    },
    { capture: true },
  );
});

/** The slide on the page, if it is in the handout. */
const slide = computed(() =>
  handout.value.slides.find((each) => each.no === place.value?.no),
);
/** The clicks that the PDF's page of the deck's click shows, if it shows
 *  more than one. */
const merged = computed(() =>
  slide.value && place.value && mergedPage(slide.value, place.value.clicks)
    ? pageOf(slide.value, place.value.clicks)
    : null,
);
/** Dims nothing in the deck at a click whose page shows more than one, as
 *  that page in the PDF (pdf.ts). Again on each load of the deck: a reload
 *  is a new document. */
function markMerged(): void {
  frame.value?.contentDocument?.documentElement.classList.toggle(
    MERGED_CLASS,
    merged.value !== null,
  );
}
watch(merged, markMerged);
useEventListener(frame, "load", markMerged);
/** Whether the slide's `handoutPages` end before its last click. */
const pagesShort = computed(
  () =>
    slide.value !== undefined &&
    place.value !== null &&
    !pagesEndAt(slide.value, place.value.clicksTotal),
);
const title = computed(
  () =>
    slides.value.find((each) => each.no === place.value?.no)?.meta.slide
      ?.title ?? "",
);
const pageHtml = computed(() =>
  slidelessPage(
    slide.value && place.value
      ? columnAt(slide.value, place.value.clicks)
      : { captions: [], earlier: [], newest: [] },
  ),
);
const late = computed(() =>
  slide.value && place.value
    ? lateParts(slide.value, place.value.clicksTotal)
    : [],
);
/** The page's height, in its own CSS px: more than `PAGE.height` if its
 *  text needs it. */
const pageTall = ref<number>(PAGE.height);
let measures = 0;
watch(
  [pageHtml, shown],
  async () => {
    const run = ++measures;
    await nextTick();
    await document.fonts.ready;
    if (run !== measures || !shown.value) return;
    pageTall.value = pageHeight(shown.value);
  },
  { immediate: true, flush: "post" },
);

/** Each slide whose handout text does not parse, and why. */
const problems = computed(() => handout.value.errors);

/** Each slide of the talk, for the chooser, with what the handout has of
 *  it, or its first problem. */
const rows = computed<ChooserRow[]>(() =>
  slides.value.map((route) => {
    const { no } = route;
    const title = route.meta.slide?.title ?? "";
    const problem = problems.value.find((each) => each.no === no);
    const inHandout = handout.value.slides.find((each) => each.no === no);
    const note = problem
      ? problem.message
      : !inHandout
        ? "not in the handout"
        : inHandout.parts.length === 0
          ? "no handout text"
          : inHandout.pages !== null
            ? `pages at clicks ${inHandout.pages.join(", ")}`
            : "";
    return { no, title, note, problem: problem !== undefined };
  }),
);

const { width, height } = useWindowSize();
const scale = computed(() =>
  Math.max(
    0.1,
    Math.min(
      (width.value - STATUS_WIDTH) / PAGE.width,
      height.value / pageTall.value,
    ),
  ),
);
const px = (value: number) => `${String(value)}px`;
const pageBox = computed(() => ({
  width: px(PAGE.width * scale.value),
  height: px(pageTall.value * scale.value),
}));
const scaled = computed(() => ({
  width: px(PAGE.width),
  transform: `scale(${String(scale.value)})`,
}));
const slideBox = computed(() => ({
  width: px(CANVAS.width * scale.value),
  height: px(CANVAS.height * scale.value),
}));
const statusBox = { width: px(STATUS_WIDTH) };
</script>

<template>
  <div class="handout-view">
    <!-- The palette's colours are set in a .slidev-layout only. The page's
         column is outside one, so that the theme's rules for a slide cannot
         change it: it is laid out as the PDF lays it out. -->
    <div class="slidev-layout handout-view-ground" />
    <div class="handout-view-page" :style="pageBox">
      <!-- eslint-disable vue/no-v-html -- the talk's own handout text, rendered as the PDF renders it (page.ts) -->
      <div
        ref="shown"
        class="handout-view-scaled"
        :style="scaled"
        v-html="pageHtml"
      />
      <!-- eslint-enable vue/no-v-html -->
      <iframe
        ref="frame"
        class="handout-view-slide"
        :src="deckSrc"
        :style="slideBox"
        title="The slide"
      />
    </div>
    <div class="slidev-layout handout-view-status" :style="statusBox">
      <p v-if="place === null">Loading the deck…</p>
      <template v-else>
        <p>
          <strong>Slide {{ place.no }}</strong> ({{ title }}), click
          {{ place.clicks }} of {{ place.clicksTotal }}.
          <template v-if="!slide">It is not in the handout.</template>
          <template v-else>
            <template v-if="merged">
              The PDF has one page of clicks {{ merged.first }} to
              {{ merged.last }}, at click {{ merged.last }}.
            </template>
            <template v-if="pageTall > PAGE.height">
              Its text makes the page {{ pageTall - PAGE.height }} px taller
              than the others.
            </template>
          </template>
        </p>
        <p v-if="pagesShort" class="handout-view-problem">
          Its handoutPages must end at its last click, {{ place.clicksTotal }}.
        </p>
        <p v-for="part in late" :key="part.clicks" class="handout-view-problem">
          Its handout text has a part at click {{ part.clicks }}, after its last
          click, {{ place.clicksTotal }}.
        </p>
      </template>
      <template v-if="problems.length > 0">
        <p class="handout-view-problem">The handout's problems:</p>
        <ul>
          <li v-for="problem in problems" :key="problem.no">
            <button type="button" @click="move('go', problem.no, 0)">
              {{ problem.message }}
            </button>
          </li>
        </ul>
      </template>
      <p class="handout-view-help">
        The arrow keys step the deck, as in the deck.
        <button type="button" @click="choosing = true">Choose a slide</button>
        (O). The PDF is the handout: <code>pnpm handout</code>.
      </p>
    </div>
    <HandoutChooser
      v-if="choosing"
      :rows="rows"
      :current="place?.no ?? null"
      @choose="choose"
      @close="choosing = false"
    />
  </div>
</template>

<style scoped>
.handout-view {
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  overflow: hidden;
}
.handout-view-ground {
  position: absolute;
  inset: 0;
  height: auto;
  padding: 0;
  background: var(--palette-panel);
}
.handout-view-page {
  position: relative;
  flex: none;
  overflow: hidden;
}
.handout-view-scaled {
  position: absolute;
  top: 0;
  left: 0;
  transform-origin: 0 0;
}
.handout-view-slide {
  position: absolute;
  top: 0;
  left: 0;
  border: 0;
}
.handout-view-status {
  position: relative;
  flex: none;
  box-sizing: border-box;
  height: auto;
  background: none;
  padding: 8px 16px;
  overflow: auto;
  font-size: 14px;
  line-height: 1.4;
}
.handout-view-status p {
  margin: 0 0 4px;
}
.handout-view-status ul {
  margin: 0 0 4px;
  padding-left: 1.2em;
}
.handout-view-status button {
  padding: 0;
  border: 0;
  background: none;
  color: var(--palette-accent);
  font: inherit;
  text-align: left;
  text-decoration: underline;
  cursor: pointer;
}
.handout-view-problem {
  color: var(--palette-accent);
  font-weight: 600;
}
.handout-view-help {
  color: var(--palette-muted);
}
</style>
