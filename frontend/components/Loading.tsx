'use client';

import React from 'react';

export const Loading: React.FC = () => {
  return (
    <div className="flex items-center gap-2 p-3 glass-panel rounded-xl max-w-xs animate-pulse">
      <div className="flex gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
        <span className="w-2.5 h-2.5 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
        <span className="w-2.5 h-2.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
      </div>
      <span className="text-xs text-[var(--text-secondary)] font-medium">Executing AI automation step...</span>
    </div>
  );
};

export default Loading;
