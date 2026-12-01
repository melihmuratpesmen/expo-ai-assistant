# Example app (Expo Go · SDK 58)

Playground for `expo-ai-assistant`. Targets **Expo SDK 58** so it opens in the current Expo Go store build. Running it locally needs Node.js 22.13 or newer.

Offline by default via `createMockTransport()` — no API key required.

Try **“Show a table”** / **“summary”** suggestions to see tool cards + `AiDataTable`. Use the **Dark / Light** toggle in the chrome.

The header shows the **library** version (from the root `package.json`). If Expo Go still shows an older number, force-quit and scan the QR again.

The example has its own version (`example/package.json`, `app.json`). Demo-only changes are published as an EAS Update and do not need a library release.

## Try without cloning

Scan with **Expo Go (SDK 58)**:

<p align="center">
  <a href="https://expo.dev/@melihpesmen/expo-ai-assistant-example">
    <img
      src="https://qr.expo.dev/eas-update?projectId=645b533c-f76d-4c2d-a725-a7420b210ce7&runtimeVersion=exposdk%3A58.0.0&channel=preview"
      alt="Scan to open expo-ai-assistant demo in Expo Go"
      width="220"
      height="220"
    />
  </a>
</p>

- Project: [expo.dev/@melihpesmen/expo-ai-assistant-example](https://expo.dev/@melihpesmen/expo-ai-assistant-example)
- Published updates: [expo.dev → expo-ai-assistant-example → Updates](https://expo.dev/accounts/melihpesmen/projects/expo-ai-assistant-example/updates) (open the latest one on the **preview** channel to force it)
- Manual URL (Expo Go → Enter URL):

```text
exp://u.expo.dev/645b533c-f76d-4c2d-a725-a7420b210ce7?runtime-version=exposdk%3A58.0.0&channel-name=preview
```

If the app looks stale after a publish: force-quit Expo Go, reopen the latest update from the updates page above (or shake device → Reload). Expo Go caches projects; git push alone does not refresh the phone.

## Run locally

```bash
cd example
npm install
npm run start:go
```

From repo root:

```bash
npm run example:go
```

Then open with **Expo Go (SDK 58)** on the same Wi‑Fi (QR is in the terminal, not `localhost`).

## Web demo

The [live demo](https://melihmuratpesmen.github.io/expo-ai-assistant/demo/) is this app exported for the web. Web is experimental — see the [web guide](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/web/).

```bash
cd example
npm run web          # dev server in the browser
npm run export:web   # static export to dist/
```

`export:web` clears `EXPO_PUBLIC_OPENAI_API_KEY`, so the export always uses the mock transport. The docs site builds it under `/expo-ai-assistant/demo` (`EXPO_BASE_URL`, read by `app.config.js`).

URL parameters (web only):

| Param | Values | Effect |
|-------|--------|--------|
| `surface` | `full` (default), `floating`, `sheet`, `modal`, `history` | Opens that tab |
| `theme` | `light`, `dark` | Colour scheme |
| `embed` | `1` | Hides the demo header (the docs site shows the app in a phone frame) |

Example: `…/demo/?surface=sheet&theme=dark`

## Live OpenAI-compatible backend

```bash
EXPO_PUBLIC_OPENAI_API_KEY=sk-...
# optional:
EXPO_PUBLIC_OPENAI_MODEL=gpt-4o-mini
EXPO_PUBLIC_OPENAI_BASE_URL=https://api.openai.com/v1
```

## Tabs

| Tab | Surface |
|-----|---------|
| Full page | `expo-ai-assistant/full-page` |
| Floating | FAB + `onExpand` → bottom-sheet (host composition) |
| Sheet | `expo-ai-assistant/bottom-sheet` |
| Modal | `expo-ai-assistant/modal` |
| History | conversation list (mock sessions) |

## Republish hosted demo (maintainers)

```bash
# from repo root
npm run example:publish
```

Publishes an EAS Update on channel `preview` (runtime `exposdk:58.0.0`, Expo Go SDK 58). The README QR always points at the latest update on that channel.

## Dev notes

- Linked via `"expo-ai-assistant": "file:.."`
- Metro resolves the library's TypeScript source through the `expo-ai-assistant-source` exports condition (see `metro.config.js`), so no `npm run build` is needed while developing
- Library edits hot-reload in local Expo Go
- `EXPO_PUBLIC_OPENAI_API_KEY` is inlined into the bundle — fine for local testing, never for a published build

## Troubleshooting

| Problem | Fix |
|---------|-----|
| “Project is incompatible with this version of Expo Go” | Example is SDK **58**. Update Expo Go. |
| “Node.js is outdated and unsupported” | Use Node.js 22.13 or newer (`nvm use 24`) |
| QR / connection fails on Wi‑Fi (local) | `npx expo start --go --tunnel` |
| Blank / red box after open | Shake device → Reload; or restart Metro with `-c` |
