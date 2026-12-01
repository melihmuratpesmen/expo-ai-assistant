<p align="center">
  <a href="https://melihmuratpesmen.github.io/expo-ai-assistant/">
    <img src="https://raw.githubusercontent.com/melihmuratpesmen/expo-ai-assistant/main/docs/brand/logo.svg" alt="" width="72" height="72" />
  </a>
</p>

<h1 align="center">expo-ai-assistant</h1>

<p align="center">
  <b>An AI assistant for your app, on your own backend.</b><br />
  A chat UI kit for <b>Expo</b> and <b>React Native</b>: streaming replies, tool calls<br />
  and four ready-made surfaces — full page, floating button, bottom sheet and modal.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/expo-ai-assistant"><img src="https://img.shields.io/npm/v/expo-ai-assistant.svg?color=0166FE&label=npm" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/expo-ai-assistant"><img src="https://img.shields.io/npm/dm/expo-ai-assistant.svg?color=0166FE" alt="downloads" /></a>
  <a href="https://github.com/melihmuratpesmen/expo-ai-assistant/actions/workflows/ci.yml"><img src="https://github.com/melihmuratpesmen/expo-ai-assistant/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/platforms-iOS%20%7C%20Android-0B1220" alt="iOS, Android" />
  <a href="#try-it"><img src="https://img.shields.io/badge/Expo%20Go-ready-000020?logo=expo" alt="Expo Go ready" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/npm/l/expo-ai-assistant.svg?color=0B1220" alt="MIT license" /></a>
</p>

<p align="center">
  <a href="https://melihmuratpesmen.github.io/expo-ai-assistant/demo/"><b>Live demo</b></a> ·
  <a href="https://melihmuratpesmen.github.io/expo-ai-assistant/getting-started/introduction/"><b>Documentation</b></a> ·
  <a href="https://melihmuratpesmen.github.io/expo-ai-assistant/reference/exports/"><b>API</b></a> ·
  <a href="https://melihmuratpesmen.github.io/expo-ai-assistant/comparison/"><b>Comparison</b></a> ·
  <a href="./example/README.md"><b>Example app</b></a>
</p>

<p align="center">
  <a href="https://melihmuratpesmen.github.io/expo-ai-assistant/demo/">
    <img src="https://raw.githubusercontent.com/melihmuratpesmen/expo-ai-assistant/main/docs/media/hero.png" alt="expo-ai-assistant on three phones: a full-page chat with a tool card and a student table in light mode, and the modal and bottom-sheet surfaces in dark mode" width="100%" />
  </a>
</p>

---

## Why

An in-app assistant needs more than a text field and a list: a reply that streams without
re-rendering the whole conversation, a stop button that really aborts the request, a composer that
stays above the keyboard on iOS and Android, tool output that is more than raw JSON, and a way in
from wherever the user is. **expo-ai-assistant** ships those as finished surfaces over one shared
core, and leaves the model and the backend to you.

```tsx
<AiAssistantProvider config={{ transport }}>
  <AiChatScreen />
</AiAssistantProvider>
```

<table>
  <tr>
    <td align="center" width="33%">
      <img src="https://raw.githubusercontent.com/melihmuratpesmen/expo-ai-assistant/main/docs/media/demo-full-page.gif" alt="Full-page chat in the example app: a streamed reply with a tool card and a table" width="100%" /><br />
      <sub><b>Full page</b><br />streaming · tool cards · follow-up chips</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://raw.githubusercontent.com/melihmuratpesmen/expo-ai-assistant/main/docs/media/demo-floating.gif" alt="Floating assistant button in the example app: a quick question handed over to a larger chat" width="100%" /><br />
      <sub><b>Floating button</b><br />quick input · hand-off to a sheet</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://raw.githubusercontent.com/melihmuratpesmen/expo-ai-assistant/main/docs/media/demo-sheet.gif" alt="Bottom-sheet chat in the example app opened over a screen" width="100%" /><br />
      <sub><b>Bottom sheet</b><br />quick ask over any screen</sub>
    </td>
  </tr>
</table>

<p align="center"><sub>Recorded from the example app in Expo Go. Replies come from the offline mock transport (<code>createMockTransport()</code>), not a model.</sub></p>

## Features

