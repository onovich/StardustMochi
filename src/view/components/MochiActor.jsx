function getMochiColor(status, stats) {
  if (status === 'dirty_sulking') {
    return 'bg-stone-400';
  }
  if (status === 'hungry_sulking') {
    return 'bg-blue-300';
  }
  if (stats.mood < 30) {
    return 'bg-purple-300';
  }
  return 'bg-pink-200';
}

function getFace({ status, stats, warPhase, trainPhase }) {
  if (status === 'sleeping' || warPhase === 'sleep_together') {
    return '( ˘ ω ˘ )';
  }
  if (status === 'war') {
    if (warPhase === 'intro') {
      return '( Ò 皿 Ó )';
    }
    if (warPhase === 'fighting') {
      return '( > 皿 < )';
    }
    if (warPhase === 'won') {
      return '( ✧ ω ✧ )';
    }
    if (warPhase === 'lost') {
      return '( @ _ @ )';
    }
  }
  if (status === 'melting') {
    return '( ˘ ▽ ˘ )';
  }
  if (status === 'training') {
    if (trainPhase === 'lifting') {
      return '( > 皿 < )';
    }
    if (trainPhase === 'success') {
      return '( ✧ ω ✧ )';
    }
    if (trainPhase === 'failed') {
      return '( ˘ ▽ ˘ )zZ';
    }
  }
  if (stats.mood < 40) {
    return '( • . • )';
  }
  return '( • ω • )';
}

function getMochiWarAnimation(warPhase, opponent) {
  if (warPhase !== 'fighting' || !opponent) {
    return '';
  }
  if (opponent.move === 'jump') {
    return 'war-get-squished top-1/2 left-1/2';
  }
  if (opponent.move === 'stretch') {
    return 'war-get-slapped top-1/2';
  }
  return 'war-clash-left top-1/2';
}

export default function MochiActor({ status, warPhase, trainPhase, stats, position, thought, opponent }) {
  if (status === 'adventuring') {
    return null;
  }

  return (
    <div
      className={`absolute z-10 flex flex-col items-center justify-center transition-all duration-500 ease-in-out
        ${status === 'war' && warPhase === 'intro' ? 'left-1/4 top-1/2 -translate-x-1/2 -translate-y-1/2' : ''}
        ${status === 'war' && warPhase === 'fighting' ? getMochiWarAnimation(warPhase, opponent) : ''}
        ${status === 'war' && warPhase === 'sleep_together' ? 'left-[40%] top-[60%] -translate-x-1/2 -translate-y-1/2 mochi-sleep' : ''}
        ${status === 'war' && warPhase === 'won' ? 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-125 mochi-idle' : ''}
        ${status === 'war' && warPhase === 'lost' ? 'war-fly-left top-1/2' : ''}
      `}
      style={status !== 'war' ? {
        left: status === 'training' ? '50%' : `${position.x}%`,
        top: status === 'training' ? '70%' : `${position.y}%`,
        transform: 'translate(-50%, -50%)',
        width: '90px',
        height: '70px',
      } : {
        width: '90px',
        height: '70px',
      }}
    >
      {thought ? <div className="absolute -top-10 z-20 text-2xl drop-shadow-md thought-bubble">{thought}</div> : null}
      {status === 'war' && warPhase === 'intro' ? <div className="absolute -top-6 text-xl">🛡️</div> : null}

      {status === 'training' ? (
        <div className={`absolute z-10 w-16 h-16 rounded border-2 border-gray-200 bg-white shadow-md transition-transform duration-300
          ${trainPhase === 'lifting' ? '-translate-y-8' : ''}
          ${trainPhase === 'success' ? '-translate-y-32 opacity-0' : ''}
          ${trainPhase === 'failed' ? 'translate-y-2 opacity-90' : ''}
        `}>
          <div className="w-full h-full bg-slate-50 opacity-50" />
        </div>
      ) : null}

      <div
        className={`mochi-body w-full h-full flex items-center justify-center text-lg font-bold text-gray-700
          ${getMochiColor(status, stats)}
          ${status === 'idle' ? 'mochi-idle' : ''}
          ${status === 'sleeping' || trainPhase === 'failed' ? 'mochi-sleep' : ''}
          ${status === 'melting' ? 'mochi-melt' : ''}
          ${trainPhase === 'lifting' ? 'mochi-shake' : ''}
        `}
      >
        <span className="z-20">{getFace({ status, stats, warPhase, trainPhase })}</span>
      </div>
    </div>
  );
}