import { customStyles } from '../../data/mochiConfig.js';
import { useMochiGame } from '../../logic/hooks/useMochiGame.js';
import ControlPanel from '../components/ControlPanel.jsx';
import MessagePanel from '../components/MessagePanel.jsx';
import StagePanel from '../components/StagePanel.jsx';
import StatusPanel from '../components/StatusPanel.jsx';

export default function MochiGameScreen() {
  const game = useMochiGame();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans select-none">
      <style>{customStyles}</style>

      <div className={`relative w-full max-w-sm rounded-[3rem] p-6 shadow-2xl transition-colors duration-1000 ${game.isNight ? 'bg-slate-800' : 'bg-white'}`}>
        <StatusPanel isNight={game.isNight} stats={game.stats} />
        <StagePanel
          status={game.status}
          isNight={game.isNight}
          stats={game.stats}
          position={game.position}
          thought={game.thought}
          trainPhase={game.trainPhase}
          warPhase={game.warPhase}
          opponent={game.opponent}
        />
        <MessagePanel isNight={game.isNight} message={game.message} />
        <ControlPanel
          status={game.status}
          isNight={game.isNight}
          trainPhase={game.trainPhase}
          warPhase={game.warPhase}
          actions={game.actions}
        />
      </div>
    </div>
  );
}