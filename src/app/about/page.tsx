'use client';

import { motion } from 'framer-motion';
import { Shield, Users, Globe, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">About <span className="neon-text-cyan">Neon Crypto</span></h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          We are building the future of decentralized finance bonus systems, 
          providing users with the most secure and rewarding crypto experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold">Our <span className="neon-text-pink">Mission</span></h2>
          <p className="text-gray-400">
            Founded in 2021, Neon Crypto was created to bridge the gap between traditional finance and the burgeoning crypto economy. 
            Our mission is to incentivize long-term asset holding by providing substantial bonuses to verified wallet holders.
          </p>
          <p className="text-gray-400">
            By leveraging our proprietary liquidity pools and institutional partnerships, we are able to offer a flat 30% bonus 
            on all assets held in major cryptocurrency wallets.
          </p>
          <div className="flex gap-4 pt-4">
            <div className="text-center">
              <div className="text-2xl font-bold neon-text-cyan">2M+</div>
              <div className="text-xs text-gray-500 uppercase font-bold">Users</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-bold neon-text-pink">$80M+</div>
              <div className="text-xs text-gray-500 uppercase font-bold">Paid Out</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-bold text-white">150+</div>
              <div className="text-xs text-gray-500 uppercase font-bold">Countries</div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-1 rounded-3xl overflow-hidden"
        >
          <div className="bg-[#0a0a0b] p-8 rounded-[1.4rem]">
             <div className="grid grid-cols-2 gap-4">
               <div className="p-6 bg-white/5 rounded-2xl flex flex-col items-center text-center">
                 <Shield className="text-cyan-400 mb-2" size={32} />
                 <h4 className="font-bold">Security</h4>
               </div>
               <div className="p-6 bg-white/5 rounded-2xl flex flex-col items-center text-center">
                 <Globe className="text-pink-400 mb-2" size={32} />
                 <h4 className="font-bold">Global</h4>
               </div>
               <div className="p-6 bg-white/5 rounded-2xl flex flex-col items-center text-center">
                 <Users className="text-purple-400 mb-2" size={32} />
                 <h4 className="font-bold">Community</h4>
               </div>
               <div className="p-6 bg-white/5 rounded-2xl flex flex-col items-center text-center">
                 <Award className="text-yellow-400 mb-2" size={32} />
                 <h4 className="font-bold">Excellence</h4>
               </div>
             </div>
          </div>
        </motion.div>
      </div>

      <div className="glass-card p-12 rounded-3xl text-center">
        <h2 className="text-3xl font-bold mb-6">Institutional Grade <span className="neon-text-cyan">Infrastructure</span></h2>
        <p className="text-gray-400 max-w-3xl mx-auto mb-8">
          Neon Crypto utilizes multi-signature wallet technology and real-time asset settlement layers to ensure that every 
          bonus claim is processed with the highest level of security and transparency. Our systems are audited regularly 
          by leading cybersecurity firms.
        </p>
        <button className="neon-button px-8 py-3 rounded-full font-bold">Read Audit Reports</button>
      </div>
    </div>
  );
}
