import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { LayoutDashboard, Users, Calendar, Activity, CreditCard, Clock, FileText, Rocket, User } from 'lucide-react';

const Sidebar = () => {
  const { user } = useContext(AuthContext);

  const getNavItems = () => {
    const role = user?.role;
    if (role === 'admin') return [
      { path: '/admin', name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
      { path: '/admin/members', name: 'Members List', icon: <Users size={20} /> },
      { path: '/admin/staff', name: 'Staff Command', icon: <Users size={20} /> },
      { path: '/admin/plans', name: 'Plans', icon: <FileText size={20} /> },
      { path: '/admin/settings', name: 'System Core', icon: <FileText size={20} /> },
      { path: '/profile', name: 'Identity', icon: <User size={20} /> },
    ];
    if (role === 'staff') return [
      { path: '/staff', name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
      { path: '/staff/lookup', name: 'Member Lookup', icon: <Users size={20} /> },
      { path: '/profile', name: 'Identity', icon: <User size={20} /> },
    ];
    return [
      { path: '/customer', name: 'Home', icon: <Rocket size={20} /> },
      { path: '/customer/membership', name: 'My Membership', icon: <CreditCard size={20} /> },
      { path: '/customer/renew', name: 'Avail / Renew', icon: <Clock size={20} /> },
      { path: '/profile', name: 'Identity', icon: <User size={20} /> },
    ];
  };

  return (
    <div className="w-64 glass-panel border-r border-[#1e2030] hidden md:flex flex-col z-20">
      <div className="h-20 flex items-center justify-center border-b border-[#1e2030] relative overflow-hidden bg-black/20">
        <div className="flex items-center gap-1.5 drop-shadow-[0_0_10px_rgba(0,212,255,0.3)]">
          <Rocket size={20} className="text-[#00d4ff]" />
          <h1 className="text-xl font-black tracking-widest flex items-center gap-0.5">
            <span className="text-[#00d4ff]">FITNE</span>
            <span className="text-[#00ff88]">SPACE</span>
          </h1>
        </div>
      </div>
      <nav className="flex-1 py-6 overflow-y-auto">
        <ul className="space-y-3 px-4">
          {getNavItems().map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/admin' || item.path === '/staff' || item.path === '/customer'}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all duration-300 group ${isActive
                    ? 'bg-gradient-to-r from-[#00d4ff]/20 to-[#00ff88]/5 text-[#00d4ff] border border-[#00d4ff]/50 shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                    : 'text-[#8892a4] hover:bg-white/5 hover:text-white hover:translate-x-1 border border-transparent'
                  }`
                }
              >
                <div className="transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </div>
                <span className="font-semibold tracking-wider text-xs uppercase">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
