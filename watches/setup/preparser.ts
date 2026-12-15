// Each slide's handout text (../handout/text.ts), into the slide's
// frontmatter as `handoutText` (`TEXT_KEY`), on the dev server only: the
// handout page reads it there (../handout/HandoutPage.vue), and the client
// gets no comments. A build gets nothing: the PDF tool reads slides.md.
// The comment stays in the slide's content, unchanged, so Slidev's editor
// writes it back as it was. A slide with no handout text gets no key.
import { definePreparserSetup } from "@slidev/types";
import { TEXT_KEY, handoutCommentText } from "../handout/text.ts";

export default definePreparserSetup(({ mode }) =>
  mode === "dev"
    ? [
        {
          name: "handout",
          transformSlide(
            content: string,
            frontmatter: Record<string, unknown>,
          ) {
            const text = handoutCommentText(content);
            if (text !== null) frontmatter[TEXT_KEY] = text;
            return Promise.resolve(undefined);
          },
        },
      ]
    : [],
);
