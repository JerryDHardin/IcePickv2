// PlayerBoard.jsx

import React, { useEffect, useRef } from 'react';
import Matrix from './Matrix';
import NextPiece from './NextPiece';
import { useBlobEngine } from '../hooks/useBlobEngine';
import { useBlobLogic, getBlobSprite } from '../engine/GameLogicHub';
import { useSafeBlobState } from '../hooks/useSafeBlobState';

const PlayerBoard = ({ matrix, nextPiece, playerState }) => {
  const [blobs, setBlobs] = useSafeBlobState([]);
  const containerRef = useRef(null);

  // Hook that updates blob physics, state, and collisions
  useBlobLogic(blobs, setBlobs, matrix, playerState);

  return (
    <div className="player-board" ref={containerRef}>
      <Matrix
        matrix={matrix}
        blobs={blobs}
        getBlobSprite={getBlobSprite}
      />
      <NextPiece piece={nextPiece} />
    </div>
  );
};

export default PlayerBoard;
