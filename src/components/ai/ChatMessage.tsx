import React from 'react';
import styles from './ChatMessage.module.css';
import { Avatar } from '../ui/Avatar';
import { Sparkles } from 'lucide-react';
import { Message } from './ChatInterface';

export interface ChatMessageProps {
  message: Message;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          style={{
            background: 'rgba(15, 23, 42, 0.08)',
            padding: '0.1rem 0.35rem',
            borderRadius: '4px',
            fontSize: '0.9em',
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderMessageContent(content: string): React.ReactNode {
  const lines = content.split('\n');
  return lines.map((line, idx) => (
    <React.Fragment key={idx}>
      {renderInlineFormatting(line)}
      {idx < lines.length - 1 && <br />}
    </React.Fragment>
  ));
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`${styles.messageWrapper} ${isUser ? styles.wrapperUser : styles.wrapperAssistant}`}>
      {!isUser && (
        <div className={styles.assistantAvatar}>
          <Sparkles size={16} />
        </div>
      )}

      <div className={styles.contentContainer}>
        <div className={`${styles.bubble} ${isUser ? styles.bubbleUser : styles.bubbleAssistant}`}>
          <div className={styles.textContent}>
            {isUser ? message.content : renderMessageContent(message.content)}
          </div>
        </div>
        <span className={styles.timestamp}>{formatTime(message.timestamp)}</span>
      </div>

      {isUser && <Avatar name="User" size="sm" className={styles.userAvatar} />}
    </div>
  );
};
