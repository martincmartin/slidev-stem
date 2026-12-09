<script setup lang="ts">
// The article: the talk as a page for each part, for readers (`part`, from
// the route: setup/routes.ts). The cover's title and the author, links to
// the other parts, the contents, then each slide's heading, its article text, its
// asides (beside their paragraphs in the margin on a wide window, after them
// on a narrow one), its pull quotes
// (components/ArticleQuote.vue), and its figures: the slides themselves,
// live (components/ArticleFigure.vue). What goes where is the
// page model's (../plan.ts), with the talk's rules (`ARTICLE_HOOKS`,
// ../figure.ts). The page ends with a link to the next part, if that part
// is linked. docs/article.md has the rules and the reasons.
//
// "Pause all" stops every figure. A reader who asks for reduced motion
// starts with it on.
//
// THE FIGURES IN A POST. In the embed build (`import.meta.env.ARTICLE_EMBED`),
// the page is a guest in a blog post's page: it draws each figure into the
// post's box for it (`[data-article-figure="<id>"]`), and "Pause all
// figures" into its box for that (`[data-article-pause-all]`), and nothing
// else (docs/article.md, "The figures in another page"). One app, one renderer,
// for all the post's figures.
import { useNav } from "@slidev/client";
import { CLICKS_MAX } from "@slidev/client/constants.ts";
import { configs } from "@slidev/client/env.ts";
import type { SlideRoute } from "@slidev/client";
import { createReusableTemplate, useWindowSize } from "@vueuse/core";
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
import ArticleQuote from "../components/ArticleQuote.vue";
import { scopeDevStyles } from "../dev-scope.ts";
import { postTemplate, showPostPage } from "../dev-post.ts";
import { injectHead } from "../head.ts";
import { postContent } from "../post.ts";
import type { PostColours } from "../post.ts";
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
import type {
  ArticlePage,
  FigureBlock,
  PageBlock,
  SlideInput,
} from "../plan.ts";

const props = defineProps<{
  /** The part that the page shows, from 1. */
  part: number;
}>();

const hooks = inject(ARTICLE_HOOKS, DEFAULT_HOOKS);
const { slides } = useNav();

/** px: the widest a figure may be, and the room around the page. */
const FIGURE_MAX_WIDTH = 980;
const GUTTER = 16;
/** The two, for the page's CSS. */
const LAYOUT_STYLE = {
  "--figure-max-width": `${String(FIGURE_MAX_WIDTH)}px`,
  "--gutter": `${String(GUTTER)}px`,
};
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
/** The browser's tab title and a link's preview: the section's
 *  `articleDocumentTitle`, or the page's <h1>. The prerender
 *  reads it, and the description, from <main>'s data, for the static page's
 *  head. */
const title = computed(
  () =>
    current.value?.section?.documentTitle ??
    page.value.find((block) => block.kind === "title")?.text ??
    configs.title,
);

/** A part's name: "Part 2: Changed The World". */
function partName(each: ArticlePage): string {
  const name = each.section?.title;
  return name
    ? `Part ${String(each.number)}: ${name}`
    : `Part ${String(each.number)}`;
}

/** The page's title, through Slidev's head manager (../head.ts). */
const titleEntry = injectHead().push({ title: title.value });
watch(title, (text) => {
  titleEntry.patch({ title: text });
});
onBeforeUnmount(() => {
  titleEntry.dispose();
});
/** The page's description, for a link's preview: its part's
 *  `articleDescription`. */
const description = computed(() => current.value?.section?.description);
/** The address of the part's post on the blog, once it is published: its
 *  `articlePost`. The static page names it as the original. */
const post = computed(() => current.value?.section?.post);

/** The deck's base (Slidev's --base): the article's pages are under it. */
const baseUrl = import.meta.env.BASE_URL;
/** A URL that the headmatter's `key` gives, or `null`. Slidev puts each
 *  headmatter key in `configs`, but its type names only Slidev's own. */
