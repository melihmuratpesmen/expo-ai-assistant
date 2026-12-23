---
title: Hooks and controller
description: Signatures of useAiChat, useAiChatController, useAiChatState, useAiChatSelector, useAiConversations and the AiChatController class.
sidebar:
  order: 8
---

```ts
import {
  useAiChat,
  useAiChatController,
  useAiChatState,
  useAiChatSelector,
  useAiChatFromController,
  useAiConversations,
  AiChatController,
} from 'expo-ai-assistant';
```

Guide: [Headless](/expo-ai-assistant/guides/headless/). All hooks must run inside
`AiAssistantProvider`.

## `useAiChat`

```ts
function useAiChat(options?: UseAiChatOptions): UseAiChatResult;

interface UseAiChatOptions {
  /** Saved conversation to load through transport.getHistory. */
  conversationId?: string | null;
  /** Share one conversation between every component / surface using the same id. */
  chatId?: string;
}

interface UseAiChatResult {
  messages: AiChatMessage[];
  isStreaming: boolean;
  isLoadingHistory: boolean;
  error: string | null;
  conversationId: string | null;
  sendMessage: (text: string) => Promise<void>;
  /** Re-run the last user turn (replaces the last assistant reply). */
  regenerateLastResponse: () => Promise<void>;
  startNewConversation: () => void;
  cancelStreaming: () => void;
  /** Underlying store — share it with other components or subscribe selectively. */
  controller: AiChatController;
}
```

Re-renders on every state change. Equivalent to
`useAiChatFromController(useAiChatController(options))`.

## `useAiChatController`

```ts
function useAiChatController(options?: UseAiChatOptions): AiChatController;
```

Creates a controller bound to the nearest provider without subscribing the component. With
`chatId` it returns the provider's shared controller for that id (created on first use, kept for
the provider's lifetime). With `conversationId` it loads that conversation when the id (or the
transport) changes. A non-shared controller's in-flight work is aborted on unmount.

## `useAiChatState`

```ts
function useAiChatState(controller: AiChatController): AiChatState;
```

The full state, through `useSyncExternalStore`.

## `useAiChatSelector`

```ts
function useAiChatSelector<T>(controller: AiChatController, selector: (state: AiChatState) => T): T;
```

Re-renders only when the selected value changes (`Object.is`). Return primitives or existing
references.

## `useAiChatFromController`

```ts
function useAiChatFromController(controller: AiChatController): UseAiChatResult;
```

State and actions of an existing controller — for example `useAiChatModal().controller`.

## `useAiConversations`

```ts
function useAiConversations(): UseAiConversationsResult;

interface UseAiConversationsResult {
  conversations: AiConversationSummary[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  /** Deletes through transport.deleteSession; rejects when it fails or the transport has none. */
  remove: (sessionId: string) => Promise<void>;
  /** False when the transport has no listSessions. */
  supportsSessions: boolean;
  /** False when the transport has no deleteSession. */
  supportsDelete: boolean;
}
```

Fetches `transport.listSessions` on mount and when the transport changes; the request is aborted on
unmount. List errors call `callbacks.onError`; `remove` rejects instead, so catch it (the history
screen shows an alert).

## `AiChatState`

```ts
interface AiChatState {
  messages: AiChatMessage[];
  isStreaming: boolean;
  isLoadingHistory: boolean;
  error: string | null;
  conversationId: string | null;
  /** Set while a user message is being edited. */
  editing: AiChatEditingState | null;
}

interface AiChatEditingState {
  messageId: string;
  /** Its original text (prefills the composer). */
  text: string;
}
```

## `AiChatController`

The external store behind every surface. Methods are bound instance properties.

| Member | Signature | |
| --- | --- | --- |
| `subscribe` | `(listener: () => void) => () => void` | Store interface |
| `getSnapshot` | `() => AiChatState` | Store interface |
| `sendMessage` | `(text: string) => Promise<void>` | Ignored while streaming or when blank |
| `regenerateLastResponse` | `() => Promise<void>` | Needs a reply after the last user turn |
| `cancelStreaming` | `() => void` | Marks a streaming reply `stopped` |
| `startNewConversation` | `() => void` | Clears messages, `conversationId`, error and edit state; stops streams and history loads |
| `loadConversation` | `(sessionId: string) => Promise<void>` | Through `transport.getHistory`; no-op if already loaded or unsupported |
| `cancelHistoryLoad` | `() => void` | |
| `startEdit` | `(messageId: string) => void` | User messages only; ignored while streaming |
| `submitEdit` | `(text: string) => Promise<void>` | Replaces the edited message and everything after; `sendMessage` when not editing |
| `cancelEdit` | `() => void` | |
| `setFeedback` | `(messageId: string, feedback: AiMessageFeedback \| null) => void` | Assistant messages; the same rating again clears it; calls `onFeedback` |
| `dispose` | `() => void` | Aborts in-flight work; the controller stays usable |

Streamed text and reasoning are buffered and applied at most once per animation frame.

### Constructor

Prefer the hooks — they bind the controller to the provider. The constructor is public for advanced
setups:

```ts
new AiChatController(options: AiChatControllerOptions);

interface AiChatControllerOptions {
  /** Read lazily so the controller always uses the current transport. */
  getTransport: () => AiTransport;
  getCallbacks?: () => AiAssistantCallbacks;
  getStrings: () => AiStrings;
  /** App context attached to each request. */
  getContext?: () => Record<string, unknown> | undefined;
  conversationId?: string | null;
  /** Schedules a flush of buffered deltas (default: once per animation frame). */
  scheduleFlush?: (flush: () => void) => void;
}
```

## `toTransportHistory`

```ts
function toTransportHistory(messages: AiChatMessage[]): AiChatMessage[];
```

The prior turns a transport receives: drops assistant messages that are still streaming or that
have no text, blocks or tool calls.
