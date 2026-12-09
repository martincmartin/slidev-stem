// The article text in HTML, as the page and the post show it: each block's
// Markdown rendered (`MARKDOWN`, ./comment.ts), and a figure's alt text as
// plain text. In Node only, so that the client has no Markdown renderer: the
// preparser (setup/preparser.ts) and the post's tool.
import { MARKDOWN } from "./comment.ts";
import type { ArticleTextPart } from "./comment.ts";
import type { RenderedPart } from "./plan.ts";

/** HTML's text, with the entities that the Markdown renderer writes as
 *  characters. */
function unescapeHtml(html: string): string {
  return html
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
}

/** Inline Markdown as plain text on one line, as an attribute needs it: its
 *  marks rendered and dropped (`_stud_` is "stud"), so that a screen reader
 *  does not read them. */
export function plainText(markdown: string): string {
  const text = unescapeHtml(
    MARKDOWN.renderInline(markdown).replaceAll(/<[^>]*>/g, ""),
  );
  return text.replaceAll(/\s+/g, " ").trim();
}

/** A part of a slide's article text, in HTML. */
export function renderedPart(part: ArticleTextPart): RenderedPart {
  return {
    clicks: part.clicks,
    noFigure: part.noFigure,
    blocks: part.blocks.map((block) => {
      switch (block.kind) {
        case "prose":
          return { kind: "prose", text: MARKDOWN.render(block.markdown) };
        case "aside":
          return {
            kind: "aside",
            title: MARKDOWN.renderInline(block.title),
            text: MARKDOWN.render(block.markdown),
          };
        case "credit":
          return {
            kind: "credit",
            text: MARKDOWN.renderInline(block.markdown),
          };
        case "quote":
          return {
            ...block,
            lines: block.lines.map((line) => MARKDOWN.renderInline(line)),
          };
        case "figure":
          return {
            ...block,
            alt: block.alt === null ? null : plainText(block.alt),
          };
        case "endcaptions":
          return block;
      }
    }),
  };
}
