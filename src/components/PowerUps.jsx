const PowerUps = ({ type = 'red', count = 0 }) => {
  const iconSrc = getRedPowerIcon(count);

  return (
    <div className="flex flex-col gap-2 items-center">
      <img
        src={iconSrc}
        alt={`Red Power x${count}`}
        className="w-16 h-16 object-contain drop-shadow"
      />
      <span className="text-sm text-white">x{count}</span>
    </div>
  );
};

const getRedPowerIcon = (count) => {
  if (count >= 4) return "/assets/powerups/red/icon4.png";
  if (count === 3) return "/assets/powerups/red/icon3.png";
  if (count === 2) return "/assets/powerups/red/icon2.png";
  if (count === 0) return null;
  return "/assets/powerups/red/icon.png";
};


export default PowerUps;