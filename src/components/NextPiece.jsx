import React from "react";
import { COLORS } from "../utils/colors";

export default function NextPiece({ shape }) {
  if (!shape) return null;

  const grid = Array.from({ length: 4 }, (_, y) =>
    Array.from({ length: 4 }, (_, x) =>
      shape?.[y]?.[x] ?? 0
    )
  );

  return (
    <div className="flex justify-center items-center w-full h-full">
      <div
        className="grid"
        style={{
          gridTemplateColumns: "repeat(4, 0.75rem)",
          gap: "1px",
          backgroundColor: "#222",
          padding: "4px",
          display: "grid" 
        }}
      >
        {grid.map((row, y) =>
          row.map((val, x) => (
            <div
              key={`${x}-${y}`}
              style={{
                width: "0.75rem",
                height: "0.75rem",
                backgroundColor: val ? COLORS[val] : "#2a2a2a",
                border: "1px solid #111"
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}
