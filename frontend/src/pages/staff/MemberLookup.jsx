import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, Shield, ShieldAlert, CheckCircle, XCircle, Zap, Mail, Calendar } from 'lucide-react';
import axios from '../../api/axios';

const MemberLookup = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [member, setMember] = useState(null);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchTerm) return;
        
        setLoading(true);
        setSearched(true);
        try {
            // Mocking lookup for now - in real app, filter customers by email or ID
            const response = await axios.get('/customers');
            const found = response.data.find(u => 
                u.email.toLowerCase() === searchTerm.toLowerCase() || 
                u.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setMember(found || null);
        } catch (error) {
            console.error("Lookup error", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-10 py-6">
            <div className="text-center space-y-2">
                <h2 className="text-4xl font-black uppercase tracking-[0.3em] text-white">Operative Lookup</h2>
                <p className="text-[#00d4ff]/60 text-xs font-bold uppercase tracking-[0.2em]">Validate Status & Credentials</p>
            </div>

            <form onSubmit={handleSearch} className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#00d4ff]/20 to-purple-600/20 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative flex gap-2 p-2 glass-panel rounded-2xl border border-white/10">
                    <div className="flex-1 relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="text-[#00d4ff]/40" size={20} />
                        </div>
                        <input 
                            type="text" 
                            placeholder="EMAIL OR OPERATIVE NAME..." 
                            className="w-full bg-transparent border-none rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none placeholder:text-white/20 tracking-widest text-sm font-bold"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button 
                        type="submit"
                        className="bg-[#00d4ff] text-black px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-[#00d4ff]/80 transition-all active:scale-95"
                    >
                        Search
                    </button>
                </div>
            </form>

            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div 
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center py-20 space-y-4"
                    >
                        <div className="w-12 h-12 border-4 border-[#00d4ff] border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-[#8892a4] text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">Scanning Database...</p>
                    </motion.div>
                ) : member ? (
                    <motion.div 
                        key="member"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="glass-panel p-8 rounded-3xl border border-white/10 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-6">
                            <Zap className="text-[#00ff88]/20" size={120} />
                        </div>

                        <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                            <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-[#00d4ff]/20 to-purple-600/20 border border-white/10 flex items-center justify-center">
                                <User size={48} className="text-[#00d4ff]" />
                            </div>
                            
                            <div className="flex-1 space-y-6 w-full">
                                <div>
                                    <h3 className="text-3xl font-black text-white uppercase tracking-wider mb-1">{member.name}</h3>
                                    <div className="flex items-center gap-2 text-[#8892a4]">
                                        <Mail size={14} />
                                        <span className="text-[10px] font-bold uppercase tracking-widest">{member.email}</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-4">
                                        <Shield className="text-[#00ff88]" size={20} />
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-[#8892a4] mb-1">Status</p>
                                            <p className="text-xs font-black text-[#00ff88] uppercase tracking-widest">ACTIVE PROTOCOL</p>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-4">
                                        <Calendar className="text-[#00d4ff]" size={20} />
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-[#8892a4] mb-1">Expiring In</p>
                                            <p className="text-xs font-black text-white uppercase tracking-widest">24 DAYS</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 flex gap-3">
                                    <button className="flex-1 bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/20 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-[#00ff88]/20 transition-all">
                                        Check-in Operative
                                    </button>
                                    <button className="glass-panel text-white py-4 px-6 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all">
                                        View Log
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ) : searched && (
                    <motion.div 
                        key="notfound"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-panel p-12 rounded-3xl border border-red-500/20 text-center"
                    >
                        <ShieldAlert className="text-red-500/40 mx-auto mb-4" size={48} />
                        <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2">Operative Not Found</h3>
                        <p className="text-[#8892a4] text-xs font-bold uppercase tracking-widest">No matching credentials in system</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MemberLookup;
