import React, { useContext, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { LogOut, Bell, User, Rocket, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "System protocol initialized", time: "2m ago", read: false },
    { id: 2, text: "New training cycle available", time: "1h ago", read: false },
    { id: 3, text: "Membership verification complete", time: "3h ago", read: true }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="h-20 glass-panel border-b border-[#1e2030] flex items-center justify-between px-8 z-50 sticky top-0 bg-[#080810]/80 backdrop-blur-xl">
      <div className="flex items-center">
        <div className="md:hidden flex items-center gap-1 drop-shadow-[0_0_10px_rgba(0,212,255,0.3)]">
          <Rocket size={18} className="text-[#00d4ff]" />
          <span className="text-xl font-black tracking-widest flex items-center">
            <span className="text-[#00d4ff]">F</span>
            <span className="text-[#00ff88]">S</span>
          </span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative p-2.5 transition-all rounded-xl border ${
              showNotifications ? 'bg-[#00d4ff]/10 border-[#00d4ff]/30 text-[#00d4ff]' : 'text-[#8892a4] border-transparent hover:text-[#00d4ff] hover:bg-[#00d4ff]/10'
            }`}
          >
            <Bell size={22} />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-[#00ff88] rounded-full shadow-[0_0_8px_#00ff88] animate-pulse border-2 border-[#0a0a0f]"></span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <>
                <div className="fixed inset-0 z-0" onClick={() => setShowNotifications(false)} />
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-4 w-80 glass-panel border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden z-50"
                >
                  <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-white">System Transmissions</h3>
                    <span className="px-2 py-0.5 rounded-md bg-[#00ff88]/10 text-[#00ff88] text-[8px] font-black tracking-[0.2em]">{unreadCount} NEW</span>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map(n => (
                        <div 
                          key={n.id} 
                          className={`p-5 border-b border-white/5 hover:bg-white/[0.02] transition-colors cursor-pointer group ${!n.read ? 'bg-[#00d4ff]/5' : ''}`}
                          onClick={() => setNotifications(notifications.map(notif => notif.id === n.id ? {...notif, read: true} : notif))}
                        >
                          <p className="text-xs text-white/90 font-bold mb-1 leading-relaxed">{n.text}</p>
                          <div className="flex items-center justify-between">
                            <p className="text-[8px] font-black uppercase tracking-widest text-[#8892a4]">{n.time}</p>
                            {!n.read && <div className="w-1.5 h-1.5 rounded-full bg-[#00d4ff]" />}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-10 text-center">
                        <p className="text-[#8892a4] text-[10px] font-black uppercase tracking-widest">No transmissions found</p>
                      </div>
                    )}
                  </div>
                  <div className="p-4 bg-white/[0.02] flex items-center justify-between gap-4">
                    <button 
                      onClick={() => setNotifications(notifications.map(n => ({...n, read: true})))}
                      className="text-[8px] font-black uppercase tracking-widest text-[#00d4ff] hover:text-white transition-colors"
                    >
                      Acknowledge All
                    </button>
                    <button 
                      onClick={() => setNotifications([])}
                      className="text-[8px] font-black uppercase tracking-widest text-red-500/60 hover:text-red-500 transition-colors"
                    >
                      Purge Logs
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-4 pl-6 border-l border-[#1e2030]">
          <div className="text-right hidden sm:block">
            <span className="text-sm font-bold block text-white tracking-wide">{user?.name}</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#00ff88]">{user?.role} Access</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d4ff]/20 to-[#00ff88]/20 flex items-center justify-center text-[#00d4ff] border border-[#00d4ff]/40 shadow-[0_0_15px_rgba(0,212,255,0.2)]">
            <User size={20} />
          </div>
          <button 
            onClick={logout} 
            className="p-2.5 text-[#8892a4] hover:text-[#ff3366] hover:bg-[#ff3366]/10 transition-all rounded-xl ml-2" 
            title="Terminate Session"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
