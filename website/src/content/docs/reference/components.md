---
title: Components
description: Props of the primitives exported from expo-ai-assistant — conversation view, message list, footer, input, bubbles, tool cards, tables and text.
sidebar:
  order: 7
---

```ts
import { AiConversationView, AiMessageList, AiChatFooter, AiChatInput } from 'expo-ai-assistant';
```

All components must be rendered inside `AiAssistantProvider` (they read the theme, strings and
slots). Guide: [Headless](/expo-ai-assistant/guides/headless/).

## `AiConversationView`

Messages of one conversation plus the history spinner and the empty state, wired to a controller:
regenerate, edit, follow-up chips and — when `callbacks.onFeedback` is set — feedback. It
subscribes to individual state slices, so typing in the composer doesn't re-render the list.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `controller` | `AiChatController` | required | |
| `suggestions` | `AiSuggestion[]` | required | Empty-state tiles |
| `emptyVariant` | `'full' \| 'compact' \| 'minimal'` | `'full'` | See `AiEmptyState` |
| `ListHeaderComponent` | FlatList prop | — | |
| `FlatListComponent` | component | — | Replacement list (e.g. `BottomSheetFlatList`) |
| `showScrollToBottomButton` | `boolean` | `true` | |
| `contentContainerStyle` | `StyleProp<ViewStyle>` | — | |
| `listProps` | `Partial<FlatListProps<AiChatMessage>>` | — | Extra list props |

## `AiMessageList`

Memoized bubbles, stick-to-bottom auto-scroll and a "jump to latest" button.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `messages` | `AiChatMessage[]` | required | |
| `isStreaming` | `boolean` | `false` | Hides regenerate, edit and follow-ups while true |
| `onRegenerate` | `() => void` | — | Regenerate / retry on the latest reply |
| `onEditMessage` | `(message: AiChatMessage) => void` | — | "Edit" on user messages |
| `onFeedback` | `(message: AiChatMessage, feedback: AiMessageFeedback) => void` | — | 👍 / 👎 on replies |
| `onSelectSuggestion` | `(suggestion: AiSuggestion) => void` | — | Follow-up chips on the latest reply |
| `autoScroll` | `boolean` | `true` | Follow new content while at the bottom |
| `showScrollToBottomButton` | `boolean` | `true` | |
| `bottomThreshold` | `number` | `96` | px from the end that count as "at the bottom" |
| `style`, `contentContainerStyle` | `StyleProp<ViewStyle>` | — | |
| `ListHeaderComponent`, `ListFooterComponent`, `ListEmptyComponent` | FlatList props | — | |
| `FlatListComponent` | component | `FlatList` | Must accept FlatList props and expose `scrollToEnd` on its ref |
| `listProps` | `Partial<FlatListProps<AiChatMessage>>` | — | |

Ref (`AiMessageListHandle`): `scrollToEnd(animated?: boolean)`.

## `AiChatFooter`

The composer area: error line, edit banner, input (or `renderInput`), disclaimer and keyboard
lift. Sends through `controller.submitEdit`, which falls back to `sendMessage` when nothing is
being edited.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `controller` | `AiChatController` | required | |
| `placeholder` | `string` | `strings.inputPlaceholder` | |
| `bottomPadding` | `number` | safe-area bottom (min 8) | Padding under the composer |
| `bottomInset` | `number` | — | Space below the footer (tab bar…) for the keyboard lift |
| `liftWithKeyboard` | `boolean` | `true` | |
| `bordered` | `boolean` | `false` | Hairline above the footer |
| `showDisclaimer` | `boolean` | `true` | Shows `strings.disclaimer` |
| `TextInputComponent` | `ComponentType<TextInputProps>` | — | |

## `AiComposer`

`slots.renderInput` when set, otherwise `AiChatInput` with `slots.renderInputAccessory` applied.
Props: `AiInputSlotProps` (see [provider](/expo-ai-assistant/reference/provider/)).

## `AiChatInput`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `onSend` | `(text: string) => void` | required | Receives trimmed text |
| `disabled` | `boolean` | `false` | |
| `placeholder` | `string` | `strings.inputPlaceholder` | |
| `autoFocus` | `boolean` | `false` | |
| `isStreaming` | `boolean` | `false` | Typing stays allowed, sending is disabled; with `onStop`, a stop button replaces send |
| `onStop` | `() => void` | — | Needed for the stop button |
| `TextInputComponent` | `ComponentType<TextInputProps>` | `TextInput` | |
| `value` / `onChangeText` | `string` / `(text: string) => void` | — | Controlled mode |
| `defaultValue` | `string` | `''` | Uncontrolled initial text |
| `maxLength` | `number` | — | |
| `textInputProps` | `TextInputProps` (without `value`, `onChangeText`, `defaultValue`, `placeholder`, `editable`, `maxLength`) | — | |
| `leftAccessory` | `ReactNode` | — | Before the field |
| `rightAccessory` | `ReactNode` | — | Between the field and the send button |

