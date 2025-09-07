// Matrix.jsx
import React from 'react';
import Blob from './Blob';
import { COLORS } from '../utils/colors';

export default function Matrix(props) {
  const { matrix, idleFrameIndex = 0, blinkingRows = [] } = props;
  let blobs = props.blobs;

  if (!Array.isArray(blobs)) {
    console.warn("⚠️ Matrix: blobs was invalid, resetting to []", blobs);
    blobs = [];
  }

  const width = matrix[0].length;

  return (
    <div
      className="matrix"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${width}, 20px)`,
        gridTemplateRows: `repeat(${matrix.length}, 20px)`,
        position: 'relative',
      }}
    >
      {matrix.map((row, y) =>
        row.map((cell, x) => {
          const isBlinking = blinkingRows.includes(y);
          const backgroundColor = COLORS[cell];

          return (
            <div
              key={`${x}-${y}`}
              className={isBlinking ? 'flicker' : ''}
              style={{
                width: 20,
                height: 20,
                backgroundColor,
                border: '1px solid #333',
                gridColumnStart: x + 1,
                gridRowStart: y + 1,
                position: 'relative',
              }}
            />
          );
        })
      )}

      {blobs
        .filter(blob => blob?.x != null && blob?.y != null && blob?.status !== 'squashed')
        .map(blob => (
          <Blob
            key={blob.id}
            x={blob.x}
            y={blob.y}
            type={blob.type}
            color={blob.color}
            state={blob.status}
            idleFrameIndex={idleFrameIndex}
          />
        ))}
    </div>
  );
}
