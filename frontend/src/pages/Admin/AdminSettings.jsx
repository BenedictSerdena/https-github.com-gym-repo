import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Upload, Save, Zap, Image as ImageIcon, ShieldCheck } from 'lucide-react';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const AdminSettings = () => {
    const [gcashQr, setGcashQr] = useState(null);
    const [preview, setPreview] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [currentQrPath, setCurrentQrPath] = useState(null);

    useEffect(() => {
        fetchCurrentSettings();
    }, []);

    const fetchCurrentSettings = async () => {
        try {
            const response = await axios.get('/settings/gcash-qr');
            setCurrentQrPath(response.data.path);
        } catch (error) {
            console.error("Error fetching settings", error);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setGcashQr(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!gcashQr) {
            toast.info('No changes to synchronize');
            return;
        }

        setIsSubmitting(true);
        const formData = new FormData();
        formData.append('gcash_qr', gcashQr);

        try {
            await axios.post('/settings', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('System parameters synchronized successfully');
            fetchCurrentSettings();
            setGcashQr(null);
            setPreview(null);
        } catch (error) {
            toast.error('Synchronization failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <header>
                <h2 className="text-3xl font-black uppercase tracking-widest text-white mb-1">System Core</h2>
                <p className="text-[#00d4ff]/60 text-sm tracking-widest uppercase font-medium">Global Parameter Configuration</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-panel p-10 rounded-[2.5rem] border border-white/5 space-y-8"
                    >
                        <div>
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white mb-6 flex items-center gap-2">
                                <CreditCard size={18} className="text-[#00ff88]" /> Payment Infrastructure
                            </h3>
                            <div className="space-y-6">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Active GCash QR Code</label>
                                    <div className="flex flex-col sm:flex-row items-center gap-8 p-6 bg-white/5 rounded-2xl border border-white/10">
                                        <div className="w-40 h-40 bg-white rounded-xl p-1 shrink-0 overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                                            {(preview || currentQrPath) ? (
                                                <img 
                                                    src={preview || `http://localhost:8000/storage/${currentQrPath}`} 
                                                    alt="GCash QR" 
                                                    className="w-full h-full object-contain"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                                                    <ImageIcon size={32} />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 space-y-4 text-center sm:text-left">
                                            <p className="text-xs text-[#8892a4] leading-relaxed">
                                                The GCash QR code will be displayed to all customers during the checkout protocol. Ensure the QR is clear and valid.
                                            </p>
                                            <label className="inline-flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] cursor-pointer hover:bg-white/20 transition-all border border-white/5">
                                                <Upload size={14} /> Upload New QR
                                                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end pt-8 border-t border-white/5">
                            <button
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                                className="bg-[#00d4ff] text-black px-10 py-4 rounded-xl font-black uppercase tracking-widest text-xs flex items-center gap-2 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all disabled:opacity-50"
                            >
                                {isSubmitting ? <Zap className="animate-spin" size={18} /> : <Save size={18} />}
                                Synchronize System
                            </button>
                        </div>
                    </motion.div>
                </div>

                <div className="space-y-6">
                    <div className="glass-panel p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-[#00ff88]/5 to-transparent">
                        <ShieldCheck className="text-[#00ff88] mb-4" size={32} />
                        <h4 className="text-xs font-black uppercase tracking-widest text-white mb-2">Protocol Integrity</h4>
                        <p className="text-[10px] text-[#8892a4] leading-relaxed uppercase tracking-wider font-bold">
                            All global parameters are stored in the secure core database. Synchronization is instant across all operative portals.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
