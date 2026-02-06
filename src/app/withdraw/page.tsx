'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { ArrowLeft, Bitcoin, AlertTriangle, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function WithdrawPage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
        return;
      }

      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      setProfile(data);
      setLoading(false);
    };

    fetchProfile();
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  const gasFee = (profile?.total_assets || 0) * 0.1;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft size={20} />
        Back to Dashboard
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="glass-card p-8 rounded-3xl">
            <h1 className="text-3xl font-bold mb-6">Withdraw <span className="neon-text-cyan">Assets</span></h1>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                <span className="text-gray-400">Total Assets</span>
                <span className="text-2xl font-bold text-white">${profile?.total_assets?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                <span className="text-gray-400">Gas Fee (10%)</span>
                <span className="text-xl font-bold text-yellow-400">${gasFee.toLocaleString()}</span>
              </div>
            </div>

            <div className="p-6 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl mb-8">
              <div className="flex gap-3 text-yellow-500 mb-2">
                <AlertTriangle size={20} />
                <span className="font-bold uppercase text-sm tracking-widest">Withdrawal Requirement</span>
              </div>
              <p className="text-sm text-gray-400">
                To process your withdrawal, a 10% network gas fee must be paid in BTC to the address shown. 
                This is a one-time fee to verify your external wallet and authorize the smart contract settlement.
              </p>
            </div>

            {!isPending ? (
              <button
                onClick={() => setIsPending(true)}
                className="w-full neon-button py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2"
              >
                Confirm Withdrawal
                <Bitcoin size={20} />
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl text-center"
              >
                <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center text-cyan-400 mx-auto mb-4 animate-pulse">
                  <CheckCircle size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">Payment Confirmation Pending</h3>
                <p className="text-sm text-gray-400">Waiting for network verification of the gas fee payment...</p>
              </motion.div>
            )}
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl flex flex-col items-center text-center">
          <h3 className="text-xl font-bold mb-6">Payment Details</h3>
          
          <div className="bg-white p-4 rounded-2xl mb-6">
            <Image src="/btc-qr.png" alt="BTC QR Code" width={250} height={250} className="rounded-lg" />
          </div>

          <div className="w-full space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">BTC Wallet Address</label>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 font-mono text-sm break-all text-cyan-400">
                bc1qedjgpmpa69922x2pzqgyfp0nxf20wxvwzl2qvk
              </div>
            </div>
            
            <p className="text-xs text-gray-500 italic">
              * Send exactly { (gasFee / 95000).toFixed(6) } BTC to the address above. 
              Withdrawal will be processed automatically after 2 network confirmations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
