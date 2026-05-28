import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Check, Zap, Rocket, CreditCard, ArrowRight, ShieldCheck } from 'lucide-react';
import axios from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const RenewMembership = () => {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const navigate = useNavigate();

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

    const handlePurchase = async () => {
        if (!selectedPlan) return;
        
        try {
            // Mocking the creation of a membership and a payment
            const startDate = new Date();
            const endDate = new Date();
            endDate.setDate(startDate.getDate() + selectedPlan.duration_days);

            const membershipResponse = await axios.post('/memberships', {
                user_id: 1, // This should come from auth, but the controller handles it or we mock it
                plan_id: selectedPlan.id,
                start_date: startDate.toISOString().split('T')[0],
                end_date: endDate.toISOString().split('T')[0]
            });

            await axios.post('/payments', {
                membership_id: membershipResponse.data.id,
                amount: selectedPlan.price,
                payment_method: 'gcash',
                transaction_id: `TX-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
            });

            toast.success("MEMBERSHIP INITIALIZED SUCCESSFULY", {
                className: 'glass-panel border-b-2 border-[#00ff88]',
                bodyClassName: 'font-black uppercase tracking-widest text-xs text-white'
            });
            navigate('/customer/membership');
        } catch (error) {
            toast.error("MISSION INITIALIZATION FAILED");
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-12 py-6">
            <header className="text-center space-y-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-block p-4 rounded-[2rem] bg-[#00ff88]/10 border border-[#00ff88]/20 mb-4"
                >
                    <Rocket className="text-[#00ff88]" size={32} />
                </motion.div>
                <h2 className="text-5xl font-black uppercase tracking-[0.3em] text-white">Select Protocol</h2>
                <p className="text-[#8892a4] text-sm font-bold uppercase tracking-[0.2em] max-w-xl mx-auto">Elevate your physical form. Choose the access level that aligns with your evolution objectives.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {loading ? (
                    [1,2,3].map(i => <div key={i} className="h-[500px] glass-panel rounded-[3rem] animate-pulse" />)
                ) : plans.map((plan, i) => (
                    <motion.div 
                        key={plan.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        onClick={() => setSelectedPlan(plan)}
                        className={`glass-panel p-10 rounded-[3rem] border transition-all cursor-pointer relative overflow-hidden group ${
                            selectedPlan?.id === plan.id 
                            ? 'border-[#00ff88] shadow-[0_0_40px_rgba(0,255,136,0.2)] bg-[#00ff88]/5' 
                            : 'border-white/5 hover:border-white/20'
                        }`}
                    >
                        {selectedPlan?.id === plan.id && (
                            <div className="absolute top-8 right-8">
                                <Check className="text-[#00ff88]" size={24} />
                            </div>
                        )}

                        <div className="space-y-6">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all ${
                                selectedPlan?.id === plan.id ? 'bg-[#00ff88] text-black border-transparent' : 'bg-white/5 text-[#8892a4] border-white/10 group-hover:text-white'
                            }`}>
                                <ShieldCheck size={28} />
                            </div>

                            <div>
                                <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-black text-white">₱{parseFloat(plan.price).toLocaleString()}</span>
                                    <span className="text-[#8892a4] text-[10px] font-black uppercase tracking-[0.2em]">/ {plan.duration_days} DAYS</span>
                                </div>
                            </div>

                            <ul className="space-y-4 py-8 border-y border-white/5">
                                {[
                                    'Full Access To All Zones',
                                    'Advanced Bio-Tracking',
                                    'Operative Dashboard',
                                    'Zero-G Training Access'
                                ].map((feature, j) => (
                                    <li key={j} className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#8892a4]">
                                        <div className={`w-1.5 h-1.5 rounded-full ${selectedPlan?.id === plan.id ? 'bg-[#00ff88]' : 'bg-white/20'}`} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="pt-4">
                                <button 
                                    className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all ${
                                        selectedPlan?.id === plan.id 
                                        ? 'bg-[#00ff88] text-black shadow-[0_0_20px_rgba(0,255,136,0.3)]' 
                                        : 'bg-white/5 text-white/40 hover:bg-white/10 group-hover:text-white'
                                    }`}
                                >
                                    {selectedPlan?.id === plan.id ? 'SELECTED PROTOCOL' : 'CHOOSE PLAN'}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {selectedPlan && (
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="fixed bottom-12 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6 z-50"
                >
                    <div className="glass-panel p-6 rounded-[2.5rem] border border-[#00d4ff]/30 shadow-[0_0_50px_rgba(0,212,255,0.2)] bg-black/80 backdrop-blur-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-[#00d4ff]/20 border border-[#00d4ff]/30 flex items-center justify-center">
                                <CreditCard className="text-[#00d4ff]" size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Ready to Deploy</p>
                                <p className="text-lg font-black text-white uppercase tracking-widest">{selectedPlan.name} • ₱{parseFloat(selectedPlan.price).toLocaleString()}</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => navigate('/customer/checkout', { state: { plan: selectedPlan } })}
                            className="w-full sm:w-auto bg-[#00d4ff] text-black px-10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] transition-all flex items-center justify-center gap-2"
                        >
                            FINALIZE PROTOCOL <ArrowRight size={18} />
                        </button>
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default RenewMembership;