|                 |                                                                                                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Surfaces**    | Full page with a history screen · floating button with a compact panel · bottom sheet · modal (card or fullscreen) · each a separate entry point                                      |
| **Backends**    | OpenAI-compatible Chat Completions · any Server-Sent Events API · Vercel AI SDK routes · your own `AiTransport` · mock transport for demos and tests · optional on-device history     |
| **Streaming**   | Tokens applied once per frame · memoized bubbles · selective subscriptions · stick-to-bottom list with "jump to latest" · stop and regenerate · "Thinking" panel for reasoning deltas |
| **Tool calls**  | OpenAI tool calling that runs on the device · tool cards · arrays as a paginated table, objects as key/value · your own card bodies by tool name or `type`                            |
| **Chat UX**     | Retry · edit & resend · 👍 / 👎 feedback · follow-up chips · app context sent with each request · composer accessories · one conversation shared across surfaces by `chatId`          |
| **Composer**    | Stays above the keyboard on iOS and Android (with a fallback for Expo Go on Android) · stays editable while a reply streams; the send button turns into stop until the reply ends     |
| **Design**      | Light / dark theme tokens · custom fonts · every visible and accessibility label in `strings` · render slots · lifecycle callbacks · headless hooks and primitives                    |
| **Engineering** | TypeScript · no native code of its own (runs in Expo Go) · `@gorhom/bottom-sheet` only in the bottom-sheet entry, checked in CI · Jest + Testing Library suite                        |

## Installation

```bash
npx expo install expo-ai-assistant react-native-gesture-handler react-native-reanimated react-native-safe-area-context react-native-keyboard-controller @expo/vector-icons
```

Then add the optional peers you need:

```bash
npx expo install @gorhom/bottom-sheet                     # bottom-sheet surface
npx expo install react-native-markdown-display punycode   # markdown in replies
npx expo install expo-clipboard                            # copy action
```

