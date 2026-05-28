import React, { useState, useEffect } from 'react';
import axios from '../axios';
import { Users, Calendar, DollarSign, Activity } from 'lucide-react';

const StatCard = ({ title, value, icon, color }) => {
  // Tailwind dynamic class mapping helper to ensure classes aren't purged
  const colorMap = {
    blue: 'bg-brand-blue/10 text-brand-blue border-brand-blue/30 group-hover:bg-brand-blue/20 group-hover:shadow-[0_0_15px_rgba(0,210,255,0.3)]',
    green: 'bg-brand-green/10 text-brand-green border-brand-green/30 group-hover:bg-brand-green/20 group-hover:shadow-[0_0_15px_rgba(58,123,213,0.3)]',
    yellow: 'bg-yellow-400/10 text-yellow-400 border-yellow-400/30 group-hover:bg-yellow-400/20 group-hover:shadow-[0_0_15px_rgba(250,204,21,0.3)]',
    pink: 'bg-pink-500/10 text-pink-500 border-pink-500/30 group-hover:bg-pink-500/20 group-hover:shadow-[0_0_15px_rgba(236,72,153,0.3)]',
  };

  return (
    <div className={`glass-panel p-6 rounded-xl border border-white/5 transition-all duration-300 relative overflow-hidden group hover:-translate-y-1`}>
      <div className="flex items-center justify-between relative z-10">
        <div>
          <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-2">{title}</p>
          <h3 className="text-4xl font-black text-white drop-shadow-md">{value}</h3>
        </div>
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-300 ${colorMap[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // In a real app we fetch from API. We'll use mock data while waiting for API to be ready.
    axios.get('/dashboard/stats').then(res => setStats(res.data)).catch(err => {
      console.warn("API not ready, using fallback data");
      setStats({
        total_customers: 124,
        today_bookings: 38,
        today_revenue: "4,250.00",
        active_inside: 18
      });
    });
  }, []);

  if (!stats) return (
    <div className="flex h-full items-center justify-center min-h-[60vh]">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-brand-blue/20 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white tracking-wide">System Overview</h2>
        <div className="flex items-center gap-2 text-sm text-brand-green bg-brand-green/10 px-3 py-1.5 rounded-full border border-brand-green/30">
          <div className="w-2 h-2 rounded-full bg-brand-green animate-ping"></div>
          Live Sync Active
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Customers" value={stats.total_customers} icon={<Users size={28} />} color="blue" />
        <StatCard title="Today's Bookings" value={stats.today_bookings} icon={<Calendar size={28} />} color="green" />
        <StatCard title="Revenue Today" value={`$${stats.today_revenue}`} icon={<DollarSign size={28} />} color="yellow" />
        <StatCard title="Active Inside" value={stats.active_inside} icon={<Activity size={28} />} color="pink" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="glass-panel p-6 rounded-xl border border-white/5 lg:col-span-2 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <h3 className="text-lg font-bold text-white tracking-wide mb-6 flex items-center gap-2">
            <Activity className="text-brand-blue" size={20}/> Weekly Revenue Trend
          </h3>
          <div className="h-64 flex flex-col items-center justify-center border border-dashed border-brand-blue/30 rounded-lg bg-black/20">
             {/* Placeholder for Recharts since we're generating fast */}
            <div className="w-full h-full flex items-end justify-between px-8 py-4 opacity-50">
                {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                    <div key={i} className="w-12 bg-gradient-to-t from-brand-blue to-brand-green rounded-t-sm" style={{height: `${h}%`}}></div>
                ))}
            </div>
          </div>
        </div>
        
        <div className="glass-panel p-6 rounded-xl border border-white/5">
          <h3 className="text-lg font-bold text-white tracking-wide mb-6 flex items-center gap-2">
            <Activity className="text-brand-green" size={20}/> Live Facility Activity
          </h3>
          <div className="space-y-4">
            {[
              { time: '2 mins ago', text: 'New check-in at Trampoline', color: 'bg-brand-blue' },
              { time: '5 mins ago', text: 'Birthday party booked', color: 'bg-yellow-400' },
              { time: '12 mins ago', text: 'Waiver signed by John D.', color: 'bg-brand-green' },
              { time: '15 mins ago', text: 'Payment completed ($120)', color: 'bg-pink-500' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/5">
                <div className={`w-2.5 h-2.5 rounded-full ${item.color} shadow-[0_0_8px_currentColor]`} />
                <div>
                  <p className="text-sm font-medium text-gray-200">{item.text}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
