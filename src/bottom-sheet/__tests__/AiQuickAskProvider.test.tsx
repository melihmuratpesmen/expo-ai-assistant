import React from 'react';
import { BackHandler, Pressable, Text } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AiAssistantProvider } from '../../provider/AiAssistantProvider';
import type { AiTransport } from '../../transport/types';
import { AiQuickAskProvider, useAiQuickAsk } from '..';

// The package mock exports `default` without `__esModule`, so default imports need the flag.
jest.mock('@gorhom/bottom-sheet', () => ({
  __esModule: true,
  ...require('@gorhom/bottom-sheet/mock'),
}));

const safeAreaMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

const transport: AiTransport = { streamChat: async () => ({ text: '' }) };

function OpenButton() {
  const { open, isActive } = useAiQuickAsk();
  return (
    <Pressable onPress={() => open()}>
      <Text>{isActive ? 'Sheet open' : 'Sheet closed'}</Text>
    </Pressable>
  );
}

describe('AiQuickAskProvider', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('closes the sheet on the Android Back button while it is open', async () => {
    const backHandlers: Array<() => boolean | null | undefined> = [];
    const remove = jest.fn();
    jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_event, handler) => {
      backHandlers.push(handler);
      return { remove };
    });

    await render(
      <SafeAreaProvider initialMetrics={safeAreaMetrics}>
        <AiAssistantProvider config={{ transport }}>
          <AiQuickAskProvider title="Quick ask">
            <OpenButton />
          </AiQuickAskProvider>
        </AiAssistantProvider>
      </SafeAreaProvider>
    );
    // Closed: Back is left to the app.
    expect(backHandlers).toHaveLength(0);

    await act(async () => {
      fireEvent.press(screen.getByText('Sheet closed'));
    });
    expect(screen.getByRole('header', { name: 'Quick ask' })).toBeTruthy();
    expect(backHandlers).toHaveLength(1);

    let handled: boolean | null | undefined;
    await act(async () => {
      handled = backHandlers[0]();
    });
    expect(handled).toBe(true);
    expect(screen.getByText('Sheet closed')).toBeTruthy();
    expect(screen.queryByRole('header', { name: 'Quick ask' })).toBeNull();
    expect(remove).toHaveBeenCalledTimes(1);
  });
});
