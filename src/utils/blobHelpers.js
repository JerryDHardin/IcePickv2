// blobHelpers.js

export function isWithinBounds(x, y, width, height) {
  return x >= 0 && x < width && y >= 0 && y < height;
}

export function generateInitialBlobs(count = 3, boardWidth = 10, boardHeight = 20) {
  const blobs = [];

  for (let i = 0; i < count; i++) {
    blobs.push({
      id: `blob-${Date.now()}-${i}`,
      x: Math.floor(Math.random() * boardWidth),
      y: Math.floor(Math.random() * Math.floor(boardHeight / 3)),
      status: 'idle',
      color: 'blue',
      idleFrames: 0,
      frozen: false,
      squashed: false,
    });
  }

  return blobs;
}

export function generateUniqueBlob({ typeId = 'basic', x, y, owner = 'player' }) {
  return {
    id: `blob-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    x,
    y,
    type: typeId,
    color: 'blue', // can be looked up from blobTypes later
    status: 'idle',
    idleFrames: 0,
    owner,
  };
}

import { BLOB_TYPES } from './blobTypes';

export function getRandomBlobType() {
  const ids = BLOB_TYPES.map(b => b.id);
  const randomIndex = Math.floor(Math.random() * ids.length);
  return ids[randomIndex];
}

// Additional helpers can be added here if needed for blob management logic
