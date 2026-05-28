import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Calendar, Clock, Shield, CheckCircle, ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from '../../api/axios';

const MyMembership = () => {
    const [membership, setMembership] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMembership();
    }, []);

    const fetchMembership = async () => {
        try {
            const response = await axios.get('/memberships');
            // Assuming the first active one for now
            setMembership(response.data[0] || null);
        } catch (error) {
            console.error("Error fetching membership", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <header>
                <h2 className="text-3xl font-black uppercase tracking-widest text-white mb-1">Membership Status</h2>
                <p className="text-[#00d4ff]/60 text-sm tracking-widest uppercase font-medium">Credential Management</p>
            </header>

            {loading ? (
                <div className="h-96 glass-panel rounded-3xl animate-pulse flex items-center justify-center">
                    <Zap className="text-[#00d4ff]/20" size={48} />
                </div>
            ) : membership ? (
                <div className="space-y-8">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-panel p-10 rounded-[2.5rem] border border-white/10 relative overflow-hidden"
                    >
                        {/* Status Badge */}
                        <div className="absolute top-8 right-8">
                            <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#00ff88]/10 text-[#00ff88] text-xs font-black uppercase tracking-widest border border-[#00ff88]/20 shadow-[0_0_15px_rgba(0,255,136,0.1)]">
                                <CheckCircle size={14} /> ACTIVE PROTOCOL
                            </span>
                        </div>

                        <div className="flex flex-col md:flex-row gap-12 items-center">
                            <div className="relative">
                                <div className="w-48 h-48 rounded-[2rem] bg-gradient-to-br from-[#00d4ff] to-[#00ff88] p-[2px]">
                                    <div className="w-full h-full rounded-[1.9rem] bg-[#0a0a0f] flex flex-col items-center justify-center p-6 text-center">
                                        <Shield className="text-[#00d4ff] mb-4" size={40} />
                                        <h3 className="text-sm font-black text-white uppercase tracking-widest leading-tight">Elite Annual Operative</h3>
                                    </div>
                                </div>
                                <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-[#12121a] rounded-2xl border border-white/10 flex items-center justify-center shadow-2xl">
                                    <Rocket size={24} className="text-[#00ff88]" />
                                </div>
                            </div>

                            <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Deployment Plan</p>
                                    <p className="text-xl font-bold text-white uppercase tracking-wider">{membership.plan?.name || "Premium Access"}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Status Code</p>
                                    <p className="text-xl font-bold text-[#00ff88] uppercase tracking-wider">{membership.status}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Mission Start</p>
                                    <p className="text-sm font-bold text-white uppercase tracking-widest">{new Date(membership.start_date).toLocaleDateString()}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Mission End</p>
                                    <p className="text-sm font-bold text-white uppercase tracking-widest">{new Date(membership.end_date).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                                    <Clock className="text-purple-500" size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Next Renewal</p>
                                    <p className="text-xs font-bold text-white">Remaining: 242 Mission Cycles</p>
                                </div>
                            </div>
                            <Link to="/customer/renew" className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-[#00ff88] transition-all">
                                Update Protocol
                            </Link>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="glass-panel p-8 rounded-[2rem] border border-white/5">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#00d4ff] mb-6">Access Privileges</h3>
                            <ul className="space-y-4">
                                {['Zero-Gravity Training Area', 'Biometric Recovery Suite', 'Quantum Performance Analysis', 'Elite Operative Lounge'].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-white/80">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88]" />
                                        <span className="text-xs font-bold uppercase tracking-widest">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="glass-panel p-8 rounded-[2rem] border border-white/5 bg-gradient-to-br from-purple-600/10 to-transparent">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-purple-400 mb-6">Mission History</h3>
                            <div className="space-y-4">
                                {[1, 2].map(i => (
                                    <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                                        <div className="flex items-center gap-3">
                                            <CreditCard className="text-[#8892a4]" size={16} />
                                            <span className="text-[10px] font-bold text-white uppercase tracking-widest">Renewal TX-84920</span>
                                        </div>
                                        <span className="text-[10px] font-black text-[#00ff88] uppercase tracking-widest">₱2,500</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel p-16 rounded-[2.5rem] border border-dashed border-white/10 text-center"
                >
                    <Shield className="text-[#8892a4]/20 mx-auto mb-6" size={64} />
                    <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-4">No Active Protocol</h3>
                    <p className="text-[#8892a4] font-medium mb-10 max-w-md mx-auto">Your system credentials have not been initialized. Select a plan to begin your evolution.</p>
                    <Link to="/customer/renew" className="inline-flex items-center gap-2 bg-[#00d4ff] text-black px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] transition-all">
                        SELECT PLAN <ArrowRight size={18} />
                    </Link>
                </motion.div>
            )}
        </div>
    );
};

export default MyMembership;
