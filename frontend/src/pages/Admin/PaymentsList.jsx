import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, ArrowDownRight, ArrowUpRight, DollarSign, User, ExternalLink, Filter, Upload } from 'lucide-react';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const PaymentsList = () => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPayments();
    }, []);

    const fetchPayments = async () => {
        try {
            const response = await axios.get('/payments');
            setPayments(response.data);
        } catch (error) {
            console.error("Error fetching payments", error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return 'text-[#00ff88] bg-[#00ff88]/10 border-[#00ff88]/20';
            case 'pending': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
            case 'failed': return 'text-red-500 bg-red-500/10 border-red-500/20';
            default: return 'text-[#8892a4] bg-white/5 border-white/10';
        }
    };

    const [selectedPayment, setSelectedPayment] = useState(null);

    const handleUpdateStatus = async (paymentId, newStatus) => {
        try {
            await axios.put(`/payments/${paymentId}`, { status: newStatus });
            toast.success(`Transaction ${newStatus.toUpperCase()} successfully`);
            fetchPayments();
            setSelectedPayment(null);
        } catch (error) {
            toast.error('Status update failed');
        }
    };

    return (
        <div className="space-y-6">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-black uppercase tracking-widest text-white mb-1">Financial Log</h2>
                    <p className="text-purple-500/60 text-sm tracking-widest uppercase font-medium">Transaction History Active</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 glass-panel px-4 py-2.5 rounded-xl font-bold uppercase tracking-widest text-[10px] text-[#8892a4] hover:text-white transition-all">
                        <Filter size={14} /> Filter
                    </button>
                    <button className="flex items-center gap-2 bg-purple-600/20 text-purple-400 border border-purple-600/30 px-4 py-2.5 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-purple-600/30 transition-all">
                        Export CSV
                    </button>
                </div>
            </header>

            <div className="glass-panel rounded-2xl overflow-hidden border border-white/5">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/10">
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#8892a4]">Transaction ID</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#8892a4]">Operative</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#8892a4]">Amount</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#8892a4]">Method</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#8892a4]">Status</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#8892a4]">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                [1,2,3,4,5].map(i => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan="6" className="px-6 py-8 h-16 bg-white/5" />
                                    </tr>
                                ))
                            ) : payments.length > 0 ? (
                                payments.map((payment, i) => (
                                    <motion.tr 
                                        key={payment.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="hover:bg-white/[0.02] transition-colors group"
                                    >
                                        <td className="px-6 py-4">
                                            <span className="text-xs font-mono font-bold text-white tracking-widest">{payment.transaction_id || `TX-${payment.id.toString().padStart(6, '0')}`}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-xs font-bold text-white/80">{payment.user?.name}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm font-black text-white">₱{parseFloat(payment.amount).toLocaleString()}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">{payment.payment_method}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${getStatusColor(payment.status)}`}>
                                                {payment.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button 
                                                onClick={() => setSelectedPayment(payment)}
                                                className="p-2 text-[#8892a4] hover:text-white hover:bg-white/5 rounded-lg transition-all"
                                            >
                                                <ExternalLink size={14} />
                                            </button>
                                        </td>
                                    </motion.tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-[#8892a4] text-xs font-bold uppercase">No logs</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Proof Modal */}
            {selectedPayment && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-panel max-w-lg w-full p-8 rounded-[2rem] border border-white/10 space-y-6"
                    >
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-black text-white uppercase tracking-widest">Transaction Proof</h3>
                            <button onClick={() => setSelectedPayment(null)} className="text-[#8892a4] hover:text-white">✕</button>
                        </div>

                        <div className="aspect-video w-full bg-black/20 rounded-xl overflow-hidden border border-white/5">
                            {selectedPayment.payment_proof ? (
                                <img 
                                    src={`http://localhost:8000/storage/${selectedPayment.payment_proof}`} 
                                    alt="Payment Proof" 
                                    className="w-full h-full object-contain cursor-zoom-in"
                                    onClick={() => window.open(`http://localhost:8000/storage/${selectedPayment.payment_proof}`, '_blank')}
                                />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center opacity-20">
                                    <Upload size={48} className="mb-2" />
                                    <p className="text-[10px] font-black uppercase">No proof uploaded</p>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button 
                                onClick={() => handleUpdateStatus(selectedPayment.id, 'failed')}
                                className="w-full py-4 rounded-xl border border-red-500/30 text-red-500 font-black uppercase tracking-widest text-[10px] hover:bg-red-500/10 transition-all"
                            >
                                Reject Transaction
                            </button>
                            <button 
                                onClick={() => handleUpdateStatus(selectedPayment.id, 'completed')}
                                className="w-full py-4 rounded-xl bg-[#00ff88] text-black font-black uppercase tracking-widest text-[10px] hover:shadow-[0_0_20px_rgba(0,255,136,0.3)] transition-all"
                            >
                                Confirm Payment
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default PaymentsList;
