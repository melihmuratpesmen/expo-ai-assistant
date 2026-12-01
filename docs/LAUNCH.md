# Launch kit

Ready-to-post copy for announcing **expo-ai-assistant**, in English and Turkish. Everything here
is accurate for 0.3.1 plus the changes pending in `.changeset/` (web Enter-to-send, Android
bottom-sheet keyboard fix), which the next npm release ships together with the new README. The
example app is on Expo SDK 58 / React Native 0.88.

Keep it that way: no "fastest", "only", "best" or "production-ready", no invented numbers, and no
claim that the package is used in production anywhere. Web is **experimental** — say so whenever
the browser demo comes up. Every demo reply comes from the offline mock transport, not a model.

## Links & assets

| What                         | Where                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------------- |
| Website                      | https://melihmuratpesmen.github.io/expo-ai-assistant/                                     |
| Live demo (web, mock)        | https://melihmuratpesmen.github.io/expo-ai-assistant/demo/                                |
| Docs                         | https://melihmuratpesmen.github.io/expo-ai-assistant/getting-started/introduction/        |
| Comparison                   | https://melihmuratpesmen.github.io/expo-ai-assistant/comparison/                          |
| Keeping API keys off the app | https://melihmuratpesmen.github.io/expo-ai-assistant/guides/api-keys/                     |
| GitHub                       | https://github.com/melihmuratpesmen/expo-ai-assistant                                     |
| npm                          | https://www.npmjs.com/package/expo-ai-assistant                                           |
| Expo Go project (SDK 58)     | https://expo.dev/@melihpesmen/expo-ai-assistant-example (QR in the README)                |
| Feedback issue (pinned)      | https://github.com/melihmuratpesmen/expo-ai-assistant/issues/13 |
| Social image (1280×640)      | `docs/brand/social-preview.png`                                                           |
| Hero image                   | `docs/media/hero.png`                                                                     |
| Demo clips (GIF + MP4)       | `docs/media/demo-full-page.*`, `demo-floating.*`, `demo-sheet.*`                          |

Upload the MP4s on X and LinkedIn (they autoplay; GIFs are re-encoded and look worse). Use the
GIFs on Reddit, dev.to and GitHub.

## Messaging

**One-liner** — An AI assistant for your app, on your own backend.

**Tagline** — A chat UI kit for Expo & React Native: streaming replies, tool calls and four
ready-made surfaces — full page, floating button, bottom sheet and modal.

**Elevator pitch** — Adding an AI assistant to a mobile app takes more than a text field and a
list: replies that stream without re-rendering the whole conversation, a stop button that really
aborts the request, a composer that stays above the keyboard on iOS and Android, and tool output
that isn't raw JSON. expo-ai-assistant ships those as finished surfaces over one shared core. The
model and the backend stay yours: an OpenAI-compatible API behind your proxy, any SSE endpoint, a
Vercel AI SDK route, or your own transport.

**Proof points** (pick two or three)

- Four surfaces — full page (+ history screen), floating button, bottom sheet, modal — plus a
  headless core; each surface is its own entry point, and only the bottom-sheet entry imports
  `@gorhom/bottom-sheet` (checked in CI)
- Transports for OpenAI-compatible Chat Completions (with tool calling that runs on the device),
  any SSE API, Vercel AI SDK UI message streams, or a custom `streamChat` function; a mock
  transport for demos and tests; optional on-device history
- Streamed text is applied once per frame, bubbles are memoized, and the list sticks to the bottom
  only while the user is there
- Retry, edit & resend, 👍 / 👎 feedback, follow-up chips, app context, and one conversation shared
  across surfaces by `chatId`
- No native code of its own; the example runs in Expo Go. Tested with Expo SDK 54 (iOS) and Expo
  SDK 58 (iOS and Android)
- Light / dark theme tokens, every visible and accessibility label translatable, render slots
- TypeScript, MIT, 77 Jest tests (as of 2026-12-01); docs with guides, recipes and an API reference
- The docs show how to keep the provider key on a server (an Expo Router API route proxy)

**Mesaj (TR)**

- **Tek cümle** — Uygulamanız için bir yapay zekâ asistanı, kendi backend'inizle.
- **Slogan** — Expo ve React Native için yapay zekâ sohbet arayüzü kiti: akan (streaming)
  yanıtlar, araç çağrıları ve dört hazır yüzey — tam sayfa, yüzen buton, alt panel (bottom sheet)
  ve modal.
