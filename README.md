# JP Davalos Portfolio 2.0

Personal portfolio site built with Astro and MDX content collections.

## Stack

- Astro 5
- TypeScript
- Tailwind CSS 4 (via Vite plugin)
- MDX content collections
- Biome (lint/format)

## Local Setup

### Prerequisites

- Node.js 20+ (LTS recommended)
- pnpm

### Install and Run

```bash
pnpm install
pnpm dev
```

Dev server runs at `http://localhost:4321`.

## Scripts

| Command | Purpose |
| :-- | :-- |
| `pnpm dev` | Start local Astro dev server (`NODE_ENV=development`) |
| `pnpm build` | Build static production output to `dist/` |
| `pnpm preview` | Preview the built site locally |
| `pnpm lint` | Run all lint checks (`lint:biome` then `lint:astro`) |
| `pnpm lint:biome` | Run Biome on JS/TS/CSS/MDX and config files (excludes `.astro`) |
| `pnpm lint:astro` | Run `astro check` for `.astro` and framework diagnostics |
| `pnpm check` | Alias for `astro check` (backward compatibility) |
| `pnpm format` | Apply Biome formatting to JS/TS/CSS/MDX and config files |

## Project Layout

```text
src/
  components/      UI components (cards, nav, sections, SEO)
  content/         MDX entries for projects and experience
  layouts/         Shared page layout
  lib/             Collection schemas, sorting, image helpers
  pages/           Route files
public/
  demos/           Poster images
  JP_Davalos_Resume.pdf
```

## Route Map

- `/` Home (hero, selected work, experience snapshot, contact)
- `/projects` All projects
- `/projects/[slug]` Project detail pages (generated from `src/content/projects/*.mdx`)
- `/experience` One timeline page; each role has an `id` equal to its slug (`/experience#<slug>`). Old tab and detail URLs 301 here (`public/_redirects`)
- `/contact`

## Content Model

Collections are defined in `src/lib/collections.ts` and exported from `src/content.config.ts`.

### `projects` collection

Each file in `src/content/projects/*.mdx` must include:

| Field | Type | Notes |
| :-- | :-- | :-- |
| `title` | `string` | Required |
| `date` | `string` | `YYYY-MM` or `YYYY-MM-DD` |
| `featured` | `boolean` | Drives home page selection priority |
| `summary` | `string` | Single line only |
| `stack` | `string[]` | At least 1 item |
| `techStack` | `{ sections: { title, items: { name, description }[] }[] }` | Optional, detail-page structured stack section |
| `highlights` | `string[]` | Up to 3 items |
| `poster` | `string` | Path in `public/` (e.g. `/demos/posters/foo.webp`) |
| `links` | `{ label, url }[]` | At least 1 valid URL |

### `experience` collection

Each file in `src/content/experience/*.mdx` must include:

| Field | Type | Notes |
| :-- | :-- | :-- |
| `role` | `string` | Required |
| `org` | `string` | Required |
| `shortOrg` | `string` | Optional, shorter org name shown on `/experience` |
| `takeaway` | `string` | Single line; the first line of a main role, or the text of a smaller row |
| `location` | `string` | Optional, shown next to the dates of a main role |
| `logo` | `string` | Optional, file name in `src/assets/logos/` (one-colour SVG) |
| `project` | `string` | Optional, project slug shown as a link card under the role |
| `projectCta` | `string` | Optional, link text on that card, e.g. `The tool from this research` |
| `type` | `industry \| research \| leadership` | Required |
| `start` | `string` | `YYYY-MM` |
| `end` | `string` | `YYYY-MM`, required when `present` is not `true` |
| `present` | `boolean` | Set `true` for current roles, then omit `end` |
| `featured` | `boolean` | `true` puts the role in the `/experience` timeline; `false` makes it a one-line row |
| `stack` | `string[]` | At least 1 item |
| `highlights` | `string[]` | At least 1 item; shown when a main role is opened |
| `links` | `{ label, url }[]` | Optional |

Validation rule: each entry must provide exactly one of `end` or `present: true`.

### Slugs and Sorting

- Slugs are derived from MDX filenames.
- Projects are sorted newest-first by `date`.
- Experience is sorted newest-first by `start`.

### Media Conventions for Project Cards

For each `poster` image, add responsive variants in `public/demos/posters/`:

- `name-640.webp`
- `name-960.webp`
- `name-1280.webp`
- `name.webp` (full-size source)

Also register the base poster dimensions in `src/lib/posterImages.ts` so generated `srcset` metadata has correct width/height.

## Deploy (Cloudflare Workers)

This repo uses the `@astrojs/cloudflare` adapter and deploys as a Cloudflare Worker.

### Pre-deploy checks

```bash
pnpm lint:biome
pnpm lint:astro
pnpm build
```

### Local Worker preview

```bash
pnpm preview
```

### Deploy from local machine

```bash
pnpm deploy
```

### GitHub Actions deployment

The workflow at `.github/workflows/deploy-cloudflare.yml` deploys on pushes to `main`.

Required repository secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

### Wrangler config

Runtime configuration lives in `wrangler.jsonc`.

If your deployment logs include `Invalid binding "SESSION"`, add a KV binding named `SESSION` in `wrangler.jsonc` and in your Cloudflare account.
