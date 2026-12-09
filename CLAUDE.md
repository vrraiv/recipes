# Working in this repo

A private family recipe site. Astro 7, static output, served from the NAS to
the tailnet by Tailscale Serve. Not on the public internet. No framework integrations, no CSS framework, no client
JavaScript — keep it that way unless there's a concrete reason not to.

## Build

The scaffold is compiled and building clean on Astro 7. Setup is just:

```bash
npm install && npm run build
```

Requires Node 22.12+ (Astro 7's floor). Notes on the content-collections API (`src/content.config.ts`): it uses
the `glob` loader, `render()` from `astro:content`, and `entry.id` (not the
older `entry.slug`). Zod comes from `astro/zod`, not re-exported from
`astro:content` — that re-export is deprecated as of Astro 7 and goes away in
Astro 8. The schema is on zod v4, so use the top-level string formats
(`z.url()`), not the deprecated chained methods (`z.string().url()`). When
bumping Astro, check the current docs rather than assuming.

## What matters here

**The markdown files are the product.** Everything in `src/pages` and
`src/styles` exists to render `src/content/recipes/*.md` legibly. When a change
could be made either in content or in code, prefer content.

**This gets read on a phone in a kitchen.** Large type, high contrast, no hover
dependencies, no layout that needs two hands. Don't shrink the body text.
Don't add animation.

**Fail at build time, not at read time.** The Zod schema in
`src/content.config.ts` is deliberately strict. When adding a field, add it to
the schema too. A missing quantity should break the build, not silently render
an incomplete recipe.

## Adding recipes from other sources

Always fill in the `source` block with `origin`, `publisher`, and `url`.

Write the method in condensed original wording — the useful sequence of
operations, not the author's prose. Do not copy headnotes, technique essays, or
descriptive passages from the source. Ingredient quantities are facts and can be
transcribed directly.

If a quantity can't be verified from the source, set `verified: false` and mark
the gap inline with a backticked `SOMETHING_TK` placeholder rather than guessing
a plausible number. An invented quantity in a recipe is worse than a visible
hole.

Treat aggregator and third-party copies as unverified even when they look
complete. The waffle recipe was first drafted from one, which was both missing
the flour weight and wrong about the buttermilk by 45 g — enough to change the
batter. Confirm against the publisher or against a copy the user supplies before
flipping `verified` to true.

## House style for recipe markdown

- Set `sortAs` in frontmatter to the dish noun ("Chili", "Cornbread") when the
  title leads with an adjective or flourish. The index sorts by it and ignores
  a leading The/A/An otherwise.
- Body sections in order: intro, `## Ingredients`, `## Method`, `## Notes`.
- The `summary` frontmatter field and the intro are both short, plain-English
  descriptive sentence fragments — what the dish is, nothing more. No cute
  paragraph, no explanation of the recipe's distinguishing features or the
  reasoning behind it. Anything worth saying about technique or trade-offs
  belongs in `## Notes`.
- Ingredients as an unordered list, quantity first, prep state after the comma
  (`150 g unsalted butter, cubed and softened`).
- Method as an ordered list. Lead each step with a bolded imperative phrase.
- Metric first. This is a Canadian kitchen.
- Notes cover substitutions, make-ahead, storage, and equipment workarounds.
- Write plainly. No "simply", no "perfect", no food-blog throat-clearing.

## Publishing

There is no CI. The site is served by Tailscale Serve on the Synology NAS
(tailnet name `home`) from its `recipes` shared folder (`/volume1/recipes`,
`\\home\recipes` from Windows), at https://home.tailad1114.ts.net. Only devices
on the tailnet can reach it.

`npm run deploy` is the publish: it builds, then mirrors `dist/` to
`\\home\recipes` with robocopy. It is a true mirror (`/MIR`), so files removed
from `dist/` are removed from the NAS too. If the build fails, nothing is
copied and the live site is unchanged. The NAS must be on and `\\home`
reachable from this PC.

The Serve mapping lives on the NAS and persists across reboots. If it is ever
lost, restore it over SSH on the NAS:

```bash
sudo tailscale serve --bg /volume1/recipes
```

The NAS's internal `tailscale` user needs Read-only permission on the
`recipes` shared folder (DSM: Shared Folder > Edit > Permissions > System
internal user); without it every URL returns 403.