Wrap your app once in `GestureHandlerRootView` and `KeyboardProvider` (and `SafeAreaProvider`), and
put chat trees inside `AiAssistantProvider`. Bare React Native apps also add the Reanimated /
worklets Babel plugin and Expo modules (for `@expo/vector-icons`).
→ [Installation guide](https://melihmuratpesmen.github.io/expo-ai-assistant/getting-started/installation/)

| Peer                                                      | Range                  | Required?                                             |
| --------------------------------------------------------- | ---------------------- | ----------------------------------------------------- |
| `react`, `react-native`                                   | `>=18.0.0`, `>=0.73.0` | Yes, every entry                                      |
| `react-native-gesture-handler`, `react-native-reanimated` | `>=2.14.0`, `>=3.6.0`  | Yes, every entry                                      |
| `react-native-safe-area-context`                          | `>=4.0.0`              | Yes, every entry                                      |
| `react-native-keyboard-controller`                        | `>=1.14.0`             | Yes, every entry (keyboard-aware composer)            |
| `@expo/vector-icons`                                      | `>=14.0.0`             | Yes, every entry (default icons)                      |
| `@gorhom/bottom-sheet`                                    | `>=5.0.0`              | Only for `expo-ai-assistant/bottom-sheet`             |
| `react-native-markdown-display` (+ `punycode`)            | `>=7.0.0`              | Optional: markdown in replies (plain text without it) |
| `expo-clipboard`                                          | `>=7.0.0`              | Optional: the copy action uses it if installed        |

> [!NOTE]
> `react-native-markdown-display` depends on `markdown-it@10`, which imports `punycode` without
> declaring it. On Expo SDK 58 the bundle fails with "Unable to resolve module punycode" unless you
> install it yourself.

Tested with Expo SDK 54 (React Native 0.81, iOS) and Expo SDK 58 (React Native 0.88,
gesture-handler 3, iOS and Android).

## Quick start

Start offline with the mock transport. It streams canned replies on the device, so you can see the
UI without a backend or an API key:

```tsx
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AiAssistantProvider, createMockTransport } from 'expo-ai-assistant';
import { AiChatScreen } from 'expo-ai-assistant/full-page';

// Create the transport once, outside the component.
const transport = createMockTransport();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <SafeAreaProvider>
          <AiAssistantProvider config={{ transport }}>
            <AiChatScreen title="Assistant" />
          </AiAssistantProvider>
        </SafeAreaProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}
```

Ask it for "a table" or a "summary" to see tool cards.
→ [Quick start](https://melihmuratpesmen.github.io/expo-ai-assistant/getting-started/quick-start/)

### Keep your API key off the device

> [!WARNING]
> Anything shipped in the app bundle can be extracted — including `EXPO_PUBLIC_*` environment
> variables, even when read inside an `apiKey: () => …` function. Use a provider key in the app
> only for local prototypes.

Put the key behind a server route that authenticates your users, and point the transport at it:

```tsx
import { createOpenAICompatibleTransport } from 'expo-ai-assistant';

const transport = createOpenAICompatibleTransport({
  baseUrl: 'https://your-app.expo.app/api', // your server, not the provider
  chatPath: '/chat',
  model: 'gpt-4o-mini',
  // No apiKey: the server adds it. Send your own auth instead.
  getHeaders: async () => ({ Authorization: `Bearer ${await getSessionToken()}` }),
});
```

- [Keeping API keys off the device](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/api-keys/) — why, and what the server route must do
- [Expo Router API route proxy](https://melihmuratpesmen.github.io/expo-ai-assistant/recipes/expo-router-proxy/) — a complete `app/api/chat+api.ts` that streams the provider's response through

Not on the Chat Completions format? `createSseTransport` maps the events of any SSE endpoint,
`createAiSdkTransport` connects to a Vercel AI SDK route, and a custom `AiTransport` is a single
`streamChat` function. Its `messages` are the prior turns; assistant turns that produced nothing
(failed or stopped before any output) are left out.
→ [Transports](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/transports/)

## Surfaces

| Surface      | Import                           | Main API                                      | Guide                                                                                     |
| ------------ | -------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Full page    | `expo-ai-assistant/full-page`    | `AiChatScreen`, `AiConversationHistoryScreen` | [Full page](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/full-page/)       |
| Floating     | `expo-ai-assistant/floating`     | `AiFloatingOverlay`                           | [Floating button](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/floating/)  |
| Bottom sheet | `expo-ai-assistant/bottom-sheet` | `AiQuickAskProvider`, `useAiQuickAsk`         | [Bottom sheet](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/bottom-sheet/) |
| Modal        | `expo-ai-assistant/modal`        | `AiChatModalProvider`, `useAiChatModal`       | [Modal](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/modal/)               |
| Headless     | `expo-ai-assistant`              | `useAiChat`, `AiChatController`, primitives   | [Headless](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/headless/)         |

Surfaces don't import each other; the floating button can hand its draft to the sheet or the modal
([composing surfaces](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/composing-surfaces/)),
and surfaces with the same `chatId` show one conversation
([shared conversations](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/shared-conversations/)).
Overview: [docs/SURFACES.md](./docs/SURFACES.md).

## How it compares

|                                      | expo-ai-assistant                    | Gifted Chat | AI SDK `useChat`         | Build it yourself |
| ------------------------------------ | ------------------------------------ | ----------- | ------------------------ | ----------------- |
| Ready-made chat UI                   | Yes                                  | Yes         | DIY (headless)           | DIY               |
| Streaming assistant replies          | Yes                                  | DIY         | Yes (state only)         | DIY               |
| Stop / regenerate / edit & resend    | Yes                                  | DIY         | State helpers; UI is DIY | DIY               |
| Tool call display                    | Tool cards, tables, custom renderers | DIY         | In state; UI is DIY      | DIY               |
| Floating button, bottom sheet, modal | Yes                                  | DIY         | DIY                      | DIY               |
| Chat between many participants       | — (one user, one assistant)          | Yes         | Your UI                  | DIY               |

Gifted Chat suits chat between people; `useChat` suits apps that want to draw every pixel or share
logic with a React web app — and its server side works with this kit through
`createAiSdkTransport`. The [full comparison](https://melihmuratpesmen.github.io/expo-ai-assistant/comparison/)
also covers hosted chat SDKs and when to choose which.

## Documentation

**[melihmuratpesmen.github.io/expo-ai-assistant](https://melihmuratpesmen.github.io/expo-ai-assistant/)**

- **Start here** — [introduction](https://melihmuratpesmen.github.io/expo-ai-assistant/getting-started/introduction/),
  [installation](https://melihmuratpesmen.github.io/expo-ai-assistant/getting-started/installation/),
  [quick start](https://melihmuratpesmen.github.io/expo-ai-assistant/getting-started/quick-start/)
- **Guides** — [transports](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/transports/),
  [streaming](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/streaming/),
  [tool calls](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/tool-calls/),
  [message interactions](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/message-interactions/),
  [app context](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/app-context/),
  [conversation history](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/conversation-history/),
  [theming](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/theming/),
  [strings and i18n](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/strings/),
  [keyboard](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/keyboard/),
  [accessibility](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/accessibility/),
  [web (experimental)](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/web/)
- **Recipes** — [Expo Router proxy](https://melihmuratpesmen.github.io/expo-ai-assistant/recipes/expo-router-proxy/),
  [OpenAI-compatible providers](https://melihmuratpesmen.github.io/expo-ai-assistant/recipes/openai-compatible-providers/),
  [Vercel AI SDK route](https://melihmuratpesmen.github.io/expo-ai-assistant/recipes/vercel-ai-sdk/),
  [custom tool card](https://melihmuratpesmen.github.io/expo-ai-assistant/recipes/custom-tool-card/),
  [persist history](https://melihmuratpesmen.github.io/expo-ai-assistant/recipes/persist-history/)
- **Reference** — [provider](https://melihmuratpesmen.github.io/expo-ai-assistant/reference/provider/),
  [components](https://melihmuratpesmen.github.io/expo-ai-assistant/reference/components/),
  [hooks and controller](https://melihmuratpesmen.github.io/expo-ai-assistant/reference/hooks-and-controller/),
  [transports](https://melihmuratpesmen.github.io/expo-ai-assistant/reference/transports/),
  [theme tokens](https://melihmuratpesmen.github.io/expo-ai-assistant/reference/theme/),
  [strings](https://melihmuratpesmen.github.io/expo-ai-assistant/reference/strings/),
  [message types](https://melihmuratpesmen.github.io/expo-ai-assistant/reference/types/),
  [entry points](https://melihmuratpesmen.github.io/expo-ai-assistant/reference/exports/)

## Try it

**In the browser:** the [live demo](https://melihmuratpesmen.github.io/expo-ai-assistant/demo/) is
the example app exported for the web, with the mock transport. Web is experimental — see the
[web guide](https://melihmuratpesmen.github.io/expo-ai-assistant/guides/web/) for what is not
verified yet.

**On your phone:** scan with **Expo Go (SDK 58)** — no API key needed.

<p align="center">
  <a href="https://expo.dev/@melihpesmen/expo-ai-assistant-example">
    <img src="https://qr.expo.dev/eas-update?projectId=645b533c-f76d-4c2d-a725-a7420b210ce7&runtimeVersion=exposdk%3A58.0.0&channel=preview" alt="QR code that opens the expo-ai-assistant example in Expo Go" width="200" height="200" />
  </a>
</p>

<p align="center">
  <code>exp://u.expo.dev/645b533c-f76d-4c2d-a725-a7420b210ce7?runtime-version=exposdk%3A58.0.0&amp;channel-name=preview</code>
</p>

**Locally:**

```bash
git clone https://github.com/melihmuratpesmen/expo-ai-assistant.git
cd expo-ai-assistant
npm install && npm --prefix example install
npm run example:go
```

The example has tabs for the full page, floating button, sheet, modal and history, and a dark /
light toggle. More in [example/README.md](./example/README.md).

## Status

`0.x` — the API is settling; breaking changes are possible before `1.0` and are listed in the
[changelog](./CHANGELOG.md) with migration notes. iOS and Android are the supported platforms; web
is experimental. Not built yet (attachments and voice input, tool approval, …):
[docs/DEFERRED.md](./docs/DEFERRED.md).

## Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md) for setup, checks
and [Changesets](https://github.com/changesets/changesets). Please follow the
[Code of Conduct](./CODE_OF_CONDUCT.md), and report security issues privately as described in
[SECURITY.md](./SECURITY.md).

## License

[MIT](./LICENSE) © [Melih Murat Peşmen](https://github.com/melihmuratpesmen)
