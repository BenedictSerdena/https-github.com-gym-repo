import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Shield, Zap, ArrowRight, Activity, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomerDashboard = () => {
    return (
        <div className="relative -mt-8 -mx-8 overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-32 px-8 overflow-hidden">
                {/* Background Effects */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#00d4ff]/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3" />
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#00ff88]/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4" />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                </div>

                <div className="container mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-[#00d4ff]/30 mb-8"
                    >
                        <Zap size={14} className="text-[#00ff88]" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/80">Next-Gen Training Active</span>
                    </motion.div>

                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter mb-8 leading-[0.9]"
                    >
                        WHERE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#00ff88]">FITNESS</span> <br />
                        MEETS <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">SPACE</span>
                    </motion.h1>

                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="max-w-2xl mx-auto text-[#8892a4] text-lg font-medium tracking-wide mb-12"
                    >
                        Evolve beyond the limits of conventional gravity. Join the elite ranks of Antigravity operatives and access state-of-the-art training facilities designed for the future.
                    </motion.p>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link to="/customer/renew" className="w-full sm:w-auto bg-[#00d4ff] text-black px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] transition-all flex items-center justify-center gap-2 group">
                            INITIATE MEMBERSHIP <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                        </Link>
                        <Link to="/customer/membership" className="w-full sm:w-auto glass-panel text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white/5 transition-all flex items-center justify-center border border-white/10">
                            VIEW STATUS
                        </Link>
                    </motion.div>
                </div>

                {/* Floating Elements (Animations) */}
                <motion.div 
                    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 right-[10%] hidden lg:block"
                >
                    <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-2xl">
                        <Activity className="text-[#00ff88] mb-4" size={32} />
                        <div className="space-y-2">
                            <div className="h-2 w-24 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full w-2/3 bg-[#00ff88]" />
                            </div>
                            <div className="h-2 w-16 bg-white/10 rounded-full" />
                        </div>
                    </div>
                </motion.div>

                <motion.div 
                    animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-1/4 left-[10%] hidden lg:block"
                >
                    <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-2xl">
                        <Shield className="text-[#00d4ff] mb-4" size={32} />
                        <div className="space-y-2">
                            <div className="h-2 w-16 bg-white/10 rounded-full" />
                            <div className="h-2 w-20 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full w-full bg-[#00d4ff]" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Feature Grid */}
            <section className="px-8 pb-32">
                <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Anti-Gravity Training", desc: "Experience peak performance with equipment designed to challenge your limits.", icon: Zap, color: "text-[#00ff88]" },
                        { title: "Elite Protocols", desc: "Personalized membership plans tailored to your specific fitness trajectory.", icon: Shield, color: "text-[#00d4ff]" },
                        { title: "Evolution Metrics", desc: "Track your physical progress with state-of-the-art biometric analysis.", icon: Activity, color: "text-purple-500" }
                    ].map((feature, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="glass-panel p-10 rounded-[2.5rem] border border-white/5 hover:border-white/20 transition-all group"
                        >
                            <feature.icon className={`${feature.color} mb-6`} size={40} />
                            <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-4">{feature.title}</h3>
                            <p className="text-[#8892a4] font-medium leading-relaxed">{feature.desc}</p>
                            <div className="mt-8 flex items-center gap-2 text-white/40 group-hover:text-white transition-colors cursor-pointer font-black uppercase tracking-widest text-[10px]">
                                DISCOVER MORE <ChevronRight size={14} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default CustomerDashboard;
