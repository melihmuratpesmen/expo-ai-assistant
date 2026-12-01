---
title: Modal
description: Props and hooks of AiChatModalProvider from expo-ai-assistant/modal.
sidebar:
  order: 5
---

```ts
import {
  AiChatModalProvider,
  AiChatModalBody,
  useAiChatModal,
  useAiChatModalSession,
} from 'expo-ai-assistant/modal';
```

Guide: [Modal](/expo-ai-assistant/guides/modal/). This entry does not import
`@gorhom/bottom-sheet`.

## `AiChatModalProvider`

Renders its children and a React Native `Modal` with the chat. The modal content is wrapped in its
own `GestureHandlerRootView`.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `children` | `ReactNode` | required | |
| `presentation` | `'card' \| 'fullscreen'` | `'card'` | Centered card over a backdrop (fade) or edge to edge (slide) |
| `title` | `string` | `strings.assistantTitle` | |
| `suggestions` | `AiSuggestion[]` | `DEFAULT_SUGGESTIONS` | Empty-state tiles (up to four shown) |
| `onOpenFullPage` | `(conversationId: string \| null) => void` | — | Shows an expand button; closes the modal first |
| `chatId` | `string` | — | Share the conversation with other surfaces |

## `useAiChatModal()`

Returns `AiChatModalControls`. Components using it don't re-render while replies stream. Throws
outside `AiChatModalProvider`.

```ts
interface AiChatModalControls {
  isActive: boolean;
  open: (options?: AiChatModalOpenOptions) => void;
  close: () => void;
  /** The modal's conversation store. */
  controller: AiChatController;
}

interface AiChatModalOpenOptions {
  /** Sent as the first user message after the modal opens. */
  initialMessage?: string;
  /** Start a new conversation first. Default true, or false when the provider has a chatId. */
  reset?: boolean;
}
```

`close()` stops a streaming reply unless the provider has a `chatId`.

## `useAiChatModalSession()`

Returns `AiChatModalContextValue` — `{ isActive, open, close, chat }`, where `chat` is a
`UseAiChatResult` with the live state. Re-renders on every streamed update.

## `AiChatModalBody`

The modal's message list and composer. It reads the conversation from `useAiChatModal()`, so it
must be rendered inside `AiChatModalProvider`.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `onClose` | `() => void` | required | |
| `suggestions` | `AiSuggestion[]` | `DEFAULT_SUGGESTIONS` | |
| `title` | `string` | `strings.assistantTitle` | |
| `onOpenFullPage` | `() => void` | — | Shows an expand button in the header |
| `showHeader` | `boolean` | `true` | `false` when the parent draws its own header |
