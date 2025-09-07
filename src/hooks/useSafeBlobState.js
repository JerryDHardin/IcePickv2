import { useState } from 'react';

export function useSafeBlobState(initialBlobs = []) {
  const [blobs, _setBlobs] = useState(() => {
    validateBlobs(initialBlobs);
    return initialBlobs;
  });

  function validateBlobs(blobArray) {
  const seen = new Set();

  blobArray.forEach((b, i) => {
    if (!b?.id || typeof b.id !== 'string') {
      console.error(`🧨 Invalid blob at index ${i}:`, b);
      throw new Error("Blob missing valid 'id'");
    }
    if (seen.has(b.id)) {
      console.error(`🚨 Duplicate blob ID detected: "${b.id}"`, b);
      throw new Error(`Duplicate blob ID: "${b.id}"`);
    }
    seen.add(b.id);
  });
}


  const setBlobs = (valueOrFn) => {
    const nextBlobs = typeof valueOrFn === 'function'
      ? valueOrFn(blobs)
      : valueOrFn;

    validateBlobs(nextBlobs);
    _setBlobs(nextBlobs);
  };

  return [blobs, setBlobs];
}
