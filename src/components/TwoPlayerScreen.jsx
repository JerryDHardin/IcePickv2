import { useState, useEffect, useMemo } from 'react';
import DebugOverlay from './DebugOverlay';
import { GameEngine } from "../engine/GameEngine";
import BoardPanel from "./BoardPanel";
import PowerPanel from "./PowerPanel";
import { useGameLoop } from "../hooks/useGameLoop";
import { runBlobGravity } from "../hooks/useBlobEngine";

const TwoPlayerScreen = () => {
  const [isPaused, setIsPaused] = useState(() => {
    console.log("🧪 Initial pause state:", false);
    return false;
  });
  const [renderCounter, setRenderCounter] = useState(0);
  const [debugMode, setDebugMode] = useState(false);
  const playerEngine = useMemo(() => new GameEngine({ controlType: 'human' }), []);
  const opponentEngine = useMemo(() => new GameEngine({ controlType: 'ai' }), []);
  const blobs = playerEngine?.blobs || [];

  useEffect(() => {
    const toggle = (e) => {
      if (e.key === '`') setDebugMode(prev => !prev);
    };
    window.addEventListener('keydown', toggle);
    return () => window.removeEventListener('keydown', toggle);
  }, []);

  useEffect(() => {
    const blobInterval = setInterval(() => {
      playerEngine.setBlobs(prev => runBlobGravity(prev, playerEngine.matrix, playerEngine));
    }, 120);

    const opponentBlobInterval = setInterval(() => {
      opponentEngine.setBlobs(prev => runBlobGravity(prev, opponentEngine.matrix, opponentEngine));
    }, 120);

    return () => {
      clearInterval(blobInterval);
      clearInterval(opponentBlobInterval);
    };
  }, []);

  useEffect(() => {
    const handlePauseKey = (e) => {
      if (e.code === "Space" && !e.repeat) {
        e.preventDefault();
        setIsPaused(prev => !prev);
      }
    };
    window.addEventListener("keydown", handlePauseKey);
    return () => window.removeEventListener("keydown", handlePauseKey);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (playerEngine.dirty || opponentEngine.dirty) {
        playerEngine.dirty = false;
        opponentEngine.dirty = false;
        setRenderCounter(c => c + 1);
      } else if (playerEngine.gameOver || opponentEngine.gameOver) {
        setRenderCounter(c => c + 1);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-gray-950 text-white font-mono p-6">
      <div className="text-center text-2xl font-semibold mb-6">Two Player Duel</div>

      <div className="grid grid-cols-[1fr_auto_1fr] gap-8 justify-center items-start" key={renderCounter}>
        <BoardPanel side="left" engine={playerEngine} isPaused={isPaused} />
        <PowerPanel leftEngine={playerEngine} rightEngine={opponentEngine} />
        <BoardPanel side="right" engine={opponentEngine} isPaused={isPaused} />
      </div>

      {(playerEngine.gameOver || opponentEngine.gameOver) && (
        <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/70">
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg text-white text-center">
            <h2 className="text-2xl font-bold mb-4">❄️ Game Over ❄️</h2>
            <button
              onClick={() => {
                playerEngine.reset();
                opponentEngine.reset();
                playerEngine.markDirty();
                opponentEngine.markDirty();
                setRenderCounter(c => c + 1);
              }}
              className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded font-semibold"
            >
              Retry Duel
            </button>
          </div>
        </div>
      )}
      <DebugOverlay blobs={blobs} enabled={debugMode} />
    </div>
  );
};

export default TwoPlayerScreen;
