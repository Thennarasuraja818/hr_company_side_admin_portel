import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);

    if (duration) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const toast = {
    success: (msg, dur) => addToast(msg, 'success', dur),
    error: (msg, dur) => addToast(msg, 'error', dur),
    info: (msg, dur) => addToast(msg, 'info', dur),
    warning: (msg, dur) => addToast(msg, 'warning', dur),
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* Toast Render Area */}
      <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3 w-full max-w-sm pointer-events-none">
        {toasts.map(t => {
          let bgColor = 'bg-white';
          let borderColor = 'border-slate-200';
          let textColor = 'text-slate-800';
          let Icon = Info;
          let iconColor = 'text-blue-500';

          if (t.type === 'success') {
            bgColor = 'bg-emerald-50';
            borderColor = 'border-emerald-200';
            textColor = 'text-emerald-900';
            Icon = CheckCircle;
            iconColor = 'text-emerald-500';
          } else if (t.type === 'error') {
            bgColor = 'bg-rose-50';
            borderColor = 'border-rose-200';
            textColor = 'text-rose-900';
            Icon = AlertCircle;
            iconColor = 'text-rose-500';
          } else if (t.type === 'warning') {
            bgColor = 'bg-amber-50';
            borderColor = 'border-amber-200';
            textColor = 'text-amber-900';
            Icon = AlertTriangle;
            iconColor = 'text-amber-500';
          } else if (t.type === 'info') {
            bgColor = 'bg-indigo-50';
            borderColor = 'border-indigo-200';
            textColor = 'text-indigo-900';
            Icon = Info;
            iconColor = 'text-indigo-500';
          }

          return (
            <div
              key={t.id}
              className={`flex items-center gap-3 p-4 rounded-xl border shadow-lg ${bgColor} ${borderColor} ${textColor} pointer-events-auto animate-fade-in transition-all duration-300`}
              role="alert"
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${iconColor}`} />
              <div className="flex-1 text-sm font-medium">{t.message}</div>
              <button
                onClick={() => removeToast(t.id)}
                className="text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
