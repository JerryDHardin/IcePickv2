export const TETROMINOES = {
  I: {
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ],
    color: '#AEEFFF'
  },
  O: {
    shape: [
      [0, 0, 0, 0],
      [0, 2, 2, 0],
      [0, 2, 2, 0],
      [0, 0, 0, 0]
    ],
    color: '#D0F4FF'
  },
  T: {
    shape: [
      [0, 0, 0, 0],
      [0, 3, 0, 0],
      [3, 3, 3, 0],
      [0, 0, 0, 0]
    ],
    color: '#8EC9FF'
  },
  S: {
    shape: [
      [0, 0, 0, 0],
      [0, 4, 4, 0],
      [4, 4, 0, 0],
      [0, 0, 0, 0]
    ],
    color: '#C2E9FF'
  },
  Z: {
    shape: [
      [0, 0, 0, 0],
      [5, 5, 0, 0],
      [0, 5, 5, 0],
      [0, 0, 0, 0]
    ],
    color: '#B4DAF7'
  },
  J: {
    shape: [
      [0, 0, 0, 0],
      [6, 0, 0, 0],
      [6, 6, 6, 0],
      [0, 0, 0, 0]
    ],
    color: '#94CFFF'
  },
  L: {
    shape: [
      [0, 0, 0, 0],
      [0, 0, 7, 0],
      [7, 7, 7, 0],
      [0, 0, 0, 0]
    ],
    color: '#AED9FA'
  },
  SNOW: {
    shape: [
      [0, 0, 8, 0],
      [0, 8, 0, 8],
      [0, 0, 8, 0],
      [0, 0, 0, 0]
    ],
    color: '#FFFFFF'
  }
};

export function randomTetromino() {
  const tetrominoKeys = Object.keys(TETROMINOES).filter(key => key !== 'SNOW');
  const randKey = tetrominoKeys[Math.floor(Math.random() * tetrominoKeys.length)];
  return {
    shape: TETROMINOES[randKey].shape,
    color: TETROMINOES[randKey].color,
    type: randKey,
    pos: { x: 3, y: 0 }
  };
}
