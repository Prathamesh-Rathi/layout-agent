export default function WireframePreview({ layout, loading }) {
  const rootId = layout.rootNodes[0];
  const artboard = layout.nodes[rootId];

  if (!artboard) return <div style={{ color: '#fff' }}>No artboard found</div>;

  const aspectRatio = artboard.height / artboard.width;
  const bgColor = artboard.data?.backgroundColor || '#1a1a2e';

  return (
    <div style={{ width: '100%' }}>
      {/* Dimensions label */}
      <div
        style={{
          fontSize: '11px',
          color: '#6b7280',
          marginBottom: '6px',
          textAlign: 'center',
        }}
      >
        {artboard.name} — {Math.round(artboard.width)} × {Math.round(artboard.height)}px
      </div>

      {/* Canvas */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          paddingBottom: `${aspectRatio * 100}%`,
          background: bgColor,
          borderRadius: '8px',
          overflow: 'hidden',
          border: '1px solid #374151',
          transition: 'padding-bottom 0.4s ease',
        }}
      >
        {/* Loading overlay */}
        {loading && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              borderRadius: '8px',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  border: '3px solid #374151',
                  borderTop: '3px solid #6366f1',
                  borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite',
                  margin: '0 auto 8px',
                }}
              />
              <div style={{ fontSize: '12px', color: '#9ca3af' }}>
                Updating layout...
              </div>
            </div>
          </div>
        )}

        {/* Nodes */}
        {(artboard.children || []).map((id) => {
          const node = layout.nodes[id];
          if (!node) return null;

          return (
            <div
              key={id}
              title={`${node.name} (${node.type})`}
              style={{
                position: 'absolute',
                left: `${node.nx * 100}%`,
                top: `${node.ny * 100}%`,
                width: `${node.nw * 100}%`,
                height: `${node.nh * 100}%`,
                ...getNodeStyle(node),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                boxSizing: 'border-box',
                transition: 'all 0.4s ease',
              }}
            >
              {node.type === 'image' && node.data?.src ? (
                <img
                  src={node.data.src}
                  alt={node.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity: node.style?.visual?.opacity ?? 1,
                  }}
                />
              ) : node.type === 'text' ? (
                <span
                  style={{
                    fontSize: `clamp(8px, ${
                      (node.style?.visual?.fontSize || 16) *
                      (1 / (artboard.width / 300))
                    }px, 32px)`,
                    color: node.style?.visual?.color || '#ffffff',
                    fontWeight: node.style?.visual?.fontWeight || 'normal',
                    textAlign: node.style?.visual?.textAlign || 'center',
                    padding: '2px',
                    lineHeight: 1.2,
                  }}
                >
                  {node.data?.content || node.name}
                </span>
              ) : node.type === 'shape' ? (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    background: node.style?.visual?.fill || '#ff4757',
                    borderRadius: node.data?.shape === 'circle' ? '50%' : '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: node.style?.visual?.color || '#fff',
                    fontWeight: 'bold',
                    fontSize: 'clamp(6px, 2cqw, 14px)',
                  }}
                >
                  {node.data?.content || ''}
                </div>
              ) : (
                <span style={{ fontSize: '9px', color: '#9ca3af' }}>
                  {node.name}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Node legend */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          marginTop: '8px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {[
          { color: 'rgba(100,150,255,0.5)', label: 'image' },
          { color: 'rgba(255,200,100,0.5)', label: 'text' },
          { color: 'rgba(255,71,87,0.5)', label: 'shape' },
        ].map(({ color, label }) => (
          <div
            key={label}
            style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                background: color,
                borderRadius: '2px',
              }}
            />
            <span style={{ fontSize: '11px', color: '#6b7280' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function getNodeStyle(node) {
  switch (node.type) {
    case 'image':
      return { border: '1px dashed rgba(100,150,255,0.3)', background: 'rgba(100,150,255,0.05)' };
    case 'text':
      return { border: '1px dashed rgba(255,200,100,0.3)', background: 'rgba(255,200,100,0.05)' };
    case 'shape':
      return {};
    default:
      return { background: 'rgba(200,200,200,0.1)' };
  }
}