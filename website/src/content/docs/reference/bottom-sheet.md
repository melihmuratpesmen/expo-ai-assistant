---
title: Bottom sheet
description: Props and hooks of AiQuickAskProvider and the sheet building blocks from expo-ai-assistant/bottom-sheet.
sidebar:
  order: 6
---

```ts
import {
  AiQuickAskProvider,
  useAiQuickAsk,
  useAiQuickAskSession,
  AiQuickAskMessages,
  AiBottomSheetChatInput,
  AiBottomSheetTextInput,
  AI_QUICK_ASK_INPUT_OVERLAY_HEIGHT,
} from 'expo-ai-assistant/bottom-sheet';
```

Guide: [Bottom sheet](/expo-ai-assistant/guides/bottom-sheet/). Requires the peer
`@gorhom/bottom-sheet`; this is the only entry that imports it.

## `AiQuickAskProvider`

Renders its children and, while open, a gorhom `BottomSheet` over its parent (absolutely
positioned, `zIndex` 9999). The sheet can be closed by panning down, tapping the backdrop, the
close button or, on Android, the Back button.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` | `ReactNode` | required | |
| `snapPoints` | `(string \| number)[]` | `['58%', '90%']` | |
| `expandOnSend` | `boolean` | `true` | Expand to the top snap point when a message is added |
| `title` | `string` | `strings.assistantTitle` | |
| `suggestions` | `AiSuggestion[]` | `DEFAULT_SUGGESTIONS` | Empty-state tiles (up to four shown) |
| `onOpenFullPage` | `(conversationId: string \| null) => void` | — | Shows an expand button; closes the sheet first |
| `chatId` | `string` | — | Share the conversation with other surfaces |

The sheet opens at the first snap point, or at the top one when `open()` has an `initialMessage`
and `expandOnSend` is on. It uses gorhom's `keyboardBehavior="interactive"` and
`keyboardBlurBehavior="restore"`.

## `useAiQuickAsk()`

Returns `AiQuickAskControls`. Components using it don't re-render while replies stream. Throws
outside `AiQuickAskProvider`.

```ts
interface AiQuickAskControls {
  isActive: boolean;
  open: (options?: AiQuickAskOpenOptions) => void;
  close: () => void;
  /** The sheet's conversation store. */
  controller: AiChatController;
}

interface AiQuickAskOpenOptions {
  /** Sent as the first user message after the sheet opens. */
  initialMessage?: string;
  /** Start a new conversation first. Default true, or false when the provider has a chatId. */
  reset?: boolean;
}
```

`close()` stops a streaming reply unless the provider has a `chatId`.

## `useAiQuickAskSession()`

Returns `AiQuickAskContextValue` — `{ isActive, open, close, chat }`, where `chat` is a
`UseAiChatResult` with the live state. Re-renders on every streamed update.

## Building blocks

| Export | |
| --- | --- |
| `AiQuickAskMessages` | The sheet's message list (`BottomSheetFlatList`). Props: `suggestions?: AiSuggestion[]`, `header?: ReactElement \| null` (sticky). Reads the conversation from `useAiQuickAsk()`, so it only works inside `AiQuickAskProvider` and inside the gorhom sheet. |
| `AiBottomSheetChatInput` | `AiChatInput` with `AiBottomSheetTextInput` as its text field. Takes `AiChatInputProps` without `TextInputComponent`. |
| `AiBottomSheetTextInput` | gorhom's `BottomSheetTextInput` on iOS and Android, React Native's plain `TextInput` on web (gorhom's input throws on blur under react-native-web). Typed as `ComponentType<TextInputProps>`. |
| `AI_QUICK_ASK_INPUT_OVERLAY_HEIGHT` | `112` — bottom padding that keeps the last message clear of the sheet footer |
