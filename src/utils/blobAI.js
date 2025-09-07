// blobAI.js

export function advanceBlob(blob, matrix, allBlobs) {
  const width = matrix[0].length;
  const height = matrix.length;
  const belowY = blob.y + 1;
  const sameSpotBlob = (x, y) => allBlobs.some(b => b.id !== blob.id && b.x === x && b.y === y);

  // Check if blob can fall
  const canFall =
    belowY < height &&
    matrix[belowY][blob.x] === 0 &&
    !sameSpotBlob(blob.x, belowY);

  if (canFall) {
    return {
      ...blob,
      y: belowY,
      status: 'falling',
      idleFrames: 0
    };
  }

  // Try sidestepping if blocked by another blob
  const isBlockedByBlob = sameSpotBlob(blob.x, belowY);
  if (isBlockedByBlob) {
    const directions = [-1, 1];
    for (const dx of directions.sort(() => Math.random() - 0.5)) {
      const nx = blob.x + dx;
      if (
        nx >= 0 &&
        nx < width &&
        matrix[blob.y][nx] === 0 &&
        !sameSpotBlob(nx, blob.y)
      ) {
        return {
          ...blob,
          x: nx,
          status: 'pinned',
          idleFrames: (blob.idleFrames || 0) + 1
        };
      }
    }
  }

  // Otherwise, increment idle and freeze if too long
  const newIdle = (blob.idleFrames || 0) + 1;
  const frozen = newIdle > 30;

  return {
    ...blob,
    status: frozen ? 'frozen' : 'idle',
    idleFrames: newIdle
  };
}

export function getBlobVisualState(blob) {
  switch (blob.status) {
    case 'frozen': return 'blob_frozen';
    case 'squashed': return 'blob_squash';
    case 'falling': return 'blob_idle';
    case 'idle': return blob.idleFrames > 5 ? 'blob_idle' : 'blob_sit';
    case 'pinned': return 'blob_alert';
    default: return 'blob_sit';
  }
}
// Scooch or Squish — called during horizontal player movement
export function scoochOrSquish(blob, dx, matrix, allBlobs, piece) {
  const targetX = blob.x + dx;

  const blocked =
    targetX < 0 ||
    targetX >= matrix[0].length ||
    matrix[blob.y][targetX] !== 0 ||
    allBlobs.some(b => b.id !== blob.id && b.x === targetX && b.y === blob.y) ||
    piece.shape.some((row, dy) =>
      row.some((val, dx2) =>
        val !== 0 &&
        piece.pos.x + dx2 === targetX &&
        piece.pos.y + dy === blob.y
      )
    );

  if (blocked) {
    return { ...blob, status: 'squashed' }; // 😵‍💫
  }

  return { ...blob, x: targetX };
}
