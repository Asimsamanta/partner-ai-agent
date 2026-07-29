'use client';

import React from 'react';
import { MessageType } from '../types/chat';
import { Bot, User, CheckCircle2, AlertCircle, Camera, FileCheck } from 'lucide-react';

interface MessageProps {
  message: MessageType;
}

export const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  return (
    <div className={`flex gap-3 mb-6 animate-fade-in ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-md ${
          isUser
            ? 'bg-gradient-to-tr from-indigo-500 to-purple-600 text-white'
            : 'bg-slate-800 border border-slate-700 text-cyan-400'
        }`}
      >
        {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
      </div>

      <div className={`max-w-2xl flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-semibold text-slate-400">
            {isUser ? 'You' : 'Partner AI Agent'}
          </span>
          <span className="text-[10px] text-slate-500">{message.timestamp}</span>
        </div>

        <div
          className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
            isUser
              ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg rounded-tr-none'
              : 'glass-panel text-slate-100 rounded-tl-none border border-[var(--border-glass)]'
          }`}
        >
          {message.text}

          {/* Render Extracted Partner Summary if Available */}
          {message.partnerData && (
            <div className="mt-3 p-3 rounded-xl bg-slate-900/60 border border-violet-500/30 text-xs space-y-1 text-slate-300">
              <div className="font-semibold text-violet-400 flex items-center gap-1.5 mb-1.5">
                <FileCheck className="w-4 h-4" />
                Parsed Partner Details
              </div>
              <p>• <strong>Name:</strong> {message.partnerData.name || 'N/A'}</p>
              <p>• <strong>Email:</strong> {message.partnerData.email || 'N/A'}</p>
              <p>• <strong>Phone:</strong> {message.partnerData.phone || 'N/A'}</p>
              <p>• <strong>Address:</strong> {message.partnerData.officeAddress || 'N/A'}</p>
              <p>• <strong>Zipcode:</strong> {message.partnerData.zipcode || 'N/A'}</p>
              <p>• <strong>Password:</strong> {message.partnerData.password || 'N/A'}</p>
              <p>• <strong>Tax ID:</strong> {message.partnerData.taxId || 'N/A'}</p>
            </div>
          )}

          {/* Render Automation Progress Cards if Available */}
          {message.automationResult && (
            (() => {
              const res = message.automationResult.automation || message.automationResult;
              const stepsCompleted = res?.stepsCompleted || [];
              const totalSteps = res?.totalSteps || 6;
              const executionId = res?.executionId || 'N/A';
              const isSuccess = res?.success ?? false;
              const screenshots = res?.screenshots || [];

              return (
                <div className="mt-4 p-4 rounded-xl bg-slate-950/80 border border-cyan-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      Playwright Automation Result
                    </span>
                    <span className="text-[10px] font-mono bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded">
                      {executionId}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">Total Steps Completed</span>
                      <span className="font-semibold text-white">
                        {stepsCompleted.length} / {totalSteps}
                      </span>
                    </div>
                    <div className="p-2 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">Status</span>
                      <span className={`font-semibold ${isSuccess ? 'text-emerald-400' : 'text-red-400'}`}>
                        {isSuccess ? 'SUCCESS' : 'FAILED'}
                      </span>
                    </div>
                  </div>

                  {screenshots.length > 0 && (
                    <div className="pt-2">
                      <span className="text-xs text-slate-400 flex items-center gap-1 mb-2">
                        <Camera className="w-3.5 h-3.5 text-pink-400" />
                        Captured Step Audit Screenshots ({screenshots.length}):
                      </span>
                      <div className="flex gap-2 overflow-x-auto pb-1">
                        {screenshots.map((src: string, i: number) => (
                          <a
                            key={i}
                            href={`http://localhost:5000${src}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 flex items-center gap-1 shrink-0"
                          >
                            Step {i + 1} Image ↗
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()
          )}
        </div>
      </div>
    </div>
  );
};

export default Message;
