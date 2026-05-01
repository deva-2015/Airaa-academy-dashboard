import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { useApp } from '../../contexts/AppContext';
import type { ChatMessage } from '../../hooks/useChatbot';

interface Props {
  messages: ChatMessage[];
  onSend: (text: string) => void;
}

export function AiraaChat({ messages, onSend }: Props) {
  const { state, setChatOpen } = useApp();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function handleSend() {
    const text = input.trim();
    if (!text) return;
    onSend(text);
    setInput('');
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleSend();
  }

  if (!state.chatOpen) return null;

  return (
    <div className="fixed bottom-5 right-5 w-[380px] h-[500px] bg-surface border border-border-subtle rounded-xl flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.5)] z-[1000] animate-slideUp">
      {/* Header */}
      <div className="bg-gradient-to-br from-brand to-brand-light text-white px-5 py-4 rounded-t-xl flex justify-between items-center flex-shrink-0">
        <span className="font-semibold text-sm">✦ Airaa AI - Student Info Lookup</span>
        <button
          onClick={() => setChatOpen(false)}
          className="bg-transparent border-none text-white text-lg cursor-pointer transition-transform duration-300 hover:rotate-90 leading-none"
        >
          ×
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={clsx(
              'px-3 py-2.5 rounded-lg text-[13px] leading-snug max-w-[85%] break-words',
              msg.role === 'user' && 'bg-brand text-white self-end ml-auto',
              msg.role === 'bot' && 'bg-surface-hover text-text-body self-start',
              msg.role === 'system' && 'bg-surface-deep text-text-dim self-center text-xs py-1.5 px-2.5',
            )}
          >
            {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border-subtle flex gap-2.5 flex-shrink-0">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Type student name, class, roll number..."
          autoComplete="off"
          className="flex-1 bg-surface-deep border border-border-subtle rounded-md text-text-body px-3 py-2.5 text-xs outline-none transition-all duration-300 focus:border-brand focus:shadow-[0_0_8px_rgba(108,99,255,0.2)]"
        />
        <button
          onClick={handleSend}
          className="bg-brand text-white border-none px-4 py-2.5 rounded-md font-semibold text-xs cursor-pointer transition-colors duration-300 hover:bg-brand-light"
        >
          Send
        </button>
      </div>
    </div>
  );
}
