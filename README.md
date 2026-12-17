# Xynomorph Dancing School

A dance school for xenomorphs, built with AEM Edge Delivery Services.

## Authored blocks

`morph-classes` rows contain **name | time | description | shape**. Supported shapes
are `contemporary`, `hiphop`, `ballet`, and `social`. Selecting a class updates its
description and highlights matching classes in `timetable`. Animation pauses
offscreen and respects reduced-motion preferences.

`timetable` rows contain **day | time | class | studio**. Class names must match
the names in `morph-classes` to be highlighted. Missing cells are left blank and
extra cells are ignored. Missing or unsupported shapes use `contemporary`.

Page content is authored separately in da.live at `/`, `/nav`, and `/footer`.
Preview and publish all three pages after importing the supplied HTML. Pushing
code to `main` does not publish content. The installed AEM CLI does not provide
an `aem content push` command.

The supplied ZIP's `content/` folder is an authoring source, not a local content
override: `aem up` still uses previewed backend content. In da.live, recreate
each block using the row and column order above if HTML import is unavailable.
Do not copy the content files into the served repository.

## Environments
- Preview: https://main--xenodance--hydralien.aem.page/
- Live: https://main--xenodance--hydralien.aem.live/

## Documentation

Before using the aem-boilerplate, we recommend you to go through the documentation on https://www.aem.live/docs/ and more specifically:
1. [Developer Tutorial](https://www.aem.live/developer/tutorial)
2. [The Anatomy of a Project](https://www.aem.live/developer/anatomy-of-a-project)
3. [Web Performance](https://www.aem.live/developer/keeping-it-100)
4. [Markup, Sections, Blocks, and Auto Blocking](https://www.aem.live/developer/markup-sections-blocks)

## Installation

```sh
npm i
```

## Linting

```sh
npm run lint
```

## Local development

1. Create a new repository based on the `aem-boilerplate` template
1. Add the [AEM Code Sync GitHub App](https://github.com/apps/aem-code-sync) to the repository
1. Install the [AEM CLI](https://github.com/adobe/helix-cli): `npm install -g @adobe/aem-cli`
1. Start AEM Proxy: `aem up` (opens your browser at `http://localhost:3000`)
1. Open the `xenodance` directory in your favorite IDE and start coding :)

Use Node.js 24 LTS for the current CLI and lint tooling.
