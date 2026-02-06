'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { 
  Wallet, 
  Gift, 
  Activity, 
  Clock, 
  Bell, 
  Settings, 
  LogOut, 
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  User
} from 'lucide-react';

export default function DashboardPage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/login');
        return;
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) {
        console.error('Error fetching profile:', error);
      } else {
        setProfile(data);
      }
      setLoading(false);
    };

    fetchProfile();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  const cards = [
    { 
      title: 'TOTAL ASSETS', 
      value: `$${profile?.total_assets?.toLocaleString() || '0'}`, 
      icon: <Wallet className="text-cyan-400" size={24} />,
      color: 'border-cyan-500/30'
    },
    { 
      title: 'BONUS EARNED', 
      value: `$${profile?.bonus_earned?.toLocaleString() || '0'}`, 
      icon: <Gift className="text-pink-400" size={24} />,
      color: 'border-pink-500/30'
    },
    { 
      title: 'ACTIVE WALLETS', 
      value: profile?.active_wallets || '0', 
      icon: <Activity className="text-purple-400" size={24} />,
      color: 'border-purple-500/30'
    },
    { 
      title: 'PENDING CLAIMS', 
      value: profile?.pending_claims || '0', 
      icon: <Clock className="text-yellow-400" size={24} />,
      color: 'border-yellow-500/30'
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Welcome, <span className="neon-text-cyan">{profile?.full_name || 'User'}!</span></h1>
          <p className="text-gray-400">Account Status: <span className="text-green-400 font-bold flex items-center gap-1 inline-flex"><ShieldCheck size={14} /> Verified</span></p>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-3 glass-card rounded-full hover:border-cyan-500/50 transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-cyan-500 rounded-full"></span>
          </button>
          <button className="p-3 glass-card rounded-full hover:border-cyan-500/50 transition-colors">
            <Settings size={20} />
          </button>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors font-bold"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {cards.map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`glass-card p-6 rounded-3xl border ${card.color}`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-white/5 rounded-2xl">
                {card.icon}
              </div>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{card.title}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-bold">{card.value}</h2>
              {idx < 2 && <span className="text-green-400 text-xs font-bold">+30%</span>}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Actions Card */}
        <div className="lg:col-span-2 glass-card p-8 rounded-3xl h-fit">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="text-cyan-400" />
            Account Overview
          </h3>
          <div className="h-64 flex items-center justify-center border border-dashed border-white/10 rounded-2xl bg-white/2">
            <p className="text-gray-500 italic">Market Analysis Chart Placeholder</p>
          </div>
          
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/withdraw" className="flex-1 neon-button py-4 rounded-2xl font-bold flex items-center justify-center gap-2 min-w-[200px]">
              Withdraw Assets
              <ArrowUpRight size={20} />
            </Link>
            <Link href="/bonus" className="flex-1 glass border border-pink-500/50 text-pink-400 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-pink-500/10 transition-colors min-w-[200px]">
              Claim New Bonus
              <Gift size={20} />
            </Link>
          </div>
        </div>

        {/* Transactions / History Sidebar */}
        <div className="glass-card p-8 rounded-3xl">
          <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 flex-shrink-0">
                <Gift size={18} />
              </div>
              <div>
                <p className="text-sm font-bold">Bonus Claimed</p>
                <p className="text-xs text-gray-500">Yesterday at 4:32 PM</p>
              </div>
              <div className="ml-auto text-green-400 font-bold text-sm">+$1,240</div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                <ShieldCheck size={18} />
              </div>
              <div>
                <p className="text-sm font-bold">Wallet Verified</p>
                <p className="text-xs text-gray-500">2 days ago</p>
              </div>
              <div className="ml-auto text-gray-400 font-bold text-sm">Success</div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white flex-shrink-0">
                <User size={18} />
              </div>
              <div>
                <p className="text-sm font-bold">Account Created</p>
                <p className="text-xs text-gray-500">3 days ago</p>
              </div>
              <div className="ml-auto text-gray-400 font-bold text-sm">Welcome</div>
            </div>
          </div>
          <button className="w-full mt-8 py-3 border border-white/10 rounded-xl text-gray-400 text-sm font-medium hover:bg-white/5 transition-colors">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
}