- **Kısa anlatım** — Mobil uygulamaya yapay zekâ asistanı eklemek bir metin kutusu ve bir
  listeden fazlasını ister: tüm konuşmayı yeniden çizmeden akan yanıtlar, isteği gerçekten iptal
  eden bir durdur butonu, iOS ve Android'de klavyenin üstünde kalan bir yazma alanı ve ham JSON'dan
  öte araç çıktıları. expo-ai-assistant bunları tek bir ortak çekirdek üzerinde hazır yüzeyler
  olarak sunar. Model ve backend sizde kalır: kendi proxy'nizin arkasında OpenAI uyumlu bir API,
  herhangi bir SSE uç noktası, bir Vercel AI SDK route'u ya da kendi transport'unuz.

**Öne çıkanlar (TR)** (iki üç tane seçin)

- Dört yüzey — tam sayfa (+ geçmiş ekranı), yüzen buton, alt panel, modal — ve headless bir
  çekirdek; her yüzey ayrı bir giriş noktası, `@gorhom/bottom-sheet`'i yalnızca bottom-sheet
  girişi içeri alır (CI'da kontrol ediliyor)
- OpenAI uyumlu Chat Completions (araç çağrıları cihazda çalışır), herhangi bir SSE API'si, Vercel
  AI SDK UI message stream'leri ya da tek bir `streamChat` fonksiyonuyla kendi transport'unuz;
  demo ve testler için sahte (mock) transport; isteğe bağlı cihazda sohbet geçmişi
- Akan metin karede bir kez uygulanır, mesaj balonları memoize edilir, liste yalnızca kullanıcı en
  alttayken aşağıya yapışık kalır
- Yeniden dene, düzenle ve yeniden gönder, 👍 / 👎 geri bildirim, devam önerileri, uygulama
  bağlamı ve `chatId` ile yüzeyler arasında paylaşılan tek bir konuşma
- Kendine ait native kodu yok; örnek uygulama Expo Go'da çalışır. Expo SDK 54 (iOS) ve Expo SDK 58
  (iOS ve Android) ile test edildi
- Açık / koyu tema token'ları, görünen ve erişilebilirlik etiketlerinin tamamı çevrilebilir,
  render slot'ları
- TypeScript, MIT, 77 Jest testi (2026-12-01 itibarıyla); rehberler, tarifler ve API referansı
  içeren dokümantasyon
- Dokümanlar sağlayıcı anahtarını sunucuda tutmayı gösteriyor (Expo Router API route proxy'si)

---

## Reddit — r/reactnative (EN)

**Title:** I built an AI chat UI kit for Expo / React Native — full page, floating button, bottom sheet and modal, on your own backend (live demo)

**Body:**

> An AI assistant in an app sounds like "just a chat screen" — until it needs streaming without
> re-rendering the list, a stop button that actually aborts the request, a composer that stays
> above the keyboard on Android, and tool results that look better than JSON. I packaged that as
> a library: **expo-ai-assistant**.
>
> It's a finished UI (not headless), and it doesn't pick your model or backend:
>
> ```tsx
> const transport = createOpenAICompatibleTransport({
>   baseUrl: 'https://your-app.expo.app/api', // your proxy holds the key
>   chatPath: '/chat',
>   model: 'gpt-4o-mini',
> });
>
> <AiAssistantProvider config={{ transport }}>
>   <AiChatScreen />
> </AiAssistantProvider>;
> ```
>
> - Four surfaces: full page (with a history screen), floating button, bottom sheet, modal. Give
>   them the same `chatId` and they share one conversation.
> - Transports: OpenAI-compatible APIs (with on-device tool calling), any SSE endpoint, Vercel AI
>   SDK routes, or your own `streamChat` function.
> - Tool calls render as cards: arrays become a table, objects a key/value list, or register your
>   own card per tool.
> - Retry, edit & resend, thumbs up / down, follow-up chips, dark mode, every string translatable.
>
> Live demo (the example app exported for the web — web support is still experimental, and the
> replies come from a mock transport, no API key involved):
> https://melihmuratpesmen.github.io/expo-ai-assistant/demo/
>
> The same example runs in Expo Go (SDK 58) — the QR is in the README.
>
> Docs: https://melihmuratpesmen.github.io/expo-ai-assistant/ · GitHub:
> https://github.com/melihmuratpesmen/expo-ai-assistant
>
> It's 0.x and I'd love feedback, especially on the API and on what's missing for your use case.
> Comments here are great, or in the pinned feedback issue: https://github.com/melihmuratpesmen/expo-ai-assistant/issues/13. If it's not a fit,
> the docs have a comparison with Gifted Chat and the AI SDK's `useChat`.

_(Attach `demo-full-page.gif`. Reply to comments for the first couple of hours.)_

---

## X / Twitter thread (EN)

**1/** Adding an AI assistant to a React Native app is "just a chat screen" until you need
streaming, a stop button, the keyboard on Android and tool output.

I open-sourced a kit for that: **expo-ai-assistant** — chat UI for Expo & React Native, on your
own backend. 🧵

[video: demo-full-page.mp4]

**2/** One provider, then pick a surface:

```tsx
<AiAssistantProvider config={{ transport }}>
  <AiChatScreen />
</AiAssistantProvider>
```

Streaming, stop, regenerate, retry, edit & resend and follow-up chips come with it.

**3/** Four ways in: full page, floating button, bottom sheet, modal.

Give them the same `chatId` and they share one conversation. The floating button can hand its
question to the sheet, and "open full page" continues the same chat.

[video: demo-floating.mp4]

**4/** Your backend, your key: OpenAI-compatible APIs behind your proxy, any SSE endpoint, Vercel
AI SDK routes, or a custom transport. The docs include an Expo Router API route that keeps the key
on the server.

**5/** Tool calls render as cards: arrays become a table, objects a key/value list, or register
your own card per tool.

[video: demo-sheet.mp4]

**6/** Try it in the browser (mock replies, no key; web is experimental) or in Expo Go:

https://melihmuratpesmen.github.io/expo-ai-assistant/demo/

⭐ https://github.com/melihmuratpesmen/expo-ai-assistant

## X / Twitter thread (TR)

**1/** React Native uygulamasına yapay zekâ asistanı eklemek "basit bir sohbet ekranı"yla
başlar; sonra akan yanıtlar, durdur butonu, Android'de klavye ve araç çıktıları gelir.

Bunun için bir kit açık kaynak yaptım: **expo-ai-assistant** — Expo ve React Native için,
kendi backend'inizle çalışan sohbet arayüzü. 🧵

[video: demo-full-page.mp4]

**2/** Bir provider, sonra bir yüzey seçin:

```tsx
<AiAssistantProvider config={{ transport }}>
  <AiChatScreen />
</AiAssistantProvider>
```

Akan yanıtlar, durdurma, yeniden üretme, yeniden deneme, düzenleyip yeniden gönderme ve devam
önerileri hazır.

**3/** Dört giriş noktası: tam sayfa, yüzen buton, alt panel, modal.

Aynı `chatId`'yi verin, tek bir konuşmayı paylaşsınlar. Yüzen buton soruyu alt panele
devredebilir, "tam sayfada aç" aynı sohbetten devam eder.

[video: demo-floating.mp4]

**4/** Backend de anahtar da sizin: proxy'nizin arkasında OpenAI uyumlu API'ler, herhangi bir SSE
uç noktası, Vercel AI SDK route'ları ya da kendi transport'unuz. Dokümanlarda anahtarı sunucuda
tutan bir Expo Router API route örneği var.

**5/** Araç çağrıları kart olarak görünür: diziler tabloya, nesneler anahtar/değer listesine
dönüşür; isterseniz her araç için kendi kartınızı tanımlayın.

[video: demo-sheet.mp4]

**6/** Tarayıcıda deneyin (sahte yanıtlar, anahtar gerekmez; web desteği deneysel) ya da Expo
Go'da açın:

https://melihmuratpesmen.github.io/expo-ai-assistant/demo/

⭐ https://github.com/melihmuratpesmen/expo-ai-assistant

---

## LinkedIn (EN)

> **An open-source AI chat UI kit for Expo and React Native**
>
> Adding an AI assistant to a mobile app sounds like one chat screen. In practice it quickly
> grows: streaming replies, cancelling a request, the keyboard on two platforms, showing tool
> results, and getting the assistant onto more than one screen.
>
> I've built that as **expo-ai-assistant**, an MIT-licensed chat UI kit:
>
> - Four ready-made surfaces: full page, floating button, bottom sheet and modal
> - Bring your own backend: OpenAI-compatible APIs behind your proxy, SSE endpoints, Vercel AI SDK
>   routes or a custom transport — the provider key stays on your server
> - Streaming replies with stop, regenerate, retry, edit & resend and follow-up suggestions
> - Tool calls rendered as cards and tables, with your own renderers where you need them
> - Light / dark themes, translatable strings, accessibility labels
> - iOS and Android, and the example runs in Expo Go
>
> It's 0.x, so the API can still change — which makes this a good time for feedback. The live
> demo runs the example app in your browser with a mock transport (web support is experimental):
> https://melihmuratpesmen.github.io/expo-ai-assistant/demo/
>
> Feedback and stars are very welcome:
> https://github.com/melihmuratpesmen/expo-ai-assistant
>
> #ReactNative #Expo #OpenSource #MobileDevelopment #AI

## LinkedIn (TR)

> **Expo ve React Native için açık kaynak bir yapay zekâ sohbet arayüzü kiti**
>
> Mobil uygulamaya yapay zekâ asistanı eklemek tek bir sohbet ekranı gibi görünür. Pratikte iş
> hızla büyür: akan yanıtlar, bir isteği iptal etmek, iki platformda klavye, araç sonuçlarını
> göstermek ve asistanı birden fazla ekrana taşımak.
>
> Bunları **expo-ai-assistant** adıyla MIT lisanslı bir sohbet arayüzü kiti olarak hazırladım:
>
> - Dört hazır yüzey: tam sayfa, yüzen buton, alt panel (bottom sheet) ve modal
> - Kendi backend'iniz: proxy'nizin arkasında OpenAI uyumlu API'ler, SSE uç noktaları, Vercel AI
>   SDK route'ları ya da kendi transport'unuz — sağlayıcı anahtarı sunucunuzda kalır
> - Durdurma, yeniden üretme, yeniden deneme, düzenleyip yeniden gönderme ve devam önerileriyle
>   akan yanıtlar
> - Kart ve tablo olarak gösterilen araç çağrıları; gerektiğinde kendi görünümleriniz
> - Açık / koyu tema, çevrilebilir metinler, erişilebilirlik etiketleri
> - iOS ve Android; örnek uygulama Expo Go'da çalışıyor
>
> Sürüm 0.x, yani API hâlâ değişebilir — geri bildirim için tam zamanı. Canlı demo örnek
> uygulamayı sahte (mock) bir transport ile tarayıcınızda çalıştırıyor (web desteği deneysel):
> https://melihmuratpesmen.github.io/expo-ai-assistant/demo/
>
> Geri bildirimlerinizi ve GitHub yıldızlarınızı bekliyorum:
> https://github.com/melihmuratpesmen/expo-ai-assistant
>
> #ReactNative #Expo #AçıkKaynak #MobilGeliştirme #YapayZekâ

---

## Blog post — dev.to / Hashnode (EN)

**Title:** Adding an AI assistant to an Expo app without building the chat UI yourself
**Tags:** reactnative, expo, ai, opensource
**Cover:** `docs/brand/social-preview.png`

> A chat screen looks like the easiest part of an AI feature. Then the details arrive: the reply
> streams token by token, the user wants to stop it halfway, the keyboard covers the input on
> Android, the model calls a tool and returns a JSON array, and product wants the assistant on
> three different screens.
>
> This post walks through **expo-ai-assistant**, the open-source chat UI kit I built for Expo and
> React Native, and the decisions behind it.
>
> ### A provider and a surface
>
> ```tsx
> import { AiAssistantProvider, createMockTransport } from 'expo-ai-assistant';
> import { AiChatScreen } from 'expo-ai-assistant/full-page';
>
> const transport = createMockTransport(); // canned replies, no backend needed
>
> export function Assistant() {
>   return (
>     <AiAssistantProvider config={{ transport }}>
>       <AiChatScreen title="Assistant" />
>     </AiAssistantProvider>
>   );
> }
> ```
>
> `AiAssistantProvider` holds the transport, theme, strings, render slots and callbacks. The
> surfaces read from it: `AiChatScreen` (with a history screen), `AiFloatingOverlay`,
> `AiQuickAskProvider` (a bottom sheet) and `AiChatModalProvider`. Each surface is its own entry
> point, so only the bottom-sheet import pulls in `@gorhom/bottom-sheet`.
>
> ### Your backend, your key
>
> A transport is how messages reach a model. The kit ships four:
>
> - `createOpenAICompatibleTransport` — Chat Completions streaming, including tool calling that
>   runs on the device
> - `createSseTransport` — map the events of any Server-Sent Events API
> - `createAiSdkTransport` — a Vercel AI SDK route (`toUIMessageStreamResponse()`) as-is
> - a custom `AiTransport` — one `streamChat` function that calls handlers as data arrives
>
> Anything in an app bundle can be extracted, including `EXPO_PUBLIC_*` variables. So the
> recommended setup puts the provider key behind a server route that authenticates your users;
> the docs include an Expo Router API route that streams the provider's response straight
> through.
>
> ### Streaming without re-rendering everything
>
> Chat state lives in an `AiChatController`, an external store outside React. Streamed text is
> buffered and applied once per frame instead of once per token, bubbles are memoized, and each
> surface subscribes only to the slice of state it renders — a button that opens the modal doesn't
> re-render while a reply streams. You can do the same in your own components with
> `useAiChatSelector(controller, s => s.isStreaming)`.
>
> The list sticks to the bottom while the user is there, stops following when they scroll up to
> read, and offers a "jump to latest" button.
>
> ### Tool calls that look like UI
>
> Tool events from any transport show up as tool cards. An array of objects becomes a paginated
> table, an object a key/value list, and you can register your own card body by tool name or by
> the `type` field of the result. With the OpenAI-compatible transport, tools can also run on the
> device: `execute` returns a result, the model gets it back, and the loop continues until it
> answers.
>
> ### One conversation, several ways in
>
> Give two surfaces the same `chatId` and they show one conversation. A floating button can hand
> its draft to the bottom sheet, "open full page" from the sheet or the modal continues the same
> conversation, and closing the modal doesn't stop a reply that is still streaming.
>
> ### What it doesn't do (yet)
>
> - It's built for one user talking to one assistant, not chat between people.
> - Attachments, voice input and tool approval flows aren't built yet; the composer has accessory
>   slots for your own buttons.
> - iOS and Android are the supported platforms. The web build works well enough for the live
>   demo, but web support is experimental.
>
> ### Try it
>
> - Live demo (the example app in your browser, mock replies):
>   https://melihmuratpesmen.github.io/expo-ai-assistant/demo/
> - Docs, guides and recipes: https://melihmuratpesmen.github.io/expo-ai-assistant/
> - GitHub: https://github.com/melihmuratpesmen/expo-ai-assistant
>
> It's 0.x and MIT. If you build something with it — or hit something it can't do yet — I'd love
> to hear about it.

---

## Short posts

**Discord / Slack (Expo, Reactiflux, Infinite Red Community):**

> Hi! I open-sourced **expo-ai-assistant** — an AI chat UI kit for Expo / RN: full page, floating
> button, bottom sheet and modal over your own backend (OpenAI-compatible, SSE, Vercel AI SDK or
> custom). Streaming, stop, tool cards, dark mode. Runs in Expo Go; there's also a web demo
> (experimental, mock replies): https://melihmuratpesmen.github.io/expo-ai-assistant/demo/ —
> feedback very welcome, here or in https://github.com/melihmuratpesmen/expo-ai-assistant/issues/13

**Show HN title:** Show HN: expo-ai-assistant – AI chat UI for Expo and React Native, on your own backend

**Product Hunt tagline (60 chars max):** An AI chat UI kit for Expo and React Native

## Where to post

- r/reactnative, r/expo (Reddit — weekday morning US time)
- X / Bluesky with `#ReactNative #Expo`
- LinkedIn (EN and TR as separate posts, a few days apart)
- dev.to + Hashnode (EN)
- Expo Discord `#showcase`, Reactiflux `#react-native`
- Newsletters: [React Native Newsletter](https://reactnativenewsletter.com/),
  [This Week in React](https://thisweekinreact.com/) — submit the blog post link
- [React Native Directory](https://reactnative.directory/) — add an entry (see the checklist)

## Checklist before posting

- [ ] npm release published with the new README and the pending changesets
      (`npx changeset version`, then publish); the README renders on npmjs.com, images included
- [ ] GitHub Pages is live; the landing page, docs and `/demo/` checked on a phone
- [ ] Social preview uploaded (Settings → General → Social preview — manual, GitHub has no API
      for it)
- [x] Repository description, website (the docs site) and topics set
- [x] Pinned feedback issue created (#13) and linked in this file
- [ ] Expo Go update for SDK 58 published (`npm run example:publish`); the README QR opens it in
      Expo Go
- [ ] React Native Directory entry submitted
