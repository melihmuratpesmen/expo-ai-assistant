---
title: Floating
description: Props of AiFloatingOverlay and its parts from expo-ai-assistant/floating.
sidebar:
  order: 4
---

```ts
import {
  AiFloatingOverlay,
  AiFloatingButton,
  AiInputBubble,
  AiFloatingChatPanel,
} from 'expo-ai-assistant/floating';
```

Guide: [Floating button](/expo-ai-assistant/guides/floating/).

## `AiFloatingOverlay`

The whole floating surface: draggable button, quick input bubble and compact chat panel. It fills
its parent (absolutely positioned, `zIndex` 55) and passes touches through outside its controls.
While the bubble or the panel is open, a tap outside or, on Android, the Back button closes them.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `visible` | `boolean` | `true` | `false` renders nothing |
| `onExpand` | `(draft?: string) => void` | — | Called on send from the bubble, the bubble's expand button, or a long-press on the button. When set, the built-in panel is not used. |
| `onOpenFullPage` | `(conversationId: string \| null) => void` | — | Shows an expand button in the built-in panel |
| `chatId` | `string` | — | Share the panel's conversation with other surfaces |

`draft` is trimmed; it is `undefined` when empty.

## `AiFloatingChatPanel`

The compact chat card (up to 360 pt wide, 420 pt tall) positioned relative to an anchor point.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `visible` | `boolean` | required | |
| `anchor` | `AiButtonPoint` | required | The button's top-left position |
| `onClose` | `() => void` | required | |
| `onExpandFullPage` | `(conversationId: string \| null) => void` | — | Shows an expand button |
| `controller` | `AiChatController` | — | Conversation to show. Without it the panel owns one and starts a new conversation each time it opens. |
| `initialMessage` | `string \| null` | — | Without `controller` only: sent when the panel opens |

## `AiFloatingButton`

The draggable button. Tap, long-press (450 ms) and drag are separate gestures; after a drag it
snaps to the nearest left or right edge, inside the layout bounds.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `onPress` | `() => void` | required | |
| `onLongPress` | `() => void` | — | |
| `onPositionChange` | `(point: AiButtonPoint) => void` | — | Called with the default position and after each drag |
| `active` | `boolean` | `false` | Uses `primary.600` while active |
| `layout` | `AiOverlayLayout \| null` | `null` | Overlay size; defaults to the window |
| `liftWithKeyboard` | `boolean` | `true` | `false` when a parent handles the keyboard |

## `AiInputBubble`

The quick input next to the button. It is mounted only while `visible`, so its draft resets when
it closes.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `visible` | `boolean` | required | |
| `anchor` | `AiButtonPoint` | required | |
| `onSend` | `(text: string) => void` | required | Trimmed, non-empty text |
| `onExpand` | `(text: string) => void` | required | Current (untrimmed) text |
| `onClose` | `() => void` | required | |
| `placeholder` | `string` | `strings.quickAskPlaceholder` | |
| `layout` | `AiOverlayLayout \| null` | `null` | |
| `liftWithKeyboard` | `boolean` | `true` | |

## Position helpers

```ts
const AI_BUTTON_SIZE = 52;
/** Distance from the overlay bottom. */
const AI_BUTTON_BOTTOM_OFFSET = 148;

interface AiButtonPoint { x: number; y: number }
interface AiOverlayLayout { width: number; height: number }

function getDefaultAiButtonPosition(
  insets: { top: number; bottom: number; left: number; right: number },
  layout?: AiOverlayLayout | null
): AiButtonPoint;
```

The default position is bottom right: 20 pt from the right edge and `AI_BUTTON_BOTTOM_OFFSET`
above the bottom (plus safe-area insets when no overlay layout is given).
