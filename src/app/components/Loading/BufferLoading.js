import React from "react";

const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-gray-900 transition-colors">
      <div className="relative flex flex-col items-center space-y-4">
        {/* Main spinner */}
        <div className="relative h-20 w-20">
          {/* Outer circle with gradient border */}
          <div className="absolute inset-0 rounded-full border-4 border-violet-100 dark:border-gray-700"></div>
          
          {/* Animated gradient circle */}
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-t-violet-600 border-r-violet-600 dark:border-t-violet-400 dark:border-r-violet-400"></div>
          
          {/* Inner pulsing circle */}
          <div className="absolute inset-4 animate-ping rounded-full bg-violet-100 dark:bg-violet-900/50"></div>
        </div>

        {/* Text with fade animation */}
        <div className="flex space-x-2 text-violet-600 dark:text-violet-400">
          <span className="animate-fade-in-out">L</span>
          <span className="animate-fade-in-out delay-100">O</span>
          <span className="animate-fade-in-out delay-200">A</span>
          <span className="animate-fade-in-out delay-300">D</span>
          <span className="animate-fade-in-out delay-400">I</span>
          <span className="animate-fade-in-out delay-500">N</span>
          <span className="animate-fade-in-out delay-600">G</span>
        </div>

        {/* Floating dots */}
        <div className="absolute -bottom-8 flex space-x-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="h-2 w-2 animate-float rounded-full bg-violet-600 dark:bg-violet-400"
              style={{ animationDelay: `${i * 0.2}s` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PageLoader;