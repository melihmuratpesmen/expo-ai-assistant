export interface AiStrings {
  assistantTitle: string;
  historyTitle: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  disclaimer: string;
  inputPlaceholder: string;
  quickAskPlaceholder: string;
  continuePlaceholder: string;
  emptyHistory: string;
  emptyFloatingPrompt: string;
  /**
   * @deprecated No built-in component renders it; the typing indicator uses `typing`.
   * It will be removed in a future release.
   */
  preparingReply: string;
  /** Accessibility label of the typing indicator. */
  typing: string;
  deleteConversationTitle: string;
  deleteConversationMessage: (title: string) => string;
  cancel: string;
  delete: string;
  accessibilityAssistant: string;
  accessibilityExpand: string;
  accessibilityClose: string;
  accessibilityBack: string;
  newConversation: string;
  errorGeneric: string;
  errorHistory: string;
  errorSessions: string;
  /** Alert title when deleting a conversation fails. */
  errorDeleteConversation: string;
  errorStream: string;
  toolRunning: string;
  toolDone: string;
  toolError: string;
  noResults: string;
  noDisplayData: string;
  send: string;
  stopGenerating: string;
  stoppedGenerating: string;
  copy: string;
  copied: string;
  regenerate: string;
  reasoning: string;
  yes: string;
  no: string;
  /** Header used when a table block has no column names. */
  tableColumn: (index: number) => string;
  itemCount: (count: number) => string;
  recordCount: (count: number) => string;
  previousPage: string;
  nextPage: string;
  scrollToBottom: string;
  retry: string;
  edit: string;
  /** Banner above the composer while a message is edited. */
  editingMessage: string;
  cancelEdit: string;
  feedbackGood: string;
  feedbackBad: string;
  /** Accessibility label of the follow-up suggestion chips. */
  followUpSuggestions: string;
}

export const defaultStrings: AiStrings = {
  assistantTitle: 'AI Assistant',
  historyTitle: 'Chat history',
  welcomeTitle: 'Hello!',
  welcomeSubtitle: 'How can I help you today?',
  disclaimer: 'AI can make mistakes. Verify important information.',
  inputPlaceholder: 'Type a message...',
  quickAskPlaceholder: 'Ask anything...',
  continuePlaceholder: 'Continue...',
  emptyHistory: 'No conversations yet.',
  emptyFloatingPrompt: 'Ask a question...',
  preparingReply: 'Preparing a reply...',
  typing: 'Assistant is typing',
  deleteConversationTitle: 'Delete conversation',
  deleteConversationMessage: title => `Delete “${title}”?`,
  cancel: 'Cancel',
  delete: 'Delete',
  accessibilityAssistant: 'AI Assistant',
  accessibilityExpand: 'Expand',
  accessibilityClose: 'Close',
  accessibilityBack: 'Back',
  newConversation: 'New chat',
  errorGeneric: 'Something went wrong.',
  errorHistory: 'Could not load history.',
  errorSessions: 'Could not load conversations.',
  errorDeleteConversation: 'Could not delete the conversation.',
  errorStream: 'Sorry, something went wrong while generating a reply. Please try again.',
  toolRunning: 'Running...',
  toolDone: 'Done',
  toolError: 'Error',
  noResults: 'No results found.',
  noDisplayData: 'Nothing to display.',
  send: 'Send',
  stopGenerating: 'Stop generating',
  stoppedGenerating: 'Stopped',
  copy: 'Copy',
  copied: 'Copied',
  regenerate: 'Regenerate',
  reasoning: 'Thinking',
  yes: 'Yes',
  no: 'No',
  tableColumn: index => `Column ${index}`,
  itemCount: count => (count === 1 ? '1 item' : `${count} items`),
  recordCount: count => (count === 1 ? '1 record' : `${count} records`),
  previousPage: 'Previous page',
  nextPage: 'Next page',
  scrollToBottom: 'Scroll to latest message',
  retry: 'Retry',
  edit: 'Edit',
  editingMessage: 'Editing message',
  cancelEdit: 'Cancel editing',
  feedbackGood: 'Good response',
  feedbackBad: 'Bad response',
  followUpSuggestions: 'Suggested follow-ups',
};

export type AiStringsOverride = {
  [K in keyof AiStrings]?: AiStrings[K];
};

export function mergeStrings(override?: AiStringsOverride): AiStrings {
  if (!override) return defaultStrings;
  return { ...defaultStrings, ...override };
}
