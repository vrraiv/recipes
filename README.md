# The Recipe Box

A small static site holding the recipes we cook most, kept in one place for
easy reference. Live at https://home.tailad1114.ts.net for devices
on our Tailscale network.

Each recipe is a markdown file in `src/content/recipes/`. The site is built
with Astro and served from our NAS as plain static files by Tailscale Serve.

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

## Publishing

```bash
npm run deploy
```

This builds the site and copies it to the `recipes` shared folder on the NAS
(`\\home\recipes`), which Tailscale Serve hands out to the tailnet. A failed
build copies nothing. The site is up whenever the NAS is on.

The one-time setup on the NAS: create the `recipes` shared folder, give the
system internal user `tailscale` read-only access to it, then over SSH:

```bash
sudo tailscale serve --bg /volume1/recipes
```

## Privacy

The site is not on the public internet. Only devices signed in to our tailnet
can reach it; a device on the home Wi-Fi without Tailscale cannot.
