---
title: Transports
description: The AiTransport contract and the options of every built-in transport factory.
sidebar:
  order: 9
---

```ts
import {
  createOpenAICompatibleTransport,
  createSseTransport,
  createAiSdkTransport,
  createMockTransport,
  withLocalHistory,
  createMemoryStorage,
} from 'expo-ai-assistant';
```

Guide: [Transports](/expo-ai-assistant/guides/transports/).

## `AiTransport`

```ts
interface AiTransport {
  /** Stream an assistant reply for a user message. */
  streamChat: (params: AiTransportStreamParams) => Promise<AiTransportStreamResult>;
  /** Optional persisted session list. */
  listSessions?: (signal?: AbortSignal) => Promise<AiConversationSummary[]>;
  /** Optional history loader for a session. */
  getHistory?: (sessionId: string, signal?: AbortSignal) => Promise<AiTransportHistoryResult>;
  /** Optional session delete. */
  deleteSession?: (sessionId: string, signal?: AbortSignal) => Promise<void>;
}

interface AiTransportStreamParams {
  /** Prior messages (excluding the new user turn). */
  messages: AiChatMessage[];
  /** New user message text. */
  userMessage: string;
  conversationId?: string | null;
  /** App context from AiAssistantProvider's `context`. */
  context?: Record<string, unknown>;
  signal?: AbortSignal;
  handlers: AiTransportStreamHandlers;
}

interface AiTransportStreamResult {
  text: string;
  messageId?: string;
  conversationId?: string;
  usage?: AiTokenUsage;
}

interface AiTransportHistoryResult {
  sessionId: string;
  messages: AiChatMessage[];
}
```

### `AiTransportStreamHandlers`

| Handler | Signature | |
| --- | --- | --- |
| `onTextDelta` | `(delta: string, snapshot: string) => void` | `snapshot` is the full text so far |
| `onReasoningDelta` | `(delta: string, snapshot: string) => void` | Reasoning / thinking stream |
| `onToolStart` | `(tool: { id; name; label?; reasoning? }) => void` | Ignored without `id` and `name`, or for a repeated `id` |
| `onToolComplete` | `(tool: { id; name; frontendData? }) => void` | |
| `onToolError` | `(tool: { id: string; name: string; error: string }) => void` | |
| `onSuggestions` | `(suggestions: AiSuggestion[]) => void` | Follow-up chips; an empty list clears them |
| `onError` | `(message: string) => void` | Non-fatal; throw for fatal errors |
| `onDone` | `(result: { text; messageId?; conversationId? }) => void` | **Deprecated.** The chat controller never passes it and uses the value `streamChat` resolves with; built-in transports still call it for direct callers. Custom transports only need to resolve |

Contract: throw on fatal errors (reported once); reject when `signal` aborts (preferably with an
error named `AbortError`); events after an abort are ignored.

## `createOpenAICompatibleTransport`

```ts
function createOpenAICompatibleTransport(options: OpenAICompatibleTransportOptions): AiTransport;
```

Streams `POST {baseUrl}{chatPath}` with `stream: true` (Chat Completions).

| Option | Type | Default | |
| --- | --- | --- | --- |
| `model` | `string` | required | |
| `baseUrl` | `string` | `'https://api.openai.com/v1'` | API root including the version segment |
| `chatPath` | `string` | `'/chat/completions'` | |
| `apiKey` | `() => Promise<string \| null> \| string \| null` | — | Called per request; sent as `Authorization: Bearer …` (overrides an `Authorization` from `getHeaders`) |
| `getHeaders` | `() => Promise<Record<string, string>> \| Record<string, string>` | — | |
| `systemPrompt` | `string` | — | First system message |
| `temperature` | `number` | — | |
| `mapMessages` | `(messages: AiChatMessage[], userMessage: string) => OpenAIChatMessage[]` | — | Replaces the default mapping; `systemPrompt` and context are then not added |
| `formatContext` | `(context: Record<string, unknown>) => string \| undefined` | `Context from the app (JSON): …` | App context as a system message; `undefined` leaves it out |
| `tools` | `OpenAICompatibleTool[]` | — | Run on the device |
| `toolChoice` | `'auto' \| 'none' \| 'required' \| { type: 'function'; function: { name: string } }` | — | Sent as `tool_choice` when there are tools |
| `maxToolRoundtrips` | `number` | `5` | Tool-call rounds per reply |
| `extraBody` | `Record<string, unknown> \| ((params) => Record<string, unknown> \| undefined)` | — | Merged into the body last |
| `includeUsage` | `boolean` | — | Sends `stream_options: { include_usage: true }` |
| `timeoutMs` | `number` | `300000` | |
| `onUnauthorized` | `() => void` | — | Called on HTTP 401 |

When the request has no `conversationId`, the result's `conversationId` is the first chunk's `id`.
Reasoning is read from `reasoning_content` or `reasoning` deltas.

### `OpenAICompatibleTool`

```ts
interface OpenAICompatibleTool<Args = Record<string, unknown>, Result = unknown> {
  name: string;
  description?: string;
  /** JSON Schema of the arguments object (default: an empty object schema). */
  parameters?: Record<string, unknown>;
  /** Title of the tool card (defaults to name). */
  label?: string;
  /** The result is sent back to the model as JSON. Throw to report a failure. */
  execute: (args: Args, context: OpenAICompatibleToolContext) => Promise<Result> | Result;
  /** Data shown in the tool card. Defaults to the result; return undefined for none. */
  toFrontendData?: (result: Result, args: Args) => unknown;
}

interface OpenAICompatibleToolContext {
  signal?: AbortSignal;
  conversationId?: string | null;
  context?: Record<string, unknown>;
}
```

