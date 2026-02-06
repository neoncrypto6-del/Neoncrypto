import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="glass border-t border-white/10 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image src="/logo.png" alt="Neon Crypto" width={200} height={50} className="h-10 w-auto" />
            </Link>
            <p className="text-gray-400 max-w-sm">
              Neon Crypto is the world's most advanced crypto bonus platform. 
              Claim 30% bonus on your assets across all major wallets with institutional-grade security.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:neon-text-cyan transition-colors">Home</Link></li>
              <li><Link href="/bonus" className="text-gray-400 hover:neon-text-cyan transition-colors">Claim Bonus</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:neon-text-cyan transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:neon-text-cyan transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Email: support@neoncrypto.com</li>
              <li>Address: 111 W 57th St Unit Quadplex 80, New York, NY 10019</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Neon Crypto. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
