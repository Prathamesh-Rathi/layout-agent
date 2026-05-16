import { useState } from 'react';

export default function JsonViewer({ layout }) {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div
      style={{
        border: '1px solid #2d2d3d',
        borderRadius: '8px',
        overflow: 'hidden',
        marginTop: '12px',
      }}
    >
      {/* Header toggle */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        style={{
          width: '100%',
          padding: '10px 14px',
          background: '#1e1e2e',
          border: 'none',
          color: '#9ca3af',
          fontSize: '13px',
          textAlign: 'left',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span>📄 Layout JSON</span>
        <span>{collapsed ? '▼ expand' : '▲ collapse'}</span>
      </button>

      {/* JSON content */}
      {!collapsed && (
        <pre
          style={{
            margin: 0,
            padding: '12px',
            background: '#0f0f1a',
            color: '#a5f3fc',
            fontSize: '11px',
            lineHeight: '1.5',
            overflowX: 'auto',
            overflowY: 'auto',
            maxHeight: '300px',
          }}
        >
          {JSON.stringify(layout, null, 2)}
        </pre>
      )}
    </div>
  );
}