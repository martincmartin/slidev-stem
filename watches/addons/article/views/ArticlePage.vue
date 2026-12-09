<script setup lang="ts">
// A part of the article (`part`, from the route: setup/routes.ts) as a guest
// in its blog post's page: the deck draws each figure into the post's box
// for it (`[data-article-figure="<id>"]`), and "Pause all figures" into its
// box for that (`[data-article-pause-all]`), and nothing else. One app, one
// renderer, for all the post's figures. The post is ../post.ts's, the one
// layout of the article. Where it runs:
//
// - THE EMBED BUILD (`import.meta.env.ARTICLE_EMBED`), in a post on the blog
//   (docs/article.md, "The figures in another page").
// - THE DEV SERVER: the page shows the part as its post (../dev-post.ts),
//   made from the page model in the browser, so an edit shows at once
//   (docs/article.md, "The post page on the dev server").
//
// What each figure shows is the page model's (../plan.ts), with the talk's
// rules (`ARTICLE_HOOKS`, ../figure.ts). "Pause all" stops every figure. A
// reader who asks for reduced motion starts with it on.
import { useNav } from "@slidev/client";
import { CLICKS_MAX } from "@slidev/client/constants.ts";
import { configs } from "@slidev/client/env.ts";
import type { SlideRoute } from "@slidev/client";
import { useWindowSize } from "@vueuse/core";
import {
  computed,
  inject,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  shallowRef,
  watch,
} from "vue";
import ArticleFigure from "../components/ArticleFigure.vue";
import { scopeDevStyles } from "../dev-scope.ts";
import { postTemplate, showPostPage } from "../dev-post.ts";
import { injectHead } from "../head.ts";
import {
  FIT_QUOTES,
  PLACEHOLDER_STILL,
  POST_CATEGORY,
  postContent,
} from "../post.ts";
import { SCOPE_CLASS } from "../scope-css.ts";
import { ARTICLE_HOOKS, coveringBox, DEFAULT_HOOKS, union } from "../figure.ts";
import type { Box } from "../figure.ts";
import {
  cropGroups,
  isRenderedParts,
  frontmatterOf,
  pageInput,
  pagePlan,
  routePages,
  slideInput,
} from "../plan.ts";
import type { FigureBlock, PageBlock, SlideInput } from "../plan.ts";

const props = defineProps<{
  /** The part that the page shows, from 1. */
  part: number;
}>();

const hooks = inject(ARTICLE_HOOKS, DEFAULT_HOOKS);
const { slides } = useNav();

/** The part of the window's height that a figure may take. */
const FIGURE_HEIGHT_SHARE = 0.8;

function inputOf(route: SlideRoute): SlideInput {
  const frontmatter = frontmatterOf(route);
  const articleText = frontmatter["articleText"];
  return slideInput(
    {
      no: route.no,
      title: route.meta.slide?.title ?? null,
      frontmatter,
      parts: isRenderedParts(articleText) ? articleText : null,
    },
    hooks,
  );
}

const routeOf = computed(
  () => new Map(slides.value.map((route) => [route.no, route])),
);
/** The article's pages. The split reads only the frontmatter: the talk's
 *  rules (`hooks`) run only for the page's own slides, whose art the page
 *  has made (setup/main.ts in the talk). */
const pages = computed(() => routePages(slides.value));
/** The page's part, or `null` if the talk has no such part. */
const current = computed(() => pages.value[props.part - 1] ?? null);
const page = computed<PageBlock[]>(() =>
  current.value
    ? pagePlan(
        current.value.slides.map(({ slide, titleOnly }) =>
          pageInput(inputOf(routeOfSlide(slide.no)), titleOnly),
        ),
      )
    : [],
);
/** The deck's base (Slidev's --base): the article's pages are under it. */
const baseUrl = import.meta.env.BASE_URL;
/** A URL that the headmatter's `key` gives, or `null`. Slidev puts each
 *  headmatter key in `configs`, but its type names only Slidev's own. */
function configUrl(key: string): string | null {
  const value: unknown = Reflect.get(configs, key);
  return typeof value === "string" ? value : null;
}
/** The talk's source code (`articleSource`): the post's top links to it. */
const source = configUrl("articleSource");

