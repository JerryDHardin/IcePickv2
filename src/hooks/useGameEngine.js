// hooks/useGameEngine.js

import { useRef, useState } from 'react';
import { GameEngine } from '../engine/GameEngine';

export function useGameEngine(initialMatrix = null, initialBlobs = []) {
  const engineRef = useRef(null);

  if (!engineRef.current) {
    engineRef.current = new GameEngine({});
    if (initialMatrix) engineRef.current.setMatrix(initialMatrix);
    engineRef.current.setBlobs(Array.isArray(initialBlobs) ? initialBlobs : []);
  }

  const engine = engineRef.current;

  // Optional: if your component needs to react to engine.blobs or matrix changes,
  // you can manually pull state here or trigger updates via a useEffect + engine.dirty

  return {
    matrix: engine.matrix,
    blobs: engine.blobs,
    setMatrix: engine.setMatrix.bind(engine),
    setBlobs: engine.setBlobs.bind(engine),
    engine,
  };
}
