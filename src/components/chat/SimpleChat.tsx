import { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { useChatbot } from '../../hooks/useChatbot';

export function SimpleChat() {
  const { state, setChatOpen } = useApp();
  const { messages, sendMessage } = useChatbot();
  const [input, setInput] = useState('');

  if (!state.chatOpen) return null;

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 w-[400px] h-[600px] bg-white border border-gray-200 rounded-lg shadow-lg flex flex-col z-[9999]">
      {/* Header */}
      <div className="bg-indigo-600 text-white p-4 rounded-t-lg flex justify-between items-center">
        <span className="font-bold">Airaa AI</span>
        <button onClick={() => setChatOpen(false)} className="text-2xl leading-none hover:opacity-80">×</button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`px-4 py-2 rounded-lg max-w-xs ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-900'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
          className="flex-1 border border-gray-300 rounded px-3 py-2 text-gray-900"
        />
        <button
          onClick={handleSend}
          className="bg-indigo-600 text-white px-4 py-2 rounded font-semibold hover:bg-indigo-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
