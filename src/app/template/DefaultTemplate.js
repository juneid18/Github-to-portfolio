import Link from "next/link";
import React from "react";

const DefaultTemplate = () => {
  return (
    <main className="min-h-screen bg-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-2xl text-center space-y-8 animate-fade-in-up">
        <div className="animate-bounce-slow">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            className="w-48 h-48 mx-auto text-violet-600 dark:text-violet-400"
          >
            <path
              fill="currentColor"
              d="M256,16C123.452,16,16,123.452,16,256S123.452,496,256,496,496,388.548,496,256,388.548,16,256,16ZM403.078,403.078a207.253,207.253,0,1,1,44.589-66.125A207.332,207.332,0,0,1,403.078,403.078Z"
            />
            <rect
              width="176"
              height="32"
              x="168"
              y="320"
              fill="currentColor"
            />
            <polygon
              fill="currentColor"
              points="210.63 228.042 186.588 206.671 207.958 182.63 184.042 161.37 162.671 185.412 138.63 164.042 117.37 187.958 141.412 209.329 120.042 233.37 143.958 254.63 165.329 230.588 189.37 251.958 210.63 228.042"
            />
            <polygon
              fill="currentColor"
              points="383.958 182.63 360.042 161.37 338.671 185.412 314.63 164.042 293.37 187.958 317.412 209.329 296.042 233.37 319.958 254.63 341.329 230.588 365.37 251.958 386.63 228.042 362.588 206.671 383.958 182.63"
            />
          </svg>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-500 dark:text-gray-10 leading-tight">
            Portfolio Showcase Empty
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Start building your digital presence today!
          </p>
        </div>

        <Link
          href="/"
          className="inline-block px-8 py-4 text-lg font-semibold text-white bg-violet-600 rounded-lg shadow-lg hover:bg-violet-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-violet-400 dark:focus:ring-violet-500"
        >
          Get Started
        </Link>
      </div>
    </main>
  );
};

export default DefaultTemplate;