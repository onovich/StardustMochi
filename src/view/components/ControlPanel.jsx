import { Activity, ArrowLeft, Bath, Dumbbell, Heart, Info, Map, Moon, Sun, Swords, Utensils } from 'lucide-react';

const BASIC_ACTIONS = [
  {
    key: 'feed',
    label: '喂食',
    Icon: Utensils,
    wrapperClassName: 'hover:bg-orange-100',
    bubbleClassName: 'bg-orange-100',
    iconClassName: 'text-orange-500',
  },
  {
    key: 'pet',
    label: '抚摸',
    Icon: Heart,
    wrapperClassName: 'hover:bg-pink-100',
    bubbleClassName: 'bg-pink-100',
    iconClassName: 'text-pink-500',
  },
  {
    key: 'play',
    label: '玩耍',
    Icon: Activity,
    wrapperClassName: 'hover:bg-purple-100',
    bubbleClassName: 'bg-purple-100',
    iconClassName: 'text-purple-500',
  },
];

export default function ControlPanel({ status, isNight, trainPhase, warPhase, actions }) {
  return (
    <div className="mt-4">
      {status === 'training' ? (
        <div className="flex gap-3">
          <button onClick={actions.cancelTraining} className="flex-1 rounded-xl bg-gray-200 py-3 font-bold text-gray-600">放弃</button>
          {trainPhase === 'idle' || trainPhase === 'lifting' ? (
            <button onClick={actions.doTrainTap} className="flex-[2] rounded-xl bg-red-400 py-3 font-bold text-white transition-transform active:scale-95 hover:bg-red-500">加油！</button>
          ) : null}
        </div>
      ) : status === 'war' ? (
        <div className="flex justify-center p-4">
          <span className="text-sm font-bold tracking-widest text-gray-400 animate-pulse">
            {warPhase === 'fighting' ? '激烈交锋中...' : '观战中...'}
          </span>
        </div>
      ) : status === 'adventuring' ? (
        <div className="flex items-center justify-center gap-2 p-4 text-sm text-gray-400">
          <ArrowLeft size={16} className="animate-bounce" /> 等待回家...
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
          {BASIC_ACTIONS.map((action) => {
            const ActionIcon = action.Icon;
            return (
              <button
                key={action.key}
                onClick={() => actions.executeAction(action.key)}
                disabled={isNight}
                className={`flex-shrink-0 flex flex-col items-center rounded-xl p-2 text-gray-500 disabled:opacity-50 ${action.wrapperClassName}`}
              >
                <div className={`mb-1 rounded-full p-2 ${action.bubbleClassName}`}>
                  <ActionIcon size={18} className={action.iconClassName} />
                </div>
                <span className="text-xs">{action.label}</span>
              </button>
            );
          })}

          <button onClick={actions.handleClean} disabled={isNight} className="flex-shrink-0 flex flex-col items-center rounded-xl p-2 text-gray-500 hover:bg-cyan-100 disabled:opacity-50">
            <div className="mb-1 rounded-full bg-cyan-100 p-2">
              <Bath size={18} className="text-cyan-500" />
            </div>
            <span className="text-xs">清理</span>
          </button>

          <button onClick={actions.startTraining} disabled={isNight} className="flex-shrink-0 flex flex-col items-center rounded-xl p-2 text-gray-500 hover:bg-red-100 disabled:opacity-50">
            <div className="mb-1 rounded-full bg-red-100 p-2">
              <Dumbbell size={18} className="text-red-500" />
            </div>
            <span className="text-xs">特训</span>
          </button>

          <button onClick={actions.startWar} disabled={isNight} className="relative flex-shrink-0 flex flex-col items-center rounded-xl p-2 text-gray-500 hover:bg-amber-100 disabled:opacity-50">
            <div className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-ping"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500"></span>
            </div>
            <div className="mb-1 rounded-full bg-amber-100 p-2">
              <Swords size={18} className="text-amber-600" />
            </div>
            <span className="text-xs font-bold text-amber-600">出征</span>
          </button>

          <button onClick={actions.startAdventure} disabled={isNight} className="flex-shrink-0 flex flex-col items-center rounded-xl p-2 text-gray-500 hover:bg-green-100 disabled:opacity-50">
            <div className="mb-1 rounded-full bg-green-100 p-2">
              <Map size={18} className="text-green-500" />
            </div>
            <span className="text-xs">探险</span>
          </button>

          <button onClick={actions.toggleLight} className="flex-shrink-0 flex flex-col items-center rounded-xl p-2 text-gray-500 hover:bg-gray-200">
            <div className={`mb-1 rounded-full p-2 ${isNight ? 'bg-yellow-100' : 'bg-slate-200'}`}>
              {isNight ? <Sun size={18} className="text-yellow-600" /> : <Moon size={18} className="text-slate-600" />}
            </div>
            <span className="text-xs">{isNight ? '开灯' : '关灯'}</span>
          </button>
        </div>
      )}

      <div className="mt-4 flex justify-center cursor-help text-gray-300 hover:text-gray-400 group relative">
        <Info size={14} className="mr-1" />
        <span className="text-xs">互动指南</span>
        <div className="absolute bottom-full mb-2 w-56 rounded-lg bg-gray-800 p-3 text-left text-xs text-white shadow-xl opacity-0 transition-opacity pointer-events-none group-hover:opacity-100 z-50">
          • <b>左右滑动</b>底部菜单查看所有互动。<br />
          • <b>物种多样性</b>：敌人种类繁多，且每次遭遇的同类也会在体型、色号、招式上有所不同。<br />
          • <b>招式克制</b>：敌人拥有泰山压顶、拉面鞭挞等多种随机起手式，战斗演出每次都有新鲜感。
        </div>
      </div>
    </div>
  );
}