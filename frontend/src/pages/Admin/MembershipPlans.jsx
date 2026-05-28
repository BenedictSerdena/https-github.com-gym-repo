import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Shield, Calendar, DollarSign, Clock, X, Check } from 'lucide-react';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const MembershipPlans = () => {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPlan, setEditingPlan] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        type: 'monthly',
        price: '',
        duration_days: ''
    });

    useEffect(() => {
        fetchPlans();
    }, []);

    const fetchPlans = async () => {
        try {
            const response = await axios.get('/membership-plans');
            setPlans(response.data);
        } catch (error) {
            console.error("Error fetching plans", error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (plan = null) => {
        if (plan) {
            setEditingPlan(plan);
            setFormData({
                name: plan.name,
                type: plan.type || 'monthly',
                price: plan.price,
                duration_days: plan.duration_days
            });
        } else {
            setEditingPlan(null);
            setFormData({ name: '', type: 'monthly', price: '', duration_days: '' });
        }
        setIsModalOpen(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (editingPlan) {
                await axios.put(`/membership-plans/${editingPlan.id}`, formData);
                toast.success('Protocol updated successfully');
            } else {
                await axios.post('/membership-plans', formData);
                toast.success('New protocol initialized');
            }
            fetchPlans();
            setIsModalOpen(false);
        } catch (error) {
            toast.error('Mission failed. Please check parameters.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Terminate this protocol permanently?')) return;
        try {
            await axios.delete(`/membership-plans/${id}`);
            toast.success('Protocol terminated');
            fetchPlans();
        } catch (error) {
            toast.error('Termination failed');
        }
    };

    return (
        <div className="space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-black uppercase tracking-widest text-white mb-1">Access Levels</h2>
                    <p className="text-[#00ff88]/60 text-sm tracking-widest uppercase font-medium">Protocol Configuration</p>
                </div>
                <button 
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 bg-[#00ff88] text-black px-6 py-3 rounded-xl font-black uppercase tracking-widest text-xs hover:shadow-[0_0_20px_rgba(0,255,136,0.4)] transition-all transform active:scale-95"
                >
                    <Plus size={18} /> New Protocol
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    [1,2,3].map(i => (
                        <div key={i} className="glass-panel h-64 rounded-2xl animate-pulse bg-white/5" />
                    ))
                ) : plans.length > 0 ? (
                    plans.map((plan, i) => (
                        <motion.div 
                            key={plan.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-[#00ff88]/50 transition-all group relative overflow-hidden"
                        >
                            <div className="absolute -right-12 -top-12 w-32 h-32 bg-[#00ff88]/5 rounded-full blur-3xl group-hover:bg-[#00ff88]/10 transition-all" />
                            
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-[#00ff88]/20 transition-all">
                                    <Shield className="text-[#00ff88]" size={24} />
                                </div>
                                <div className="flex gap-2">
                                    <button 
                                        onClick={() => handleOpenModal(plan)}
                                        className="p-2 text-[#8892a4] hover:text-[#00d4ff] transition-colors"
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(plan.id)}
                                        className="p-2 text-[#8892a4] hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            <h3 className="text-xl font-black text-white uppercase tracking-wider mb-2">{plan.name}</h3>
                            <div className="flex items-baseline gap-1 mb-2">
                                <span className="text-3xl font-black text-[#00ff88]">₱{parseFloat(plan.price).toLocaleString()}</span>
                                <span className="text-[#8892a4] text-[10px] font-bold uppercase tracking-widest">/ {plan.duration_days} Days</span>
                            </div>
                            <p className="text-[10px] font-black uppercase text-[#00d4ff]/60 tracking-[0.2em] mb-6">{plan.type} CYCLE</p>

                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-[#8892a4]">
                                    <Clock size={14} className="text-[#00ff88]/60" />
                                    <span className="text-[10px] font-bold uppercase tracking-[0.15em]">{plan.duration_days} Day Mission Cycle</span>
                                </div>
                                <div className="flex items-center gap-3 text-[#8892a4]">
                                    <Shield size={14} className="text-[#00ff88]/60" />
                                    <span className="text-[10px] font-bold uppercase tracking-[0.15em]">Full System Access</span>
                                </div>
                            </div>
                        </motion.div>
                    ))
                ) : (
                    <div className="col-span-full py-20 glass-panel rounded-3xl text-center border-dashed border-2 border-white/10">
                        <p className="text-[#8892a4] font-black uppercase tracking-[0.3em] text-sm">No protocols initialized</p>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-[#080810]/90 backdrop-blur-sm" 
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="glass-panel w-full max-w-lg p-10 rounded-[3rem] border border-white/10 shadow-2xl relative z-10"
                        >
                            <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 text-[#8892a4] hover:text-white transition-colors">
                                <X size={24} />
                            </button>

                            <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-8">
                                {editingPlan ? 'Edit Protocol' : 'New Protocol'}
                            </h3>

                            <form onSubmit={handleSave} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Protocol Designation</label>
                                    <input 
                                        type="text" 
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#00ff88] transition-all"
                                        placeholder="e.g. Lunar Access"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Cycle Type</label>
                                    <select 
                                        value={formData.type}
                                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#00ff88] transition-all appearance-none"
                                        required
                                    >
                                        <option value="daily" className="bg-[#080810]">Daily</option>
                                        <option value="monthly" className="bg-[#080810]">Monthly</option>
                                        <option value="annual" className="bg-[#080810]">Annual</option>
                                        <option value="family" className="bg-[#080810]">Family</option>
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Price (₱)</label>
                                        <input 
                                            type="number" 
                                            value={formData.price}
                                            onChange={(e) => setFormData({...formData, price: e.target.value})}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#00ff88] transition-all"
                                            placeholder="2500"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Duration (Days)</label>
                                        <input 
                                            type="number" 
                                            value={formData.duration_days}
                                            onChange={(e) => setFormData({...formData, duration_days: e.target.value})}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#00ff88] transition-all"
                                            placeholder="30"
                                            required
                                        />
                                    </div>
                                </div>

                                <button 
                                    type="submit"
                                    className="w-full bg-[#00ff88] text-black py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:shadow-[0_0_30px_rgba(0,255,136,0.4)] transition-all flex items-center justify-center gap-2 mt-4"
                                >
                                    <Check size={18} /> {editingPlan ? 'UPDATE PROTOCOL' : 'INITIALIZE PROTOCOL'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MembershipPlans;
