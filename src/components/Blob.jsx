import React from 'react';

const Blob = ({ x, y, type, state, idleFrameIndex, color }) => {
  // Decide which frame to show
  let frame;
  switch (state) {
    case 'idle':        frame = idleFrameIndex; break;
    case 'move_warning':frame = 3; break;
    case 'alert':       frame = 2; break;
    case 'squished':    frame = 8; break;
    case 'frozen':      frame = 10; break;
    case 'vanishing':   frame = 11; break;
    default:            frame = 0; break;
  }

  const imageSrc = `/assets/blobs/blob${Number(frame)}.png`;

  return (
    <div
      style={{
        gridColumnStart: x + 1,
        gridRowStart: y + 1,
        width: '20px',
        height: '20px',
        position: 'relative',
        zIndex: 10,
        pointerEvents: 'none'
      }}
    >
      <img
        src={imageSrc}
        alt={`blob-${type || "unknown"}`}
        onError={(e) => {
          console.warn("❌ Failed to load blob sprite:", imageSrc);
          e.target.src = "/assets/blobs/blob0.png";
        }}
        style={{
          width: '100%',
          height: '100%',
          imageRendering: 'pixelated',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: color || 'transparent',
          opacity: 0.4,
          borderRadius: '2px'
        }}
      />
    </div>
  );
};

export default Blob;