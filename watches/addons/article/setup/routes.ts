// The article: the talk as a page for each part, with the article text and live
// figures (views/ArticlePage.vue), at /article/1/, /article/2/ and so on;
// /article goes to the first. It needs no change to the talk's own routes:
// the slides stay at /1, /2, and so on.
//
// A page's address ends with a slash, as on a static host, where the page is
// article/<part>/index.html: the article text's relative links (`../2/`) resolve
// against it. So the router sends /article/2 to /article/2/, with its query
// and its #anchor (../../../docs/article.md, "The pages").
import { defineRoutesSetup } from "@slidev/types";
import type { RouteRecordRaw } from "vue-router";

const articleRoutes: RouteRecordRaw[] = [
  { path: "/article", redirect: "/article/1/" },
  {
    path: "/article/:part(\\d+)",
    strict: true,
    redirect: (to) => `${to.path}/`,
  },
  {
    name: "article",
    path: "/article/:part(\\d+)/",
    strict: true,
    component: () => import("../views/ArticlePage.vue"),
    props: (route) => ({
      part: Number(route.params["part"]),
    }),
  },
];

// Only on the dev server and in the embed build: the published deck has no
// article page, because the article is its posts on the blog (one format,
// ../../../docs/article.md, "The deck's site").
export default defineRoutesSetup((routes) =>
  import.meta.env.DEV || import.meta.env.ARTICLE_EMBED
    ? [...articleRoutes, ...routes]
    : routes,
);
