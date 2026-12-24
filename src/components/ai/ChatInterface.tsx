'use client';
import React, { useState, useRef, useEffect } from 'react';
import styles from './ChatInterface.module.css';
import { ChatMessage } from './ChatMessage';
import { TypingIndicator } from './TypingIndicator';
import { Send, Plus, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ChatInterfaceProps {
  initialMessages?: Message[];
  onSendMessage: (content: string) => Promise<void>;
  isTyping?: boolean;
}

const SUGGESTED_PROMPTS = [
  "Explain quantum computing simply",
  "Help me practice Spanish vocabulary",
  "How does photosynthesis work?"
];

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  initialMessages = [],
  onSendMessage,
  isTyping = false
}) => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    setMessages(prev => {
      if (initialMessages.length === 0) return prev;
      const existingIds = new Set(prev.map(m => m.id));
      const newOnes = initialMessages.filter(m => !existingIds.has(m.id));
      return newOnes.length > 0 ? [...prev, ...newOnes] : prev;
    });
  }, [initialMessages]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;
    
    const newUserMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue('');
    
    await onSendMessage(newUserMsg.content);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.sidebar}>
        <Button className={styles.newChatBtn} variant="secondary">
          <Plus size={18} /> New Conversation
        </Button>
        <div className={styles.historyList}>
          {/* History items would go here */}
          <div className={styles.historyItemActive}>Current Session</div>
        </div>
      </div>

      <div className={styles.main}>
        <div className={styles.header}>
          <div className={styles.aiInfo}>
            <div className={styles.aiIcon}><Sparkles size={20} /></div>
            <div>
              <h3 className={styles.aiName}>Learnova AI Assistant</h3>
              <p className={styles.aiStatus}>Online</p>
            </div>
          </div>
        </div>

        <div className={styles.messagesArea}>
          {messages.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}><Sparkles size={48} /></div>
              <h2>How can I help you learn today?</h2>
              <div className={styles.suggestions}>
                {SUGGESTED_PROMPTS.map((prompt, i) => (
                  <button 
                    key={i} 
                    className={styles.suggestionChip}
                    onClick={() => { setInputValue(prompt); }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map(msg => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isTyping && (
                <div className={styles.typingWrapper}>
                  <TypingIndicator />
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        <div className={styles.inputArea}>
          <div className={styles.inputWrapper}>
            <textarea
              className={styles.textarea}
              placeholder="Ask anything..."
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
            />
            <button 
              className={styles.sendBtn} 
              onClick={handleSend}
              disabled={!inputValue.trim() || isTyping}
            >
              <Send size={20} />
            </button>
          </div>
          <p className={styles.disclaimer}>AI can make mistakes. Verify important information.</p>
        </div>
      </div>
    </div>
  );
};
