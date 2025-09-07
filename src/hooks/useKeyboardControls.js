// useKeyboardControls.js
import { useEffect } from 'react';
import { rotateMatrix } from '../utils/rotate';
import { scoochOrSquish } from '../utils/blobAI';

export function useKeyboardControls(engine) {
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (engine.gameOver) return;
      let newX = engine.piece.pos.x;
      let newY = engine.piece.pos.y;

      if (e.key === 'ArrowDown') newY += 1;

      if (e.key === 'ArrowUp') {
        const rotated = rotateMatrix(engine.piece.shape);
        const kicks = [0, -1, 1, -2, 2];
        for (let dx of kicks) {
          const kickedPiece = {
            ...engine.piece,
            shape: rotated,
            pos: { x: engine.piece.pos.x + dx, y: engine.piece.pos.y }
          };
          if (!engine.checkCollision(kickedPiece)) {
            engine.piece = kickedPiece;
            engine.dirty = true;
            return;
          }
        }
      }

      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const direction = e.key === 'ArrowLeft' ? -1 : 1;
        const sideCells = engine.piece.shape.flatMap((row, dy) =>
          row.map((val, dx) => (val === 0 ? null : ({ x: engine.piece.pos.x + dx + direction, y: engine.piece.pos.y + dy }))).filter(Boolean)
        );
        engine.blobs = engine.blobs.map(blob => {
        const hit = sideCells.find(cell => cell.x === blob.x && cell.y === blob.y);
        return hit ? scoochOrSquish(blob, direction, engine.matrix, engine.blobs, engine.piece) : blob;
      });
        newX += direction;
      }

      const movedPiece = { ...engine.piece, pos: { x: newX, y: newY } };
      if (!engine.checkCollision(movedPiece)) {
        engine.piece = movedPiece;
        engine.dirty = true;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [engine]);
}