`OpenAIChatMessage` and `OpenAIToolCall` are the Chat Completions message shapes (`system`,
`user`, `assistant` with optional `tool_calls`, `tool`).

## `createSseTransport`

```ts
function createSseTransport(options: SseTransportOptions): AiTransport;
```

| Option | Type | Default | |
| --- | --- | --- | --- |
| `url` | `string \| ((params: AiTransportStreamParams) => string)` | required | |
| `onEvent` | `(event: SseEvent, ctx: SseTransportEventContext) => void` | required | Called per SSE event |
| `method` | `'POST' \| 'GET'` | `'POST'` | `GET` sends no body |
| `body` | `(params: AiTransportStreamParams) => unknown` | see below | JSON request body |
| `getHeaders` | `() => Promise<Record<string, string>> \| Record<string, string>` | — | |
| `apiKey` | `() => Promise<string \| null> \| string \| null` | — | Sent as `Authorization: Bearer …` |
| `timeoutMs` | `number` | `300000` | |
| `onUnauthorized` | `() => void` | — | Called on HTTP 401 |

Default body: `{ messages: [{ role, content }], message, conversationId, context }`.

```ts
interface SseEvent {
  /** `event:` field; undefined for the default "message" event. */
  event?: string;
  /** `data:` lines joined with "\n". */
  data: string;
  id?: string;
}

interface SseTransportEventContext {
  text: (delta: string) => void;
  reasoning: (delta: string) => void;
  toolStart: (tool: { id: string; name: string; label?: string }) => void;
  toolComplete: (tool: { id: string; name?: string; frontendData?: unknown }) => void;
  toolError: (tool: { id: string; name?: string; error: string }) => void;
  suggestions: (suggestions: AiSuggestion[]) => void;
  setConversationId: (id: string) => void;
  setMessageId: (id: string) => void;
  setUsage: (usage: AiTokenUsage) => void;
  /** Fail the reply; the error is thrown once the response ends. */
  fail: (message: string) => void;
  /** The request being answered. */
  params: AiTransportStreamParams;
}
```

`toolComplete` / `toolError` without `name` reuse the name from `toolStart` (or `'tool'`).

## `createAiSdkTransport`

```ts
function createAiSdkTransport(options: AiSdkTransportOptions): AiTransport;
```

| Option | Type | Default | |
| --- | --- | --- | --- |
| `api` | `string` | required | Route returning `toUIMessageStreamResponse()` |
| `getHeaders` | `() => Promise<Record<string, string>> \| Record<string, string>` | — | |
| `body` | `Record<string, unknown> \| ((params) => Record<string, unknown> \| undefined)` | — | Extra JSON body fields |
| `toolLabels` | `Record<string, string>` | — | Tool card titles by tool name |
| `timeoutMs` | `number` | `300000` | |
| `onUnauthorized` | `() => void` | — | Called on HTTP 401 |

Sends `{ id, messages, trigger: 'submit-message' }` (plus `context` when set). Handles `start`,
`text-delta`, `reasoning-delta`, `tool-input-start`, `tool-input-available`,
`tool-output-available`, `tool-output-error`, `tool-input-error`, `data-suggestions` and `error`
parts. See the [AI SDK recipe](/expo-ai-assistant/recipes/vercel-ai-sdk/).

## `createMockTransport`

```ts
function createMockTransport(options?: MockTransportOptions): AiTransport;
```

| Option | Type | Default | |
| --- | --- | --- | --- |
| `tokenDelayMs` | `number` | `18` | Delay between streamed characters |
| `reply` | `(userMessage: string, history: AiChatMessage[]) => string` | echo | Plain-text reply builder |
| `disableToolDemos` | `boolean` | `false` | Turn off the table / key-value tool demos |
| `followUps` | `boolean` | `true` | Offer follow-up chips |

Implements `listSessions`, `getHistory` and `deleteSession` in memory.

## `withLocalHistory`

```ts
function withLocalHistory(transport: AiTransport, options: LocalHistoryOptions): AiTransport;

interface LocalHistoryOptions {
  storage: AiKeyValueStorage;
  /** Key prefix. Default "expo-ai-assistant". */
  namespace?: string;
  /** Keep at most this many conversations; the oldest are dropped. Default 50. */
  maxConversations?: number;
  /** Conversation title. Default: the first user message (60 chars). */
  getTitle?: (messages: AiChatMessage[]) => string;
}

interface AiKeyValueStorage {
  getItem(key: string): Promise<string | null> | string | null;
  setItem(key: string, value: string): Promise<void> | void;
  removeItem(key: string): Promise<void> | void;
}

function createMemoryStorage(): AiKeyValueStorage;
```

Saves completed replies; `listSessions` and `deleteSession` use local storage only; `getHistory`
falls back to the wrapped transport for unknown ids. See
[Persisting history](/expo-ai-assistant/recipes/persist-history/).

## HTTP helpers

| Export | |
| --- | --- |
| `AiHttpError` | `Error` with `status: number` and `body: unknown`; thrown for non-2xx responses by the built-in transports |
| `joinUrl(baseUrl, path)` | Joins a base URL and a path with exactly one `/` |
| `SseEventParser` | Spec-compliant SSE parser: `feed(chunk): SseEvent[]`, `flush(): SseEvent[]` |
