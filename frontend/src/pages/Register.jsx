import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Phone, ArrowRight, Rocket, Shield } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { toast } from 'react-toastify';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: ''
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('/register', formData);
            toast.success('Protocol Initialized! Welcome Operative.');
            navigate('/login');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Initialization failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#080810] flex items-center justify-center p-6 selection:bg-[#00d4ff] selection:text-black">
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#00d4ff]/10 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#00ff88]/10 rounded-full blur-[100px] animate-pulse" style={{animationDuration: '10s'}} />
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-xl relative z-10"
            >
                <div className="glass-panel p-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent opacity-30" />
                    
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 border border-white/10 mb-6 group hover:border-[#00ff88]/50 transition-all duration-500">
                            <Rocket className="text-[#00ff88] group-hover:scale-110 transition-transform" size={32} />
                        </div>
                        <h2 className="text-3xl font-black text-white uppercase tracking-widest mb-2">Initialize Protocol</h2>
                        <p className="text-[#8892a4] text-[10px] font-black uppercase tracking-[0.3em]">Begin your physical evolution</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4] ml-1">Full Identity</label>
                                <div className="relative group">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-[#00d4ff] transition-colors" size={18} />
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        className="w-full bg-[#12121a] border border-white/5 rounded-2xl pl-12 pr-5 py-4 text-white focus:outline-none focus:border-[#00d4ff] transition-all font-medium text-sm"
                                        placeholder="Name"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4] ml-1">Contact Vector</label>
                                <div className="relative group">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-[#00ff88] transition-colors" size={18} />
                                    <input
                                        type="text"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                        className="w-full bg-[#12121a] border border-white/5 rounded-2xl pl-12 pr-5 py-4 text-white focus:outline-none focus:border-[#00ff88] transition-all font-medium text-sm"
                                        placeholder="Number"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4] ml-1">Gmail / Username</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-[#00d4ff] transition-colors" size={18} />
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className="w-full bg-[#12121a] border border-white/5 rounded-2xl pl-12 pr-5 py-4 text-white focus:outline-none focus:border-[#00d4ff] transition-all font-medium text-sm"
                                    placeholder="operative@gmail.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4] ml-1">Access Key</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-white transition-colors" size={18} />
                                    <input
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                                        className="w-full bg-[#12121a] border border-white/5 rounded-2xl pl-12 pr-5 py-4 text-white focus:outline-none focus:border-white/20 transition-all font-medium text-sm"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4] ml-1">Verify Key</label>
                                <div className="relative group">
                                    <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-white transition-colors" size={18} />
                                    <input
                                        type="password"
                                        value={formData.password_confirmation}
                                        onChange={(e) => setFormData({...formData, password_confirmation: e.target.value})}
                                        className="w-full bg-[#12121a] border border-white/5 rounded-2xl pl-12 pr-5 py-4 text-white focus:outline-none focus:border-white/20 transition-all font-medium text-sm"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-[#00d4ff] to-[#00ff88] text-black py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                        >
                            {loading ? "INITIALIZING..." : (
                                <>ESTABLISH IDENTITY <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} /></>
                            )}
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-white/5 text-center">
                        <p className="text-[#8892a4] text-[10px] font-black uppercase tracking-widest">
                            Already an operative? <Link to="/login" className="text-[#00d4ff] hover:text-white transition-colors ml-2">Access Portal</Link>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
