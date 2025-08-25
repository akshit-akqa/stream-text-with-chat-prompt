'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useState } from 'react';

export default function Page() {
  const [input, setInput] = useState('');

  const { messages, sendMessage, status, stop } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
    // Make updates arrive as fast as possible:
    experimental_throttle: 0,
  });

  return (
    <div style={{ padding: 16 }}>
      <div style={{ marginBottom: 12 }}>
        {messages.map((m) => (
          <div key={m.id} style={{ margin: '6px 0' }}>
            <strong>{m.role === 'user' ? 'You' : 'AI'}:</strong>{' '}
            {m.parts.map((part, i) =>
              part.type === 'text' ? <span key={i}>{part.text}</span> : null
            )}
          </div>
        ))}

        {/* {(status === 'submitted' || status === 'streaming') && (
          <div style={{ opacity: 0.7 }}>
            AI is typing…
            <button
              onClick={() => stop()}
              style={{ marginLeft: 8 }}
              type="button"
            >
              Stop
            </button>
          </div>
        )} */}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const text = input.trim();
          if (!text) return;
          // Send as a user message; API streams assistant reply back.
          sendMessage({ text });
          setInput('');
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type and hit Enter…"
          // If you want to allow typing while streaming, keep this enabled:
          // disabled={status !== 'ready'}
          style={{ width: '100%', padding: 8 }}
        />
      </form>
    </div>
  );
}
