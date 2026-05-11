import { Map } from 'lucide-react';
import MochiActor from './MochiActor.jsx';
import OpponentActor from './OpponentActor.jsx';

export default function StagePanel({ status, isNight, stats, position, thought, trainPhase, warPhase, opponent }) {
  return (
    <div
      className={`relative h-64 w-full overflow-hidden rounded-3xl border-4 border-gray-100 transition-colors duration-1000
        ${isNight ? 'bg-indigo-950' : status === 'war' ? 'bg-orange-50' : status === 'adventuring' ? 'bg-green-50' : 'bg-sky-50'}
      `}
    >
      {status === 'war' ? <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-20 pointer-events-none">⚔️</div> : null}
      {status === 'adventuring' ? <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-50">🌲🌲</div> : null}

      <MochiActor
        status={status}
        warPhase={warPhase}
        trainPhase={trainPhase}
        stats={stats}
        position={position}
        thought={thought}
        opponent={opponent}
      />

      <OpponentActor status={status} opponent={opponent} warPhase={warPhase} />

      {status === 'adventuring' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
          <Map size={40} className="mb-2 opacity-50 animate-pulse" />
          <p className="text-sm">探险中...</p>
        </div>
      ) : null}
    </div>
  );
}