import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center h-48 w-full">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-[#00d4ff]/20"></div>
        <div className="absolute inset-0 rounded-full border-4 border-[#00d4ff] border-t-transparent animate-spin" style={{ animationDuration: '1s' }}></div>
        <div className="absolute inset-2 rounded-full border-4 border-[#00ff88]/20"></div>
        <div className="absolute inset-2 rounded-full border-4 border-[#00ff88] border-b-transparent animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
