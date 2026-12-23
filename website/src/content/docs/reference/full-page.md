---
title: Full page
description: Props of AiChatScreen and AiConversationHistoryScreen from expo-ai-assistant/full-page.
sidebar:
  order: 3
---

```ts
import { AiChatScreen, AiConversationHistoryScreen } from 'expo-ai-assistant/full-page';
```

Guide: [Full page](/expo-ai-assistant/guides/full-page/).

## `AiChatScreen`

A chat screen with its own header (padded by the top safe-area inset), the conversation and the
composer.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `conversationId` | `string \| null` | `null` | Saved conversation to load through `transport.getHistory` |
| `suggestions` | `AiSuggestion[]` | `DEFAULT_SUGGESTIONS` | Empty-state tiles |
| `title` | `string` | `strings.assistantTitle` | Header title |
| `onBackPress` | `() => void` | — | Shows a back button |
| `onOpenHistory` | `() => void` | — | Shows a history button |
| `bottomInset` | `number` | `0` | Space below the screen (e.g. a tab bar) for the keyboard lift; `0` uses the bottom safe-area inset |
| `chatId` | `string` | — | Share the conversation with other surfaces |

The new-chat button is always shown and calls `startNewConversation()`.

## `AiConversationHistoryScreen`

A list of saved conversations from `transport.listSessions`, with pull-to-refresh and delete (with
a confirmation alert, through `transport.deleteSession`; a failed delete shows an alert and calls
`callbacks.onError`).

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `onOpenConversation` | `(conversationId: string) => void` | required | Called when an item is tapped |
| `onBackPress` | `() => void` | — | Shows a back button |
| `title` | `string` | `strings.historyTitle` | Header title |

Each row shows the title, `lastMessagePreview` and `updatedAt` (formatted with
`toLocaleString()`). The delete button is shown only when the transport has `deleteSession`.
