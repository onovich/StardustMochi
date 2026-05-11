import { STATUS_BARS } from '../../data/mochiConfig.js';

export default function StatusPanel({ isNight, stats }) {
  return (
    <div className={`mb-4 rounded-2xl p-3 grid grid-cols-2 gap-2 transition-colors duration-1000 ${isNight ? 'bg-slate-700/50' : 'bg-gray-50'}`}>
      {STATUS_BARS.map((bar) => {
        const value = stats[bar.key];
        return (
          <div key={bar.key} className="flex items-center gap-1 text-xs text-gray-500">
            <span className="w-8 text-right">{bar.label}</span>
            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className={`h-full transition-all duration-500 ${value < 30 ? 'bg-red-400' : bar.color}`} style={{ width: `${value}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}