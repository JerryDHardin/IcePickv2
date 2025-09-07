import React from "react";
import GameBoard from "./GameBoard";

const DraggableContainer = () => {
  return (
    <div className="w-full min-h-screen bg-gray-900 p-4">
      <div className="grid grid-cols-5 gap-4 max-w-screen-xl mx-auto">

        {/* Left Column */}
        <div className="col-span-1 flex flex-col gap-2 items-start text-white">
          <div className="bg-white text-black px-3 py-2 rounded shadow font-bold">
            Score: 1200
          </div>
          <div className="bg-white text-black px-3 py-2 rounded shadow">
            Next: T
          </div>
        </div>

        {/* Player 1 GameBoard */}
        <div className="col-span-1 flex justify-center">
          <div className="border-2 border-white p-2">
            <GameBoard />
          </div>
        </div>

        {/* PowerUps */}
        <div className="col-span-1 grid grid-cols-2 gap-4 justify-items-center">
          <div className="flex flex-col gap-2">
            <div className="w-24 h-10 bg-blue-200 text-black rounded shadow flex items-center justify-center">Freeze</div>
            <div className="w-24 h-10 bg-blue-200 text-black rounded shadow flex items-center justify-center">Steal</div>
            <div className="w-24 h-10 bg-blue-200 text-black rounded shadow flex items-center justify-center">Clear</div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="w-24 h-10 bg-blue-200 text-black rounded shadow flex items-center justify-center">Snipe</div>
            <div className="w-24 h-10 bg-blue-200 text-black rounded shadow flex items-center justify-center">AddLines</div>
            <div className="w-24 h-10 bg-blue-200 text-black rounded shadow flex items-center justify-center">Block</div>
          </div>
        </div>

        {/* Player 2 GameBoard */}
        <div className="col-span-1 flex justify-center">
          <div className="border-2 border-white p-2">
            <div className="w-[200px] h-[400px] bg-gray-800" />
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-1 flex flex-col gap-2 items-end text-white">
          <div className="bg-white text-black px-3 py-2 rounded shadow font-bold">
            Score: 800
          </div>
          <div className="bg-white text-black px-3 py-2 rounded shadow">
            Next: Z
          </div>
        </div>
      </div>

      {/* Bottom Theatre Area */}
      <div className="flex justify-between mt-8 text-white text-center">
        <div className="w-1/2 p-2 border-t border-white italic">Theatre Area</div>
        <div className="w-1/2 p-2 border-t border-white italic">Theatre Area</div>
      </div>
    </div>
  );
};

export default DraggableContainer;
