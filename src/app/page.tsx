'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Zap, TrendingUp, DollarSign, Wallet } from 'lucide-react';

const walletLogos = [
  { name: 'MetaMask', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/MetaMask_Fox.svg/2048px-MetaMask_Fox.svg.png' },
  { name: 'Trust Wallet', url: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/info/logo.png' },
  { name: 'Exodus', url: 'https://www.exodus.com/brand/img/logo-with-halo.png' },
  { name: 'Ledger', url: 'https://cryptorecovers.com/wp-content/uploads/2025/03/Ledger.png' },
  { name: 'Phantom', url: 'https://docs.phantom.com/favicon.svg' },
  { name: 'Coinbase', url: 'https://www.vectorlogo.zone/logos/coinbase/coinbase-icon.svg' },
  { name: 'Coin mama', url: 'https://media.cryptomaniaks.com/images/logos/1739096884479_67a88334f12aaec7e4a46aed.png' },
  { name: 'Rainbow', url: 'https://play-lh.googleusercontent.com/fMUvmUmIpIDoZGTACYohbY3DE7-24GFkQ21WjVHxa57qluzWrr7khkycE8cz_juhew' },
  { name: 'Binance', url: 'https://images.seeklogo.com/logo-png/44/2/binance-smart-chain-bsc-logo-png_seeklogo-446621.png' },
];

export default function LandingPage() {
  const [prices, setPrices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h');
        const data = await res.json();
        setPrices(data);
      } catch (error) {
        console.error('Error fetching prices:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent opacity-50" />
        <div className="max-w-7xl mx-auto px-4 text-center z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight"
          >
            Claim <span className="neon-text-cyan">30% Bonus</span> <br /> on Your Crypto Assets
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
          >
            Connect your wallet to our high-tech infrastructure and instantly receive a 30% bonus on your total balance. 
            Secure, fast, and institutional-grade.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center gap-8"
          >
            <Link href="/bonus" className="neon-button px-10 py-4 rounded-full text-xl font-bold flex items-center gap-2 group">
              Claim 30% Bonus Now
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>

            {/* Stats Section moved up as requested */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl mt-12">
              <div className="glass-card p-6 rounded-2xl text-center">
                <h3 className="text-3xl font-bold neon-text-cyan">2M+</h3>
                <p className="text-gray-400">Active Users</p>
              </div>
              <div className="glass-card p-6 rounded-2xl text-center">
                <h3 className="text-3xl font-bold neon-text-pink">5M+</h3>
                <p className="text-gray-400">Users Claimed</p>
              </div>
              <div className="glass-card p-6 rounded-2xl text-center">
                <h3 className="text-3xl font-bold text-white">$80M</h3>
                <p className="text-gray-400">Bonus Claimed</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Wallet Logos Section */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <h2 className="text-3xl font-bold text-center mb-12 uppercase tracking-widest text-gray-500">Supported Wallets</h2>
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-8 items-center opacity-70 hover:opacity-100 transition-opacity">
          {walletLogos.map((wallet) => (
            <div key={wallet.name} className="flex flex-col items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-pointer">
              <div className="relative w-12 h-12 md:w-16 md:h-16">
                <Image src={wallet.url} alt={wallet.name} fill unoptimized className="object-contain" />
              </div>
              <span className="text-[10px] uppercase font-bold text-gray-500">{wallet.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Live Market Data */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Live Market <span className="neon-text-cyan">Data</span></h2>
          <div className="flex items-center gap-2 text-green-400 text-sm">
            <TrendingUp size={16} />
            <span>Real-time updates</span>
          </div>
        </div>
        
        <div className="glass overflow-hidden rounded-2xl border border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-6 py-4 font-bold text-sm uppercase">Coin</th>
                  <th className="px-6 py-4 font-bold text-sm uppercase">Price</th>
                  <th className="px-6 py-4 font-bold text-sm uppercase">24h Change</th>
                  <th className="px-6 py-4 font-bold text-sm uppercase">Market Cap</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  [...Array(5)].map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td className="px-6 py-4"><div className="h-6 bg-white/10 rounded w-24"></div></td>
                      <td className="px-6 py-4"><div className="h-6 bg-white/10 rounded w-20"></div></td>
                      <td className="px-6 py-4"><div className="h-6 bg-white/10 rounded w-16"></div></td>
                      <td className="px-6 py-4"><div className="h-6 bg-white/10 rounded w-28"></div></td>
                    </tr>
                  ))
                ) : (
                  prices.map((coin) => (
                    <tr key={coin.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Image src={coin.image} alt={coin.name} width={24} height={24} className="rounded-full" />
                          <span className="font-bold">{coin.name}</span>
                          <span className="text-xs text-gray-500 uppercase">{coin.symbol}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono">${coin.current_price.toLocaleString()}</td>
                      <td className={`px-6 py-4 ${coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {coin.price_change_percentage_24h.toFixed(2)}%
                      </td>
                      <td className="px-6 py-4 text-gray-400 text-sm">${coin.market_cap.toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card p-8 rounded-3xl">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6">
            <Shield size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Secure Infrastructure</h3>
          <p className="text-gray-400">
            Our platform uses multi-signature wallets and institutional-grade encryption to ensure your assets are always safe.
          </p>
        </div>
        <div className="glass-card p-8 rounded-3xl">
          <div className="w-14 h-14 rounded-2xl bg-pink-500/20 flex items-center justify-center text-pink-400 mb-6">
            <Zap size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Instant Settlement</h3>
          <p className="text-gray-400">
            Bonuses are calculated and settled instantly once you verify your wallet through our secure portal.
          </p>
        </div>
        <div className="glass-card p-8 rounded-3xl">
          <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400 mb-6">
            <DollarSign size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Highest Bonuses</h3>
          <p className="text-gray-400">
            We offer a flat 30% bonus on all assets, the highest in the industry, powered by our liquidity partners.
          </p>
        </div>
      </section>
    </div>
  );
}
