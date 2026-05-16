import { useLayoutAgent } from './hooks/useLayoutAgent.js';
import ChatWindow from './components/ChatWindow.jsx';
import ChatInput from './components/ChatInput.jsx';
import WireframePreview from './components/WireframePreview.jsx';
import JsonViewer from './components/JsonViewer.jsx';

export default function App() {
  const { layout, messages, loading, sendMessage, resetLayout } =
    useLayoutAgent();

  // Derive change history from assistant messages only
  const changeHistory = messages
    .filter((m) => m.role === 'assistant' && !m.content.startsWith('Hi!'))
    .slice(-5)
    .reverse();

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        background: '#0f0f1a',
        color: '#ffffff',
        fontFamily: 'system-ui, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* ── LEFT PANEL: Chat ── */}
      <div
        style={{
          width: '400px',
          minWidth: '340px',
          display: 'flex',
          flexDirection: 'column',
          borderRight: '1px solid #2d2d3d',
          background: '#13131f',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px',
            borderBottom: '1px solid #2d2d3d',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ fontWeight: '700', fontSize: '16px' }}>
              🎨 Layout Agent
            </div>
            <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
              Powered by Groq + Llama 3.3
            </div>
          </div>
          <button
            onClick={resetLayout}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              border: '1px solid #374151',
              background: 'transparent',
              color: '#9ca3af',
              fontSize: '12px',
              cursor: 'pointer',
            }}
          >
            ↺ Reset
          </button>
        </div>

        {/* Chat messages */}
        <ChatWindow messages={messages} loading={loading} />

        {/* Input */}
        <ChatInput onSend={sendMessage} loading={loading} />
      </div>

      {/* ── RIGHT PANEL ── */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Right header */}
        <div
          style={{
            padding: '16px',
            borderBottom: '1px solid #2d2d3d',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span style={{ fontWeight: '600' }}>🖼 Live Preview</span>
          <span style={{ fontSize: '12px', color: '#6b7280' }}>
            updates after every instruction
          </span>
        </div>

        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px',
          }}
        >
          {/* Preview */}
          <WireframePreview layout={layout} loading={loading} />

          {/* Change history */}
          {changeHistory.length > 0 && (
            <div style={{ marginTop: '16px' }}>
              <div
                style={{
                  fontSize: '12px',
                  color: '#6b7280',
                  marginBottom: '8px',
                  fontWeight: '600',
                }}
              >
                Recent changes
              </div>
              {changeHistory.map((msg, i) => (
                <div
                  key={i}
                  style={{
                    padding: '8px 12px',
                    background: '#1e1e2e',
                    borderRadius: '6px',
                    fontSize: '12px',
                    color: '#9ca3af',
                    marginBottom: '6px',
                    borderLeft: '3px solid #6366f1',
                  }}
                >
                  {msg.content}
                </div>
              ))}
            </div>
          )}

          {/* JSON viewer */}
          <JsonViewer layout={layout} />
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}