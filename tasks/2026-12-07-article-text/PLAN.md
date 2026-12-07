# The article text: for readers on the web, and written by the user

**Status: done, 2026-12-07.**

## The problem

A talk can have two destinations: the talk in the room, and an article on the
web (the watch talk's, at `/article/<part>/`). The text of the article was
called the _narration_, in a comment `<!-- narration … -->`. A fresh agent
reviewed it as speech for the room. It suggested a mention of Cambridge, the
venue's city, for a text that goes to readers of Hacker News.

Why: the always-loaded `AGENTS.md` described only the talk. It said "write for
spoken delivery", and in the same list it named "the narration (the article)".
The word "narration" also means a voice that tells a story aloud. No doc said
who reads the article, and no doc said that only the user writes it.

## Options

1. **The root `AGENTS.md` describes both destinations,** with the reader of
   each. "Write for spoken delivery" holds only for the room. About 15 lines in
   a file that every session loads. It acts on the cause.
2. **`watches/docs/article.md` says who reads the article,** at its start and
   in the section on the text, and that only the user writes the text. About 5
   lines. An agent reads it before it touches the text.
3. **Rename the concept, "narration" to "article text",** in the docs and in
   the code: 268 uses in 44 files, 214 of them in code, outside `tasks/`. With
   the comment's keyword, `<!-- article … -->`. It removes the word that
   suggests a voice. A rename in the docs alone would give one thing two names.
4. **A check that flags words of the room** in the article text ("tonight",
   "this room", "Cambridge"). It finds a symptom, not the cause, and it has
   false positives.

## Decision

1, 2 and 3 (the user, 2026-12-07). Not 4.

**The term is "article text"**, the keyword `article`. "The article" is the
whole page, with its figures; "the article text" is what a slide's comment
holds. The addon is `addons/article/`, and its parser of the comment is
`comment.ts`.

**Only the user writes the speaker notes and the article text.** An agent may
draft what the speaker would say, to plan a slide, in the chat or in a task,
not in a deck file, unless the user explicitly asks. This was already in the
user's own instructions, but no project doc said it.
