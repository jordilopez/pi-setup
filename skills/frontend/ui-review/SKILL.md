---
name: ui-review
description: >-
  Create a rendered Storybook review of components and their states. Use when
  the user says "review the UI", "show me the components", "show these stories",
  "review the changed components", or otherwise asks to see UI changes in
  Storybook. Clarify ambiguous review requests before choosing this workflow.
  Review the requested or affected stories, not a text-only list. Do not install
  or upgrade Storybook without the approval described below.
---

# UI review

Run this skill yourself when the user asks for a review, or to see or be shown
components, stories, or their states in Storybook. It creates a Storybook review,
a page that shows them rendered, with the stories a UI change affects or the
components and stories the user asks to see.

If a request such as "review the UI" is ambiguous, ask whether the user wants a
rendered Storybook review or another kind of review before proceeding. Do not
substitute a story display for a requested accessibility, design, or code review.

## Prerequisites

1. Storybook must be installed in the project. Invoke the `/storybook-init` skill
   to set up Storybook only after the user explicitly approves its installation,
   whether this skill was invoked directly or selected for a natural-language request.
2. Storybook must be 11.0 or later. An 11.0 prerelease (`11.0.0-alpha.x`,
   `-beta.x` or `-rc.x`) or a canary build (`0.0.0-pr-*`) also counts. Invoke
   the `/storybook-upgrade` skill only after the user explicitly approves the
   upgrade; approval to install Storybook does not by itself approve an upgrade.

If a required setup or upgrade skill is unavailable, explain the blocker and
ask the user how to proceed; do not install or upgrade Storybook implicitly.

Run the Storybook dev server and every Storybook CLI command from the same
working directory: the package where Storybook is installed (in a monorepo
often a leaf package such as `packages/ui`).

Run `npx storybook skills ui-review` in a command of its own, without `head` or
`tail`, and read its output. Follow its instructions for using the running
Storybook dev server, finding the stories to show for a change or for the
components the user names, and creating their review.

When you create a review, end your final answer with the three lines `review
create` prints, unchanged, and mention the review link nowhere else in it.
