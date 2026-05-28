import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { motion } from 'framer-motion';

const Layout = () => {
  return (
    <div className="flex h-screen bg-brand-dark overflow-hidden font-sans text-white">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden relative">
        {/* Animated Background Gradients */}
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-brand-blue/5 rounded-full blur-[150px] animate-pulse" style={{animationDuration: '7s'}} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-brand-green/5 rounded-full blur-[150px] animate-pulse" style={{animationDuration: '10s'}} />
        
        <Navbar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto relative z-10 p-6 scroll-smooth">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto h-full"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
