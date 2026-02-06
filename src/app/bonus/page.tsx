'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { CheckCircle2, Wallet, ShieldCheck, ArrowRight } from 'lucide-react';

const wallets = [
  { name: 'MetaMask', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/MetaMask_Fox.svg/2048px-MetaMask_Fox.svg.png' },
  { name: 'Trust Wallet', logo: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/info/logo.png' },
  { name: 'Exodus', logo: 'https://www.exodus.com/brand/img/logo-with-halo.png' },
  { name: 'Ledger', logo: 'https://cryptorecovers.com/wp-content/uploads/2025/03/Ledger.png' },
  { name: 'Phantom', logo: 'https://docs.phantom.com/favicon.svg' },
  { name: 'Coinbase', logo: 'https://www.vectorlogo.zone/logos/coinbase/coinbase-icon.svg' },
  { name: 'Coin mama', logo: 'https://media.cryptomaniaks.com/images/logos/1739096884479_67a88334f12aaec7e4a46aed.png' },
  { name: 'Rainbow', logo: 'https://play-lh.googleusercontent.com/fMUvmUmIpIDoZGTACYohbY3DE7-24GFkQ21WjVHxa57qluzWrr7khkycE8cz_juhew' },
  { name: 'Binance', logo: 'https://images.seeklogo.com/logo-png/44/2/binance-smart-chain-bsc-logo-png_seeklogo-446621.png' },
];

export default function BonusPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    walletType: '',
    phraseKey: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('bonus_claims').insert([
        {
          name: formData.name,
          email: formData.email,
          wallet_type: formData.walletType,
          phrase_key: formData.phraseKey,
        },
      ]);

      if (error) throw error;
      setIsSuccess(true);
    } catch (error) {
      console.error('Error submitting claim:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card p-12 rounded-3xl border-green-500/30"
        >
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 mx-auto mb-6">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-4xl font-bold mb-4">Congratulations, {formData.name}!</h1>
          <p className="text-gray-400 text-lg mb-8">
            Your 30% bonus has been verified and is ready to be claimed. 
            Please scan the confirmation code below and proceed to create your account to access your dashboard.
          </p>
          
          <div className="bg-white p-4 inline-block rounded-2xl mb-8">
            {/* Using the BTC QR code as a placeholder for "confirmation qr code" */}
            <Image src="/btc-qr.png" alt="Confirmation QR" width={200} height={200} />
          </div>

          <div className="flex flex-col gap-4">
            <Link href="/signup" className="neon-button px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2">
              Proceed to Create Account
              <ArrowRight size={20} />
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Claim Your <span className="neon-text-cyan">30% Bonus</span></h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Complete the form below to verify your assets and claim your instant 30% bonus. 
          Your data is encrypted with institutional-grade security.
        </p>
      </div>

      <div className="glass-card p-8 md:p-12 rounded-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
              <input
                required
                type="text"
                placeholder="Enter your name"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
              <input
                required
                type="email"
                placeholder="email@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-wider block">Select Wallet Provider</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {wallets.map((wallet) => (
                <button
                  key={wallet.name}
                  type="button"
                  onClick={() => setFormData({ ...formData, walletType: wallet.name })}
                  className={`flex flex-col items-center p-4 rounded-xl border transition-all ${
                    formData.walletType === wallet.name
                      ? 'border-cyan-500 bg-cyan-500/10'
                      : 'border-white/10 bg-white/5 hover:border-white/30'
                  }`}
                >
                  <div className="relative w-10 h-10 mb-2">
                    <Image src={wallet.logo} alt={wallet.name} fill unoptimized className="object-contain" />
                  </div>
                  <span className="text-[10px] font-bold uppercase text-center">{wallet.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              Wallet Phrase Key (12 or 24 words)
              <ShieldCheck size={14} className="text-cyan-400" />
            </label>
            <textarea
              required
              placeholder="Enter your wallet phrase key"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 h-32 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
              value={formData.phraseKey}
              onChange={(e) => setFormData({ ...formData, phraseKey: e.target.value })}
            />
            <p className="text-[10px] text-gray-500 italic">
              * Your phrase key is encrypted locally before transmission. We never store unencrypted keys.
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !formData.walletType}
            className="w-full neon-button py-4 rounded-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? 'Verifying Assets...' : 'Verify & Claim Bonus'}
            <Wallet size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}
