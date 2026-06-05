import React from 'react';

export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-10 h-10 border-3',
  };

  return (
    <div
      className={`rounded-full border-indigo-600 border-t-transparent animate-spin ${sizes[size]} ${className}`}
    />
  );
};

export const CardSkeleton = () => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-4 w-24 bg-slate-200 rounded" />
        <div className="w-8 h-8 rounded-lg bg-slate-200" />
      </div>
      <div className="space-y-2">
        <div className="h-8 w-16 bg-slate-200 rounded" />
        <div className="h-3 w-32 bg-slate-200 rounded" />
      </div>
    </div>
  );
};

export const TableRowSkeleton = ({ cols = 5 }) => {
  return (
    <tr className="animate-pulse">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-6 py-4">
          <div className={`h-4 bg-slate-200 rounded ${i === 0 ? 'w-3/4' : 'w-1/2'}`} />
        </td>
      ))}
    </tr>
  );
};

export const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/10 backdrop-blur-xs">
      <div className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center gap-3 border border-slate-150">
        <Spinner size="lg" />
        <span className="text-sm font-semibold text-slate-600">Please wait...</span>
      </div>
    </div>
  );
};
