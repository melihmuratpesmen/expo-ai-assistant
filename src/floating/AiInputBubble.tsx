import React, { useEffect, useMemo, useRef } from 'react';
import { StyleSheet, TextInput, Pressable, Keyboard, Dimensions } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Animated, { useSharedValue } from 'react-native-reanimated';
import { useAiTheme } from '../theme/AiThemeContext';
import { useAiStrings } from '../i18n/AiStringsContext';
import { spacing, radius, fontSize } from '../theme/tokens';
import { useWebInputFocus, webTextInputStyle } from '../components/webTextInput';
import { useAiKeyboardLift } from './useAiKeyboardLift';
import { AI_BUTTON_SIZE, type AiButtonPoint, type AiOverlayLayout } from './aiButtonPosition';

export interface AiInputBubbleProps {
  visible: boolean;
  anchor: AiButtonPoint;
  onSend: (text: string) => void;
  onExpand: (text: string) => void;
  onClose: () => void;
  placeholder?: string;
  layout?: AiOverlayLayout | null;
  /** When false, parent owns keyboard translation. Default true. */
  liftWithKeyboard?: boolean;
}

const BUBBLE_WIDTH = 280;
const BUBBLE_HEIGHT = 48;
const BUBBLE_OFFSET_ABOVE_BUTTON = 56;

export function AiInputBubble(props: AiInputBubbleProps) {
  // Mounted only while visible, so the draft resets whenever the bubble closes.
  return props.visible ? <AiInputBubbleContent {...props} /> : null;
}

function AiInputBubbleContent({
  anchor,
  onSend,
  onExpand,
  onClose,
  placeholder: placeholderProp,
  layout: overlayLayout = null,
  liftWithKeyboard = true,
}: AiInputBubbleProps) {
  const theme = useAiTheme();
  const strings = useAiStrings();
  const placeholder = placeholderProp ?? strings.quickAskPlaceholder;
  const inputRef = useRef<TextInput>(null);
  const [value, setValue] = React.useState('');
  // Web: the border takes the primary colour while focused, in place of the browser outline.
  const webFocus = useWebInputFocus();

  const anchorY = useSharedValue(anchor.y);

  useEffect(() => {
    anchorY.value = anchor.y;
  }, [anchor.y, anchorY]);

  const keyboardLiftStyle = useAiKeyboardLift(
    anchorY,
    liftWithKeyboard,
    overlayLayout?.height ?? null
  );

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(timer);
  }, []);

  const layout = useMemo(() => {
    const screenWidth = overlayLayout?.width || Dimensions.get('window').width;
    const left = Math.min(
      Math.max(anchor.x + AI_BUTTON_SIZE - BUBBLE_WIDTH, spacing[4]),
      screenWidth - BUBBLE_WIDTH - spacing[4]
    );
    const top = Math.max(anchor.y - BUBBLE_OFFSET_ABOVE_BUTTON, spacing[4]);
    return { left, top };
  }, [anchor.x, anchor.y, overlayLayout?.width]);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    Keyboard.dismiss();
    onSend(trimmed);
    setValue('');
  };

  const handleExpand = () => {
    Keyboard.dismiss();
    onExpand(value);
    setValue('');
  };

  return (
    <Animated.View
      style={[
        styles.bubble,
        keyboardLiftStyle,
        {
          left: layout.left,
          top: layout.top,
          backgroundColor: theme.colors.surface.raised,
          borderColor: webFocus.focused
            ? theme.colors.primary.DEFAULT
            : theme.colors.border.DEFAULT,
        },
      ]}
    >
      <TextInput
        ref={inputRef}
        style={[
          styles.input,
          { color: theme.colors.text.DEFAULT, fontFamily: theme.fontFamily.regular },
          webTextInputStyle(),
        ]}
        value={value}
        onChangeText={setValue}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.text[500]}
        returnKeyType="send"
        onSubmitEditing={handleSend}
        onFocus={webFocus.onFocus}
        onBlur={webFocus.onBlur}
        multiline={false}
      />
      <Pressable
        onPress={handleExpand}
        hitSlop={8}
        style={styles.iconButton}
        accessibilityRole="button"
        accessibilityLabel={strings.accessibilityExpand}
      >
        <Ionicons name="expand-outline" size={18} color={theme.colors.primary.DEFAULT} />
      </Pressable>
      <Pressable
        onPress={onClose}
        hitSlop={8}
        style={styles.iconButton}
        accessibilityRole="button"
        accessibilityLabel={strings.accessibilityClose}
      >
        <Ionicons name="close" size={18} color={theme.colors.text[500]} />
      </Pressable>
      <Pressable
        onPress={handleSend}
        disabled={!value.trim()}
        accessibilityRole="button"
        accessibilityLabel={strings.send}
        accessibilityState={{ disabled: !value.trim() }}
        style={[
          styles.sendButton,
          { backgroundColor: value.trim() ? theme.colors.primary.DEFAULT : theme.colors.text[300] },
        ]}
      >
        <Ionicons name="arrow-up" size={16} color={theme.colors.primary.onPrimary} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    position: 'absolute',
    width: BUBBLE_WIDTH,
    height: BUBBLE_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius['2xl'],
    borderWidth: 1,
    paddingLeft: spacing[3],
    paddingRight: spacing[1.5],
    paddingVertical: spacing[1.5],
    zIndex: 59,
    elevation: 59,
    gap: spacing[1],
  },
  input: {
    flex: 1,
    fontSize: fontSize.sm,
    paddingVertical: spacing[1.5],
  },
  iconButton: {
    padding: spacing[1],
  },
  sendButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
