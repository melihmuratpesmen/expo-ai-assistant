---
'expo-ai-assistant': patch
---

History screen, bottom sheet and accessibility fixes; unused API marked deprecated:

- History screen: the delete button is shown only when the transport has `deleteSession`. Before, it was always shown and deleting without `deleteSession` caused an unhandled promise rejection. A failed delete now shows an alert (new string `errorDeleteConversation` plus the error message), calls `callbacks.onError` and keeps the row.
- `useAiConversations()` returns `supportsDelete` (false when the transport has no `deleteSession`). `remove` still rejects when the delete fails, so custom lists should catch it.
- Android: the hardware Back button closes the bottom sheet, and the floating overlay's bubble and chat panel, while they are open, instead of leaving the screen. The modal already closed on Back.
- Accessibility: the history screen title and the `card` modal title have `accessibilityRole="header"`, like the other surface titles.
- Deprecated, to be removed in a future release: `AiTransportStreamHandlers.onDone` (the chat controller never passes it and uses the value `streamChat` resolves with; built-in transports still call it), `AiStrings.preparingReply` (never rendered) and `AiChatMessage.actions` (never rendered or set).
