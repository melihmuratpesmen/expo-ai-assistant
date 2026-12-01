import { useState } from 'react';
import {
  Platform,
  type NativeSyntheticEvent,
  type TextInputKeyPressEventData,
  type TextInputProps,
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

/**
 * Web only: hides the browser focus ring on text fields, whose container shows the focus cue
 * from `useWebInputFocus` instead; `undefined` on native.
 */
export function webTextInputStyle(): TextStyle | undefined {
  return Platform.OS === 'web' ? NO_OUTLINE : undefined;
}

export interface WebInputFocus {
  /** True while the field has focus on web; always false on native. */
  focused: boolean;
  onFocus: TextInputProps['onFocus'];
  onBlur: TextInputProps['onBlur'];
}

/**
 * Web only: tracks focus so the field's container can show a focus cue in place of the browser
 * outline. The caller's own handlers run first. On native the handlers are returned unchanged
 * and the state never updates, so there is no extra render.
 */
export function useWebInputFocus(
  onFocus?: TextInputProps['onFocus'],
  onBlur?: TextInputProps['onBlur']
): WebInputFocus {
  const [focused, setFocused] = useState(false);
  if (Platform.OS !== 'web') return { focused: false, onFocus, onBlur };
  return {
    focused,
    onFocus: event => {
      onFocus?.(event);
      setFocused(true);
    },
    onBlur: event => {
      onBlur?.(event);
      setFocused(false);
    },
  };
}
