import Link from "next/link";
import React from "react";

const DeactivatedTemplate = () => {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="max-w-2xl text-center space-y-8 animate-fade-in-up">
        {/* Icon Section */}
        <div className="animate-bounce-slow">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            className="w-48 h-48 mx-auto text-red-600 dark:text-red-400"
          >
            <path
              fill="currentColor"
              d="M256,16C123.452,16,16,123.452,16,256S123.452,496,256,496,496,388.548,496,256,388.548,16,256,16ZM403.078,403.078a207.253,207.253,0,1,1,44.589-66.125A207.332,207.332,0,0,1,403.078,403.078Z"
            />
            <line
              x1="156"
              y1="156"
              x2="356"
              y2="356"
              stroke="currentColor"
              strokeWidth="32"
              strokeLinecap="round"
            />
            <line
              x1="356"
              y1="156"
              x2="156"
              y2="356"
              stroke="currentColor"
              strokeWidth="32"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Message Section */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-500 dark:text-gray-100 leading-tight">
            Account Deactivated
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            This user has currently deactivated his account. As a result, his
            profile and associated content are no longer publicly visible. If
            you believe this deactivation was made in error then please contact
            our support team or follow the reactivation instructions provided on
            our website. We appreciate your understanding.
          </p>
        </div>
      </div>
    </main>
  );
};

export default DeactivatedTemplate;
