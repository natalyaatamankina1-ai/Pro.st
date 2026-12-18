# Pro.st — Icon Assets (runtime)

This folder hosts the icon sets used by the [Pro.st visual builder](https://github.com/natalyaatamankina1-ai/Pro.st). The app downloads them at runtime and caches them in `localStorage` — **no icon data ships inside the app bundle**.

## Files

| File | Contents |
|---|---|
| `manifest.json` | Version + file list + upstream lucide base URL. Bump `version` when updating any file. |
| `catalog.part1.json.gz64` | Icon catalog, part 1: 25 categories, `kebabs` name map, entries 1–640 (`[PascalName, categoryId, label, ruAliases, enAliases]`). Gzipped + base64. |
| `catalog.part2.json.gz64` | Icon catalog, part 2: entries 641–1280. |
| `catalog.part3.json.gz64` | Icon catalog, part 3: entries 1281–1920. |
| `brands.json` | Inner SVG markup for 17 brand logos removed from lucide v1.x (Chrome, Figma, Github, ...). |
| `studio-icons.json` | Inner SVG markup for the 126-icon curated set used by the video studio. |

Icon bodies for all lucide icons are fetched on demand from the official repo:
`https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/<kebab>.svg`

The app first tries `raw.githubusercontent.com`; if unreachable it falls back to the server-side proxy route `/api/icon-assets/[file]` (see `src/lib/remoteIcons.ts`).

## Updating

1. In the project sandbox run `node .scripts/gen-icon-catalog.mjs` (after a lucide upgrade), then `node .scripts/export-icon-assets.mjs`.
2. Replace the files in this folder and **bump `version`** in `manifest.json`.
3. Clients pick the new data up automatically (version-keyed cache).
