import React from 'react';
import { BackHandler } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AiAssistantProvider } from '../../provider/AiAssistantProvider';
import type { AiTransport } from '../../transport/types';
import { AiFloatingOverlay } from '..';

// The real button opens through gesture-handler gestures; a plain Pressable keeps the test on
// the overlay's own state.
jest.mock('../AiFloatingButton', () => {
  const { Pressable, Text } = require('react-native');
  return {
    AiFloatingButton: ({
      onPress,
      onLongPress,
    }: {
      onPress: () => void;
      onLongPress: () => void;
    }) => (
      <Pressable onPress={onPress} onLongPress={onLongPress}>
        <Text>FAB</Text>
      </Pressable>
    ),
  };
});

const safeAreaMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

const transport: AiTransport = { streamChat: async () => ({ text: '' }) };

function renderOverlay() {
  return render(
    <SafeAreaProvider initialMetrics={safeAreaMetrics}>
      <AiAssistantProvider config={{ transport }}>
        <AiFloatingOverlay />
      </AiAssistantProvider>
    </SafeAreaProvider>
  );
}

function spyOnBackHandler() {
  const handlers: Array<() => boolean | null | undefined> = [];
  const remove = jest.fn();
  jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_event, handler) => {
    handlers.push(handler);
    return { remove };
  });
  return { handlers, remove };
}

describe('AiFloatingOverlay', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('closes the bubble on the Android Back button while it is open', async () => {
    const { handlers, remove } = spyOnBackHandler();
    await renderOverlay();
    // Closed: Back is left to the app.
    expect(handlers).toHaveLength(0);

    await act(async () => {
      fireEvent.press(screen.getByText('FAB'));
    });
    expect(screen.getByRole('button', { name: 'Send' })).toBeTruthy();
    expect(handlers).toHaveLength(1);

    let handled: boolean | null | undefined;
    await act(async () => {
      handled = handlers[0]();
    });
    expect(handled).toBe(true);
    expect(screen.queryByRole('button', { name: 'Send' })).toBeNull();
    expect(remove).toHaveBeenCalledTimes(1);
  });

  it('closes the chat panel on the Android Back button while it is open', async () => {
    const { handlers, remove } = spyOnBackHandler();
    await renderOverlay();

    await act(async () => {
      fireEvent(screen.getByText('FAB'), 'longPress');
    });
    expect(screen.getByRole('header', { name: 'AI Assistant' })).toBeTruthy();
    expect(handlers).toHaveLength(1);

    let handled: boolean | null | undefined;
    await act(async () => {
      handled = handlers[0]();
    });
    expect(handled).toBe(true);
    expect(screen.queryByRole('header', { name: 'AI Assistant' })).toBeNull();
    expect(remove).toHaveBeenCalledTimes(1);
  });
});
