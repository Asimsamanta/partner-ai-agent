'use client';

import React from 'react';
import { CheckCircle2, Circle, Trash2, Cpu, Globe, Key, Building, FileText, CheckSquare } from 'lucide-react';

interface SidebarProps {
  onClearChat: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onClearChat }) => {
  const steps = [
    { name: '1. Portal Login', icon: Key, description: 'Playwright authentication' },
    { name: '2. Office Details', icon: Building, description: 'Address & contact info' },
    { name: '3. Organization', icon: Globe, description: 'EIN / Tax ID & Entity' },
    { name: '4. Authentication', icon: Cpu, description: 'Signer verification' },
    { name: '5. Agreement', icon: FileText, description: 'PDF signature acceptance' },
    { name: '6. Final Submit', icon: CheckSquare, description: 'Audit trail submission' },
  ];

  return (
    <aside className="w-80 h-full glass-panel border-r border-[var(--border-glass)] p-5 flex flex-col justify-between hidden md:flex">
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-4">
          Automation Steps Sequence
        </h2>

        <div className="space-y-3">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div
                key={idx}
                className="p-3 rounded-xl glass-panel border border-[var(--border-glass)] hover:border-violet-500/40 transition-all flex items-start gap-3 group"
              >
                <div className="p-2 rounded-lg bg-slate-800/80 text-cyan-400 group-hover:text-violet-400 transition-colors">
                  <IconComponent className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-200 group-hover:text-white">
                    {step.name}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-[var(--border-glass)]">
        <button
          onClick={onClearChat}
          className="w-full px-4 py-2.5 rounded-xl glass-panel border border-red-500/20 hover:border-red-500/40 text-red-400 hover:bg-red-500/10 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
        >
          <Trash2 className="w-4 h-4" />
          Clear Conversation History
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
