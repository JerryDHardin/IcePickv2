import React from "react";

const CELL_COLORS = {
  block: "bg-cyan-400",
  blob: "bg-pink-400",
  empty: "bg-gray-800"
};

const GameGrid = ({ grid }) => {
  return (
    <div className="grid grid-cols-10 gap-[1px] bg-gray-700">
      {grid.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            className={`w-5 h-5 ${CELL_COLORS[cell] || "bg-yellow-400"}`}
          />
        ))
      )}
    </div>
  );
};

export default GameGrid;
