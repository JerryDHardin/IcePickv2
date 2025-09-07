import React, { useState, useEffect } from 'react';
import Matrix from './Matrix';
import { useGameLoop } from '../hooks/useGameLoop';
import { useKeyboardControls } from '../hooks/useKeyboardControls';

const BoardPanel = ({ engine, side = "left", isPaused = false }) => {
  useGameLoop({ actors: [engine], isPaused });

  if (side === "left") useKeyboardControls(engine);

  const [renderCounter, setRenderCounter] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (engine.dirty) {
        engine.dirty = false;
        setRenderCounter(c => c + 1);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [engine]);

  return (
    <div className="flex flex-col items-center gap-2" key={renderCounter}>
      {/* Top row: Score and Next Piece */}
      <div className={`flex ${side === "left" ? "flex-row" : "flex-row-reverse"} gap-2`}>
        <div className="bg-white text-black px-3 py-2 rounded shadow text-sm font-semibold">
          Score: {engine.score ?? 0}
        </div>
        <div className="bg-white text-black px-3 py-2 rounded shadow text-sm font-semibold">
          Next: {engine.nextPiece?.id ?? "?"}
        </div>
      </div>

      {/* Game Board */}
      <div className="bg-black p-2 border-2 border-cyan-500 rounded shadow-lg">
        <Matrix matrix={engine.visualMatrix || engine.mergePiece()} blobs={engine.blobs} />
      </div>

      <div className="text-xs italic text-gray-400 mt-2">Theatre Area</div>
    </div>
  );
};

export default BoardPanel;
