// blobUtils.js

// Detect and resolve overlapping blobs (simple separation logic)
export function handleBlobCollisions(blobs, boardMatrix) {
  const occupied = new Set();
  const resolved = [];

  for (const blob of blobs) {
    const key = `${blob.x},${blob.y}`;
    if (!occupied.has(key)) {
      occupied.add(key);
      resolved.push(blob);
    } else {
      // Slightly nudge overlapping blobs sideways if possible
      const leftKey = `${blob.x - 1},${blob.y}`;
      const rightKey = `${blob.x + 1},${blob.y}`;

      if (!occupied.has(leftKey) && blob.x > 0) {
        blob.x -= 1;
        occupied.add(leftKey);
        resolved.push(blob);
      } else if (!occupied.has(rightKey) && blob.x < boardMatrix[0].length - 1) {
        blob.x += 1;
        occupied.add(rightKey);
        resolved.push(blob);
      }
      // Otherwise: stay put, stack
    }
  }

  return resolved;
}
