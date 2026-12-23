---
title: AiAssistantProvider
description: Props of AiAssistantProvider — config, theme, strings, callbacks, render slots and app context.
sidebar:
  order: 2
---

```ts
import { AiAssistantProvider } from 'expo-ai-assistant';
```

Wraps every chat tree. It holds the transport, theme, strings, callbacks, slots and app context,
and owns the [shared conversations](/expo-ai-assistant/guides/shared-conversations/) (`chatId`).
Surfaces and hooks throw when rendered outside it.

## Props — `AiAssistantProviderProps`

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | — |
| `config` | `AiAssistantConfig` | required |
| `colorScheme` | `'light' \| 'dark'` | `'light'` |
| `theme` | `AiThemeOverride` | — |
| `strings` | `AiStringsOverride` | English defaults |
| `callbacks` | `AiAssistantCallbacks` | — |
| `slots` | `AiRenderSlots` | — |
| `context` | `AiChatContextValue \| (() => AiChatContextValue \| undefined)` | — |

`AiChatContextValue` is `Record<string, unknown>`. A function is called at send time.

## `AiAssistantConfig`

| Field | Type | |
| --- | --- | --- |
| `transport` | `AiTransport` | Any transport. Takes precedence over `openai`. |
| `openai` | `OpenAICompatibleTransportOptions` | Shorthand for `createOpenAICompatibleTransport`. Ignored when `transport` is set. |

One of the two is required; the provider throws without either. With `openai`, the provider keeps
one stable transport and reads the latest options on every request, so an inline object is fine.
A `transport` should be created once (module level or `useMemo`).

## `AiAssistantCallbacks`

| Callback | Signature | Fires |
| --- | --- | --- |
| `onMessageSent` | `(text: string, conversationId: string \| null) => void` | A request starts (also regenerate / retry) |
| `onStreamStart` | `(conversationId: string \| null) => void` | Right after `onMessageSent` |
| `onStreamEnd` | `(conversationId: string \| null) => void` | The request settled (success, error or stop) |
| `onMessageComplete` | `(message: AiChatMessage) => void` | A reply finished successfully |
| `onError` | `(error: string) => void` | Once per failed request; history / session load errors; failed history-screen deletes |
| `onToolComplete` | `(tool: AiFunctionCall) => void` | A tool call completed |
| `onConversationCreated` | `(conversationId: string) => void` | The transport returned an id for a new conversation |
| `onFeedback` | `(message: AiChatMessage, feedback: AiMessageFeedback \| null) => void` | A reply was rated; providing it shows 👍 / 👎 |

## `AiRenderSlots`

Slots apply on every surface.

| Slot | Signature | Replaces |
| --- | --- | --- |
| `renderMessage` | `(message: AiChatMessage) => ReactNode` | Each message bubble, including its actions |
| `renderEmpty` | `(props: AiEmptyStateSlotProps) => ReactNode` | The empty state (welcome + suggestions) |
| `renderInput` | `(props: AiInputSlotProps) => ReactNode` | The composer input |
| `renderInputAccessory` | `(props: AiInputAccessoryProps) => ReactNode` | Nothing — adds content inside the built-in input |
| `renderFunctionCall` | `(functionCall: AiFunctionCall) => ReactNode` | The whole tool card |
| `renderContentBlocks` | `(blocks: ContentBlock[], trailingText?: string) => ReactNode` | Content block rendering |
| `toolRenderers` | `Record<string, AiToolRenderer>` | Tool card bodies, keyed by tool name or `frontendData.type` |

### Slot prop types

```ts
interface AiEmptyStateSlotProps {
  suggestions: AiSuggestion[];
  onSelectSuggestion: (suggestion: AiSuggestion) => void;
}

interface AiInputSlotProps {
  onSend: (text: string) => void;
  disabled: boolean;
  placeholder?: string;
  isStreaming?: boolean;
  onStop?: () => void;
  /** Surface-specific text input (the bottom sheet passes BottomSheetTextInput). */
  TextInputComponent?: React.ComponentType<TextInputProps>;
  /** Initial text, e.g. the message being edited. */
  defaultValue?: string;
  autoFocus?: boolean;
}

interface AiInputAccessoryProps {
  side: 'left' | 'right';
  isStreaming: boolean;
}

interface AiToolRendererProps {
  functionCall: AiFunctionCall;
  /** The tool's frontendData payload. */
  data: unknown;
}

type AiToolRenderer = React.ComponentType<AiToolRendererProps>;
```

A tool renderer is used only for completed calls whose `frontendData` is not `null` /
`undefined`; the tool name is matched before `frontendData.type`.

## Related hooks

| Hook | Returns |
| --- | --- |
| `useAiTransport()` | The resolved `AiTransport` |
| `useAiCallbacks()` | The `callbacks` prop (or `{}`) |
| `useAiSlots()` | The `slots` prop (or `{}`) |
| `useAiTheme()` | The merged `AiTheme` |
| `useAiStrings()` | The merged `AiStrings` |

Pass stable `slots` and `callbacks` objects — define them at module level or memoize them — so
context changes don't re-render every message bubble.
