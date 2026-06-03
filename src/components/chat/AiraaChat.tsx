import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Mic, MicOff } from 'lucide-react';
import clsx from 'clsx';
import { useApp } from '../../contexts/AppContext';
import type { ChatMessage } from '../../hooks/useChatbot';

// Extend Window to include webkit-prefixed SpeechRecognition (Safari)
declare global {
  interface Window {
    SpeechRecognition: typeof SpeechRecognition;
    webkitSpeechRecognition: typeof SpeechRecognition;
  }
}

interface Props {
  messages: ChatMessage[];
  onSend: (text: string) => void;
}

export function AiraaChat({ messages, onSend }: Props) {
  const { state, setChatOpen } = useApp();
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [voiceSupported] = useState(
    () => typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window),
  );
  const recognitionRef = useRef<InstanceType<typeof SpeechRecognition> | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
  }, []);

  function handleSend(text = input) {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setInput('');
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleSend();
  }

  function toggleVoice() {
    if (listening) {
      stopListening();
      return;
    }

    const SR = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    const recognition = new SR();
    recognition.lang = 'en-IN';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = Array.from(event.results)
        .map(r => r[0].transcript)
        .join('');
      setInput(transcript);

      // Auto-send on final result
      if (event.results[event.results.length - 1].isFinal) {
        stopListening();
        handleSend(transcript);
      }
    };

    recognition.onerror = () => stopListening();
    recognition.onend = () => stopListening();

    recognitionRef.current = recognition;
    recognition.start();
  }

  if (!state.chatOpen) return null;

  return (
    <div className="fixed bottom-5 right-5 w-[380px] h-[500px] bg-white border border-gray-200 rounded-xl flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.15)] z-[1000] animate-slideUp">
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
              msg.role === 'bot' && 'bg-gray-100 text-gray-900 self-start',
              msg.role === 'system' && 'bg-gray-100 text-gray-600 self-center text-xs py-1.5 px-2.5',
            )}
          >
            {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 flex gap-2 flex-shrink-0">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder={listening ? 'Listening...' : 'Type student name, class, roll number...'}
          autoComplete="off"
          className={clsx(
            'flex-1 bg-gray-50 border rounded-md text-gray-900 px-3 py-2.5 text-xs outline-none transition-all duration-300',
            listening
              ? 'border-error shadow-[0_0_8px_rgba(255,107,107,0.35)] animate-pulseOpacity'
              : 'border-gray-200 focus:border-brand focus:shadow-[0_0_8px_rgba(108,99,255,0.2)]',
          )}
        />

        {voiceSupported && (
          <button
            onClick={toggleVoice}
            title={listening ? 'Stop listening' : 'Speak'}
            className={clsx(
              'w-[38px] flex-shrink-0 rounded-md border text-base flex items-center justify-center cursor-pointer transition-all duration-200',
              listening
                ? 'bg-error border-error text-white'
                : 'bg-gray-100 border-gray-200 text-gray-600 hover:border-brand hover:text-brand',
            )}
          >
            {listening ? <MicOff size={15} strokeWidth={1.75} /> : <Mic size={15} strokeWidth={1.75} />}
          </button>
        )}

        <button
          onClick={() => handleSend()}
          className="bg-brand text-white border-none px-4 py-2.5 rounded-md font-semibold text-xs cursor-pointer transition-colors duration-300 hover:bg-brand-light flex-shrink-0"
        >
          Send
        </button>
      </div>
    </div>
  );
}
