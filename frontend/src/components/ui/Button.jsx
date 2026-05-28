import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button', disabled = false }) => {
  const baseStyle = "relative group overflow-hidden rounded-xl font-bold tracking-[0.1em] uppercase text-xs flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "py-3 px-6 bg-[#12121a] border border-[#00d4ff]/50 hover:border-[#00d4ff] shadow-[0_0_10px_rgba(0,212,255,0.1)] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] text-[#00d4ff] hover:text-white",
    secondary: "py-3 px-6 bg-[#12121a] border border-[#00ff88]/50 hover:border-[#00ff88] shadow-[0_0_10px_rgba(0,255,136,0.1)] hover:shadow-[0_0_20px_rgba(0,255,136,0.3)] text-[#00ff88] hover:text-white",
    danger: "py-3 px-6 bg-[#12121a] border border-[#ff3366]/50 hover:border-[#ff3366] shadow-[0_0_10px_rgba(255,51,102,0.1)] hover:shadow-[0_0_20px_rgba(255,51,102,0.3)] text-[#ff3366] hover:text-white",
    ghost: "py-2 px-4 hover:bg-white/5 text-[#8892a4] hover:text-white"
  };

  const gradientHover = {
    primary: "from-[#00d4ff]/20 to-[#00ff88]/20",
    secondary: "from-[#00ff88]/20 to-[#00d4ff]/20",
    danger: "from-[#ff3366]/20 to-[#ffaa00]/20",
    ghost: ""
  };

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {variant !== 'ghost' && (
        <div className={`absolute inset-0 bg-gradient-to-r ${gradientHover[variant]} opacity-0 group-hover:opacity-100 transition-opacity`} />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
};

export default Button;