function routeOfSlide(no: number): SlideRoute {
  const route = routeOf.value.get(no);
  if (!route) throw new Error(`no slide ${String(no)}`);
  return route;
}

function routeOfFigure(figure: FigureBlock): SlideRoute {
  return routeOfSlide(figure.slide);
}

/** The picture's box over all of a figure's steps, or `null`: the whole
 *  slide. */
function ownBoxOf(figure: FigureBlock): Box | null {
  const frontmatter = frontmatterOf(routeOfFigure(figure));
  return coveringBox(figure.steps, (clicks) =>
    hooks.pictureBox(frontmatter, clicks),
  );
}

/** The page's figures, in order. */
const figures = computed(() =>
  page.value.flatMap((block) => (block.kind === "figure" ? [block] : [])),
);

/** The figures that share each figure's crop (`cropGroups`). */
const cropGroupOf = computed(() =>
  cropGroups(figures.value, (figure) => {
    const frontmatter = frontmatterOf(routeOfFigure(figure));
    return figure.steps.flatMap(
      (clicks) => hooks.frameKey(frontmatter, clicks) ?? [],
    );
  }),
);

function groupOf(figure: FigureBlock): readonly FigureBlock[] {
  return cropGroupOf.value.get(figure) ?? [figure];
}

/** The crop of each figure: the picture's box over its crop group's steps,
 *  or `null`: the whole slide. Made once for the page, so that a render
 *  gives each figure the same box, and a figure is not drawn again. */
const boxOf = computed(() => {
  const own = new Map(
    figures.value.map((figure) => [figure, ownBoxOf(figure)]),
  );
  return new Map(
    figures.value.map((figure) => [
      figure,
      coveringBox(groupOf(figure), (each) => own.get(each) ?? null),
    ]),
  );
});

/** Each figure's steps. A slide that does not say how many clicks it has,
 *  and is shown whole, shows all its text: its last click. */
const stepsOf = computed(
  () =>
    new Map(
      figures.value.map((figure) => {
        const clicksUnset =
          frontmatterOf(routeOfFigure(figure))["clicks"] === undefined;
        const whole = boxOf.value.get(figure) === null;
        return [
          figure,
          figure.steps.map((clicks) =>
            clicksUnset && whole ? CLICKS_MAX : clicks,
          ),
        ];
      }),
    ),
);

/** The labels' box of each figure, in slide px, once it has measured them. */
const labelsOf = reactive(new Map<string, Box>());

/** The labels' box over each figure's crop group: made again only when a
 *  figure measures its labels. */
const labelsBoxOf = computed(
  () =>
    new Map(
      figures.value.map((figure) => {
        let box: Box | null = null;
        for (const each of groupOf(figure)) {
          const labels = labelsOf.get(each.id);
          if (labels) box = union(box, labels);
        }
        return [figure, box];
      }),
    ),
);

function setLabels(figure: FigureBlock, box: Box | null): void {
  if (box) labelsOf.set(figure.id, box);
  else labelsOf.delete(figure.id);
}

/** The dev server's post page (../dev-post.ts): the part as its post shows
 *  it, with the deck as a guest, as in the post. */
const postPage = import.meta.env.DEV;
/** The post's box for each figure, by its id, and its box for "Pause all
 *  figures": read from the page (`findBoxes`). The post writes them, with
 *  the figure's still in each. */
