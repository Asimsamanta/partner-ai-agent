import { useState, useCallback } from 'react';
import { MessageType } from '../types/chat';
import { sendChatMessage } from '../services/api';

export function useChat() {
  const [messages, setMessages] = useState<MessageType[]>([
    {
      id: 'welcome',
      sender: 'agent',
      text: '👋 Hello! I am your **Partner Creation AI Agent**.\n\nProvide company details (Name, Address, Email, Tax ID, Authorized Signer) to start the 6-step Playwright automation workflow.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMsgId = `user_${Date.now()}`;
    const userMessage: MessageType = {
      id: userMsgId,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await sendChatMessage(text, messages);

      const agentMsgId = `agent_${Date.now()}`;
      const agentMessage: MessageType = {
        id: agentMsgId,
        sender: 'agent',
        text: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        automationResult: response.automationResult,
        partnerData: response.partnerData,
      };

      setMessages((prev) => [...prev, agentMessage]);
    } catch (err: any) {
      setError(err.message || 'Failed to send message');
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          sender: 'agent',
          text: '❌ Communication error with the AI backend server. Please verify backend service is running on PORT 5000.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  const clearChat = useCallback(() => {
    setMessages([
      {
        id: 'welcome_reset',
        sender: 'agent',
        text: 'Chat history cleared. How can I help you with partner creation today?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearChat,
  };
}
