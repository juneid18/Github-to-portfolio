import React, { useState, useEffect } from 'react';

const Alert = ({ message, type = 'info', duration = 3000, onClose }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, duration);

    const progressInterval = setInterval(() => {
      setProgress(prev => Math.max(prev - (100 / (duration / 50)), 0));
    }, 50);

    return () => {
      clearTimeout(timer);
      clearInterval(progressInterval);
    };
  }, [duration, onClose]);

  if (!visible) return null;

  const typeStyles = {
    success: {
      bg: 'bg-green-50',
      border: 'border border-green-200',
      text: 'text-green-700',
      progress: 'bg-green-300',
    },
    error: {
      bg: 'bg-red-50',
      border: 'border border-red-200',
      text: 'text-red-700',
      progress: 'bg-red-300',
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border border-yellow-200',
      text: 'text-yellow-700',
      progress: 'bg-yellow-300',
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border border-blue-200',
      text: 'text-blue-700',
      progress: 'bg-blue-300',
    },
  }[type];

  return (
    <div className={`
      fixed top-4 right-4 min-w-[300px] max-w-md rounded-lg shadow-lg 
      overflow-hidden backdrop-blur-sm transform transition-all
      ${typeStyles.bg} ${typeStyles.border} ${typeStyles.text}
      animate-[slideIn_0.3s_ease-out] opacity-100
    `}>
      {/* Progress bar */}
      <div className="h-1 w-full bg-black/5">
        <div 
          className={`h-full ${typeStyles.progress} transition-all duration-50`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between p-4">
        <span className="flex-grow pr-4 font-medium">{message}</span>
        <button
          onClick={() => {
            setVisible(false);
            onClose?.();
          }}
          className={`
            p-1 rounded-full hover:bg-black/10 transition-colors
            focus:outline-none focus:ring-2 focus:ring-current
          `}
          aria-label="Close alert"
        >
          <svg 
            className="w-5 h-5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M6 18L18 6M6 6l12 12" 
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Alert;