const hostBoxes = shallowRef(new Map<string, HTMLElement>());
const hostPauseBox = shallowRef<HTMLElement | null>(null);
/** The page's figures that the post has a box for. */
const hostFigures = computed(() =>
  figures.value.filter((figure) => hostBoxes.value.has(figure.id)),
);
/** The width of each box, in px, as the post lays it out. */
const hostWidths = reactive(new Map<string, number>());
let hostResize: ResizeObserver | undefined;
/** Find the post's boxes in the page, and follow their widths. */
function findBoxes(): void {
  hostBoxes.value = new Map(
    [...document.querySelectorAll<HTMLElement>("[data-article-figure]")].map(
      (box) => [box.dataset["articleFigure"] ?? "", box] as const,
    ),
  );
  hostPauseBox.value = document.querySelector<HTMLElement>(
    "[data-article-pause-all]",
  );
  // a box with no figure of this deck keeps its still: the post and the
  // deck that draws it disagree (a figure's id changed, or a newer post on
  // an older frozen deck)
  const known = new Set(hostFigures.value.map((figure) => figure.id));
  for (const id of hostBoxes.value.keys()) {
    if (!known.has(id))
      console.error(`the article's figures: no figure "${id}" in this deck`);
  }
  // the app's own classes (the scope, the palette: the post's loader puts
  // them on #app), for the deck's CSS in each box (../scope-css.ts)
  const scope = document.getElementById("app")?.classList ?? [];
  hostResize?.disconnect();
  // A width changes the figure's height, and so the box's: set it at the
  // next frame, not in the observer, or the observer reports a loop
  // (WebKit: "ResizeObserver loop completed with undelivered
  // notifications").
  hostResize = new ResizeObserver((entries) => {
    const widths: [string, number][] = [];
    for (const entry of entries) {
      if (entry.target instanceof HTMLElement)
        widths.push([
          entry.target.dataset["articleFigure"] ?? "",
          Math.floor(entry.contentRect.width),
        ]);
    }
    // a reactive Map's `set` of the same width changes nothing
    requestAnimationFrame(() => {
      for (const [id, width] of widths) hostWidths.set(id, width);
    });
  });
  for (const box of hostBoxes.value.values()) {
    box.classList.add(...scope);
    hostResize.observe(box);
  }
  hostPauseBox.value?.classList.add(...scope);
  // new boxes, with their stills, for figures that are live already (the
  // dev server's post page, after an edit)
  for (const id of liveFigures) hideStill(id);
}
onMounted(() => {
  if (import.meta.env.ARTICLE_EMBED) findBoxes();
});
onBeforeUnmount(() => {
  hostResize?.disconnect();
});

/** The post, as ../post.ts writes it for the blog: on the dev server's post
 *  page. Every figure is live there, with no still. For a part that the
 *  talk does not have, a line that says so. */
const postHtml = computed(() =>
  current.value
    ? postContent(page.value, {
        pageUrl: new URL(
          `article/${String(props.part)}/`,
          location.origin + baseUrl,
        ),
        colours: import.meta.env.ARTICLE_POST_COLOURS,
        handlingOf: () => PLACEHOLDER_STILL,
        source,
        postOf: (other) => pages.value[other - 1]?.section?.post ?? null,
        licenses: `${baseUrl}licenses.txt`,
      })
    : {
        title: `No Part ${String(props.part)}`,
        content: `<p>This talk has no Part ${String(props.part)}. <a href="${baseUrl}article/1/">Part 1</a></p>`,
      },
);
/** The post script's fit of the pull quotes, made from its source
 *  (`FIT_QUOTES`): the dev page runs the post's own code. */
function postQuoteFit(): (root: ParentNode) => void {
  // eslint-disable-next-line @typescript-eslint/no-implied-eval -- FIT_QUOTES is the post's own script, from ../post.ts, not data
  const made: unknown = new Function(`return ${FIT_QUOTES}`)();
  if (typeof made !== "function") throw new Error("FIT_QUOTES: no function");
  return (root) => {
    Reflect.apply(made, undefined, [root]);
  };
}
/** Scroll to the element that the address's fragment names, as a browser
 *  does for a page whose content is there when it loads. */
