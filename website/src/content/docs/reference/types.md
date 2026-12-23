---
title: Message types
description: AiChatMessage, AiFunctionCall, AiSuggestion, conversation summaries and content blocks.
sidebar:
  order: 10
---

```ts
import type {
  AiChatMessage,
  AiFunctionCall,
  AiSuggestion,
  AiConversationSummary,
  ContentBlock,
} from 'expo-ai-assistant';
```

## `AiChatMessage`

```ts
type AiMessageRole = 'user' | 'assistant';
type AiMessageStatus = 'sending' | 'streaming' | 'sent' | 'error' | 'stopped';
type AiMessageFeedback = 'up' | 'down';

interface AiChatMessage {
  id: string;
  role: AiMessageRole;
  content: string;
  /** Structured content; rendered instead of `content` when present. */
  blocks?: ContentBlock[];
  createdAt: number;
  status?: AiMessageStatus;
  /** Streaming / provider reasoning text. */
  reasoning?: string;
  /** Follow-up prompts offered under the reply. */
  suggestions?: AiSuggestion[];
  /** @deprecated Not rendered or set by the library; will be removed. */
  actions?: AiActionProposalRaw[];
  functionCalls?: AiFunctionCall[];
  /** The user's rating of an assistant reply. */
  feedback?: AiMessageFeedback;
  /** Token usage reported by the transport. */
  usage?: AiTokenUsage;
}

interface AiTokenUsage {
  promptTokens?: number;
  completionTokens?: number;
  totalTokens?: number;
}
```

The chat sets `status` to `streaming` while a reply arrives, then `sent`, `error` or `stopped`.
`actions` (`{ type, label?, params?, … }`) is part of the type but no built-in component renders
it.

## `AiFunctionCall`

```ts
type AiFunctionCallStatus = 'executing' | 'completed' | 'error';

interface AiFunctionCall {
  id: string;
  name: string;
  /** Card title; defaults to `name`. */
  label?: string;
  status: AiFunctionCallStatus;
  /** Shown while the tool runs. */
  reasoning?: string;
  /** What the card body renders. */
  frontendData?: unknown;
  /** Failure message when status is 'error'. */
  error?: string;
}
```

## `AiSuggestion`

```ts
interface AiSuggestion {
  id: string;
  label: string;
  /** Sent as the user message when chosen. */
  prompt: string;
  /** Optional Ionicons glyph name (suggestion tiles only). */
  icon?: string;
}
```

Used for empty-state tiles (`suggestions` props) and follow-up chips (`message.suggestions`).
`DEFAULT_SUGGESTIONS` holds three generic prompts.

## Conversations

```ts
interface AiConversationSummary {
  id: string;
  title: string;
  lastMessagePreview?: string;
  updatedAt: number;
  messageCount?: number;
}

interface AiConversation {
  id: string;
  title: string;
  messages: AiChatMessage[];
  createdAt: number;
  updatedAt: number;
}
```

## `ContentBlock`

```ts
type ContentBlock =
  | { type: 'text'; content: string }
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; content: string }
  | { type: 'list'; items: string[]; ordered: boolean }
  | { type: 'code'; content: string; language?: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'blockquote'; content: string }
  | { type: 'alert'; variant: 'info' | 'warning' | 'success' | 'error'; content: string }
  | { type: 'metric'; label: string; value: string; description?: string }
  | { type: 'divider' };
```

| Function | |
| --- | --- |
| `normalizeContentBlocks(raw: unknown[] \| null \| undefined): ContentBlock[] \| undefined` | Coerces loose payloads into typed blocks; unknown types with a `content` string become `text`; returns `undefined` when nothing is left |
| `contentBlocksToPlainString(blocks: ContentBlock[]): string` | Plain-text version (lists with bullets or numbers, tables as `a \| b` rows, `---` for dividers) |
