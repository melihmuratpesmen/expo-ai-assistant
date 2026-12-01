import React, { useState } from 'react';
import {
  Platform,
  StyleSheet,
  View,
  TextInput,
  Pressable,
  type NativeSyntheticEvent,
  type TextInputKeyPressEventData,
  type TextInputProps,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useAiTheme } from '../theme/AiThemeContext';
import { useAiStrings } from '../i18n/AiStringsContext';
import { spacing, radius, fontSize } from '../theme/tokens';
import { isWebSubmitKey, useWebInputFocus, webTextInputStyle } from './webTextInput';

export interface AiChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
  /** While true the user can keep typing, but sending waits; a stop button replaces send. */
  isStreaming?: boolean;
  onStop?: () => void;
  /** Inject a custom TextInput (e.g. BottomSheetTextInput from the bottom-sheet entry). */
  TextInputComponent?: React.ComponentType<TextInputProps>;
  /** Controlled text; pair with `onChangeText`. */
  value?: string;
  onChangeText?: (text: string) => void;
  /** Initial text when uncontrolled (e.g. a message being edited). */
  defaultValue?: string;
  maxLength?: number;
  /** Extra TextInput props (autoCorrect, keyboardAppearance, testID, …). */
  textInputProps?: Omit<
    TextInputProps,
    'value' | 'onChangeText' | 'defaultValue' | 'placeholder' | 'editable' | 'maxLength'
  >;
  /** Rendered before the text field, e.g. an attachment button. */
  leftAccessory?: React.ReactNode;
  /** Rendered between the text field and the send button, e.g. a microphone. */
  rightAccessory?: React.ReactNode;
}

export const AiChatInput: React.FC<AiChatInputProps> = ({
  onSend,
  disabled = false,
  placeholder: placeholderProp,
  autoFocus = false,
  isStreaming = false,
  onStop,
  TextInputComponent,
  value: controlledValue,
  onChangeText,
  defaultValue = '',
  maxLength,
  textInputProps,
  leftAccessory,
  rightAccessory,
}) => {
  const theme = useAiTheme();
  const strings = useAiStrings();
  const [ownValue, setOwnValue] = useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : ownValue;
  const Input = TextInputComponent ?? TextInput;
  const placeholder = placeholderProp ?? strings.inputPlaceholder;
  // Web: the border takes the primary colour while focused, in place of the browser outline.
  const webFocus = useWebInputFocus(textInputProps?.onFocus, textInputProps?.onBlur);

  const setValue = (text: string) => {
    if (!isControlled) setOwnValue(text);
    onChangeText?.(text);
  };

  const canSend = value.trim().length > 0 && !disabled && !isStreaming;
  const showStop = isStreaming && typeof onStop === 'function';

  const handleSend = () => {
    if (!canSend) return;
    onSend(value.trim());
    setValue('');
  };

  // Web: a multiline field never fires onSubmitEditing, so Enter would only add a newline.
  // Enter sends like the send button; Shift+Enter and IME composition keep the default.
  const handleWebKeyPress = (event: NativeSyntheticEvent<TextInputKeyPressEventData>) => {
    textInputProps?.onKeyPress?.(event);
    if (!isWebSubmitKey(event) || event.isDefaultPrevented?.()) return;
    event.preventDefault();
    handleSend();
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface.input,
          borderColor: webFocus.focused
            ? theme.colors.primary.DEFAULT
            : theme.colors.border.DEFAULT,
        },
      ]}
    >
      {leftAccessory ? <View style={styles.accessory}>{leftAccessory}</View> : null}
      <Input
        {...textInputProps}
        style={[
          styles.input,
          { color: theme.colors.text.DEFAULT, fontFamily: theme.fontFamily.regular },
          webTextInputStyle(),
          textInputProps?.style,
        ]}
        value={value}
        onChangeText={setValue}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.text[500]}
        multiline
        autoFocus={autoFocus}
        onSubmitEditing={handleSend}
        onKeyPress={Platform.OS === 'web' ? handleWebKeyPress : textInputProps?.onKeyPress}
        onFocus={webFocus.onFocus}
        onBlur={webFocus.onBlur}
        editable={!disabled}
        maxLength={maxLength}
      />
      {rightAccessory ? <View style={styles.accessory}>{rightAccessory}</View> : null}
      {showStop ? (
        <Pressable
          onPress={onStop}
          style={[styles.sendButton, { backgroundColor: theme.colors.error.DEFAULT }]}
          accessibilityRole="button"
          accessibilityLabel={strings.stopGenerating}
        >
          <Ionicons name="stop" size={16} color={theme.colors.primary.onPrimary} />
        </Pressable>
      ) : (
        <Pressable
          onPress={handleSend}
          disabled={!canSend}
          style={[
            styles.sendButton,
            {
              backgroundColor: canSend ? theme.colors.primary.DEFAULT : theme.colors.text[300],
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel={strings.send}
          accessibilityState={{ disabled: !canSend }}
        >
          <Ionicons name="arrow-up" size={20} color={theme.colors.primary.onPrimary} />
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderRadius: radius['2xl'],
    borderWidth: 1,
    paddingLeft: spacing[4],
    paddingRight: spacing[1.5],
    paddingVertical: spacing[1.5],
    marginHorizontal: spacing[4],
  },
  input: {
    flex: 1,
    fontSize: fontSize.sm,
    maxHeight: 120,
    paddingTop: spacing[2],
    paddingBottom: spacing[2],
    marginRight: spacing[2],
  },
  accessory: {
    minHeight: 36,
    justifyContent: 'center',
    marginRight: spacing[2],
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
