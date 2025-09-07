// THIS FILE IS DEPRECATED GAMEENGINE HAS RENDERED THIS FILE REDUNDANT


import { useEffect, useRef } from 'react';
import { merge, clearLines } from '../utils/matrixHelpers';
import { randomTetromino } from '../utils/shapes';
import { getRandomBlobType, generateUniqueBlob } from '../utils/blobUtils';
import { checkCollision } from '../utils/matrixHelpers';
import { findBestMove } from '../utils/OpponentAI';
import {
  runBlobGravity,
  freezeTrappedBlobs,
  updateBlobStates,
  spawnBlobIfRoom,
  cleanupVanishing,
  markBlobsForVanish
} from './useBlobEngine';


export default function useOpponentGameTick({
  matrix,
  setMatrix,
  piece,
  setPiece,
  blobs,
  setBlobs,
  gameOver,
  isPaused,
}) {
  
  const dropCooldown = useRef(0);       // ⏳ Used to pace AI moves
  const isFirstPiece = useRef(true);    // ✅ Ensures first piece drops instantly
  function findBestDropPosition(matrix, piece, blobs = []) {
  let bestX = piece.pos.x;
  let bestScore = -Infinity;

  for (let x = 0; x <= matrix[0].length - piece.shape[0].length; x++) {
    let testPiece = { ...piece, pos: { x: x, y: 0 } };

    while (!checkCollision(matrix, { ...testPiece, pos: { x, y: testPiece.pos.y + 1 } })) {
      testPiece.pos.y += 1;
    }

    const testY = testPiece.pos.y;

    // Score this position
    let score = testY * 2; // prefer lower landing

    // Penalize for blobs underneath
    const pieceCells = testPiece.shape.flatMap((row, dy) =>
      row.map((val, dx) =>
        val !== 0 ? { x: x + dx, y: testY + dy } : null
      ).filter(Boolean)
    );

    const squishPenalty = pieceCells.filter(cell =>
      blobs.some(blob => blob.x === cell.x && blob.y === cell.y)
    ).length;

    score -= squishPenalty * 10;

    // Optionally penalize for holes created (we could scan the column below)

    if (score > bestScore) {
      bestScore = score;
      bestX = x;
    }
  }

  return bestX;
}

  const tickState = useRef({ fallElapsed: 0 });
  useEffect(() => {
    const interval = setInterval(() => {
      if (gameOver) return;
      if (isPaused) return;
      dropCooldown.current = Math.max(0, dropCooldown.current - 50);  //opponents drop down rate
      if (isFirstPiece.current) {
      const { x, y } = findBestMove(matrix, piece, blobs, "normal");
      setPiece({ ...piece, pos: { x, y } });
      isFirstPiece.current = false;
      dropCooldown.current = 1000; // optional delay before second drop
      return;
      }
      setBlobs(prev => runBlobGravity(prev, matrix, {
        markDirty: () => setMatrix(matrix => [...matrix]) // crude render bump
      }));
      
      tickState.current.fallElapsed += 50;

      if (tickState.current.fallElapsed >= 500) {
        tickState.current.fallElapsed = 0;
        const nextPos = { x: piece.pos.x, y: piece.pos.y + 1 };
        const fallingPiece = { ...piece, pos: nextPos };

        if (!checkCollision(matrix, fallingPiece)) {
          setPiece(fallingPiece);
        } else {
          const merged = merge(matrix, piece);
          const frozenBlobs = freezeTrappedBlobs(blobs, merged, piece);
          const enhancedBlobs = updateBlobStates(frozenBlobs, merged, piece);
          const virtualMatrix = merged.map(row => [...row]);

          blobs.forEach(blob => {
            if (blob.status === 'frozen') {
              const { x, y } = blob;
              if (
                y >= 0 && y < virtualMatrix.length &&
                x >= 0 && x < virtualMatrix[0].length
              ) {
                virtualMatrix[y][x] = 1;
              }
            }
          });

const spawned = spawnBlobIfRoom(enhancedBlobs, virtualMatrix, 3, 'opponent');
          const { newMatrix, clearedRows } = clearLines(virtualMatrix);

        let postClearBlobs = spawned;
          if (clearedRows.length > 0) {
          postClearBlobs = markBlobsForVanish(spawned, clearedRows, matrix[0].length);
          postClearBlobs = cleanupVanishing(postClearBlobs);
          }

    setBlobs(postClearBlobs);
    setMatrix(newMatrix);

      if (dropCooldown.current <= 0) {
       const next = randomTetromino(); 
       const { x: bestX, y: dropY } = findBestMove(newMatrix, next, postClearBlobs, "normal");
       setPiece({ ...next, pos: { x: bestX, y: dropY } });

  dropCooldown.current = 1000; // 🕒 wait 1 second before next drop
}



        }
      }
    }, 50);
    return () => clearInterval(interval);
  }, [matrix, piece, blobs, gameOver, isPaused, setMatrix, setPiece, setBlobs]);
}
