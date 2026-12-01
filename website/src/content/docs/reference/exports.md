---
title: Entry points and exports
description: The five public import paths and everything each one exports.
sidebar:
  order: 1
---

The package exposes five entry points through its `exports` map. Import only these paths — internal
files are not part of the public API.

| Import path | Extra peer | Contents |
| --- | --- | --- |
| `expo-ai-assistant` | — | Provider, hooks, controller, transports, primitives, theme, strings, types |
| `expo-ai-assistant/full-page` | — | `AiChatScreen`, `AiConversationHistoryScreen` |
| `expo-ai-assistant/floating` | — | `AiFloatingOverlay` and its parts |
| `expo-ai-assistant/modal` | — | `AiChatModalProvider`, hooks, `AiChatModalBody` |
| `expo-ai-assistant/bottom-sheet` | `@gorhom/bottom-sheet` | `AiQuickAskProvider`, hooks, sheet building blocks |

The published build is ESM (`lib/module`) with TypeScript declarations (`lib/typescript`). The
`expo-ai-assistant-source` export condition points at the TypeScript sources, which the repository's
example app uses through its Metro config.

## `expo-ai-assistant`

**Provider** — [reference](/expo-ai-assistant/reference/provider/)

- `AiAssistantProvider`, `useAiTransport`, `useAiCallbacks`, `useAiSlots`
- Types: `AiAssistantConfig`, `AiAssistantProviderProps`, `AiChatContextValue`,
  `AiAssistantCallbacks`, `AiRenderSlots`, `AiEmptyStateSlotProps`, `AiInputSlotProps`,
  `AiInputAccessoryProps`, `AiToolRenderer`, `AiToolRendererProps`

**Chat state** — [reference](/expo-ai-assistant/reference/hooks-and-controller/)

- `AiChatController`, `toTransportHistory`
- `useAiChat`, `useAiChatController`, `useAiChatState`, `useAiChatSelector`,
  `useAiChatFromController`, `useAiConversations`, `useScreenBottomKeyboardLift`
- Types: `AiChatState`, `AiChatControllerOptions`, `AiChatEditingState`, `UseAiChatOptions`,
  `UseAiChatResult`, `UseAiConversationsResult`

**Transports** — [reference](/expo-ai-assistant/reference/transports/)

- `createOpenAICompatibleTransport`, `createSseTransport`, `createAiSdkTransport`,
  `createMockTransport`, `withLocalHistory`, `createMemoryStorage`
- `AiHttpError`, `joinUrl`, `SseEventParser`
- Types: `AiTransport`, `AiTransportStreamHandlers`, `AiTransportStreamParams`,
  `AiTransportStreamResult`, `AiTransportHistoryResult`, `OpenAICompatibleTransportOptions`,
  `OpenAICompatibleTool`, `OpenAICompatibleToolContext`, `OpenAIChatMessage`, `OpenAIToolCall`,
  `SseTransportOptions`, `SseTransportEventContext`, `SseEvent`, `AiSdkTransportOptions`,
  `AiKeyValueStorage`, `LocalHistoryOptions`, `MockTransportOptions`

**Components** — [reference](/expo-ai-assistant/reference/components/)

- `AiConversationView`, `AiMessageList`, `AiChatFooter`, `AiComposer`, `AiChatInput`,
  `AiMessageBubble`, `AiEmptyState`, `AiMessageContent`, `AiSuggestionGrid`,
  `AiFollowUpSuggestions`, `AiFunctionCallCard`, `AiFrontendDataRenderer`, `AiDataTable`, `AiText`,
  `AiTypingIndicator`, `AiMessageActions`, `AiReasoningBadge`, `AiMarkdownText`
- `isMarkdownRendererAvailable`, `copyTextToClipboard`
- Types: `AiChatInputProps`, `AiMessageBubbleProps`, `AiMessageListProps`, `AiMessageListHandle`,
  `AiConversationViewProps`, `AiChatFooterProps`, `AiEmptyStateProps`,
  `AiFollowUpSuggestionsProps`, `AiFunctionCallCardProps`, `AiFrontendDataRendererProps`,
  `AiMessageActionsProps`

**Theme** — [reference](/expo-ai-assistant/reference/theme/)

- `useAiTheme`, `mergeTheme`, `lightTheme`, `darkTheme`
- `spacing`, `radius`, `fontSize`, `defaultFontFamily`
- Types: `AiTheme`, `AiThemeOverride`, `AiThemeColors`, `AiThemeFontFamily`

**Strings** — [reference](/expo-ai-assistant/reference/strings/)

- `useAiStrings`, `defaultStrings`, `mergeStrings`
- Types: `AiStrings`, `AiStringsOverride`

**Messages and content** — [reference](/expo-ai-assistant/reference/types/)

- `normalizeContentBlocks`, `contentBlocksToPlainString`, `DEFAULT_SUGGESTIONS`
- Types: `AiChatMessage`, `AiConversationSummary`, `AiConversation`, `AiFunctionCall`,
  `AiFunctionCallStatus`, `AiMessageFeedback`, `AiMessageRole`, `AiMessageStatus`,
  `AiTokenUsage`, `AiSuggestion`, `ContentBlock`

## `expo-ai-assistant/full-page`

[Reference](/expo-ai-assistant/reference/full-page/)

- `AiChatScreen`, `AiConversationHistoryScreen`
- Types: `AiChatScreenProps`, `AiConversationHistoryScreenProps`

## `expo-ai-assistant/floating`

[Reference](/expo-ai-assistant/reference/floating/)

- `AiFloatingOverlay`, `AiFloatingButton`, `AiInputBubble`, `AiFloatingChatPanel`
- `AI_BUTTON_SIZE`, `AI_BUTTON_BOTTOM_OFFSET`, `getDefaultAiButtonPosition`
- Types: `AiFloatingOverlayProps`, `AiFloatingButtonProps`, `AiInputBubbleProps`,
  `AiFloatingChatPanelProps`, `AiButtonPoint`, `AiOverlayLayout`

## `expo-ai-assistant/modal`

[Reference](/expo-ai-assistant/reference/modal/)

- `AiChatModalProvider`, `AiChatModalBody`, `useAiChatModal`, `useAiChatModalSession`
- Types: `AiChatModalProviderProps`, `AiChatModalBodyProps`, `AiChatModalControls`,
  `AiChatModalContextValue`, `AiChatModalOpenOptions`

## `expo-ai-assistant/bottom-sheet`

[Reference](/expo-ai-assistant/reference/bottom-sheet/)

- `AiQuickAskProvider`, `useAiQuickAsk`, `useAiQuickAskSession`
- `AiQuickAskMessages`, `AiBottomSheetChatInput`, `AiBottomSheetTextInput`,
  `AI_QUICK_ASK_INPUT_OVERLAY_HEIGHT`
- Types: `AiQuickAskProviderProps`, `AiQuickAskMessagesProps`, `AiQuickAskControls`,
  `AiQuickAskContextValue`, `AiQuickAskOpenOptions`