function configUrl(key: string): string | null {
  const value: unknown = Reflect.get(configs, key);
  return typeof value === "string" ? value : null;
}
/** The talk's source code (`articleSource`): the page's end links to it. */
const source = configUrl("articleSource");
/** The author's page (`articleAuthorUrl`): the byline links to it. */
const authorUrl = configUrl("articleAuthorUrl");

/** A part's page. */
function partHref(each: ArticlePage): string {
  return `${baseUrl}article/${String(each.number)}/`;
}

/** The parts that the page links to, and its own: a part that is not
 *  linked yet (`articleLinked: false`) only on its own page. None if the
 *  page links to no other part. */
const partLinks = computed(() => {
  const shown = pages.value.filter(
    (each) => each === current.value || (each.section?.linked ?? true),
  );
  return shown.length < 2 ? [] : shown;
});
/** The next part, if it is linked. */
const nextPart = computed(() => {
  const next = current.value ? pages.value[current.value.number] : undefined;
  return next && (next.section?.linked ?? true) ? next : null;
});
const contents = computed(() =>
  page.value.flatMap((block) =>
    block.kind === "part" || block.kind === "heading" ? [block] : [],
  ),
);
/** Where the contents go: before the first heading. */
const contentsAt = computed(() =>
  page.value.findIndex(
    (block) => block.kind === "part" || block.kind === "heading",
  ),
);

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

/** A slide's heading: under the page's title, or under a part's heading on
 *  a page with more than one part. So the levels go down one at a time. */
const headingTag = computed(() =>
  page.value.some((block) => block.kind === "part") ? "h3" : "h2",
);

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

/** The dev server's post page (`?post`, ../dev-post.ts): the part as its
 *  post shows it, with the deck as a guest, as in the post. */
const postPage =
  import.meta.env.DEV && new URLSearchParams(location.search).has("post");
/** The deck is a guest in a post's page: the embed build, in a post, or
 *  the dev server's post page. Each figure goes into its box in the post. */
const host = import.meta.env.ARTICLE_EMBED || postPage;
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
 *  page. Every figure is live there, with no still. */
