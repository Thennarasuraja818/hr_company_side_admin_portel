import React from 'react';

const ProgressBar = ({ value, max, label, colorTheme = 'indigo' }) => {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  // Determine progress bar color based on usage
  const getProgressColor = () => {
    if (percent >= 90) return 'bg-rose-500';
    if (percent >= 75) return 'bg-amber-500';
    if (colorTheme === 'emerald') return 'bg-emerald-500';
    if (colorTheme === 'cyan') return 'bg-cyan-500';
    return 'bg-indigo-600';
  };

  const getProgressBg = () => {
    if (percent >= 90) return 'bg-rose-100';
    if (percent >= 75) return 'bg-amber-100';
    if (colorTheme === 'emerald') return 'bg-emerald-100';
    if (colorTheme === 'cyan') return 'bg-cyan-100';
    return 'bg-indigo-100';
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-slate-700">{label}</span>
        <span className="font-bold text-slate-900">
          {value} <span className="text-slate-400 font-medium">/ {max}</span>
        </span>
      </div>
      <div className={`w-full h-3 rounded-full overflow-hidden ${getProgressBg()}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${getProgressColor()}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="flex justify-end">
        <span className="text-[11px] text-slate-400 font-medium">
          {percent.toFixed(0)}% Utilized
        </span>
      </div>
    </div>
  );
};

export default ProgressBar;
