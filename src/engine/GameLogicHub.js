// GameLogicHub.js

import { useEffect } from 'react';
import { advanceBlob } from '../utils/blobAI';
import { generateInitialBlobs } from '../utils/blobHelpers';
import { handleBlobCollisions } from '../utils/blobUtils';

export const initializeBlobs = (setBlobs) => {
  const initialBlobs = generateInitialBlobs();
  setBlobs(initialBlobs);
};

export const useBlobLogic = (blobs, setBlobs, boardMatrix, playerState) => {
  useEffect(() => {
    if (!blobs || blobs.length === 0) return;

    const updatedBlobs = blobs.map(blob => advanceBlob(blob, boardMatrix, blobs));
    const resolvedBlobs = handleBlobCollisions(updatedBlobs, boardMatrix);
    setBlobs(resolvedBlobs);
  }, [blobs, boardMatrix]);
};

export const getBlobSprite = (blob) => {
  if (!blob) return 'blob_default';
  switch (blob.status) {
    case 'frozen': return 'blob_frozen';
    case 'squashed': return 'blob_squash';
    case 'falling': return 'blob_idle';
    case 'idle': return blob.idleFrames > 5 ? 'blob_idle' : 'blob_sit';
    case 'pinned': return 'blob_alert';
    default: return 'blob_sit';
  }
};
