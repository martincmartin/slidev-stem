<script setup lang="ts">
// The handout page on the dev server, at /handout/<slide>?clicks=<click>
// (../docs/handout.md, "The handout page"): the live deck above the column
// of its handout text, as a page of the PDF (pdf.ts) shows them, and a
// footer under them: a line with the slide, the click and the keys that go
// to another, and under it a line for each of the handout's problems, if it
// has any. The PDF is the handout; this page is for writing it, with no wait.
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
// - THE PROBLEMS: those of the slide on the page, then each other slide whose
//   handout text does not parse. A part after its slide's last click shows
//   only for the slide on the page: Slidev counts a slide's clicks only as it
//   draws it.
import { useNav } from "@slidev/client";
import {
  useElementSize,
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
import type { ChooserRow, DeckPlace, DeckStep, SlideError } from "./view.ts";

const props = defineProps<{
  /** The slide that the page starts at, and its click. */
  no: number;
  clicks: number;
}>();

/** CSS px: the footer's line. */
const LINE_HEIGHT = 28;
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
const pageHtml = computed(() =>
  slidelessPage(
    slide.value && place.value
      ? columnAt(slide.value, place.value.clicks)
      : { captions: [], earlier: [], newest: [] },
  ),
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

/** What is wrong with the slide on the page, and then each other slide whose
 *  handout text does not parse. */
const problems = computed<SlideError[]>(() => {
  const { errors } = handout.value;
  if (!place.value) return [...errors];
  const { no, clicksTotal } = place.value;
  const messages: string[] = [];
  if (slide.value) {
    for (const part of lateParts(slide.value, clicksTotal)) {
      messages.push(
        `its handout text has a part at click ${String(part.clicks)}, after its last click, ${String(clicksTotal)}`,
      );
    }
    if (!pagesEndAt(slide.value, clicksTotal)) {
      messages.push(
        `handoutPages must end at its last click, ${String(clicksTotal)}`,
      );
    }
  }
  return [
    ...messages.map((text) => ({
      no,
      message: `slide ${String(no)}: ${text}`,
    })),
    ...errors.filter((each) => each.no === no),
    ...errors.filter((each) => each.no !== no),
  ];
});

/** Each slide of the talk, for the chooser, with what the handout has of
 *  it, or its first problem. */
const rows = computed<ChooserRow[]>(() =>
  slides.value.map((route) => {
    const { no } = route;
    const title = route.meta.slide?.title ?? "";
    const error = handout.value.errors.find((each) => each.no === no);
    const inHandout = handout.value.slides.find((each) => each.no === no);
    const note = error
      ? error.message
      : !inHandout
        ? "not in the handout"
        : inHandout.parts.length === 0
          ? "no handout text"
          : inHandout.pages !== null
            ? `pages at clicks ${inHandout.pages.join(", ")}`
            : "";
    return { no, title, note, problem: error !== undefined };
  }),
);

const { width, height } = useWindowSize();
/** The footer's height: its problems can take more than one line. */
const { height: footerHeight } = useElementSize(
  useTemplateRef<HTMLElement>("footer"),
  { width: 0, height: LINE_HEIGHT },
  { box: "border-box" },
);
const scale = computed(() =>
  Math.max(
    0.1,
    Math.min(
      width.value / PAGE.width,
      (height.value - footerHeight.value) / pageTall.value,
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
const lineBox = { height: px(LINE_HEIGHT) };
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
    <div ref="footer" class="slidev-layout handout-view-footer">
      <div class="handout-view-line" :style="lineBox">
        <template v-if="place">
          <span>Slide {{ place.no }} / {{ slides.length }}</span>
          <span>Click {{ place.clicks }} / {{ place.clicksTotal }}</span>
        </template>
        <span>Previous / next click (← / →)</span>
        <span>Previous / next slide (↑ / ↓)</span>
        <button type="button" @click="choosing = true">
          Choose a slide (O)
        </button>
      </div>
      <ul v-if="problems.length > 0" class="handout-view-problems">
        <li v-for="problem in problems" :key="problem.message">
          <button type="button" @click="move('go', problem.no, 0)">
            {{ problem.message }}
          </button>
        </li>
      </ul>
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
  flex-direction: column;
  align-items: center;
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
  margin: auto 0;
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
.handout-view-footer {
  position: relative;
  flex: none;
  box-sizing: border-box;
  width: 100%;
  height: auto;
  padding: 0 16px;
  background: none;
  color: var(--palette-muted);
  font-size: 14px;
  line-height: 1.4;
}
.handout-view-line {
  display: flex;
  gap: 28px;
  align-items: center;
  justify-content: center;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.handout-view-footer button {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.handout-view-footer button:hover {
  text-decoration: underline;
}
/* Many problems scroll: the page keeps most of the window. */
.handout-view-problems {
  max-height: 25vh;
  margin: 0;
  padding: 0 0 8px;
  overflow: auto;
  color: var(--palette-accent);
  font-weight: 600;
  list-style: none;
  text-align: center;
}
.handout-view-problems li {
  margin: 0;
  padding: 0;
}
</style>
