// Each slide's article text (../comment.ts), rendered to HTML (../render.ts),
// into the slide's frontmatter as `articleText` (`RenderedPart[]`,
// ../plan.ts): the client gets it in the dev server and in a build, where Vue
// has dropped the comments.
// The comment stays in the slide's content, unchanged, so Slidev's editor
// writes it back as it was. A slide with no article text gets no key.
import { definePreparserSetup } from "@slidev/types";
import { articleCommentText, parseArticleText } from "../comment.ts";
import { renderedPart } from "../render.ts";

export default definePreparserSetup(() => [
  {
    name: "article",
    transformSlide(content: string, frontmatter: Record<string, unknown>) {
      const text = articleCommentText(content);
      if (text !== null) {
        frontmatter["articleText"] = parseArticleText(text).map(renderedPart);
      }
      return Promise.resolve(undefined);
    },
  },
]);
