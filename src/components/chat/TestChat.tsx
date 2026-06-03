import { useState } from 'react';

export function TestChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{text: string; user: boolean}[]>([]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    setMessages([...messages, {text: input, user: true}, {text: "Bot: " + input, user: false}]);
    setInput('');
  };

  return (
    <>
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          padding: '12px 20px',
          backgroundColor: '#6c63ff',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 'bold',
          zIndex: 9998,
        }}
      >
        ✦ Chat
      </button>

      {/* Chat Window */}
      {open && (
        <div
          style={{
            position: 'fixed',
            bottom: '80px',
            right: '20px',
            width: '350px',
            height: '500px',
            backgroundColor: 'white',
            border: '1px solid #ddd',
            borderRadius: '8px',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 9999,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          }}
        >
          {/* Header */}
          <div
            style={{
              backgroundColor: '#6c63ff',
              color: 'white',
              padding: '15px',
              fontWeight: 'bold',
              display: 'flex',
              justifyContent: 'space-between',
              borderRadius: '8px 8px 0 0',
            }}
          >
            <span>Airaa AI</span>
            <button
              onClick={() => setOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '20px',
                cursor: 'pointer',
              }}
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '15px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            {messages.length === 0 && (
              <div style={{ color: '#999', fontSize: '12px' }}>
                No messages yet. Try typing "hi"!
              </div>
            )}
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: msg.user ? '#6c63ff' : '#f0f0f0',
                  color: msg.user ? 'white' : 'black',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  maxWidth: '80%',
                  alignSelf: msg.user ? 'flex-end' : 'flex-start',
                  fontSize: '13px',
                }}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: '15px', borderTop: '1px solid #ddd', display: 'flex', gap: '10px' }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Type here..."
              style={{
                flex: 1,
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '13px',
              }}
            />
            <button
              onClick={send}
              style={{
                padding: '10px 15px',
                backgroundColor: '#6c63ff',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
