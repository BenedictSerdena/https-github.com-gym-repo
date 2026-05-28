import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, Filter, MoreVertical, CheckCircle, XCircle, Clock } from 'lucide-react';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const MembersList = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [openMenu, setOpenMenu] = useState(null);

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            const response = await axios.get('/customers');
            setMembers(response.data);
        } catch (error) {
            console.error("Error fetching members", error);
        } finally {
            setLoading(false);
        }
    };

    const toggleMenu = (id) => {
        setOpenMenu(openMenu === id ? null : id);
    };

    const cancelMembership = async (membershipId) => {
        if (!window.confirm('Are you sure you want to cancel this protocol?')) return;
        try {
            await axios.post(`/memberships/${membershipId}/cancel`);
            toast.success('Protocol cancelled successfully');
            fetchMembers();
            setOpenMenu(null);
        } catch (error) {
            toast.error('Cancellation failed');
        }
    };

    const filteredMembers = members.filter(m => 
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        m.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-3xl font-black uppercase tracking-widest text-white mb-1">Members</h2>
                    <p className="text-[#00d4ff]/60 text-sm tracking-widest uppercase font-medium">Directory Management</p>
                </div>
                
                <div className="relative group max-w-md w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-[#00d4ff] transition-colors" size={20} />
                    <input 
                        type="text" 
                        placeholder="SEARCH OPERATIVES..." 
                        className="w-full bg-[#12121a]/80 border border-white/10 rounded-2xl pl-12 pr-6 py-4 text-white focus:outline-none focus:border-[#00d4ff] transition-all font-bold tracking-widest text-xs"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </header>

            <div className="glass-panel rounded-[2.5rem] border border-white/5 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.02]">
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-[#8892a4]">Member</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-[#8892a4]">Status</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-[#8892a4]">Plan</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-[#8892a4]">Joined</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-[#8892a4]">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                [1,2,3].map(i => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan="5" className="px-8 py-6"><div className="h-12 bg-white/5 rounded-xl" /></td>
                                    </tr>
                                ))
                            ) : filteredMembers.length > 0 ? (
                                filteredMembers.map((member, i) => (
                                    <motion.tr 
                                        key={member.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="group hover:bg-white/[0.02] transition-colors"
                                    >
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d4ff]/20 to-[#00ff88]/20 flex items-center justify-center border border-white/10">
                                                    <User size={18} className="text-[#00d4ff]" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-white uppercase tracking-wider">{member.name}</p>
                                                    <p className="text-[10px] text-[#8892a4] font-medium tracking-widest">{member.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            {member.memberships?.length > 0 ? (
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border ${
                                                    member.memberships[0].status === 'active' 
                                                    ? 'bg-[#00ff88]/10 text-[#00ff88] border-[#00ff88]/20' 
                                                    : 'bg-[#ff3366]/10 text-[#ff3366] border-[#ff3366]/20'
                                                }`}>
                                                    {member.memberships[0].status === 'active' ? <CheckCircle size={10} /> : <XCircle size={10} />}
                                                    {member.memberships[0].status}
                                                </span>
                                            ) : (
                                                <span className="text-[8px] font-black text-[#8892a4] uppercase tracking-widest">INACTIVE</span>
                                            )}
                                        </td>
                                        <td className="px-8 py-6 text-xs font-black text-white uppercase tracking-widest">
                                            {member.memberships?.[0]?.plan?.name || "---"}
                                        </td>
                                        <td className="px-8 py-6 text-xs font-bold text-[#8892a4] tracking-widest">
                                            {new Date(member.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-8 py-6 relative">
                                            <button 
                                                onClick={() => toggleMenu(member.id)}
                                                className="p-2 hover:bg-white/5 rounded-lg transition-all text-[#8892a4] hover:text-white"
                                            >
                                                <MoreVertical size={20} />
                                            </button>
                                            
                                            <AnimatePresence>
                                                {openMenu === member.id && (
                                                    <motion.div 
                                                        initial={{ opacity: 0, scale: 0.9, y: -10 }}
                                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                                        exit={{ opacity: 0, scale: 0.9, y: -10 }}
                                                        className="absolute right-20 top-6 w-48 glass-panel border border-white/10 rounded-xl shadow-2xl z-30 py-2"
                                                    >
                                                        <button className="w-full text-left px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#8892a4] hover:text-[#00d4ff] hover:bg-white/5 transition-all">View Details</button>
                                                        {member.memberships?.[0]?.status === 'active' && (
                                                            <button 
                                                                onClick={() => cancelMembership(member.memberships[0].id)}
                                                                className="w-full text-left px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#ff3366] hover:bg-[#ff3366]/10 transition-all"
                                                            >
                                                                Cancel Plan
                                                            </button>
                                                        )}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </td>
                                    </motion.tr>
                                ))
                            ) : (
                                <tr><td colSpan="5" className="px-8 py-20 text-center text-[#8892a4] uppercase font-black tracking-widest">No operatives found in current sector</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MembersList;
