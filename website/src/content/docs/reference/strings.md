---
title: Strings
description: Every key of AiStrings with its English default and where it appears.
sidebar:
  order: 12
---

```ts
import { defaultStrings, mergeStrings, useAiStrings, type AiStrings } from 'expo-ai-assistant';
```

Pass any subset as `strings` on `AiAssistantProvider`; unset keys keep the defaults below. Guide:
[Strings and i18n](/expo-ai-assistant/guides/strings/).

## Titles and copy

| Key | Default | Where |
| --- | --- | --- |
| `assistantTitle` | `AI Assistant` | Full page, modal, sheet and floating panel titles |
| `historyTitle` | `Chat history` | History screen title; history button label |
| `welcomeTitle` | `Hello!` | Empty state |
| `welcomeSubtitle` | `How can I help you today?` | Empty state |
| `emptyFloatingPrompt` | `Ask a question...` | Floating panel empty state |
| `disclaimer` | `AI can make mistakes. Verify important information.` | Under the composer |
| `emptyHistory` | `No conversations yet.` | History screen |
| `preparingReply` | `Preparing a reply...` | **Deprecated** — no built-in component renders it |

## Composer

| Key | Default | Where |
| --- | --- | --- |
| `inputPlaceholder` | `Type a message...` | Composer (full page, headless `AiChatInput`) |
| `quickAskPlaceholder` | `Ask anything...` | Floating input bubble |
| `continuePlaceholder` | `Continue...` | Modal, sheet and floating panel composer |
| `send` | `Send` | Send button label |
| `stopGenerating` | `Stop generating` | Stop button label |
| `editingMessage` | `Editing message` | Banner while editing |
| `cancelEdit` | `Cancel editing` | Banner close button |

## Messages and actions

| Key | Default | Where |
| --- | --- | --- |
| `typing` | `Assistant is typing` | Typing indicator label |
| `stoppedGenerating` | `Stopped` | Caption under a stopped reply |
| `copy` / `copied` | `Copy` / `Copied` | Copy action |
| `edit` | `Edit` | Edit action |
| `regenerate` | `Regenerate` | Regenerate action |
| `retry` | `Retry` | Regenerate action on a failed reply |
| `feedbackGood` / `feedbackBad` | `Good response` / `Bad response` | 👍 / 👎 labels |
| `followUpSuggestions` | `Suggested follow-ups` | Follow-up chips row label |
| `reasoning` | `Thinking` | Reasoning panel |
| `scrollToBottom` | `Scroll to latest message` | "Jump to latest" button |

## Tools and tables

| Key | Default | Where |
| --- | --- | --- |
| `toolRunning` / `toolDone` / `toolError` | `Running...` / `Done` / `Error` | Tool card status |
| `noResults` | `No results found.` | Empty tool data |
| `noDisplayData` | `Nothing to display.` | Tool data without displayable rows |
| `yes` / `no` | `Yes` / `No` | Boolean values in tables and key / value lists |
| `tableColumn(index)` | `` index => `Column ${index}` `` | Content-block tables without headers |
| `itemCount(count)` | `1 item` / `N items` | Array values (other than plain strings / numbers) in tables and key / value lists |
| `recordCount(count)` | `1 record` / `N records` | Above data tables |
| `previousPage` / `nextPage` | `Previous page` / `Next page` | Table pagination |

## History

| Key | Default | Where |
| --- | --- | --- |
| `deleteConversationTitle` | `Delete conversation` | Delete confirmation title |
| `deleteConversationMessage(title)` | `` title => `Delete “${title}”?` `` | Delete confirmation message |
| `cancel` / `delete` | `Cancel` / `Delete` | Delete confirmation buttons; delete button label |

## Errors

| Key | Default | Where |
| --- | --- | --- |
| `errorGeneric` | `Something went wrong.` | When a failed request's error has no message |
| `errorHistory` | `Could not load history.` | When loading a conversation fails without a message |
| `errorSessions` | `Could not load conversations.` | When loading the history list fails without a message |
| `errorDeleteConversation` | `Could not delete the conversation.` | Alert title when deleting from the history screen fails |
| `errorStream` | `Sorry, something went wrong while generating a reply. Please try again.` | Bubble of a failed reply that produced no text |

## Accessibility labels

| Key | Default | Where |
| --- | --- | --- |
| `accessibilityAssistant` | `AI Assistant` | Floating button |
| `accessibilityExpand` | `Expand` | Expand buttons |
| `accessibilityClose` | `Close` | Close buttons and backdrops |
| `accessibilityBack` | `Back` | Back buttons |
| `newConversation` | `New chat` | Full-page new chat button |

## Helpers

| Export | |
| --- | --- |
| `defaultStrings` | The English `AiStrings` object |
| `mergeStrings(override?)` | `{ ...defaultStrings, ...override }` |
| `useAiStrings()` | The provider's merged strings |
| `AiStringsOverride` | Every key optional — the type of the `strings` prop |
