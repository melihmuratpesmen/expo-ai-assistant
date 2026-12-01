import React from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AiAssistantProvider } from '../provider/AiAssistantProvider';
import type { AiAssistantCallbacks } from '../provider/slots';
import type { AiTransport, AiTransportStreamParams } from '../transport/types';
import { useAiChat } from '../hooks/useAiChat';
import { AiChatScreen } from '../full-page';
import { AiChatModalProvider, useAiChatModal } from '../modal';
import { AiChatInput } from '../components/AiChatInput';
import { AiInputBubble } from '../floating/AiInputBubble';
import { lightTheme } from '../theme/defaultTheme';

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

function createControlledTransport() {
  const streams: Array<{
    params: AiTransportStreamParams;
    finish: (text: string) => void;
  }> = [];
  const transport: AiTransport = {
    streamChat: params =>
      new Promise(resolve => {
        streams.push({ params, finish: text => resolve({ text, conversationId: 'c1' }) });
      }),
  };
  return { transport, streams };
}

function Providers({
  transport,
  callbacks,
  children,
}: {
  transport: AiTransport;
  callbacks?: AiAssistantCallbacks;
  children: React.ReactNode;
}) {
  return (
    <SafeAreaProvider initialMetrics={metrics}>
      <AiAssistantProvider config={{ transport }} callbacks={callbacks}>
        {children}
      </AiAssistantProvider>
    </SafeAreaProvider>
  );
}

async function finishStream(stream: { finish: (text: string) => void }, text: string) {
  await act(async () => {
    stream.finish(text);
  });
}

describe('shared conversations (chatId)', () => {
  it('shares one conversation between hooks with the same chatId', async () => {
    const { transport, streams } = createControlledTransport();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <Providers transport={transport}>{children}</Providers>
    );
    const { result } = await renderHook(
      () => ({
        a: useAiChat({ chatId: 'main' }),
        b: useAiChat({ chatId: 'main' }),
        c: useAiChat(),
      }),
      { wrapper }
    );

    await act(async () => {
      void result.current.a.sendMessage('Hello');
    });
    expect(result.current.b.messages.map(m => m.content)).toEqual(['Hello', '']);
    expect(result.current.c.messages).toEqual([]);
    await finishStream(streams[0], 'Hi!');
    expect(result.current.b.messages[1].content).toBe('Hi!');
  });

  it('continues a shared conversation in the modal and keeps streaming after close', async () => {
    const { transport, streams } = createControlledTransport();

    function Opener() {
      const { open, close } = useAiChatModal();
      return (
        <>
          <Pressable onPress={() => open()}>
            <Text>Open</Text>
          </Pressable>
          <Pressable onPress={close}>
            <Text>Close</Text>
          </Pressable>
        </>
      );
    }

    function Background() {
      const chat = useAiChat({ chatId: 'main' });
      return (
        <Pressable onPress={() => void chat.sendMessage('From the page')}>
          <Text>{`page:${chat.messages.length}:${chat.isStreaming ? 'streaming' : 'idle'}`}</Text>
        </Pressable>
      );
    }

    await render(
      <Providers transport={transport}>
        <AiChatModalProvider chatId="main">
          <Background />
          <Opener />
        </AiChatModalProvider>
      </Providers>
    );

    await act(async () => {
      fireEvent.press(screen.getByText('page:0:idle'));
    });
    await act(async () => {
      fireEvent.press(screen.getByText('Open'));
    });
    // Not reset: the modal shows the page's conversation.
    expect(screen.getByText('From the page')).toBeTruthy();

    await act(async () => {
      fireEvent.press(screen.getByText('Close'));
    });
    expect(screen.getByText('page:2:streaming')).toBeTruthy();
    await finishStream(streams[0], 'Done');
    expect(screen.getByText('page:2:idle')).toBeTruthy();
  });
});

