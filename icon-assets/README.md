# Pro.st — Icon Assets (runtime)

This folder hosts the icon sets used by the [Pro.st visual builder](https://github.com/natalyaatamankina1-ai/Pro.st). The app downloads them at runtime and caches them in `localStorage` — **no icon data ships inside the app bundle**.

## Files

| File | Contents |
|---|---|
| `manifest.json` | Version + file list + upstream lucide base URL. Bump `version` when updating any file. |
| `catalog.json.gz64` | Icon catalog: 25 categories, 1920 entries `[PascalName, categoryId, label, ruAliases, enAliases]` + `kebabs` name map. Gzipped + base64. |
| `brands.json` | Inner SVG markup for 17 brand logos removed from lucide v1.x (Chrome, Figma, Github, ...). |
| `studio-icons.json` | Inner SVG markup for the 126-icon curated set used by the video studio. |

Icon bodies for all lucide icons are fetched on demand from the official repo:
`https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/<kebab>.svg`

## Updating

1. In the project sandbox run `node .scripts/gen-icon-catalog.mjs` (after a lucide upgrade), then `node .scripts/export-icon-assets.mjs`.
2. Replace the files in this folder and **bump `version`** in `manifest.json`.
3. Clients pick the new data up automatically (version-keyed cache).
