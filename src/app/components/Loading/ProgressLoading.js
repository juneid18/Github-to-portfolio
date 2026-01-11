import React from "react";

const crystals = [
  { gradient: "linear-gradient(45deg, #003366, #336699)", size: 60, delay: "0s" },
  { gradient: "linear-gradient(45deg, #003399, #3366cc)", size: 55, delay: "0.2s" },
  { gradient: "linear-gradient(45deg, #0066cc, #3399ff)", size: 50, delay: "0.4s" },
  { gradient: "linear-gradient(45deg, #0099ff, #66ccff)", size: 45, delay: "0.6s" },
  { gradient: "linear-gradient(45deg, #33ccff, #99ccff)", size: 40, delay: "0.8s" },
  { gradient: "linear-gradient(45deg, #66ffff, #ccffff)", size: 35, delay: "1.0s" },
];

const ProgressLoading = () => {
  return (
    <div 
      className="fixed inset-0 w-full h-full flex justify-center items-center z-50 bg-gray-900/90 backdrop-blur-md"
      role="status"
      aria-live="polite"
      aria-label="Loading data"
    >
      <style jsx>{`
        @keyframes crystal-spin {
          0% {
            transform: translate(-50%, -50%) rotateX(55deg) rotateZ(0deg);
            opacity: 0.8;
          }
          50% {
            opacity: 0.4;
            filter: brightness(1.2);
          }
          100% {
            transform: translate(-50%, -50%) rotateX(55deg) rotateZ(360deg);
            opacity: 0.8;
          }
        }

        @keyframes floating {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes text-glow {
          0%, 100% { text-shadow: 0 0 8px rgba(102, 204, 255, 0.5); }
          50% { text-shadow: 0 0 15px rgba(102, 204, 255, 0.8); }
        }

        .crystal {
          backface-visibility: hidden;
          will-change: transform, opacity;
        }
      `}</style>

      <div className="relative w-[240px] h-[240px]" style={{ perspective: "1000px" }}>
        {/* Animated background glow */}
        <div 
          className="absolute inset-0 rounded-full blur-xl animate-pulse"
          style={{
            background: "radial-gradient(circle at center, rgba(51, 153, 255, 0.2) 0%, transparent 60%)"
          }}
        />
        
        {crystals.map((crystal, index) => (
          <div
            key={index}
            className="crystal absolute top-1/2 left-1/2 rounded-xl shadow-2xl"
            style={{
              width: `${crystal.size}px`,
              height: `${crystal.size}px`,
              background: crystal.gradient,
              transform: `translate(-50%, -50%) rotateX(55deg) rotateZ(${index * 60}deg)`,
              animation: 
                `crystal-spin 4s cubic-bezier(0.4, 0, 0.2, 1) infinite ${crystal.delay}, 
                 floating 3s ease-in-out infinite ${crystal.delay}`,
              transformOrigin: "bottom center",
              boxShadow: `0 0 20px ${crystal.gradient.split(',')[1].trim()}`,
            }}
          />
        ))}
      </div>

      <div className="mt-8 text-center space-y-2">
        <p 
          className="text-xl font-medium text-blue-100 animate-text-glow"
          style={{ animation: "text-glow 2s ease-in-out infinite" }}
        >
          Saving to Database
          <span className="loading-dots">
            <span className="animate-pulse">.</span>
            <span className="animate-pulse delay-150">.</span>
            <span className="animate-pulse delay-300">.</span>
          </span>
        </p>
        <p className="text-sm text-blue-300/80">
          Please wait while we process your data
        </p>
      </div>
    </div>
  );
};

export default ProgressLoading;