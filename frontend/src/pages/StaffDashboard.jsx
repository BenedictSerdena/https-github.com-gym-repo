import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, CheckCircle, Clock, Search, ShieldCheck } from 'lucide-react';
import axios from '../api/axios';

const StaffDashboard = () => {
    const [activeMembers, setActiveMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // For demonstration, we'll fetch all members and filter active ones
        fetchActiveMembers();
    }, []);

    const fetchActiveMembers = async () => {
        try {
            const response = await axios.get('/customers');
            setActiveMembers(response.data.slice(0, 5)); // Mocking "today's active" for now
        } catch (error) {
            console.error("Error fetching active members", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-black uppercase tracking-widest text-white mb-1">Operational Hub</h2>
                    <p className="text-[#00ff88]/60 text-sm tracking-widest uppercase font-medium">Daily Mission Status</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: "Today's Active", value: "142", icon: Users, color: "text-[#00ff88]" },
                    { label: "Check-ins Today", value: "85", icon: Clock, color: "text-[#00d4ff]" },
                    { label: "New Enrollees", value: "12", icon: ShieldCheck, color: "text-purple-500" }
                ].map((stat, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-panel p-6 rounded-2xl relative overflow-hidden group border border-white/5"
                    >
                        <div className="absolute -right-10 -top-10 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-all" />
                        <p className="text-[#8892a4] text-[10px] font-black uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                        <div className="flex items-end justify-between">
                            <h3 className="text-3xl font-black text-white">{stat.value}</h3>
                            <stat.icon className={`${stat.color}`} size={24} />
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="glass-panel p-8 rounded-3xl border border-white/5">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">Active Operatives (Live Feed)</h3>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse shadow-[0_0_8px_#00ff88]" />
                        <span className="text-[10px] font-bold text-[#00ff88] uppercase tracking-widest">System Online</span>
                    </div>
                </div>

                <div className="space-y-4">
                    {loading ? (
                        [1,2,3].map(i => <div key={i} className="h-16 glass-panel rounded-xl animate-pulse" />)
                    ) : activeMembers.length > 0 ? (
                        activeMembers.map((member, i) => (
                            <motion.div 
                                key={member.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00ff88]/20 to-[#00d4ff]/20 flex items-center justify-center border border-white/10 group-hover:border-[#00ff88]/40 transition-colors">
                                        <Users size={20} className="text-[#00ff88]" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white tracking-wide">{member.name}</p>
                                        <p className="text-[10px] text-[#8892a4] font-medium uppercase tracking-widest">Active • Elite Plan</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-bold text-[#8892a4] uppercase tracking-widest mb-1">Check-in</p>
                                    <p className="text-xs font-black text-white">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="py-10 text-center">
                            <p className="text-[#8892a4] text-xs font-bold uppercase tracking-widest">No active operatives recorded today</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StaffDashboard;
