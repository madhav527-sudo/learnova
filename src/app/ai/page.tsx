'use client';
import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ChatInterface, Message } from '@/components/ai/ChatInterface';
import styles from './page.module.css';

export default function AIPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationId, setConversationId] = useState<string | undefined>(undefined);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async (content: string) => {
    setIsTyping(true);
    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content, conversationId }),
      });
      const json = await res.json();
      if (json.success && json.data?.message) {
        if (json.data.conversationId) {
          setConversationId(json.data.conversationId);
        }
        setMessages(prev => [
          ...prev,
          {
            id: json.data.message.id || String(Date.now()),
            role: 'assistant',
            content: json.data.message.content,
            timestamp: new Date(json.data.message.createdAt || Date.now()),
          },
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          {
            id: String(Date.now()),
            role: 'assistant',
            content: json.error || 'I could not process that request right now. Please try again.',
            timestamp: new Date(),
          },
        ]);
      }
    } catch {
      setMessages(prev => [
        ...prev,
        {
          id: String(Date.now()),
          role: 'assistant',
          content: 'Connection error while reaching LearnMate AI. Please try again.',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <DashboardLayout pageTitle='LearnMate AI'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>LearnMate AI Assistant</h1>
          <p>Ask questions, get explanations, and practice concepts.</p>
        </div>
        <div className={styles.chatWrapper}>
          <ChatInterface
            initialMessages={messages}
            onSendMessage={handleSendMessage}
            isTyping={isTyping}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
