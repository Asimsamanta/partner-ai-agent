'use client';

import React, { useRef, useEffect } from 'react';
import { MessageType } from '../types/chat';
import Message from './Message';
import Loading from './Loading';

interface ChatWindowProps {
  messages: MessageType[];
  isLoading: boolean;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4">
      {messages.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}

      {isLoading && (
        <div className="flex justify-start mb-4">
          <Loading />
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
};

export default ChatWindow;
