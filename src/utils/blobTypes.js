// utils/blobTypes.js
export const BLOB_TYPES = [
  {
    id: 'basic',
    color: '#4da6ff',
    power: null,
    label: 'General Blob'
  },
  {
    id: 'lineAdder',
    color: '#ff4d4d',
    power: 'addLines',
    label: 'Red — Adds Lines to Opponent'
  },
  {
    id: 'freeze',
    color: '#99e6ff',
    power: 'snowflake',
    label: 'Light Blue — Freeze Effect'
  },
  {
    id: 'assassin',
    color: '#222222',
    power: 'assassinateFrozen',
    label: 'Black — Snipe Frozen Enemy Blobs'
  },
  {
    id: 'robber',
    color: '#888888',
    power: 'stealPowerup',
    label: 'Grey (Masked) — Steals Opponent Power'
  }
];
