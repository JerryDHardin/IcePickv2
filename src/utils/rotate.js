// Transpose and reverse rows to rotate right
export function rotateMatrix(matrix) {
    return matrix[0].map((_, i) =>
      matrix.map(row => row[i]).reverse()
    );
  }
  