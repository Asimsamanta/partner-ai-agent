'use client';

import React, { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, disabled }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || disabled) return;
    onSendMessage(input);
    setInput('');
  };

  const handleQuickPrompt = (prompt: string) => {
    onSendMessage(prompt);
  };

  return (
    <div className="p-4 glass-panel border-t border-[var(--border-glass)]">
      {/* Sample Quick Starter Prompts */}
      <div className="flex gap-2 mb-3 overflow-x-auto pb-1 text-xs">
        <button
          type="button"
          onClick={() =>
            handleQuickPrompt(
              'Create a new partner named TechCorp Global, located at 500 Innovation Blvd, Austin, TX. Tax ID: TX-998877, Email: contact@techcorp.com, Signer: Jane Doe'
            )
          }
          className="px-3 py-1.5 rounded-full glass-panel hover:bg-slate-800/80 text-cyan-300 border border-cyan-500/20 shrink-0 flex items-center gap-1.5 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Onboard "TechCorp Global"
        </button>
        <button
          type="button"
          onClick={() =>
            handleQuickPrompt(
              'Onboard Acme Innovations LLC at 100 Main Street, San Francisco CA. Email: partner@acme.com, Tax ID: EIN-123456789'
            )
          }
          className="px-3 py-1.5 rounded-full glass-panel hover:bg-slate-800/80 text-violet-300 border border-violet-500/20 shrink-0 flex items-center gap-1.5 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Onboard "Acme Innovations"
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI or type partner creation details (e.g. Company Name, Address, Tax ID, Signer)..."
          disabled={disabled}
          className="flex-1 bg-slate-900/80 text-slate-100 placeholder-slate-500 text-sm px-4 py-3 rounded-xl border border-slate-700/60 focus:outline-none focus:border-cyan-500 transition-all"
        />
        <button
          type="submit"
          disabled={disabled || !input.trim()}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-600 hover:opacity-90 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <span>Send</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default ChatInput;
