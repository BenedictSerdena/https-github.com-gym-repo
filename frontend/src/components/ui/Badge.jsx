import React from 'react';

const Badge = ({ children, variant = 'primary' }) => {
  const variants = {
    primary: 'bg-[#00d4ff]/10 text-[#00d4ff] border-[#00d4ff]/30 shadow-[0_0_10px_rgba(0,212,255,0.1)]',
    success: 'bg-[#00ff88]/10 text-[#00ff88] border-[#00ff88]/30 shadow-[0_0_10px_rgba(0,255,136,0.1)]',
    warning: 'bg-[#ffaa00]/10 text-[#ffaa00] border-[#ffaa00]/30 shadow-[0_0_10px_rgba(255,170,0,0.1)]',
    danger: 'bg-[#ff3366]/10 text-[#ff3366] border-[#ff3366]/30 shadow-[0_0_10px_rgba(255,51,102,0.1)]',
    neutral: 'bg-white/10 text-gray-300 border-white/20',
  };

  return (
    <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] border ${variants[variant] || variants.primary}`}>
      {children}
    </span>
  );
};

export default Badge;
