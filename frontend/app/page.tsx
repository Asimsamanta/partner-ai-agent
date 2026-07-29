'use client';

import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import ChatInput from '../components/ChatInput';
import { useChat } from '../hooks/useChat';

export default function Home() {
  const { messages, isLoading, sendMessage, clearChat } = useChat();

  return (
    <main className="flex flex-col h-screen w-screen bg-[var(--bg-primary)] overflow-hidden">
      <Header />

      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar onClearChat={clearChat} />

        <section className="flex-1 flex flex-col h-full overflow-hidden relative">
          <ChatWindow messages={messages} isLoading={isLoading} />
          <ChatInput onSendMessage={sendMessage} disabled={isLoading} />
        </section>
      </div>
    </main>
  );
}