describe('message interactions', () => {
  it('edits a message from the bubble action and resends it', async () => {
    const { transport, streams } = createControlledTransport();
    await render(
      <Providers transport={transport}>
        <AiChatScreen suggestions={[{ id: 's', label: 'Start', prompt: 'Original question' }]} />
      </Providers>
    );
    await act(async () => {
      fireEvent.press(screen.getByText('Start'));
    });
    await finishStream(streams[0], 'First answer');

    await act(async () => {
      fireEvent.press(screen.getByLabelText('Edit'));
    });
    expect(screen.getByText('Editing message')).toBeTruthy();
    const input = screen.getByDisplayValue('Original question');
    await act(async () => {
      fireEvent.changeText(input, 'Better question');
    });
    await act(async () => {
      fireEvent.press(screen.getByLabelText('Send'));
    });

    expect(streams[1].params.userMessage).toBe('Better question');
    expect(streams[1].params.messages).toEqual([]);
    expect(screen.queryByText('Editing message')).toBeNull();
    expect(screen.queryByText('Original question')).toBeNull();
  });

  it('shows follow-up chips and feedback buttons on the latest reply', async () => {
    const onFeedback = jest.fn();
    const { transport, streams } = createControlledTransport();
    await render(
      <Providers transport={transport} callbacks={{ onFeedback }}>
        <AiChatScreen suggestions={[{ id: 's', label: 'Start', prompt: 'Hi' }]} />
      </Providers>
    );
    await act(async () => {
      fireEvent.press(screen.getByText('Start'));
    });
    await act(async () => {
      streams[0].params.handlers.onSuggestions?.([
        { id: 'f', label: 'Tell me more', prompt: 'More please' },
      ]);
    });
    // Hidden while streaming.
    expect(screen.queryByText('Tell me more')).toBeNull();
    await finishStream(streams[0], 'Hello');

    await act(async () => {
      fireEvent.press(screen.getByLabelText('Good response'));
    });
    expect(onFeedback).toHaveBeenCalledWith(expect.objectContaining({ content: 'Hello' }), 'up');

    await act(async () => {
      fireEvent.press(screen.getByText('Tell me more'));
    });
    expect(streams[1].params.userMessage).toBe('More please');
  });

  it('does not show feedback buttons without an onFeedback callback', async () => {
    const { transport, streams } = createControlledTransport();
    await render(
      <Providers transport={transport}>
        <AiChatScreen suggestions={[{ id: 's', label: 'Start', prompt: 'Hi' }]} />
      </Providers>
    );
    await act(async () => {
      fireEvent.press(screen.getByText('Start'));
    });
    await finishStream(streams[0], 'Hello');
    expect(screen.queryByLabelText('Good response')).toBeNull();
  });
});

describe('AiChatInput', () => {
  it('lets the user type while a reply streams and sends after it ends', async () => {
    const onSend = jest.fn();
    const { transport } = createControlledTransport();
    const view = await render(
      <Providers transport={transport}>
        <AiChatInput onSend={onSend} isStreaming />
      </Providers>
    );
    const input = screen.getByPlaceholderText('Type a message...');
    await act(async () => {
      fireEvent.changeText(input, 'Next question');
    });
    expect(screen.getByDisplayValue('Next question')).toBeTruthy();
    // Sending waits for the reply to finish.
    expect(screen.getByLabelText('Send').props.accessibilityState.disabled).toBe(true);

    await view.rerender(
      <Providers transport={transport}>
        <AiChatInput onSend={onSend} isStreaming={false} />
      </Providers>
    );
    await act(async () => {
      fireEvent.press(screen.getByLabelText('Send'));
    });
    expect(onSend).toHaveBeenCalledWith('Next question');
  });

  describe('Enter key', () => {
    function keyPress(
      nativeEvent: { key: string; shiftKey?: boolean; isComposing?: boolean; keyCode?: number },
      defaultPrevented = false
    ) {
      return {
        nativeEvent,
        preventDefault: jest.fn(),
        isDefaultPrevented: () => defaultPrevented,
      };
    }

    async function renderInput(onKeyPress?: jest.Mock) {
      const onSend = jest.fn();
      const { transport } = createControlledTransport();
      await render(
        <Providers transport={transport}>
          <AiChatInput onSend={onSend} textInputProps={onKeyPress ? { onKeyPress } : undefined} />
        </Providers>
      );
      const input = screen.getByPlaceholderText('Type a message...');
      await act(async () => {
        fireEvent.changeText(input, '  Hello  ');
      });
      const press = async (event: ReturnType<typeof keyPress>) => {
        await act(async () => {
          fireEvent(screen.getByPlaceholderText('Type a message...'), 'keyPress', event);
        });
        return event;
      };
      return { onSend, input, press };
    }

    afterEach(() => {
      jest.restoreAllMocks();
    });

    describe('on web', () => {
      beforeEach(() => {
        jest.replaceProperty(Platform, 'OS', 'web');
      });

      it('sends on Enter like the send button and keeps the newline out', async () => {
        const { onSend, press } = await renderInput();
        const event = await press(keyPress({ key: 'Enter' }));
        expect(event.preventDefault).toHaveBeenCalled();
        expect(onSend).toHaveBeenCalledWith('Hello');
        expect(screen.getByPlaceholderText('Type a message...').props.value).toBe('');
      });

      it('leaves Shift+Enter to insert a newline', async () => {
        const { onSend, press } = await renderInput();
        const event = await press(keyPress({ key: 'Enter', shiftKey: true }));
        expect(event.preventDefault).not.toHaveBeenCalled();
        expect(onSend).not.toHaveBeenCalled();
      });

      it('does not send while an IME composition is active', async () => {
        const { onSend, press } = await renderInput();
        const composing = await press(keyPress({ key: 'Enter', isComposing: true }));
        const legacy = await press(keyPress({ key: 'Enter', keyCode: 229 }));
        expect(composing.preventDefault).not.toHaveBeenCalled();
        expect(legacy.preventDefault).not.toHaveBeenCalled();
        expect(onSend).not.toHaveBeenCalled();
      });

      it('runs textInputProps.onKeyPress first and respects preventDefault from it', async () => {
        const onKeyPress = jest.fn();
        const { onSend, press } = await renderInput(onKeyPress);
        const handled = await press(keyPress({ key: 'Enter' }, true));
        expect(onKeyPress).toHaveBeenCalledWith(handled);
        expect(onSend).not.toHaveBeenCalled();
        await press(keyPress({ key: 'Enter' }));
        expect(onSend).toHaveBeenCalledWith('Hello');
      });

      it('hides the browser focus outline', async () => {
        const { input } = await renderInput();
        expect(StyleSheet.flatten(input.props.style).outlineStyle).toBe('none');
      });
    });

    describe('on native', () => {
      it('keeps the default: no key handler of its own, no outline style', async () => {
        const onKeyPress = jest.fn();
        const { onSend, input, press } = await renderInput(onKeyPress);
        expect(input.props.onKeyPress).toBe(onKeyPress);
        const event = await press(keyPress({ key: 'Enter' }));
        expect(event.preventDefault).not.toHaveBeenCalled();
        expect(onSend).not.toHaveBeenCalled();
        expect(StyleSheet.flatten(input.props.style).outlineStyle).toBeUndefined();
      });
    });
  });

  describe('focus cue', () => {
    const borderColor = (element: { props: { style?: unknown } }) =>
      StyleSheet.flatten(element.props.style as StyleProp<ViewStyle>)?.borderColor;

    async function renderInput(onFocus?: jest.Mock, onBlur?: jest.Mock) {
      const { transport } = createControlledTransport();
      await render(
        <Providers transport={transport}>
          <AiChatInput onSend={jest.fn()} textInputProps={{ onFocus, onBlur }} />
        </Providers>
      );
      const input = screen.getByPlaceholderText('Type a message...');
      const container = input.parent!;
      return { input, container };
    }

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it('on web: the border takes the primary colour while focused, and user handlers still run', async () => {
      jest.replaceProperty(Platform, 'OS', 'web');
      const onFocus = jest.fn();
      const onBlur = jest.fn();
      const { input, container } = await renderInput(onFocus, onBlur);
      expect(borderColor(container)).toBe(lightTheme.colors.border.DEFAULT);

      const focusEvent = { nativeEvent: {} };
      await act(async () => {
        fireEvent(input, 'focus', focusEvent);
      });
      expect(onFocus).toHaveBeenCalledWith(focusEvent);
      expect(borderColor(screen.getByPlaceholderText('Type a message...').parent!)).toBe(
        lightTheme.colors.primary.DEFAULT
      );

      const blurEvent = { nativeEvent: {} };
      await act(async () => {
        fireEvent(screen.getByPlaceholderText('Type a message...'), 'blur', blurEvent);
      });
      expect(onBlur).toHaveBeenCalledWith(blurEvent);
      expect(borderColor(screen.getByPlaceholderText('Type a message...').parent!)).toBe(
        lightTheme.colors.border.DEFAULT
      );
    });

    it('on native: passes the user handlers through and keeps the border', async () => {
      const onFocus = jest.fn();
      const onBlur = jest.fn();
      const { input } = await renderInput(onFocus, onBlur);
      expect(input.props.onFocus).toBe(onFocus);
      expect(input.props.onBlur).toBe(onBlur);
      await act(async () => {
        fireEvent(input, 'focus', { nativeEvent: {} });
      });
      expect(onFocus).toHaveBeenCalled();
      expect(borderColor(screen.getByPlaceholderText('Type a message...').parent!)).toBe(
        lightTheme.colors.border.DEFAULT
      );
    });
  });
});

