import React, { useState, useContext, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Shield, Save, Lock, Zap } from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';
import axios from '../api/axios';
import { toast } from 'react-toastify';

const Profile = () => {
    const { user, setUser } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        password: '',
        password_confirmation: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (user) {
            setFormData({
                ...formData,
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                address: user.address || ''
            });
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const response = await axios.put('/profile', formData);
            setUser(response.data.user);
            toast.success('System credentials updated successfully');
            setFormData({ ...formData, password: '', password_confirmation: '' });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Update failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            <header>
                <h2 className="text-3xl font-black uppercase tracking-widest text-white mb-1">Identity Module</h2>
                <p className="text-[#00d4ff]/60 text-sm tracking-widest uppercase font-medium">Manage System Credentials</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Card */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-panel p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center relative overflow-hidden"
                >
                    <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#00d4ff]/10 to-transparent" />
                    <div className="relative mb-6">
                        <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-[#00d4ff] to-[#00ff88] p-1 shadow-[0_0_30px_rgba(0,212,255,0.2)]">
                            <div className="w-full h-full rounded-[1.4rem] bg-[#0a0a0f] flex items-center justify-center">
                                <User size={48} className="text-[#00d4ff]" />
                            </div>
                        </div>
                        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#080810] rounded-xl border border-white/10 flex items-center justify-center shadow-2xl">
                            <Shield size={18} className="text-[#00ff88]" />
                        </div>
                    </div>

                    <h3 className="text-xl font-black text-white uppercase tracking-wider">{user?.name}</h3>
                    <p className="text-[10px] font-black text-[#00ff88] uppercase tracking-[0.3em] mt-1 mb-6">{user?.role} Access Level</p>
                    
                    <div className="w-full space-y-4 pt-6 border-t border-white/5">
                        <div className="flex items-center gap-3 text-left">
                            <Mail size={16} className="text-[#8892a4]" />
                            <span className="text-xs text-white/80 truncate">{user?.email}</span>
                        </div>
                        {user?.phone && (
                            <div className="flex items-center gap-3 text-left">
                                <Phone size={16} className="text-[#8892a4]" />
                                <span className="text-xs text-white/80">{user?.phone}</span>
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Edit Form */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-2 glass-panel p-10 rounded-3xl border border-white/5"
                >
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Full Name</label>
                                <div className="relative group">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-[#00d4ff] transition-colors" size={18} />
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        className="w-full bg-[#12121a] border border-white/5 rounded-xl pl-12 pr-5 py-4 text-white focus:outline-none focus:border-[#00d4ff] transition-all font-medium"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Email Identity</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-[#00d4ff] transition-colors" size={18} />
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        className="w-full bg-[#12121a] border border-white/5 rounded-xl pl-12 pr-5 py-4 text-white focus:outline-none focus:border-[#00d4ff] transition-all font-medium"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Contact Vector</label>
                                <div className="relative group">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-[#00d4ff] transition-colors" size={18} />
                                    <input
                                        type="text"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                        className="w-full bg-[#12121a] border border-white/5 rounded-xl pl-12 pr-5 py-4 text-white focus:outline-none focus:border-[#00d4ff] transition-all font-medium"
                                        placeholder="+63 900 000 0000"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Home Base</label>
                                <div className="relative group">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-[#00d4ff] transition-colors" size={18} />
                                    <input
                                        type="text"
                                        value={formData.address}
                                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                                        className="w-full bg-[#12121a] border border-white/5 rounded-xl pl-12 pr-5 py-4 text-white focus:outline-none focus:border-[#00d4ff] transition-all font-medium"
                                        placeholder="Quezon City, Philippines"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-white/5">
                            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-6 flex items-center gap-2">
                                <Lock size={14} className="text-[#00ff88]" /> Security Override
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">New Password</label>
                                    <input
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                                        className="w-full bg-[#12121a] border border-white/5 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#00ff88] transition-all font-medium"
                                        placeholder="Leave blank to keep current"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Confirm Password</label>
                                    <input
                                        type="password"
                                        value={formData.password_confirmation}
                                        onChange={(e) => setFormData({...formData, password_confirmation: e.target.value})}
                                        className="w-full bg-[#12121a] border border-white/5 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#00ff88] transition-all font-medium"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end pt-6">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-[#00d4ff] text-black px-10 py-4 rounded-xl font-black uppercase tracking-widest text-xs flex items-center gap-2 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all disabled:opacity-50"
                            >
                                {isSubmitting ? <Zap className="animate-spin" size={18} /> : <Save size={18} />}
                                Synchronize Identity
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Profile;
