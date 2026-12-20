---
name: component-docs
description: >-
  Look up a project's existing components, props, and usage examples with Storybook.
  Use when the user says "find a component", "what props does this component have",
  "how do I use this component", or when project instructions require checking
  components before UI work. Read component source instead when a compatible
  Storybook is unavailable; do not install or upgrade Storybook without approval.
---

# Component documentation

Before reading component source, check whether Storybook is installed and is
version 11.0 or later. Version 11 prereleases and canary builds also qualify.
If Storybook is missing or older, read the component source instead. Do not
install or upgrade Storybook without explicit user approval.

From the package where Storybook is installed, run this command on its own and
read its complete output:

```sh
npx storybook skills component-docs
```

Follow the returned instructions to discover components, their props, and usage
examples. Reuse suitable existing components rather than creating duplicates.
