# Pro.st — Icon Assets (runtime)

This folder hosts the icon sets used by the [Pro.st visual builder](https://github.com/natalyaatamankina1-ai/Pro.st). The app downloads them at runtime and caches them in `localStorage` — **no icon data ships inside the app bundle**.

## Files

| File | Contents |
|---|---|
| `manifest.json` | Version + file list + upstream lucide base URL. Bump `version` when updating any file. |
| `catalog.part0.json.gz64` | Catalog meta: 25 categories + `kebabOverrides` (18 names where the naive Pascal→kebab rule differs, e.g. `Grid2x2 → grid-2x2`). |
| `catalog.part1.json.gz64` | Catalog entries 1–640: `[PascalName, categoryId, label, ruAliases, enAliases]`. |
| `catalog.part2.json.gz64` | Catalog entries 641–1280. |
| `catalog.part3.json.gz64` | Catalog entries 1281–1920. |
| `brands.json` | Inner SVG markup for 17 brand logos removed from lucide v1.x (Chrome, Figma, Github, ...). |
| `studio-icons.json` | Inner SVG markup for the 126-icon curated set used by the video studio. |

All catalog parts are gzip + base64 JSON fragments (`{version, categories?, kebabOverrides?, catalog?[]}`) — the loader decodes each part and merges: catalog arrays concatenate, categories/kebabOverrides are taken from any fragment that has them.

Icon bodies for all lucide icons are fetched on demand from the official repo:
`https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/<kebab>.svg`

The loader (`src/lib/remoteIcons.ts`) tries `raw.githubusercontent.com` first and falls back to the server-side proxy route `/api/icon-assets/[file]`.

## Updating

1. In the project sandbox run `node .scripts/gen-icon-catalog.mjs` (after a lucide upgrade), then `node .scripts/export-icon-assets.mjs`.
2. Replace the files in this folder and **bump `version`** in `manifest.json`.
3. Clients pick the new data up automatically (version-keyed localStorage cache).
