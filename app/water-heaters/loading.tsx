import React from 'react';

export default function Loading() {
  return (
    <div 
      className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-white"
      role="status"
      aria-label="טוען תוכן"
    >
      <div className="relative flex flex-col items-center">
        {/* Spinner */}
        <div className="relative w-24 h-24">
          <div className="w-full h-full border-4 border-blue-200 rounded-full opacity-30"></div>
          <div className="absolute top-0 w-full h-full border-4 border-blue-500 rounded-full border-t-transparent animate-[spin_1s_ease-in-out_infinite]"></div>
        </div>
        
        {/* Loading Text */}
        <div 
          className="mt-6 text-center"
          aria-live="polite"
        >
          <p className="text-lg font-semibold text-blue-500">טוען...</p>
          <p className="mt-2 text-sm text-gray-500">אנא המתן</p>
        </div>
      </div>
    </div>
  );
} 