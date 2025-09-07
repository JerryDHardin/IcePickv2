// components/PowerPanel.jsx
import React from 'react';
import PowerUps from './PowerUps';

const PowerPanel = ({ leftEngine, rightEngine }) => {
  return (
    <div className="col-span-1 flex flex-col items-center justify-start gap-6 mt-1">
      {/* Left Player Powers */}
      <PowerUps type="red" count={leftEngine.redPowerCount || 0} />

      {/* Divider */}
      <div className="h-1 w-10 bg-white opacity-30 my-2 rounded" />

      {/* Right Player Powers */}
      <PowerUps type="red" count={rightEngine.redPowerCount || 0} />
    </div>
  );
};

export default PowerPanel;
