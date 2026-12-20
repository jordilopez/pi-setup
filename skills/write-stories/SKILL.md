---
name: write-stories
description: >-
  Apply a project's current Storybook guidance when writing component stories.
  Use when the user says "write stories", "add a Storybook story", "document this
  component in Storybook", or when project instructions require story guidance
  before UI work. Do not install or upgrade Storybook without explicit approval.
---

# Write Storybook stories

Before writing a component or story, check whether Storybook is installed and is
version 11.0 or later. Version 11 prereleases and canary builds also qualify.
If Storybook is missing or older, stop and ask for approval before installing or
upgrading it; do not make those changes implicitly.

From the package where Storybook is installed, run this command on its own,
without truncating its output:

```sh
npx storybook skills write-stories
```

Read and follow the returned guidance for story states, imports, play functions,
and mocks. Follow the project's own story and validation requirements too.
