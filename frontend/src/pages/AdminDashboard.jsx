import React from 'react';
import { motion } from 'framer-motion';
import { Users, DollarSign, Activity, Calendar } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../contexts/AuthContext';

const mockChartData = [
  { name: 'Mon', revenue: 4000 },
  { name: 'Tue', revenue: 3000 },
  { name: 'Wed', revenue: 2000 },
  { name: 'Thu', revenue: 2780 },
  { name: 'Fri', revenue: 1890 },
  { name: 'Sat', revenue: 6390 },
  { name: 'Sun', revenue: 8490 },
];

const AdminDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black uppercase tracking-widest text-white mb-1">Command Center</h2>
          <p className="text-[#00d4ff]/60 text-sm tracking-widest uppercase font-medium">Welcome, {user?.name}</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Total Members", value: "842", icon: Users, color: "text-[#00d4ff]" },
          { title: "Active Plans", value: "654", icon: Activity, color: "text-[#00ff88]" },
          { title: "Expired", value: "188", icon: Calendar, color: "text-pink-500" },
          { title: "Monthly Revenue", value: "₱124,500", icon: DollarSign, color: "text-purple-500" }
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform"
          >
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-all" />
            <p className="text-[#8892a4] text-xs font-bold uppercase tracking-widest mb-2">{stat.title}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-4xl font-black text-white">{stat.value}</h3>
              <stat.icon className={`${stat.color} mb-1`} size={28} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 glass-panel p-6 rounded-2xl"
        >
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#00d4ff] mb-6">Revenue Trajectory</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `₱${v}`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#12121a', border: '1px solid rgba(0,212,255,0.2)', borderRadius: '8px' }}
                  itemStyle={{ color: '#00d4ff', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#00d4ff" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-6 rounded-2xl"
        >
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#00ff88] mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {['Maria renewed 3-month plan', 'Juan joined as Elite Member', 'Ana payment received', 'Carlo plan expired'].map((msg, i) => (
              <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/5 flex gap-4 items-center hover:bg-white/10 transition-colors">
                <div className="w-2 h-2 rounded-full bg-[#00ff88] shadow-[0_0_8px_#00ff88] flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-white">{msg}</p>
                  <p className="text-xs text-[#8892a4] mt-1">{(i + 1) * 5} mins ago</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;