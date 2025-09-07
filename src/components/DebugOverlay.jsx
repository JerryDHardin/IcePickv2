import React, { useState } from 'react';

export default function DebugOverlay({ blobs, enabled }) {
  const [hoveredBlobId, setHoveredBlobId] = useState(null);

  if (!enabled) return null;

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 9999,
      fontSize: '10px',
      fontFamily: 'monospace',
      color: 'lime',
    }}>
      {blobs.map((blob, i) => {
        const isHovered = hoveredBlobId === blob.id;

        return (
          <div
            key={blob.id || i}
            style={{
              position: 'absolute',
              top: blob.y * 20,
              left: blob.x * 20,
              background: isHovered ? 'rgba(255,255,255,0.1)' : 'rgba(0,255,0,0.05)',
              padding: '2px 3px',
              border: `1px dashed ${blob.owner === 'player' ? 'cyan' : 'orange'}`,
              whiteSpace: 'nowrap',
              borderRadius: '2px',
              pointerEvents: 'auto',
              cursor: isHovered ? 'grab' : 'default',
            }}
            onMouseEnter={() => setHoveredBlobId(blob.id)}
            onMouseLeave={() => setHoveredBlobId(null)}
            title={
              `Blob ${blob.id}\n` +
              `Owner: ${blob.owner}\n` +
              `State: ${blob.state}\n` +
              `Status: ${blob.status}\n` +
              `Pos: (${blob.x},${blob.y})`
            }
          >
            <div>ID: {blob.id.slice(0, 6)}</div>
            <div>{blob.state}</div>
          </div>
        );
      })}
    </div>
  );
}
