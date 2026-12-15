<script setup lang="ts">
// The handout page's chooser of a slide (../docs/handout.md, "The handout
// page"): every slide of the talk, with what the handout has of it, in place
// of the page. Slidev's own overview opens only in the deck's frame, where
// its pictures are too small to read. Type a slide's number or words of its
// title to keep only those slides (`matchingRows`).
import { computed, onMounted, ref, useTemplateRef, watch } from "vue";
import { matchingRows } from "./view.ts";
import type { ChooserRow } from "./view.ts";

const props = defineProps<{
  rows: readonly ChooserRow[];
  /** The slide on the page, or `null` while the deck loads. */
  current: number | null;
}>();
const emit = defineEmits<{
  choose: [no: number];
  close: [];
}>();

const query = ref("");
const shown = computed(() => matchingRows(props.rows, query.value));
/** The index in `shown` of the row that Enter chooses. */
const selected = ref(
  Math.max(
    0,
    shown.value.findIndex((row) => row.no === props.current),
  ),
);
watch(query, () => {
  selected.value = 0;
});

const input = useTemplateRef<HTMLInputElement>("input");
const list = useTemplateRef<HTMLElement>("list");
onMounted(() => {
  input.value?.focus();
});
watch(
  [selected, list],
  () => {
    list.value
      ?.querySelector(".handout-chooser-selected")
      ?.scrollIntoView({ block: "nearest" });
  },
  { flush: "post", immediate: true },
);

function onKey(event: KeyboardEvent): void {
  const last = shown.value.length - 1;
  switch (event.key) {
    case "ArrowDown":
      selected.value = Math.min(last, selected.value + 1);
      break;
    case "ArrowUp":
      selected.value = Math.max(0, selected.value - 1);
      break;
    case "Enter": {
      const row = shown.value[selected.value];
      if (row) emit("choose", row.no);
      break;
    }
    case "Escape":
      emit("close");
      break;
    default:
      return;
  }
  event.preventDefault();
}
</script>

<template>
  <div
    class="slidev-layout handout-chooser"
    role="dialog"
    aria-label="Choose a slide"
  >
    <!-- a .slidev-layout, where the palette's colours are set -->
    <div class="handout-chooser-box">
      <input
        ref="input"
        v-model="query"
        class="handout-chooser-query"
        type="text"
        aria-label="A slide's number, or words of its title"
        placeholder="A slide's number, or words of its title"
        @keydown="onKey"
      />
      <ol ref="list" class="handout-chooser-list">
        <li v-for="(row, index) in shown" :key="row.no">
          <button
            type="button"
            :class="{
              'handout-chooser-selected': index === selected,
              'handout-chooser-current': row.no === current,
            }"
            @click="emit('choose', row.no)"
            @mousemove="selected = index"
          >
            <span class="handout-chooser-no">{{ row.no }}</span>
            <span>{{ row.title }}</span>
            <span
              v-if="row.note"
              :class="
                row.problem ? 'handout-chooser-problem' : 'handout-chooser-note'
              "
              >{{ row.note }}</span
            >
          </button>
        </li>
      </ol>
      <p v-if="shown.length === 0">No slide matches.</p>
      <p class="handout-chooser-help">
        ↑ and ↓ choose, Enter goes to the slide, Esc closes.
        <button type="button" @click="emit('close')">Close</button>
      </p>
    </div>
  </div>
</template>

<style scoped>
.handout-chooser {
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  height: auto;
  padding: 16px;
  background: var(--palette-panel);
}
.handout-chooser-box {
  display: flex;
  flex-direction: column;
  width: min(1100px, 100%);
  max-height: 100%;
  color: var(--palette-ink);
  font-size: 14px;
  line-height: 1.4;
}
.handout-chooser-query {
  box-sizing: border-box;
  width: 100%;
  margin-bottom: 8px;
  padding: 6px 8px;
  border: 1px solid var(--palette-border);
  border-radius: 4px;
  background: var(--palette-background);
  color: inherit;
  font: inherit;
}
.handout-chooser-list {
  flex: 1;
  min-height: 0;
  margin: 0;
  padding: 0;
  overflow: auto;
  list-style: none;
  columns: 320px;
  column-gap: 16px;
}
.handout-chooser-list li {
  break-inside: avoid;
}
.handout-chooser-list button {
  display: flex;
  gap: 8px;
  width: 100%;
  padding: 3px 6px;
  border: 0;
  border-radius: 4px;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.handout-chooser-list button.handout-chooser-current {
  font-weight: 600;
}
.handout-chooser-list button.handout-chooser-selected {
  background: var(--palette-muted-wash);
}
.handout-chooser-no {
  min-width: 2em;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.handout-chooser-note {
  margin-left: auto;
  color: var(--palette-muted);
}
.handout-chooser-problem {
  margin-left: auto;
  color: var(--palette-accent);
  font-weight: 600;
}
.handout-chooser-help {
  margin: 8px 0 0;
  color: var(--palette-muted);
}
.handout-chooser-help button {
  padding: 0;
  border: 0;
  background: none;
  color: var(--palette-accent);
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
}
</style>
