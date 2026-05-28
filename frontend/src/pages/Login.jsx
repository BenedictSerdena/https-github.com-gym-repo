import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Rocket } from 'lucide-react';

const Particles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-white shadow-[0_0_10px_#ffffff]"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 10,
            opacity: Math.random() * 0.8 + 0.2,
            scale: Math.random() * 1.5 + 0.5
          }}
          animate={{
            y: -10,
            x: `calc(${Math.random() * 100}vw)`,
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
};

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      const user = await login(email, password);
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'staff') navigate('/staff');
      else navigate('/customer');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Invalid credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080810] flex items-center justify-center px-4 relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-gradient-to-br from-[#080810] via-[#0a0f1d] to-[#080810] z-0" />
      <Particles />
      
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00d4ff]/10 rounded-full blur-[120px] animate-pulse z-0" style={{animationDuration: '7s'}} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00ff88]/10 rounded-full blur-[120px] animate-pulse z-0" style={{animationDuration: '10s'}} />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass-panel w-full max-w-md p-10 rounded-2xl border border-[#00d4ff]/30 shadow-[0_0_50px_rgba(0,212,255,0.15)] relative z-10"
      >
        <div className="text-center mb-10 flex flex-col items-center">
          <motion.div 
            initial={{ y: 0 }}
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="mb-4 text-[#00d4ff] bg-[#00d4ff]/10 p-4 rounded-full border border-[#00d4ff]/20 shadow-[0_0_15px_rgba(0,212,255,0.4)]"
          >
            <Rocket size={32} />
          </motion.div>
          <h1 className="text-4xl font-black tracking-widest flex items-center gap-1 justify-center drop-shadow-xl">
            <span className="text-[#00d4ff] neon-text-blue">FITNE</span>
            <span className="text-[#00ff88] neon-text-green">SPACE</span>
          </h1>
          <p className="text-[#8892a4] tracking-[0.15em] text-xs uppercase font-semibold mt-3">Where Fitness Meets Space</p>
        </div>

        {error && (
           <div className="mb-6 p-3 rounded-lg bg-[#ff3366]/10 border border-[#ff3366]/30 text-[#ff3366] text-sm text-center font-medium shadow-[0_0_10px_rgba(255,51,102,0.2)]">
             {error}
           </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2 relative group">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#8892a4]">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#12121a]/80 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#00d4ff] focus:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all"
              placeholder="admin@fitnespace.com"
              required
            />
          </div>
          <div className="space-y-2 relative group">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#8892a4]">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#12121a]/80 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#00ff88] focus:shadow-[0_0_15px_rgba(0,255,136,0.3)] transition-all"
              placeholder="••••••••"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full relative group overflow-hidden rounded-xl mt-8 py-4 bg-[#12121a] border border-[#00d4ff]/50 hover:border-[#00d4ff] transition-all shadow-[0_0_15px_rgba(0,212,255,0.2)] hover:shadow-[0_0_25px_rgba(0,212,255,0.4)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/20 to-[#00ff88]/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative font-bold text-[#00d4ff] tracking-[0.2em] uppercase flex items-center justify-center text-sm group-hover:text-white transition-colors">
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                'Initialize Launch'
              )}
            </div>
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-[#8892a4] text-[10px] font-black uppercase tracking-widest">
            New Operative? <Link to="/register" className="text-[#00ff88] hover:text-white transition-colors ml-2">Initiate Protocol</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
