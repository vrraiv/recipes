# The Recipe Box

A small static site holding the recipes we cook most, kept in one place for
easy reference. Live at recipes.vikramrai.com.

Each recipe is a markdown file in `src/content/recipes/`. The site is built
with Astro and served from Cloudflare as plain static files.

## Running it

```bash
npm install
npm run dev      # local dev server
npm run build    # static output to dist/
npm run check    # type-check and validate recipe frontmatter
```

Needs Node 22.12 or later.

## Adding a recipe

Add a file to `src/content/recipes/`. The filename becomes the URL. The
frontmatter is validated at build time, so a typo or missing field fails the
build.

```yaml
---
title: Braised Short Ribs
sortAs: Short Ribs      # optional: how it files on the A-Z index
summary: Short description of the dish.
servings: 4
prepMinutes: 20
cookMinutes: 180
tags: [mains, beef, make-ahead]
source:
  origin: own          # own | adapted | reference
updated: 2026-09-13
---
```

The index sorts alphabetically by title, ignoring a leading "The", "A" or
"An". Set `sortAs` when the dish is better filed under another word, such as
"Chili" for "The Best Vegetarian Bean Chili".

Recipes from elsewhere also get a source block and `verified`:

```yaml
source:
  origin: adapted
  publisher: Serious Eats
  author: Author Name
  url: https://example.com/the-recipe
  note: What was changed or condensed.
verified: false        # set to true once quantities are checked against the source
```

`origin: own` shows no credit line. Anything else shows a credit and a link at
the bottom of the page, and `verified: false` adds an "unverified" badge on the
index.

Body sections go in this order: `## Ingredients`, `## Method`, `## Notes`.
The stylesheet relies on that structure.

## Deploying

Cloudflare builds and deploys on every push to `main`. `npm run deploy` builds
and deploys by hand if needed.

## Privacy

Pages carry `noindex, nofollow` and outbound source links are `nofollow`, but
the site itself is public. Cloudflare Access in front of the domain would make
it private.