function scrollToFragment(): void {
  if (!location.hash) return;
  document
    .getElementById(decodeURIComponent(location.hash.slice(1)))
    ?.scrollIntoView();
}
if (postPage) {
  /** The tab's title: the post's, through Slidev's head manager
   *  (../head.ts). */
  const titleEntry = injectHead().push({ title: postHtml.value.title });
  watch(postHtml, ({ title: text }) => {
    titleEntry.patch({ title: text });
  });
  // What the post page changed in the document, undone when the page goes:
  // a new copy of this component (Vue's hot update, after an edit of its
  // code or of what it imports) makes a page of its own.
  let unmounted = false;
  const undo: (() => void)[] = [];
  onMounted(async () => {
    // the deck's own class, as the post's loader gives it to #app
    document
      .getElementById("app")
      ?.classList.add(SCOPE_CLASS, ...document.documentElement.classList);
    undo.push(scopeDevStyles());
    const shown = await showPostPage(await postTemplate(), POST_CATEGORY);
    if (unmounted) {
      shown.remove();
      return;
    }
    undo.push(() => {
      shown.remove();
    });
    const fitQuotes = postQuoteFit();
    const fitAll = (): void => {
      fitQuotes(document);
    };
    window.addEventListener("resize", fitAll);
    undo.push(() => {
      window.removeEventListener("resize", fitAll);
    });
    let first = true;
    // after the await: Vue does not stop this watcher with the component
    undo.push(
      watch(
        postHtml,
        ({ title: text, content }) => {
          shown.set(text, content);
          findBoxes();
          fitAll();
          // and again when the fonts are there: a quote's own font starts
          // to load only once its text is in the page, as in the post
          void document.fonts.ready.then(() => {
            if (!unmounted) fitAll();
          });
          if (first) scrollToFragment();
          first = false;
        },
        { immediate: true },
      ),
    );
  });
  onBeforeUnmount(() => {
    unmounted = true;
    for (const each of undo.reverse()) each();
    titleEntry.dispose();
  });
}
/** The figures that are live in their boxes, by id. */
const liveFigures = new Set<string>();
/** A figure is live in its box: hide the box's still. */
function figureMounted(id: string): void {
  liveFigures.add(id);
  hideStill(id);
}
/** Hide a box's still: its live figure is there. */
function hideStill(id: string): void {
  const box = hostBoxes.value.get(id);
  if (!box) return;
  for (const child of box.children) {
    if (
      child instanceof HTMLElement &&
      !child.classList.contains("article-host-figure")
    )
      child.hidden = true;
  }
}

const windowSize = useWindowSize();
const figureHeight = computed(
  () => windowSize.height.value * FIGURE_HEIGHT_SHARE,
);

const reducedMotion =
  typeof matchMedia === "function" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;
const pausedAll = ref(reducedMotion);
/** A figure's props: all but its width, which is its box's. */
function figureProps(figure: FigureBlock) {
  return {
    figure,
    route: routeOfFigure(figure),
    steps: stepsOf.value.get(figure) ?? figure.steps,
    box: boxOf.value.get(figure) ?? null,
    labels: labelsBoxOf.value.get(figure) ?? null,
    height: figureHeight.value,
    pausedByPage: pausedAll.value,
    reducedMotion,
    onLabels: (box: Box | null) => {
      setLabels(figure, box);
    },
  };
}
</script>

<template>
  <Teleport v-if="hostPauseBox" :to="hostPauseBox">
    <!-- in a .slidev-layout, as each figure is: the palette's variables are
         set there -->
    <span class="slidev-layout article-host-pause">
      <button
        type="button"
        class="article-link-button"
        :data-paused="pausedAll"
        @click="pausedAll = !pausedAll"
      >
        {{ pausedAll ? "Play all figures" : "Pause all figures" }}
      </button>
    </span>
  </Teleport>
  <Teleport
    v-for="figure of hostFigures"
    :key="figure.id"
    :to="hostBoxes.get(figure.id)"
  >
    <div
      v-if="(hostWidths.get(figure.id) ?? 0) > 0"
      class="slidev-layout article-host-figure"
    >
      <ArticleFigure
        v-bind="figureProps(figure)"
        :width="hostWidths.get(figure.id) ?? 0"
        @vue:mounted="figureMounted(figure.id)"
        @vue:unmounted="liveFigures.delete(figure.id)"
      />
    </div>
  </Teleport>
</template>

<style>
/* A figure in a post's box: the slide's type and colours, and no room
   around it; the post places the box. */
.slidev-layout.article-host-figure {
  height: auto;
  min-height: 0;
  padding: 0;
  font-size: 20px;
  line-height: 1.6;
  color: var(--palette-ink);
  background: var(--palette-background);
}
.article-host-figure > .article-figure {
  margin: 0;
}
/* "Pause all figures" in the post's line (.article-motion, ../post.ts):
   the post's type, in the line's colour */
.slidev-layout.article-host-pause {
  height: auto;
  padding: 0;
  font-size: inherit;
  background: none;
  color: var(--palette-muted);
}
.article-link-button {
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: var(--palette-ink);
  text-decoration: underline;
  cursor: pointer;
  /* a control, not prose: a copy of the page leaves it out, as it leaves out
     a figure's words (ArticleFigure.vue) */
  -webkit-user-select: none;
  user-select: none;
}
</style>
