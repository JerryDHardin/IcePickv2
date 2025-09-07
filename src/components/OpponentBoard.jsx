// OpponentBoard.jsx

import React, { useEffect } from 'react';
import { GameEngine } from '../engine/GameEngine';
import Matrix from './Matrix';
import { useBlobLogic } from '../engine/GameLogicHub';

const OpponentBoard = ({ initialMatrix, initialBlobs, playerState }) => {
  const {
    matrix,
    blobs,
    setMatrix,
    setBlobs,
  } = useGameEngine(initialMatrix, initialBlobs);

  useBlobLogic(blobs, setBlobs, matrix, playerState);

  return (
    <div className="opponent-board">
      <Matrix matrix={matrix} blobs={blobs} />
    </div>
  );
};

export default OpponentBoard;
