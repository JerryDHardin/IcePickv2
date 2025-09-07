// Dimensions of the grid
export const MATRIX_WIDTH = 10;
export const MATRIX_HEIGHT = 20;

// Create an empty matrix (grid)
export function createMatrix() {
  return Array.from({ length: MATRIX_HEIGHT }, () =>
    Array(MATRIX_WIDTH).fill(0)
  );
}

export function merge(matrix, piece) {
  const newMatrix = matrix.map(row => [...row]);

  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x] !== 0) {
        const newY = y + piece.pos.y;
        const newX = x + piece.pos.x;

        // ⛔ Prevent writing outside matrix bounds
        if (
          newY < 0 || newY >= newMatrix.length ||
          newX < 0 || newX >= newMatrix[0].length
        ) continue;

        newMatrix[newY][newX] = piece.shape[y][x];
      }
    }
  }

  return newMatrix;
}

// Clear completed lines and return new matrix + number cleared
export function clearLines(matrix) {
  const clearedRows = [];

  // Rebuild matrix excluding full rows, and record cleared indices
  const newMatrix = matrix.reduce((acc, row, rowIndex) => {
    const isFull = row.every(cell => cell !== 0);
    if (isFull) {
      clearedRows.push(rowIndex);
      return acc; // don't keep this row
    } else {
      acc.push(row);
      return acc;
    }
  }, []);

  const linesCleared = MATRIX_HEIGHT - newMatrix.length;

  // Pad top of the matrix with empty rows
  while (newMatrix.length < MATRIX_HEIGHT) {
    newMatrix.unshift(Array(MATRIX_WIDTH).fill(0));
  }

  return { newMatrix, linesCleared, clearedRows };
}

export function checkCollision(matrix, piece) {
  const { shape, pos } = piece;

  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x] !== 0) {
        const targetY = y + pos.y;
        const targetX = x + pos.x;

        // 💥 Check matrix bounds
        if (
          targetY >= matrix.length ||
          targetX < 0 ||
          targetX >= matrix[0].length ||
          (matrix[targetY] && matrix[targetY][targetX] !== 0)
        ) {
          return true;
        }
      }
    }
  }

  return false;
}
