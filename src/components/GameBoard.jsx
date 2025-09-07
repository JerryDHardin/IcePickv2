import React from 'react';
import Matrix from './Matrix';
import NextPiece from './NextPiece';
import { useBlobLogic } from "../engine/GameLogicHub";

export default function GameBoard({ isPaused }) {
  const {
    matrixWithPiece,
    blobs,
    idleFrameIndex,
    gameOver,
    resetGame,
    pauseOverlay,
    nextPieceShape,
  } = useGameLogic(isPaused);

  return (
    <div className="game-board">
      {gameOver ? (
        <div className="game-over" style={{ textAlign: 'center' }}>
          <div>❄️ Game Over ❄️</div>
          <button onClick={resetGame} style={{ marginTop: '10px' }}>Retry</button>
        </div>
      ) : (
        <>
          <div className="mb-2 flex justify-center">
            <NextPiece shape={nextPieceShape} />
          </div>
          <Matrix matrix={matrixWithPiece} blobs={blobs} idleFrameIndex={idleFrameIndex} />
        </>
      )}
      {pauseOverlay}
    </div>
  );
}
