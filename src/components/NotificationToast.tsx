'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell } from 'lucide-react';

const names = ['Andrew', 'Sarah', 'Michael', 'Emma', 'David', 'Olivia', 'James', 'Sophia', 'Robert', 'Isabella'];
const amounts = ['$2,300', '$1,550', '$4,200', '$890', '$12,400', '$3,100', '$5,600', '$950', '$7,800', '$2,100'];

export default function NotificationToast() {
  const [notification, setNotification] = useState<{name: string, amount: string} | null>(null);

  useEffect(() => {
    const showNotification = () => {
      const name = names[Math.floor(Math.random() * names.length)];
      const amount = amounts[Math.floor(Math.random() * amounts.length)];
      setNotification({ name, amount });

      setTimeout(() => {
        setNotification(null);
      }, 5000);
    };

    const interval = setInterval(() => {
      showNotification();
    }, 15000); // Every 15 seconds

    // Initial notification after 3 seconds
    const initialTimeout = setTimeout(showNotification, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimeout);
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-[100] pointer-events-none">
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.9 }}
            className="glass-card p-4 rounded-xl flex items-center gap-4 border border-cyan-500/30 max-w-xs pointer-events-auto shadow-[0_0_20px_rgba(0,243,255,0.1)]"
          >
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Bell size={20} />
            </div>
            <div>
              <p className="text-sm font-medium text-white">
                <span className="neon-text-cyan">{notification.name}</span> Successfully Claimed 30% Bonus
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Amount: <span className="text-green-400 font-bold">{notification.amount}</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
