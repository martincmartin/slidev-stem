# The request

From the user, 2026-12-08, after a discussion of hosting options:

> Create the task, let's try getting part 2 into a draft post. Ideally with
> the globe rotation & watch minute hand sweep, as well as the ships and wind
> animations.

Context from the same conversation:

- The blog is martincmartin.com, on WordPress.com, now on the Personal plan
  with hosting features active. The user wants WordPress's comments and
  trackbacks for the article.
- The post is written through WordPress's REST API, with the user name and
  application password in 1Password's item "WordPress application password".
  A separate user with fewer rights was discussed and put off.
- The script creates a **draft** and never changes a post's status. The user
  publishes by hand.
- Later, not in this task: a GitHub Action that updates the post on a push,
  with the user's approval before it changes a published post; Part 1.
