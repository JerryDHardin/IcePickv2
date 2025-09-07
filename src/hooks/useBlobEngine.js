// hooks/useBlobEngine.js
import { advanceBlob } from '../utils/blobAI';
import { generateUniqueBlob, getRandomBlobType  } from '../utils/blobHelpers';

// Move AI step
export function runBlobGravity(blobs, matrix, engine) {
  if (!Array.isArray(blobs)) {
    console.warn("🔥 runBlobGravity received invalid blobs:", blobs);
    blobs = [];
  }

  let changed = false;
  const updated = blobs.map(blob => {
    const updatedBlob = advanceBlob(blob, matrix, blobs);
    if (updatedBlob.x !== blob.x || updatedBlob.y !== blob.y) {
      changed = true;
    }
    return updatedBlob;
  });

  if (changed && engine?.markDirty) {
    engine.markDirty();
  }

  return updated;
}

// Freeze blobs that are trapped on all sides
export function freezeTrappedBlobs(blobs, matrix, piece) {
  const occupiedCells = piece.shape.flatMap((row, dy) =>
    row.map((val, dx) =>
      val === 0 ? null : ({ x: piece.pos.x + dx, y: piece.pos.y + dy })
    ).filter(Boolean)
  );

  return blobs.map(blob => {
    const isBlocked = {
      left: blob.x === 0 || matrix[blob.y][blob.x - 1] !== 0 ||
        blobs.some(b => b.id !== blob.id && b.x === blob.x - 1 && b.y === blob.y) ||
        occupiedCells.some(cell => cell.x === blob.x - 1 && cell.y === blob.y),

      right: blob.x === matrix[0].length - 1 || matrix[blob.y][blob.x + 1] !== 0 ||
        blobs.some(b => b.id !== blob.id && b.x === blob.x + 1 && b.y === blob.y) ||
        occupiedCells.some(cell => cell.x === blob.x + 1 && cell.y === blob.y),

      down: blob.y === matrix.length - 1 || matrix[blob.y + 1]?.[blob.x] !== 0 ||
        blobs.some(b => b.id !== blob.id && b.x === blob.x && b.y === blob.y + 1) ||
        occupiedCells.some(cell => cell.x === blob.x && cell.y === blob.y + 1),

      up: blob.y === 0 || matrix[blob.y - 1]?.[blob.x] !== 0 ||
        blobs.some(b => b.id !== blob.id && b.x === blob.x && b.y === blob.y - 1) ||
        occupiedCells.some(cell => cell.x === blob.x && cell.y === blob.y - 1)
    };

    const isTrapped = Object.values(isBlocked).every(Boolean);
    return isTrapped ? { ...blob, status: 'frozen' } : blob;
  });
}

// Handle blob vanishing after line clear
export function markBlobsForVanish(blobs, clearedRows, matrixWidth) {
  const clearedCellSet = new Set();
  clearedRows.forEach(rowY => {
    for (let x = 0; x < matrixWidth; x++) {
      clearedCellSet.add(`${x},${rowY}`);
    }
  });

  return blobs.map(blob =>
    clearedCellSet.has(`${blob.x},${blob.y}`)
      ? { ...blob, state: 'vanishing', vanishAt: Date.now() + 300 }
      : blob
  );
}

// Remove blobs after they’ve visually vanished
export function cleanupVanishing(blobs) {
  if (!Array.isArray(blobs)) {
    console.warn("🔥 CleanupVanishing received invalid blobs:", blobs);
    return [];
  }
  return blobs.filter(blob => blob.state !== 'vanishing');
}


// Attempt to spawn a blob
export function spawnBlobIfRoom(blobs, matrix, maxBlobs = 3, owner = 'player') {
  const activeBlobCount = blobs.filter(blob => blob.status !== 'frozen').length;
  if (activeBlobCount >= maxBlobs) return blobs;

  const attempts = 10;
  let newBlob = null;
  for (let i = 0; i < attempts; i++) {
    const x = Math.floor(Math.random() * matrix[0].length);
    const y = 0;
    const blocked = matrix[y][x] !== 0 || blobs.some(b => b.x === x && b.y === y);
    if (!blocked) {
      const typeId = getRandomBlobType() || "lineAdder";
      newBlob = generateUniqueBlob({ typeId, x, y, owner });
      break;
    }
  }

  return newBlob ? [...blobs, newBlob] : blobs;
}
