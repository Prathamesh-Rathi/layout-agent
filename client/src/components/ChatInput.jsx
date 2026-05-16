import { useState } from 'react';

const SUGGESTIONS = [
  'Convert to 9:16',
  'Move headline to top',
  'Make discount badge bigger',
  'Change headline color to red',
  'Center the product',
  'Make the headline smaller',
];

export default function ChatInput({ onSend, loading }) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim() || loading) return;
    onSend(text.trim());
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{ padding: '12px 16px', borderTop: '1px solid #2d2d3d' }}>

      {/* Quick suggestion chips */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '6px',
          marginBottom: '10px',
        }}
      >
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => onSend(s)}
            disabled={loading}
            style={{
              padding: '4px 10px',
              borderRadius: '12px',
              border: '1px solid #374151',
              background: 'transparent',
              color: '#9ca3af',
              fontSize: '12px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.5 : 1,
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = '#6366f1';
              e.target.style.color = '#6366f1';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = '#374151';
              e.target.style.color = '#9ca3af';
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Text input row */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. Move the headline to the top..."
          disabled={loading}
          rows={2}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: '12px',
            border: '1px solid #374151',
            background: '#1a1a2e',
            color: '#ffffff',
            fontSize: '14px',
            resize: 'none',
            outline: 'none',
            fontFamily: 'inherit',
            lineHeight: '1.4',
          }}
        />
        <button
          onClick={handleSend}
          disabled={loading || !text.trim()}
          style={{
            padding: '10px 20px',
            borderRadius: '12px',
            border: 'none',
            background:
              loading || !text.trim() ? '#374151' : '#6366f1',
            color: '#ffffff',
            fontSize: '14px',
            fontWeight: '600',
            cursor:
              loading || !text.trim() ? 'not-allowed' : 'pointer',
            transition: 'background 0.2s',
            alignSelf: 'flex-end',
          }}
        >
          {loading ? '...' : 'Send'}
        </button>
      </div>
    </div>
  );
}