describe('AiInputBubble focus cue', () => {
  const borderColor = (element: { props: { style?: unknown } }) =>
    StyleSheet.flatten(element.props.style as StyleProp<ViewStyle>)?.borderColor;

  async function renderBubble() {
    const { transport } = createControlledTransport();
    await render(
      <Providers transport={transport}>
        <AiInputBubble
          visible
          anchor={{ x: 300, y: 600 }}
          onSend={jest.fn()}
          onExpand={jest.fn()}
          onClose={jest.fn()}
        />
      </Providers>
    );
    return screen.getByPlaceholderText('Ask anything...');
  }

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('on web: the bubble border takes the primary colour while the field is focused', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    const input = await renderBubble();
    expect(borderColor(input.parent!)).toBe(lightTheme.colors.border.DEFAULT);
    await act(async () => {
      fireEvent(input, 'focus', { nativeEvent: {} });
    });
    expect(borderColor(screen.getByPlaceholderText('Ask anything...').parent!)).toBe(
      lightTheme.colors.primary.DEFAULT
    );
    await act(async () => {
      fireEvent(screen.getByPlaceholderText('Ask anything...'), 'blur', { nativeEvent: {} });
    });
    expect(borderColor(screen.getByPlaceholderText('Ask anything...').parent!)).toBe(
      lightTheme.colors.border.DEFAULT
    );
  });

  it('on native: adds no focus handlers', async () => {
    const input = await renderBubble();
    expect(input.props.onFocus).toBeUndefined();
    expect(input.props.onBlur).toBeUndefined();
  });
});
