import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Shield, Zap, ArrowRight, Activity, Users, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="min-h-screen bg-[#080810] text-white font-sans overflow-x-hidden selection:bg-[#00d4ff] selection:text-black">
            {/* Animated Background */}
            <div className="fixed inset-0 z-0">
                <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#00d4ff]/10 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#00ff88]/10 rounded-full blur-[100px] animate-pulse" style={{animationDuration: '10s'}} />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
            </div>

            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#080810]/80 backdrop-blur-xl">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Rocket size={24} className="text-[#00d4ff]" />
                        <h1 className="text-2xl font-black tracking-widest">
                            <span className="text-[#00d4ff]">FITNE</span>
                            <span className="text-[#00ff88]">SPACE</span>
                        </h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link to="/login" className="text-sm font-black uppercase tracking-widest text-white/60 hover:text-white transition-colors px-4 py-2">
                            Portal Entry
                        </Link>
                        <Link to="/register" className="bg-[#00d4ff] text-black px-6 py-2.5 rounded-xl font-black uppercase tracking-widest text-[10px] hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all">
                            Join Now
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-40 pb-32 px-6">
                <div className="container mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-[#00d4ff]/30 mb-8"
                    >
                        <Zap size={14} className="text-[#00ff88]" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/80">Next-Gen Training Protocol Active</span>
                    </motion.div>

                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-7xl md:text-9xl font-black text-white uppercase tracking-tighter mb-8 leading-[0.85]"
                    >
                        EVOLVE <br />
                        BEYOND <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#00ff88]">GRAVITY</span>
                    </motion.h1>

                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="max-w-2xl mx-auto text-[#8892a4] text-xl font-medium tracking-wide mb-12"
                    >
                        The most advanced fitness management system in the quadrant. 
                        State-of-the-art facilities, biometric synchronization, and elite mission protocols.
                    </motion.p>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        <Link to="/register" className="w-full sm:w-auto bg-[#00ff88] text-black px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-sm hover:shadow-[0_0_30px_rgba(0,255,136,0.4)] transition-all flex items-center justify-center gap-3 group">
                            INITIATE EVOLUTION <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                        </Link>
                        <Link to="/login" className="w-full sm:w-auto glass-panel text-white px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white/5 transition-all flex items-center justify-center border border-white/10">
                            VIEW MODULES
                        </Link>
                    </motion.div>
                </div>

                {/* Floating Stats */}
                <div className="container mx-auto mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                    {[
                        { title: "Active Operatives", value: "2,400+", icon: Users, color: "text-[#00ff88]" },
                        { title: "Daily Training Cycles", value: "14,800", icon: Activity, color: "text-[#00d4ff]" },
                        { title: "Success Protocol", value: "99.9%", icon: Shield, color: "text-purple-500" }
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-panel p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center group hover:border-[#00d4ff]/30 transition-all"
                        >
                            <stat.icon className={`${stat.color} mb-4`} size={32} />
                            <h3 className="text-4xl font-black mb-1">{stat.value}</h3>
                            <p className="text-[10px] font-black uppercase tracking-widest text-[#8892a4]">{stat.title}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section className="py-32 px-6 border-t border-white/5">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-5xl font-black uppercase tracking-tight mb-8">
                                SYSTEMIZED <br />
                                <span className="text-[#00d4ff]">PERFORMANCE</span>
                            </h2>
                            <div className="space-y-8">
                                {[
                                    { title: "Biometric Sync", desc: "Real-time health data synchronization across all training modules." },
                                    { title: "Smart Scheduling", desc: "AI-driven training cycle management and zone access." },
                                    { title: "Elite Benefits", desc: "Exclusive access to recovery protocols and performance analysis." }
                                ].map((feature, i) => (
                                    <div key={i} className="flex gap-6">
                                        <div className="w-12 h-12 shrink-0 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                                            <ChevronRight className="text-[#00ff88]" />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-black uppercase tracking-widest mb-1">{feature.title}</h4>
                                            <p className="text-[#8892a4] text-sm leading-relaxed">{feature.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="glass-panel p-4 rounded-[3rem] border border-white/10 rotate-3 overflow-hidden shadow-2xl">
                                <img 
                                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000" 
                                    alt="Training Facility" 
                                    className="rounded-[2.5rem] grayscale group-hover:grayscale-0 transition-all"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#080810] to-transparent opacity-60" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 px-6 border-t border-white/5 text-center">
                <div className="flex items-center justify-center gap-2 mb-8">
                    <Rocket size={24} className="text-[#00d4ff]" />
                    <h1 className="text-2xl font-black tracking-widest">
                        <span className="text-[#00d4ff]">FITNE</span>
                        <span className="text-[#00ff88]">SPACE</span>
                    </h1>
                </div>
                <p className="text-[#8892a4] text-xs font-black uppercase tracking-[0.5em] mb-4">Establishing New Standards of Fitness</p>
                <div className="flex justify-center gap-8 text-[#8892a4] text-[10px] font-black uppercase tracking-widest">
                    <a href="#" className="hover:text-white transition-colors">Privacy Protocol</a>
                    <a href="#" className="hover:text-white transition-colors">System Status</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Evolution</a>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