The field is multiline.

## `AiMessageBubble`

One message, memoized (`React.memo`). Honors `slots.renderMessage`, `renderFunctionCall`,
`renderContentBlocks` and `toolRenderers`.

| Prop | Type | Default |
| --- | --- | --- |
| `message` | `AiChatMessage` | required |
| `showRegenerate` | `boolean` | `false` |
| `onRegenerate` | `() => void` | — |
| `onEdit` | `(message: AiChatMessage) => void` | — |
| `onFeedback` | `(message: AiChatMessage, feedback: AiMessageFeedback) => void` | — |
| `showSuggestions` | `boolean` | `false` |
| `onSelectSuggestion` | `(suggestion: AiSuggestion) => void` | — |

## `AiMessageActions`

The action row under a message (copy, edit, regenerate / retry, 👍 / 👎). Hidden while the message
streams. Props: `message`, `showRegenerate?`, `onRegenerate?`, `onEdit?`, `onFeedback?` — same
types as `AiMessageBubble`.

## `AiEmptyState`

Welcome text and suggestion tiles. Honors `slots.renderEmpty` when rendered by the surfaces.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `suggestions` | `AiSuggestion[]` | required | |
| `onSelectSuggestion` | `(suggestion: AiSuggestion) => void` | required | |
| `variant` | `'full' \| 'compact' \| 'minimal'` | `'full'` | `full`: welcome at the top, tiles above the composer. `compact`: both stacked, up to four tiles (modal, sheet). `minimal`: one prompt line (floating panel). |

## `AiSuggestionGrid` / `AiFollowUpSuggestions`

Both take `suggestions: AiSuggestion[]` and `onSelect: (suggestion) => void` and render nothing for
an empty list. `AiSuggestionGrid` shows tiles with an optional Ionicons `icon`;
`AiFollowUpSuggestions` shows compact chips.

## `AiFunctionCallCard`

A tool card: label, status, error or running reasoning, and a collapsible body. Props:
`functionCall: AiFunctionCall`. The body uses `slots.toolRenderers` or `AiFrontendDataRenderer`.

## `AiFrontendDataRenderer`

The default tool-card body. Props: `data: unknown`, `functionName: string`. Arrays of objects →
`AiDataTable`; objects → key / value list; empty arrays → `strings.noResults`; arrays without
objects → `strings.noDisplayData`; other values → text.

## `AiDataTable`

| Prop | Type | |
| --- | --- | --- |
| `rows` | `Record<string, unknown>[]` | Columns come from the first row's keys |
| `functionName` | `string` | Optional, unused for rendering |

Hides `id` / `_id` columns, shows up to 6 columns and 10 rows per page, scrolls horizontally, and
shows `strings.recordCount(n)` above the table.

## `AiMessageContent`

Renders `ContentBlock[]`. Props: `blocks: ContentBlock[]`, `trailingText?: string` (plain text still
streaming after the blocks). Consecutive `metric` blocks form a two-column grid.

## `AiMarkdownText`

Props: `children: string`, `style?: StyleProp<TextStyle>`. Renders markdown with
`react-native-markdown-display` when it is installed; otherwise plain text with `**bold**`,
`*italic*` and `` `code` `` markers stripped. `isMarkdownRendererAvailable()` tells you which.

## Small pieces

| Component | Props |
| --- | --- |
| `AiReasoningBadge` | `reasoning: string`, `defaultExpanded?: boolean` (default `false`) — the collapsible "Thinking" panel |
| `AiTypingIndicator` | none — animated dots, labeled `strings.typing` |
| `AiText` | React Native `TextProps` plus `variant?: 'body' \| 'caption' \| 'title'` (default `body`) and `weight?: 'regular' \| 'medium' \| 'semibold'` (default `regular`); uses theme text color and font |

## Utilities

- `copyTextToClipboard(text): Promise<boolean>` — uses `expo-clipboard` when installed, otherwise
  React Native's `Clipboard` if present; resolves `false` when neither works.
- `useScreenBottomKeyboardLift(enabled = true, bottomInset?)` — a Reanimated style that lifts a
  bottom bar above the keyboard (see [Keyboard handling](/expo-ai-assistant/guides/keyboard/)).
