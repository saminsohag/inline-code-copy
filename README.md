# Inline Code Copy

Inline Code Copy is an Obsidian plugin that adds a compact copy button to inline code snippets.

The button appears on hover, stays keyboard-accessible, and copies the exact inline code text to the clipboard.

## Features

- Instant hover button for inline code snippets.
- Compact overlay button aligned to the right side of each inline code item.
- Clipboard copy support with user feedback.
- Print/PDF-safe styling (copy button is hidden during export).
- Works in Reading View and Live Preview rendered markdown.

## Installation (Manual)

1. Build the plugin from this repository:
   - `npm install`
   - `npm run build`
2. Copy the following files to your vault plugin folder:
   - `main.js`
   - `manifest.json`
   - `styles.css`
3. Destination folder:
   - `YourVault/.obsidian/plugins/inline-code-copy/`
4. In Obsidian:
   - Open `Settings -> Community plugins`
   - Select `Reload plugins`
   - Enable `Inline Code Copy`

## Development

- Install dependencies: `npm install`
- Development watch: `npm run dev`
- Lint: `npm run lint`
- Full quality check: `npm run check`

## Compatibility

- Minimum Obsidian version: `1.5.0`
- Desktop and mobile compatible (`isDesktopOnly: false`)

## Release Checklist

1. Update version in `manifest.json` and `package.json`.
2. Update `versions.json` with:
   - `"new-version": "minimum-obsidian-version"`
3. Run quality checks:
   - `npm run check`
4. Build release assets:
   - `npm run build`
5. Create a GitHub release with tag matching the plugin version (example: `1.0.1`).
6. Upload release assets:
   - `manifest.json`
   - `main.js`
   - `styles.css`
7. Submit/update plugin entry in [`obsidianmd/obsidian-releases`](https://github.com/obsidianmd/obsidian-releases) following the official plugin guidelines.
