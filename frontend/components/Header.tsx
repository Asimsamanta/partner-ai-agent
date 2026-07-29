'use client';

import React from 'react';
import { Bot, Sparkles, ShieldCheck } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full glass-panel px-6 py-4 flex items-center justify-between border-b border-[var(--border-glass)]">
      <div className="flex items-center gap-3">
        <div className="relative p-2.5 rounded-xl bg-gradient-to-tr from-cyan-500 to-violet-600 shadow-lg shadow-violet-500/20">
          <Bot className="w-6 h-6 text-white" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
        </div>
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-white via-slate-200 to-cyan-400 bg-clip-text text-transparent">
            Partner AI Agent
          </h1>
          <p className="text-xs text-[var(--text-secondary)] font-medium flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Playwright & OpenAI Powered Onboarding Engine
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="px-3 py-1.5 rounded-full glass-panel border border-emerald-500/30 flex items-center gap-2 text-xs font-semibold text-emerald-400">
          <ShieldCheck className="w-4 h-4" />
          <span>Automation Engine Ready</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
