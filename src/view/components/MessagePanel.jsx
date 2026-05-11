export default function MessagePanel({ isNight, message }) {
  return (
    <div className={`mt-3 min-h-[3rem] rounded-xl px-4 py-2 flex items-center justify-center text-center text-sm transition-colors duration-1000 ${isNight ? 'bg-slate-700 text-slate-300' : 'bg-gray-100 text-gray-600'}`}>
      {message}
    </div>
  );
}