import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Upload, Shield, Zap, ArrowLeft, CheckCircle, Rocket } from 'lucide-react';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const Checkout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { plan } = location.state || {};
    const [gcashQr, setGcashQr] = useState(null);
    const [file, setFile] = useState(null);
    const [transactionId, setTransactionId] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!plan) {
            navigate('/customer/renew');
            return;
        }
        fetchGcashQr();
    }, [plan]);

    const fetchGcashQr = async () => {
        try {
            const response = await axios.get('/settings/gcash-qr');
            setGcashQr(response.data.path);
        } catch (error) {
            console.error("Error fetching GCash QR", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            toast.error('Please upload your transaction proof');
            return;
        }
        if (!transactionId) {
            toast.error('Please enter the GCash Reference Number');
            return;
        }

        setIsSubmitting(true);
        const formData = new FormData();
        formData.append('plan_id', plan.id);
        formData.append('payment_proof', file);
        formData.append('amount', plan.price);
        formData.append('payment_method', 'gcash');
        formData.append('transaction_id', transactionId);

        try {
            await axios.post('/payments', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('Protocol initiation proof submitted! Awaiting Admin verification.');
            navigate('/customer/membership');
        } catch (error) {
            toast.error('Submission failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            <button 
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-[#8892a4] hover:text-white transition-colors text-xs font-black uppercase tracking-widest"
            >
                <ArrowLeft size={16} /> Back to Plans
            </button>

            <header>
                <h2 className="text-3xl font-black uppercase tracking-widest text-white mb-1">Transaction Protocol</h2>
                <p className="text-[#00ff88]/60 text-sm tracking-widest uppercase font-medium">Verify Mission Deployment</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Plan Summary */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel p-8 rounded-3xl border border-white/5 space-y-8"
                >
                    <div className="space-y-4">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#00d4ff]">Selected Protocol</h3>
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 w-16 h-16 bg-[#00d4ff]/10 rounded-full blur-xl" />
                            <h4 className="text-2xl font-black text-white uppercase mb-1">{plan?.name}</h4>
                            <p className="text-sm font-bold text-[#8892a4] uppercase tracking-widest">{plan?.duration_days} Day Mission</p>
                            <div className="mt-6 flex items-baseline gap-1">
                                <span className="text-3xl font-black text-[#00ff88]">₱{plan?.price.toLocaleString()}</span>
                                <span className="text-[10px] text-[#8892a4] font-black uppercase tracking-widest">Total Credits</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 pt-8 border-t border-white/5">
                        <div className="flex items-center gap-4 text-white/60">
                            <Shield className="text-[#00ff88]" size={20} />
                            <p className="text-xs font-medium tracking-wide">Encrypted Transaction Protocol</p>
                        </div>
                        <div className="flex items-center gap-4 text-white/60">
                            <CheckCircle className="text-[#00d4ff]" size={20} />
                            <p className="text-xs font-medium tracking-wide">Manual Admin Verification</p>
                        </div>
                    </div>
                </motion.div>

                {/* GCash Payment */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-panel p-8 rounded-3xl border border-white/5 space-y-8"
                >
                    <div className="text-center space-y-4">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#00ff88]">Scan to Pay (GCash)</h3>
                        <div className="mx-auto w-48 h-48 bg-white rounded-2xl p-2 shadow-[0_0_40px_rgba(255,255,255,0.1)]">
                            {gcashQr ? (
                                <img src={`http://localhost:8000/storage/${gcashQr}`} alt="GCash QR" className="w-full h-full object-contain" />
                            ) : (
                                <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                                    <CreditCard size={48} />
                                </div>
                            )}
                        </div>
                        <p className="text-[10px] text-[#8892a4] font-bold uppercase tracking-widest">Use GCash App to scan and pay</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 pt-8 border-t border-white/5">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">GCash Reference Number</label>
                            <input 
                                type="text" 
                                value={transactionId}
                                onChange={(e) => setTransactionId(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#00ff88] transition-all"
                                placeholder="Ref No. (e.g. 9012...)"
                                required
                            />
                        </div>

                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Upload Proof of Transaction</label>
                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/10 rounded-2xl cursor-pointer hover:bg-white/5 transition-all group">
                                {file ? (
                                    <div className="flex flex-col items-center gap-2">
                                        <CheckCircle className="text-[#00ff88]" />
                                        <span className="text-xs text-white font-bold">{file.name}</span>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center gap-2">
                                        <Upload className="text-[#8892a4] group-hover:text-white transition-colors" />
                                        <span className="text-xs text-[#8892a4] group-hover:text-white transition-colors">Choose Image</span>
                                    </div>
                                )}
                                <input type="file" className="hidden" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-[#00ff88] text-black py-4 rounded-xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,255,136,0.3)] transition-all disabled:opacity-50"
                        >
                            {isSubmitting ? <Zap className="animate-spin" size={18} /> : <Rocket size={18} />}
                            Synchronize Payment
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Checkout;
