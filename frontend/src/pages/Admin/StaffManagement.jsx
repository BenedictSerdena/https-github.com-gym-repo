import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Users, Mail, Lock, Zap, Shield, Trash2, ShieldCheck, AtSign } from 'lucide-react';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const StaffManagement = () => {
    const [staffList, setStaffList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [editingStaff, setEditingStaff] = useState(null);
    const [editFormData, setEditFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchStaff();
    }, []);

    const fetchStaff = async () => {
        try {
            const response = await axios.get('/staff');
            setStaffList(response.data);
        } catch (error) {
            console.error("Error fetching staff", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await axios.post('/admin/register-staff', formData);
            toast.success('New operative synchronized successfully');
            setFormData({ name: '', email: '', password: '' });
            fetchStaff();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Synchronization failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Terminate operative access?')) return;
        try {
            await axios.delete(`/staff/${id}`);
            toast.success('Operative access terminated');
            fetchStaff();
        } catch (error) {
            toast.error('Termination failed');
        }
    };

    const handleEdit = (staff) => {
        setEditingStaff(staff);
        setEditFormData({
            name: staff.name,
            email: staff.email,
            password: ''
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await axios.put(`/staff/${editingStaff.id}`, editFormData);
            toast.success('Operative details synchronized');
            setEditingStaff(null);
            fetchStaff();
        } catch (error) {
            toast.error('Update failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleRestore = async (id) => {
        try {
            await axios.post(`/staff/${id}/restore`);
            toast.success('Operative access restored');
            fetchStaff();
        } catch (error) {
            toast.error('Restoration failed');
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <header>
                <h2 className="text-3xl font-black uppercase tracking-widest text-white mb-1">Staff Command</h2>
                <p className="text-[#00d4ff]/60 text-sm tracking-widest uppercase font-medium">Operative Personnel Management</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Register/Edit Form */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-panel p-10 rounded-[2.5rem] border border-white/5 space-y-8"
                >
                    <div className="flex items-center gap-4 mb-2">
                        <div className={`w-12 h-12 rounded-2xl ${editingStaff ? 'bg-[#00d4ff]/10 border-[#00d4ff]/20' : 'bg-[#00ff88]/10 border-[#00ff88]/20'} flex items-center justify-center border`}>
                            {editingStaff ? <Zap className="text-[#00d4ff]" size={24} /> : <UserPlus className="text-[#00ff88]" size={24} />}
                        </div>
                        <h3 className="text-xl font-black text-white uppercase tracking-widest">
                            {editingStaff ? 'Modify Operative' : 'Register Operative'}
                        </h3>
                    </div>

                    <form onSubmit={editingStaff ? handleUpdate : handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Operative Name</label>
                            <div className="relative group">
                                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-[#00ff88] transition-colors" size={18} />
                                <input 
                                    type="text" 
                                    value={editingStaff ? editFormData.name : formData.name}
                                    onChange={(e) => editingStaff ? setEditFormData({...editFormData, name: e.target.value}) : setFormData({...formData, name: e.target.value})}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:outline-none focus:border-[#00ff88] transition-all"
                                    placeholder="Operative Designation"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Email Identity</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-[#00ff88] transition-colors" size={18} />
                                <input 
                                    type="email" 
                                    value={editingStaff ? editFormData.email : formData.email}
                                    onChange={(e) => editingStaff ? setEditFormData({...editFormData, email: e.target.value}) : setFormData({...formData, email: e.target.value})}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:outline-none focus:border-[#00ff88] transition-all"
                                    placeholder="operative@fitnespace.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">Access Key {editingStaff && '(Leave blank to keep current)'}</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892a4] group-focus-within:text-[#00ff88] transition-colors" size={18} />
                                <input 
                                    type="password" 
                                    value={editingStaff ? editFormData.password : formData.password}
                                    onChange={(e) => editingStaff ? setEditFormData({...editFormData, password: e.target.value}) : setFormData({...formData, password: e.target.value})}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:outline-none focus:border-[#00ff88] transition-all"
                                    placeholder="••••••••"
                                    required={!editingStaff}
                                />
                            </div>
                        </div>

                        <div className="flex gap-4">
                            {editingStaff && (
                                <button 
                                    type="button"
                                    onClick={() => setEditingStaff(null)}
                                    className="flex-1 border border-white/10 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/5 transition-all"
                                >
                                    Cancel
                                </button>
                            )}
                            <button 
                                type="submit"
                                disabled={isSubmitting}
                                className={`flex-[2] ${editingStaff ? 'bg-[#00d4ff]' : 'bg-[#00ff88]'} text-black py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:shadow-[0_0_30px_rgba(0,255,136,0.4)] transition-all flex items-center justify-center gap-2`}
                            >
                                {isSubmitting ? <Zap className="animate-spin" size={18} /> : (editingStaff ? <Shield size={18} /> : <ShieldCheck size={18} />)}
                                {editingStaff ? 'Update Protocol' : 'Initialize Operative'}
                            </button>
                        </div>
                    </form>
                </motion.div>

                {/* Staff List */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-panel p-10 rounded-[2.5rem] border border-white/5 flex flex-col"
                >
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-[#00d4ff]/10 flex items-center justify-center border border-[#00d4ff]/20">
                                <Users className="text-[#00d4ff]" size={24} />
                            </div>
                            <h3 className="text-xl font-black text-white uppercase tracking-widest">Operative Directory</h3>
                        </div>
                        <span className="text-[10px] font-black text-[#8892a4] uppercase tracking-[0.2em]">{staffList.length} Total Units</span>
                    </div>

                    <div className="flex-1 space-y-4 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
                        {loading ? (
                            [1,2,3].map(i => <div key={i} className="h-20 bg-white/5 rounded-2xl animate-pulse" />)
                        ) : staffList.length > 0 ? (
                            staffList.map((staff) => (
                                <div key={staff.id} className={`p-5 bg-white/[0.03] border ${staff.deleted_at ? 'border-red-500/20 bg-red-500/5' : 'border-white/5'} rounded-2xl flex items-center justify-between group hover:border-[#00d4ff]/30 transition-all`}>
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-xl bg-[#12121a] flex items-center justify-center ${staff.deleted_at ? 'text-red-500' : 'text-[#00d4ff]'} border border-white/10 group-hover:border-[#00d4ff]/50 transition-colors`}>
                                            <AtSign size={18} />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <p className="text-sm font-black text-white uppercase tracking-wider">{staff.name}</p>
                                                {staff.deleted_at && <span className="text-[8px] bg-red-500/20 text-red-500 px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">Inactive</span>}
                                            </div>
                                            <p className="text-[10px] text-[#8892a4] font-medium tracking-widest">{staff.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {!staff.deleted_at ? (
                                            <>
                                                <button 
                                                    onClick={() => handleEdit(staff)}
                                                    className="p-3 text-[#8892a4] hover:text-[#00d4ff] hover:bg-[#00d4ff]/10 rounded-xl transition-all"
                                                >
                                                    <Zap size={18} />
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(staff.id)}
                                                    className="p-3 text-[#8892a4] hover:text-[#ff3366] hover:bg-[#ff3366]/10 rounded-xl transition-all"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </>
                                        ) : (
                                            <button 
                                                onClick={() => handleRestore(staff.id)}
                                                className="p-3 text-[#00ff88] hover:bg-[#00ff88]/10 rounded-xl transition-all"
                                                title="Restore Access"
                                            >
                                                <ShieldCheck size={18} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center p-10 opacity-40">
                                <Users size={48} className="mb-4" />
                                <p className="text-xs font-black uppercase tracking-widest">No staff operatives registered</p>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default StaffManagement;