const postColours = computed((): PostColours => {
  const probe = document.createElement("div");
  probe.className = `${SCOPE_CLASS} ${document.documentElement.className}`;
  probe.innerHTML = '<div class="slidev-layout"></div>';
  document.body.append(probe);
  const style = getComputedStyle(probe.firstElementChild ?? probe);
  const colour = (name: string): string =>
    style.getPropertyValue(`--palette-${name}`).trim();
  const colours = {
    paper: colour("background"),
    accent: colour("accent"),
    muted: colour("muted"),
    ink: colour("ink"),
  };
  probe.remove();
  return colours;
});
const NO_STILL = {
  kind: "live",
  // a transparent GIF of 1 px
  media: {
    id: 0,
    url: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  },
  size: { width: 980, height: 552 },
} as const;
const postHtml = computed(() =>
  postContent(page.value, {
    pageUrl: new URL(
      `article/${String(props.part)}/`,
      location.origin + baseUrl,
    ),
    colours: postColours.value,
    handlingOf: () => NO_STILL,
    source,
    postOf: (other) => pages.value[other - 1]?.section?.post ?? null,
    licenses: `${baseUrl}licenses.txt`,
  }),
);
if (postPage) {
  let stopScoping: (() => void) | undefined;
  onMounted(async () => {
    // the deck's own class, as the post's loader gives it to #app
    document
      .getElementById("app")
      ?.classList.add(SCOPE_CLASS, ...document.documentElement.classList);
    stopScoping = scopeDevStyles();
    const shown = showPostPage(await postTemplate(), "STEM Talks");
    watch(
      postHtml,
      ({ title: text, content }) => {
        shown.set(text, content);
        findBoxes();
      },
      { immediate: true },
    );
  });
  onBeforeUnmount(() => {
    stopScoping?.();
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
const figureWidth = computed(() =>
  Math.min(FIGURE_MAX_WIDTH, windowSize.width.value - 2 * GUTTER),
);
const figureHeight = computed(
  () => windowSize.height.value * FIGURE_HEIGHT_SHARE,
);

const reducedMotion =
  typeof matchMedia === "function" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;
const pausedAll = ref(reducedMotion);
/** "Pause all figures": under the byline on the page, in its box in a post. */
const [DefinePauseAll, PauseAll] = createReusableTemplate();

/** A figure's props, the same on the page and in a post: all but its
 *  width. */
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

onMounted(() => {
  if (host) return;
  document.documentElement.classList.add("article-mode");
  // the page is made by script: go to the fragment once it is there
  const target = location.hash
    ? document.getElementById(location.hash.slice(1))
    : null;
  target?.scrollIntoView();
});
onBeforeUnmount(() => {
  document.documentElement.classList.remove("article-mode");
});
</script>

<template>
  <DefinePauseAll>
    <button
      type="button"
      class="article-link-button"
      :data-paused="pausedAll"
      @click="pausedAll = !pausedAll"
    >
      {{ pausedAll ? "Play all figures" : "Pause all figures" }}
    </button>
  </DefinePauseAll>
  <template v-if="host">
    <Teleport v-if="hostPauseBox" :to="hostPauseBox">
      <!-- in a .slidev-layout, as each figure is: the palette's variables
           are set there -->
      <span class="slidev-layout article-host-pause"><PauseAll /></span>
    </Teleport>
    <Teleport
      v-for="figure of hostFigures"
      :key="figure.id"
      :to="hostBoxes.get(figure.id)"
    >
      <div
        v-if="(hostWidths.get(figure.id) ?? 0) > 0"
        class="slidev-layout article-page article-host-figure"
        :style="LAYOUT_STYLE"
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
  <main
    v-else
    class="slidev-layout article-page"
    :style="LAYOUT_STYLE"
    :data-article-pages="pages.length"
    :data-article-title="title"
    :data-article-description="description ?? undefined"
    :data-article-post="post ?? undefined"
  >
    <article class="article-column">
      <p v-if="!current" class="article-prose">
        This talk has no Part {{ part }}.
        <a :href="`${baseUrl}article/1/`">Go to the start.</a>
      </p>
      <template v-for="(block, index) of page" :key="index">
        <nav
          v-if="index === contentsAt"
          class="article-contents"
          aria-label="Contents"
        >
          <p class="article-contents-title">Contents</p>
          <ol>
            <li
              v-for="entry of contents"
              :key="entry.id"
              :class="{ 'article-contents-part': entry.kind === 'part' }"
            >
              <a :href="`#${entry.id}`">{{ entry.text }}</a>
            </li>
          </ol>
        </nav>
        <header v-if="block.kind === 'title'" class="article-header">
          <p v-if="block.series" class="article-series">
            {{ block.series
            }}<template v-if="block.eyebrow"> · {{ block.eyebrow }}</template>
          </p>
          <h1 class="font-serif">{{ block.text }}</h1>
          <p v-if="block.subtitle" class="article-subtitle font-serif">
            {{ block.subtitle }}
          </p>
          <p v-if="configs.author" class="article-byline">
            <a v-if="authorUrl" :href="authorUrl">{{ configs.author }}</a>
            <template v-else>{{ configs.author }}</template>
          </p>
          <p class="article-motion"><PauseAll /></p>
        </header>
        <h2
          v-else-if="block.kind === 'part'"
          :id="block.id"
          class="article-part font-serif"
        >
          <span v-if="block.eyebrow" class="article-eyebrow">{{
            block.eyebrow
          }}</span>
          {{ block.text }}
        </h2>
        <template v-else-if="block.kind === 'heading'">
          <component
            :is="headingTag"
            :id="block.id"
            class="article-heading font-serif"
          >
            {{ block.text }}
          </component>
          <p v-if="block.history" class="article-history">
            {{ block.history }}
          </p>
        </template>
        <!-- eslint-disable vue/no-v-html -- the article text, rendered by setup/preparser.ts -->
        <div
          v-else-if="block.kind === 'prose' && block.asides.length > 0"
          class="article-with-asides"
        >
          <aside
            v-for="(aside, asideIndex) in block.asides"
            :key="asideIndex"
            class="article-aside"
          >
            <p class="article-aside-title" v-html="aside.title" />
            <div v-html="aside.text" />
          </aside>
          <div class="article-prose" v-html="block.text" />
        </div>
        <div
          v-else-if="block.kind === 'prose'"
          class="article-prose"
          v-html="block.text"
        />
        <p
          v-else-if="block.kind === 'credit'"
          class="article-credit"
          v-html="block.text"
        />
        <!-- eslint-enable vue/no-v-html -->
        <ArticleQuote
          v-else-if="block.kind === 'quote'"
          :classes="block.classes"
          :lines="block.lines"
        />
        <ArticleFigure
          v-else-if="block.kind === 'figure'"
          :id="block.id"
          v-bind="figureProps(block)"
          :width="figureWidth"
        />
      </template>
      <nav v-if="nextPart" class="article-next" aria-label="Next part">
        <a :href="partHref(nextPart)">Next: {{ partName(nextPart) }}</a>
      </nav>
      <nav v-if="partLinks.length > 0" class="article-parts" aria-label="Parts">
        <ol>
          <li v-for="each of partLinks" :key="each.number">
            <span v-if="each === current" aria-current="page">{{
              partName(each)
            }}</span>
            <a v-else :href="partHref(each)">{{ partName(each) }}</a>
          </li>
        </ol>
      </nav>
      <footer class="article-colophon">
        <a v-if="source" :href="source">Source code</a>
        <a :href="`${baseUrl}licenses.txt`">Third-party licenses</a>
      </footer>
    </article>
  </main>
</template>

<style>
/* Slidev fixes the page to the window, for slides; an article scrolls. */
html.article-mode,
html.article-mode body,
html.article-mode #app {
  height: auto;
  min-height: 100%;
  overflow: visible;
  overflow-x: hidden;
}
.slidev-layout.article-page {
  height: auto;
  min-height: 100vh;
  padding: 56px var(--gutter) 120px;
  font-size: 20px;
  line-height: 1.6;
  color: var(--palette-ink);
  background: var(--palette-background);
}
/* A figure in a post's box: no room around it; the post places the box. */
.slidev-layout.article-page.article-host-figure {
  min-height: 0;
  padding: 0;
}
.article-host-figure > .article-figure {
  margin: 0;
}
/* "Pause all figures" in a post's line: the post's type, in the line's
   colour, as on the page (.article-motion) */
.slidev-layout.article-host-pause {
  height: auto;
  padding: 0;
  font-size: inherit;
  background: none;
  color: var(--palette-muted);
}
.article-column {
  max-width: 700px;
  margin: 0 auto;
}
/* A figure may be wider than the text: it is centred on the column. So may a
   pull quote: its type is large, so even a wide line has few words, and the
   eye finds the next line (docs/article.md, "A pull quote"). */
.article-column > :is(.article-figure, .article-quote) {
  width: min(var(--figure-max-width), 100vw - 2 * var(--gutter));
  margin-left: calc(
    (100% - min(var(--figure-max-width), 100vw - 2 * var(--gutter))) / 2
  );
}
.article-header {
  text-align: left;
}
.article-header h1 {
  text-align: left;
  font-size: 2.4em;
  line-height: 1.15;
  margin: 0 0 0.3em;
}
/* The talk's title over the part's: small, as a section slide's eyebrow. */
.article-series {
  margin: 0 0 0.5em;
  font-size: 0.8em;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--palette-muted);
}
/* Two classes: a slide's subtitle rule (`.slidev-layout h1 + p`, in the
   theme and the talk) centres the line after a title, and sets its size. */
.article-header .article-subtitle {
  margin: -0.1em 0 0.6em;
  text-align: left;
  font-size: 1.35em;
  font-style: italic;
  line-height: 1.25;
}
.article-header .article-byline {
  margin: 0;
  text-align: left;
  font-size: 1em;
  line-height: inherit;
  color: var(--palette-muted);
}
.article-byline a {
  color: inherit;
}
.article-motion {
  margin: 0.4em 0 1.6em;
  font-size: 0.85em;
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
.article-contents {
  margin: 2em 0;
  font-size: 0.9em;
}
.article-contents-title {
  margin: 0 0 0.3em;
  color: var(--palette-muted);
}
.article-contents ol {
  margin: 0;
  padding-left: 1.2em;
  list-style: none;
}
.article-contents li.article-contents-part {
  margin-left: -1.2em;
  margin-top: 0.4em;
}
.article-contents a {
  color: var(--palette-ink);
}
/* The parts, on one line at the page's end: the page's own is not a link. */
.article-parts ol {
  display: flex;
  flex-wrap: wrap;
  gap: 0.2em 1.4em;
  margin: 2em 0 0;
  padding: 0;
  font-size: 0.9em;
  list-style: none;
}
/* Slidev's lists indent each item */
.article-parts li {
  margin: 0;
}
.article-parts a {
  color: var(--palette-ink);
}
.article-parts [aria-current="page"] {
  font-weight: 600;
}
/* The links to the source and the licences, small, last on the page. */
.article-colophon {
  display: flex;
  flex-wrap: wrap;
  gap: 0.2em 1.4em;
  margin: 3em 0 0;
  font-size: 0.75em;
}
.article-colophon a {
  color: var(--palette-muted);
}
/* A photo's credit, small, close under its figure. */
.article-column > .article-credit {
  margin: -1.2em 0 1.6em;
  font-size: 0.75em;
  line-height: 1.4;
  text-align: center;
  color: var(--palette-muted);
}
.article-credit a {
  color: inherit;
}
.article-next {
  margin: 3em 0 0;
  font-size: 1.1em;
}
.article-next a {
  color: var(--palette-ink);
}
.article-page h2.article-part {
  margin: 2.4em 0 0.6em;
  font-size: 1.9em;
  font-weight: 600;
  line-height: 1.2;
}
.article-eyebrow {
  display: block;
  font-family: inherit;
  font-size: 0.45em;
  letter-spacing: 0.12em;
  color: var(--palette-muted);
}
.article-page .article-heading {
  margin: 2em 0 0.5em;
  font-size: 1.45em;
  font-weight: 600;
  line-height: 1.25;
}
/* A slide's history line, close under its heading: a dateline. */
.article-page .article-heading:has(+ .article-history) {
  margin-bottom: 0.15em;
}
.article-history {
  margin: 0 0 1em;
  font-weight: 600;
}
.article-prose p {
  margin: 0 0 1em;
}
.article-prose table {
  margin: 0 0 1em;
  border-collapse: collapse;
}
.article-prose :is(th, td) {
  padding: 0.2em 1.2em 0.2em 0;
  text-align: left;
  border: 0;
}
.article-prose th {
  font-weight: 400;
  color: var(--palette-muted);
}
/* An aside: a sidenote in the margin on a wide window, a box in the text on
   a narrow one. Its paragraph holds it (../plan.ts). It comes before the
   paragraph in the page, so that it floats beside it: a float can only go
   down the page. A narrow window shows the paragraph first. */
@media (width < 1280px) {
  .article-with-asides {
    display: flex;
    flex-direction: column;
    /* the margins of a flex item do not collapse: the last one moves here */
    margin-bottom: 1em;
  }
  .article-with-asides > .article-prose {
    order: -1;
  }
  .article-with-asides > .article-aside:last-of-type {
    margin-bottom: 0;
  }
}
.article-aside {
  margin: 0 0 1em;
  padding: 0.6em 0.9em;
  border-left: 2px solid var(--palette-border);
  font-size: 0.8em;
  line-height: 1.5;
  color: var(--palette-ink);
}
.article-aside-title {
  margin: 0 0 0.2em;
  font-weight: 600;
}
.article-aside p {
  margin: 0 0 0.5em;
}
@media (min-width: 1280px) {
  .article-aside {
    float: right;
    clear: right;
    width: 250px;
    margin: 0.3em -290px 1em 0;
    padding: 0 0 0 0.9em;
  }
}
</style>
