import React from 'react';
import { StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useAiTheme } from '../theme/AiThemeContext';
import { useAiSlots } from '../provider/slots';
import { useAiStrings } from '../i18n/AiStringsContext';
import { spacing, radius, fontSize } from '../theme/tokens';
import type { AiChatMessage, AiMessageFeedback } from '../types/aiChat';
import type { AiSuggestion } from '../types/aiContext';
import { AiFunctionCallCard } from './AiFunctionCallCard';
import { AiMessageContent } from './AiMessageContent';
import { AiMarkdownText } from './AiMarkdownText';
import { AiTypingIndicator } from './AiTypingIndicator';
import { AiMessageActions } from './AiMessageActions';
import { AiReasoningBadge } from './AiReasoningBadge';
import { AiText } from './AiText';
import { AiFollowUpSuggestions } from './AiFollowUpSuggestions';

export interface AiMessageBubbleProps {
  message: AiChatMessage;
  /** Show regenerate / retry (typically on the latest assistant message). */
  showRegenerate?: boolean;
  onRegenerate?: () => void;
  /** Shows "Edit" on user messages. */
  onEdit?: (message: AiChatMessage) => void;
  /** Shows 👍 / 👎 on assistant messages. */
  onFeedback?: (message: AiChatMessage, feedback: AiMessageFeedback) => void;
  /** Render `message.suggestions` as follow-up chips (typically the latest reply only). */
  showSuggestions?: boolean;
  onSelectSuggestion?: (suggestion: AiSuggestion) => void;
}

function computeTrailingText(content: string, hasBlocks: boolean): string | undefined {
  if (!hasBlocks || !content) return undefined;
  const lastNewline = content.lastIndexOf('\n');
  const tail = content.substring(lastNewline + 1).trim();
  return tail.length > 0 ? tail : undefined;
}

function AiMessageBubbleImpl({
  message,
  showRegenerate = false,
  onRegenerate,
  onEdit,
  onFeedback,
  showSuggestions = false,
  onSelectSuggestion,
}: AiMessageBubbleProps) {
  const theme = useAiTheme();
  const slots = useAiSlots();
  const strings = useAiStrings();
  const { bubble } = theme.colors;

  if (slots.renderMessage) {
    return <>{slots.renderMessage(message)}</>;
  }

  const isUser = message.role === 'user';
  const hasFunctionCalls = !!message.functionCalls?.length;
  const hasBlocks = !!message.blocks?.length;
  const hasText = !!message.content?.trim();
  const hasReasoning = !!message.reasoning?.trim();
  const isEmpty = !hasText && !hasBlocks && !hasFunctionCalls;
  const showTypingDots = !isUser && message.status === 'streaming' && isEmpty;
  const showErrorFallback = !isUser && message.status === 'error' && isEmpty;
  const isWide = hasFunctionCalls || hasBlocks;
  const trailingText =
    message.status === 'streaming' ? computeTrailingText(message.content, hasBlocks) : undefined;

  if (isUser) {
    return (
      <View style={[styles.row, styles.rowUser]}>
        <View style={styles.userColumn}>
          <View style={[styles.bubble, styles.userBubble, { backgroundColor: bubble.user }]}>
            <AiText variant="body" style={[styles.text, { color: bubble.userText }]}>
              {message.content}
            </AiText>
          </View>
          <AiMessageActions message={message} onEdit={onEdit} />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.row, styles.rowAssistant]}>
      <View style={[styles.avatar, { backgroundColor: theme.colors.primary.subtle }]}>
        <Ionicons name="sparkles" size={16} color={theme.colors.primary.DEFAULT} />
      </View>
      <View style={[styles.assistantColumn, isWide && styles.assistantColumnWide]}>
        {hasReasoning ? (
          <AiReasoningBadge
            reasoning={message.reasoning!}
            defaultExpanded={message.status === 'streaming'}
          />
        ) : null}

        {(hasText || hasBlocks || showTypingDots || showErrorFallback) && (
          <View
            style={[
              styles.bubble,
              styles.assistantBubble,
              isWide && styles.assistantBubbleWide,
              {
                backgroundColor: bubble.assistant,
                borderColor:
                  message.status === 'error' ? theme.colors.error.DEFAULT : 'transparent',
                borderWidth: message.status === 'error' ? 1 : 0,
              },
            ]}
          >
            {showTypingDots ? (
              <AiTypingIndicator />
            ) : showErrorFallback ? (
              <AiText variant="body" style={[styles.text, { color: bubble.assistantText }]}>
                {strings.errorStream}
              </AiText>
            ) : hasBlocks ? (
              slots.renderContentBlocks ? (
                <>{slots.renderContentBlocks(message.blocks!, trailingText)}</>
              ) : (
                <AiMessageContent blocks={message.blocks!} trailingText={trailingText} />
              )
            ) : (
              <AiMarkdownText style={[styles.text, { color: bubble.assistantText }]}>
                {message.content}
              </AiMarkdownText>
            )}
          </View>
        )}

        {message.status === 'stopped' ? (
          <AiText variant="caption" style={{ color: theme.colors.text[400] }}>
            {strings.stoppedGenerating}
          </AiText>
        ) : null}

        {hasFunctionCalls && (
          <View style={styles.functionCalls}>
            {message.functionCalls!.map(fc =>
              slots.renderFunctionCall ? (
                <React.Fragment key={fc.id}>{slots.renderFunctionCall(fc)}</React.Fragment>
              ) : (
                <AiFunctionCallCard key={fc.id} functionCall={fc} />
              )
            )}
          </View>
        )}

        <AiMessageActions
          message={message}
          showRegenerate={showRegenerate}
          onRegenerate={onRegenerate}
          onFeedback={onFeedback}
        />

        {showSuggestions && onSelectSuggestion && message.suggestions?.length ? (
          <AiFollowUpSuggestions suggestions={message.suggestions} onSelect={onSelectSuggestion} />
        ) : null}
      </View>
    </View>
  );
}

/**
 * One chat message. Memoized: while a reply streams, only the bubble whose
 * `message` object changed re-renders.
 */
export const AiMessageBubble = React.memo(AiMessageBubbleImpl);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginBottom: spacing[3],
    paddingHorizontal: spacing[4],
  },
  rowUser: {
    justifyContent: 'flex-end',
  },
  rowAssistant: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  userColumn: {
    maxWidth: '80%',
    alignItems: 'flex-end',
    gap: spacing[1],
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[2],
    marginTop: 2,
  },
  assistantColumn: {
    flex: 1,
    maxWidth: '80%',
    gap: spacing[2],
  },
  assistantColumnWide: {
    maxWidth: '92%',
  },
  bubble: {
    maxWidth: '100%',
    paddingHorizontal: spacing[3.5],
    paddingVertical: spacing[2.5],
    borderRadius: radius['2xl'],
    flexGrow: 0,
  },
  userBubble: {
    maxWidth: '100%',
    borderBottomRightRadius: radius.sm,
  },
  assistantBubble: {
    alignSelf: 'flex-start',
    borderBottomLeftRadius: radius.sm,
    flexGrow: 0,
  },
  assistantBubbleWide: {
    maxWidth: '100%',
  },
  functionCalls: {
    gap: spacing[2],
    width: '100%',
  },
  text: {
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
});
