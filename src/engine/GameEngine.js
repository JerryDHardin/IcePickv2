// GameEngine.js (patched with blob safety)
import { createMatrix, checkCollision, merge, clearLines } from '../utils/matrixHelpers';
import { randomTetromino } from '../utils/shapes';
import {
  spawnBlobIfRoom,
  cleanupVanishing,
  markBlobsForVanish
} from '../hooks/useBlobEngine';
import { advanceBlob } from '../utils/blobAI';

export class GameEngine {
  constructor({ controlType = 'human' } = {}) {
    this.controlType = controlType;
    this.owner = controlType === 'ai' ? 'opponent' : 'player';
    this.matrix = createMatrix();
    this.piece = randomTetromino();
    this.nextPiece = randomTetromino();
    this.blobs = []; // fallback value, always array
    this.gameOver = false;

    this.blinkingRows = [];
    this.visualMatrix = null;
    this.isBlinking = false;

    this.accumulators = {
      gravity: 0,
      vanish: 0,
      spawn: 0
    };

    this.dirty = true;
  }

  tick(delta = 50) {
    if (!Array.isArray(this.blobs)) this.blobs = [];
    if (this.gameOver) return;

    this.accumulators.gravity += delta;
    this.accumulators.vanish += delta;
    this.accumulators.spawn += delta;

    if (this.accumulators.gravity >= 500) {
      this.gravityStep();
      this.accumulators.gravity = 0;
    }

    if (this.accumulators.vanish >= 100) {
      this.blobs = cleanupVanishing(this.blobs);
      this.accumulators.vanish = 0;
      this.markDirty();
    }

    if (this.accumulators.spawn >= 5000) {
      this.blobs = spawnBlobIfRoom(this.blobs, this.matrix, 3, this.owner);
      this.accumulators.spawn = 0;
      this.markDirty();
    }
  }

  gravityStep() {
    if (!Array.isArray(this.blobs)) this.blobs = [];

    const nextPos = { x: this.piece.pos.x, y: this.piece.pos.y + 1 };
    const fallingPiece = { ...this.piece, pos: nextPos };

    if (!this.checkCollision(fallingPiece)) {
      this.piece = fallingPiece;
      this.markDirty();
      return;
    }

    const merged = merge(this.matrix, this.piece);
    const virtualMatrix = merged.map(row => [...row]);

    this.blobs.forEach(blob => {
      if (blob.status === 'frozen') {
        const { x, y } = blob;
        if (y >= 0 && y < virtualMatrix.length && x >= 0 && x < virtualMatrix[0].length) {
          virtualMatrix[y][x] = 1;
        }
      }
    });

    const updatedBlobs = this.blobs.map(blob => advanceBlob(blob, this.matrix, this.blobs));

    const { newMatrix, clearedRows } = clearLines(virtualMatrix);

    if (clearedRows.length > 0) {
      this.blinkingRows = clearedRows;
      this.isBlinking = true;
      this.visualMatrix = merged;

      const markedForDeath = markBlobsForVanish(updatedBlobs, clearedRows, this.matrix[0].length);
      this.blobs = markedForDeath;

      setTimeout(() => {
        this.matrix = newMatrix;
        this.blobs = this.blobs.filter(b => b.status !== 'vanishing');
        this.blinkingRows = [];
        this.isBlinking = false;
        this.visualMatrix = null;
        this.markDirty();
      }, 500);
    } else {
      this.matrix = newMatrix;
      this.blobs = updatedBlobs;
      this.markDirty();
    }

    const current = this.nextPiece;
    const newPiece = randomTetromino();

    if (this.checkCollision(current)) {
      this.gameOver = true;
    } else {
      this.piece = current;
      this.nextPiece = newPiece;
    }

    this.markDirty();
  }

  mergePiece() {
    return merge(this.matrix, this.piece);
  }

  checkCollision(testPiece = this.piece, testMatrix = this.matrix) {
    return checkCollision(testMatrix, testPiece);
  }

  reset() {
    this.matrix = createMatrix();
    this.piece = randomTetromino();
    this.nextPiece = randomTetromino();
    this.blobs = [];
    this.gameOver = false;
    this.visualMatrix = null;
    this.blinkingRows = [];
    this.isBlinking = false;
    this.accumulators = { gravity: 0, vanish: 0, spawn: 0 };
    this.markDirty();
  }

  setBlobs(newBlobs) {
    this.blobs = Array.isArray(newBlobs) ? newBlobs : [];
    this.markDirty();
  }

  setMatrix(newMatrix) {
    this.matrix = newMatrix;
    this.markDirty();
  }

  markDirty() {
    this.dirty = true;
  }

  clearDirty() {
    this.dirty = false;
  }

  shouldRender() {
    return !!this.dirty;
  }
}
