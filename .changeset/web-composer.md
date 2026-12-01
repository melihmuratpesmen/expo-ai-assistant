---
'expo-ai-assistant': patch
---

Web fixes for the composer and smaller web bundles:

- Web: Enter sends the message in the chat input (full page, floating panel, bottom sheet, modal), like the send button. Shift+Enter still adds a new line, and Enter during IME composition (e.g. Japanese, Chinese, Korean input) does not send. Native behaviour is unchanged.
- Web: text fields no longer show the browser's focus outline.
- Icons are imported from `@expo/vector-icons/Ionicons` instead of the package root, so web exports bundle only the Ionicons font instead of every icon font.
- Web: the bottom-sheet composer uses a plain `TextInput`. gorhom's input threw on every blur under react-native-web.
