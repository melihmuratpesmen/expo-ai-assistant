import {
  Platform,
  type NativeSyntheticEvent,
  type TextInputKeyPressEventData,
  type TextStyle,
} from 'react-native';

/** react-native-web passes the DOM keyboard event, which carries more than `key`. */
interface WebKeyPressEventData extends TextInputKeyPressEventData {
  shiftKey?: boolean;
  isComposing?: boolean;
  keyCode?: number;
}

/**
 * Web only: Enter without Shift, outside IME composition (keyCode 229 covers browsers that
 * do not set `isComposing`). Always false on native.
 */
export function isWebSubmitKey(event: NativeSyntheticEvent<TextInputKeyPressEventData>): boolean {
  if (Platform.OS !== 'web') return false;
  const e = event.nativeEvent as WebKeyPressEventData;
  return e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229;
}

// `'none'` is valid CSS but not part of React Native's `outlineStyle` type.
const NO_OUTLINE = { outlineStyle: 'none' } as unknown as TextStyle;

/** Web only: hides the browser focus ring on text fields; `undefined` on native. */
export function webTextInputStyle(): TextStyle | undefined {
  return Platform.OS === 'web' ? NO_OUTLINE : undefined;
}
