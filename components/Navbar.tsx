'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth, useUser } from '@clerk/nextjs';
import SignOutButton from './SignOutButton';

export default function Navbar() {
  const { userId } = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/', icon: '🏠' },
    { name: 'Smart Intake', href: '/smart-intake', icon: '🤖', special: true },
    { name: 'Apply', href: '/apply-loan', icon: '📝' },
    { name: 'About', href: '/about', icon: 'ℹ️' },
    { name: 'How It Works', href: '/how-it-works', icon: '⚙️' },
    { name: 'Contact', href: '/contact', icon: '📞' },
    { name: 'Support', href: '/support', icon: '💝' },
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    router.push(href);
  };

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-black/90 backdrop-blur-xl border-b border-cyan-500/20 shadow-lg shadow-cyan-500/5' 
            : 'bg-black/50 backdrop-blur-md border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-14 lg:h-16">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-2 cursor-pointer flex-shrink-0"
              onClick={() => router.push('/')}
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="relative w-8 h-8 lg:w-10 lg:h-10"
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-600 to-cyan-600 flex items-center justify-center shadow-lg shadow-red-500/30">
                  <span className="text-lg lg:text-xl">🎭</span>
                </div>
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-cyan-400/50"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              
              <div className="hidden sm:block">
                <span className="text-sm lg:text-base font-bold bg-gradient-to-r from-red-500 to-cyan-400 bg-clip-text text-transparent">
                  La Casa de Loans
                </span>
                <div className="text-[9px] lg:text-[10px] text-cyan-400/70 -mt-0.5">AI Lending Platform</div>
              </div>
            </motion.div>

            {/* Desktop Nav Items - Compact */}
            <div className="hidden xl:flex items-center gap-0.5">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    pathname === item.href
                      ? 'text-cyan-400'
                      : item.special
                        ? 'text-purple-400 hover:text-purple-300'
                        : item.name === 'Support'
                          ? 'text-amber-400 hover:text-amber-300'
                          : 'text-gray-300 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05, y: -1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                >
                  {pathname === item.href && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-cyan-500/20 rounded-lg border border-cyan-500/30"
                      transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
                    />
                  )}
                  
                  <span className="relative z-10 flex items-center gap-1">
                    <span className="text-sm">{item.icon}</span>
                    {item.name}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Tablet Nav - Icons Only */}
            <div className="hidden lg:flex xl:hidden items-center gap-1">
              {navItems.slice(0, 6).map((item, index) => (
                <motion.button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative p-2 rounded-lg transition-all ${
                    pathname === item.href
                      ? 'text-cyan-400 bg-cyan-500/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title={item.name}
                >
                  <span className="text-lg">{item.icon}</span>
                </motion.button>
              ))}
            </div>

            {/* User Profile & Sign Out */}
            <div className="flex items-center gap-2">
              {userId && user && (
                <div className="hidden md:flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-2 py-1.5 bg-white/5 rounded-lg border border-cyan-500/20">
                    <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-full bg-gradient-to-r from-red-600 to-cyan-600 flex items-center justify-center text-white font-bold text-xs">
                      {user.firstName?.charAt(0) || user.emailAddresses?.[0]?.emailAddress?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <span className="text-gray-300 text-xs hidden lg:block max-w-[80px] truncate">{user.firstName || 'User'}</span>
                  </div>
                  <SignOutButton />
                </div>
              )}

              {/* Mobile Menu Button */}
              <motion.button
                className="lg:hidden relative w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                whileTap={{ scale: 0.9 }}
              >
                <motion.div
                  animate={{ rotate: mobileMenuOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-lg text-cyan-400">
                    {mobileMenuOpen ? '✕' : '☰'}
                  </span>
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-cyan-500/20 bg-black/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="px-4 py-4 space-y-2 max-h-[70vh] overflow-y-auto">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.name}
                    onClick={() => handleNavClick(item.href)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                      pathname === item.href
                        ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-medium">{item.name}</span>
                    {pathname === item.href && (
                      <motion.div
                        className="ml-auto w-2 h-2 rounded-full bg-cyan-500"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                    )}
                  </motion.button>
                ))}
                
                {/* Mobile User Profile */}
                {userId && user && (
                  <div className="pt-4 border-t border-cyan-500/20">
                    <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-red-600 to-cyan-600 flex items-center justify-center text-white font-bold">
                        {user.firstName?.charAt(0) || 'U'}
                      </div>
                      <div>
                        <div className="text-white font-medium">{user.firstName || 'User'}</div>
                        <div className="text-xs text-gray-400">{user.emailAddresses?.[0]?.emailAddress}</div>
                      </div>
                    </div>
                    <SignOutButton />
                  </div>
                )}
                
                {/* Mobile CTA */}
                <motion.button
                  onClick={() => handleNavClick('/apply-loan')}
                  className="w-full mt-4 py-4 bg-gradient-to-r from-red-600 to-cyan-600 text-white font-bold rounded-xl shadow-lg shadow-red-500/30"
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  🔒 Apply for Loan Now
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Top accent line */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent z-50" />
    </>
  );
}
