---
'expo-ai-assistant': patch
---

Web fixes for the composer and smaller web bundles:

- Web: Enter sends the message in the chat input (full page, floating panel, bottom sheet, modal), like the send button. Shift+Enter still adds a new line, and Enter during IME composition (e.g. Japanese, Chinese, Korean input) does not send. Native behaviour is unchanged.
- Web: the browser's focus outline on text fields is replaced by a themed focus cue: the chat input's border (full page, floating panel, bottom sheet, modal) and the floating input bubble's border take the theme's primary colour while the field has focus, whether it was focused with the mouse or with Tab. `textInputProps.onFocus` / `onBlur` still run. Native behaviour is unchanged.
- Icons are imported from `@expo/vector-icons/Ionicons` instead of the package root, so web exports bundle only the Ionicons font instead of every icon font. Apps whose Jest setup mocks `@expo/vector-icons` may need to mock `@expo/vector-icons/Ionicons` as well.
- Web: the bottom-sheet composer uses a plain `TextInput`. gorhom's input threw on every blur under react-native-web.
