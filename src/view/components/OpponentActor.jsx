export default function OpponentActor({ status, opponent, warPhase }) {
  if (status !== 'war' || !opponent) {
    return null;
  }

  return (
    <div
      key={`${opponent.name}${opponent.power}`}
      className={`absolute z-20 flex flex-col items-center justify-center transition-all duration-500 ease-in-out
        ${warPhase === 'intro' ? 'left-3/4 top-1/2 -translate-x-1/2 -translate-y-1/2' : ''}
        ${warPhase === 'fighting' && opponent.move === 'clash' ? 'war-clash-right top-1/2' : ''}
        ${warPhase === 'fighting' && opponent.move === 'jump' ? 'war-jump-attack' : ''}
        ${warPhase === 'fighting' && opponent.move === 'stretch' ? 'war-stretch-attack top-1/2' : ''}
        ${warPhase === 'sleep_together' ? 'left-[60%] top-[60%] -translate-x-1/2 -translate-y-1/2 mochi-sleep' : ''}
        ${warPhase === 'won' ? 'war-fly-right top-1/2' : ''}
        ${warPhase === 'lost' ? 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-125 mochi-idle' : ''}
      `}
      style={{
        width: '90px',
        height: '70px',
        transform: `translate(-50%, -50%) scale(${opponent.scale})`,
      }}
    >
      <div
        className={`mochi-body w-full h-full flex items-center justify-center text-lg font-bold text-gray-800 ${opponent.baseColor} ${opponent.tint} ${warPhase === 'intro' || warPhase === 'won' || warPhase === 'lost' ? 'mochi-idle' : ''}`}
        style={{ borderRadius: opponent.shape }}
      >
        <span className="z-20 drop-shadow-sm">{warPhase === 'sleep_together' ? '( = ω = )' : opponent.face}</span>
      </div>
    </div>
  );
}