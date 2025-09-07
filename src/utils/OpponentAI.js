// OpponentAI.js

import { checkCollision } from './matrixHelpers';

export function findBestMove(matrix, piece, blobs = [], behavior = "balanced") {
  let bestX = piece.pos.x;
  let bestScore = -Infinity;

  // 🧠 Behavior modifiers
  let behaviorMultiplier = {
    blobPenalty: 10,
    positionDriftPenalty: 1,
    depthBonus: 2,
  };

  // 🎭 Adjust behavior based on type
  switch (behavior) {
    case "lazy":
      behaviorMultiplier.positionDriftPenalty = 5;
      behaviorMultiplier.blobPenalty = 5;
      break;
    case "reckless":
      behaviorMultiplier.blobPenalty = 0;
      break;
    case "careful":
      behaviorMultiplier.blobPenalty = 20;
      break;
    case "focused":
      behaviorMultiplier.depthBonus = 4;
      break;
    case "chaotic":
      // logic handled after scoring
      break;
    default:
    // no adjustment — default "balanced"
    break;

  }

  // 🧪 Collect possible moves (for chaos option too)
  const candidates = [];

  for (let x = 0; x <= matrix[0].length - piece.shape[0].length; x++) {
    let testPiece = { ...piece, pos: { x: x, y: 0 } };

    while (!checkCollision(matrix, { ...testPiece, pos: { x, y: testPiece.pos.y + 1 } })) {
      testPiece.pos.y += 1;
    }

    const testY = testPiece.pos.y;

    const pieceCells = testPiece.shape.flatMap((row, dy) =>
      row.map((val, dx) =>
        val !== 0 ? { x: x + dx, y: testY + dy } : null
      ).filter(Boolean)
    );

    const squishPenalty = pieceCells.filter(cell =>
      blobs.some(blob => blob.x === cell.x && blob.y === cell.y)
    ).length;

    const score =
      testY * behaviorMultiplier.depthBonus -
      squishPenalty * behaviorMultiplier.blobPenalty -
      Math.abs(x - piece.pos.x) * behaviorMultiplier.positionDriftPenalty;

    candidates.push({ x, y: testY, score });
  }

  // 🤪 Chaotic behavior: choose randomly from top 2-3
  if (behavior === "chaotic") {
    const sorted = [...candidates].sort((a, b) => b.score - a.score);
    const top = sorted.slice(0, 3);
    return top[Math.floor(Math.random() * top.length)];
  }

  // 📈 Otherwise, pick best
  return candidates.reduce((best, curr) => (curr.score > best.score ? curr : best), candidates[0]);
}
