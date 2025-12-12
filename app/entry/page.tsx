'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuth, useUser } from '@clerk/nextjs';
import SignOutButton from '@/components/SignOutButton';

export default function EntryPage() {
  const { userId } = useAuth();
  const { user } = useUser();



  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-cyan-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/entry" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-cyan-600 flex items-center justify-center shadow-lg shadow-red-500/50">
                <span className="text-xl">🎭</span>
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-red-400 to-cyan-400 bg-clip-text text-transparent hidden sm:block">
                La Casa de Loans
              </span>
            </Link>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              {userId && user ? (
                <>
                  <Link
                    href="/"
                    className="px-4 py-2 text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-all"
                  >
                    Dashboard
                  </Link>
                  <div className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg border border-cyan-500/30">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-red-600 to-cyan-600 flex items-center justify-center text-white font-bold text-sm">
                      {user.firstName?.charAt(0) || 'U'}
                    </div>
                    <span className="text-gray-300 text-sm hidden sm:block">{user.firstName || 'User'}</span>
                  </div>
                  <SignOutButton />
                </>
              ) : (
                <>
                  <Link
                    href="/sign-in"
                    className="px-4 py-2 text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-all"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/sign-up"
                    className="px-4 py-2 bg-gradient-to-r from-red-600 to-cyan-600 text-white font-semibold rounded-lg shadow-lg shadow-red-500/50 hover:shadow-red-500/70 transition-all"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
      {/* Cyberpunk Tech Background - Money Heist Inspired */}
      <div className="fixed inset-0 overflow-hidden">
        {/* Dark base with circuit pattern */}
        <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px),
            linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />

        {/* Animated Circuit Lines */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`circuit-${i}`}
            className="absolute origin-left"
            style={{
              left: `${i * 8}%`,
              top: `${10 + (i % 3) * 30}%`,
              width: '200px',
              height: '1px',
              background: i % 2 === 0 
                ? 'linear-gradient(90deg, transparent, rgba(239, 68, 68, 0.6), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.6), transparent)',
              boxShadow: i % 2 === 0 
                ? '0 0 10px rgba(239, 68, 68, 0.4)' 
                : '0 0 10px rgba(6, 182, 212, 0.4)',
            }}
            animate={{
              scaleX: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random(),
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Tech Rings - Circular HUD Elements */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`ring-${i}`}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{
              width: `${300 + i * 200}px`,
              height: `${300 + i * 200}px`,
              borderColor: i % 2 === 0 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(6, 182, 212, 0.2)',
              borderWidth: '2px',
              boxShadow: i % 2 === 0 
                ? '0 0 30px rgba(239, 68, 68, 0.2)' 
                : '0 0 30px rgba(6, 182, 212, 0.2)',
            }}
            animate={{
              rotate: i % 2 === 0 ? [0, 360] : [360, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              rotate: {
                duration: 20 + i * 5,
                repeat: Infinity,
                ease: "linear",
              },
              scale: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }
            }}
          >
            {/* Ring segments */}
            <div className="absolute" style={{
              top: '50%',
              left: '-4px',
              width: '8px',
              height: '8px',
              background: i % 2 === 0 ? '#ef4444' : '#06b6d4',
              borderRadius: '50%',
              boxShadow: `0 0 20px ${i % 2 === 0 ? '#ef4444' : '#06b6d4'}`,
            }} />
          </motion.div>
        ))}

        {/* Holographic Data Panels */}
        {[
          { x: '15%', y: '20%', color: 'red', rotate: -5 },
          { x: '75%', y: '15%', color: 'cyan', rotate: 5 },
          { x: '10%', y: '70%', color: 'cyan', rotate: 3 },
          { x: '80%', y: '65%', color: 'red', rotate: -3 },
        ].map((panel, i) => (
          <motion.div
            key={`panel-${i}`}
            className="absolute backdrop-blur-sm"
            style={{
              left: panel.x,
              top: panel.y,
              width: '180px',
              height: '120px',
              background: panel.color === 'red' 
                ? 'rgba(239, 68, 68, 0.05)' 
                : 'rgba(6, 182, 212, 0.05)',
              border: `1px solid ${panel.color === 'red' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(6, 182, 212, 0.3)'}`,
              borderRadius: '8px',
              transform: `rotate(${panel.rotate}deg)`,
              boxShadow: panel.color === 'red'
                ? '0 0 20px rgba(239, 68, 68, 0.2)'
                : '0 0 20px rgba(6, 182, 212, 0.2)',
            }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut",
            }}
          >
            {/* Panel header */}
            <div className="p-2 border-b" style={{
              borderColor: panel.color === 'red' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(6, 182, 212, 0.2)',
            }}>
              <div className="text-xs font-mono" style={{
                color: panel.color === 'red' ? '#ef4444' : '#06b6d4',
              }}>
                {i === 0 && 'LOAN APPROVAL'}
                {i === 1 && 'CREDIT SCORE'}
                {i === 2 && 'RISK ANALYSIS'}
                {i === 3 && 'DATA SECURE'}
              </div>
            </div>
            {/* Fake data bars */}
            <div className="p-2 space-y-1">
              {[...Array(3)].map((_, j) => (
                <motion.div
                  key={j}
                  className="h-1 rounded-full"
                  style={{
                    width: `${60 + Math.random() * 40}%`,
                    background: panel.color === 'red' ? '#ef4444' : '#06b6d4',
                    opacity: 0.6,
                  }}
                  animate={{
                    width: [`${60 + Math.random() * 40}%`, `${70 + Math.random() * 30}%`, `${60 + Math.random() * 40}%`],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: j * 0.3,
                  }}
                />
              ))}
            </div>
          </motion.div>
        ))}

        {/* Central Holographic Lock Icon */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="relative w-24 h-24">
            {/* Lock icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-16 h-16" style={{ filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.8))' }} fill="none" viewBox="0 0 24 24" stroke="#06b6d4" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full" style={{
              background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 70%)',
              filter: 'blur(20px)',
            }} />
          </div>
        </motion.div>

        {/* Tech Particles - Red & Cyan */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: i % 5 === 0 ? '3px' : '1px',
              height: i % 5 === 0 ? '3px' : '1px',
              background: i % 2 === 0 ? '#ef4444' : '#06b6d4',
              boxShadow: `0 0 ${i % 5 === 0 ? '15px' : '8px'} ${i % 2 === 0 ? '#ef4444' : '#06b6d4'}`,
            }}
            animate={{
              y: [0, -150 - Math.random() * 100, 0],
              x: [0, (Math.random() - 0.5) * 80, 0],
              opacity: [0, 0.8, 0],
              scale: [0, 1.2, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeOut",
            }}
          />
        ))}

        {/* Scanning Lines Effect */}
        <motion.div
          className="absolute left-0 right-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.8), transparent)',
            boxShadow: '0 0 20px rgba(6, 182, 212, 0.6)',
          }}
          animate={{
            top: ['0%', '100%'],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute left-0 right-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(239, 68, 68, 0.8), transparent)',
            boxShadow: '0 0 20px rgba(239, 68, 68, 0.6)',
          }}
          animate={{
            top: ['100%', '0%'],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Ambient glow layers - Red & Cyan */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 20% 30%, rgba(239, 68, 68, 0.15), transparent 50%)',
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 80% 70%, rgba(6, 182, 212, 0.15), transparent 50%)',
          }}
          animate={{
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Hexagon Tech Pattern Overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%2306b6d4' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 200, 
            damping: 20,
            duration: 1 
          }}
          className="mb-8 sm:mb-12"
        >
          <div className="relative">
            <motion.div
              className="absolute inset-0 blur-3xl opacity-60"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-gradient-to-r from-red-600 via-cyan-500 to-red-500 rounded-full" />
            </motion.div>
            
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-gradient-to-br from-red-600 via-cyan-600 to-red-600 rounded-full flex items-center justify-center shadow-2xl shadow-red-500/50 border-2 border-cyan-500/30">
              <span className="text-4xl sm:text-5xl">🎭</span>
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-center mb-4 sm:mb-6"
        >
          <span className="bg-gradient-to-r from-red-400 via-cyan-400 to-red-400 bg-clip-text text-transparent">
            La Casa de Loans
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-300 text-center mb-4 max-w-3xl"
        >
          AI-Powered Intelligent Lending Platform
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-base md:text-lg text-gray-400 text-center mb-12 max-w-2xl italic"
        >
          "Every great heist needs a perfect plan. Let us plan your financial future."
        </motion.p>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mb-12"
        >
          {[
            { icon: '🤖', title: 'AI-Powered', desc: 'Smart algorithms analyze your profile in real-time' },
            { icon: '⚡', title: 'Instant Decisions', desc: 'Get approved in under 5 minutes' },
            { icon: '🔒', title: 'Secure & Private', desc: 'Bank-grade encryption for your data' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-cyan-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
              <div className="relative bg-black/40 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/50 transition-all">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 items-center w-full sm:w-auto px-4"
        >
          {userId ? (
            <Link href="/" className="w-full sm:w-auto">
              <motion.button
                className="group relative w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 text-white font-bold text-lg sm:text-xl rounded-2xl shadow-2xl overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  🚀 Go to Dashboard
                </span>
              </motion.button>
            </Link>
          ) : (
            <>
              <Link href="/sign-up" className="w-full sm:w-auto">
                <motion.button
                  className="group relative w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-red-600 via-cyan-600 to-red-600 text-white font-bold text-lg sm:text-xl rounded-2xl shadow-2xl shadow-red-500/50 overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-red-600 to-cyan-600"
                    initial={{ x: '100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    🔒 Go to Dashboard
                  </span>
                </motion.button>
              </Link>

              <Link href="/sign-in" className="w-full sm:w-auto">
                <motion.button
                  className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-white/5 backdrop-blur-xl border-2 border-cyan-500/30 text-white font-bold text-lg sm:text-xl rounded-2xl hover:bg-white/10 hover:border-cyan-500/50 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sign In
                </motion.button>
              </Link>
            </>
          )}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-3xl px-2"
        >
          {[
            { value: '50K+', label: 'Happy Customers' },
            { value: '98%', label: 'Approval Rate' },
            { value: '5 Min', label: 'Fast Processing' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2 + i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-red-400 to-cyan-400 bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <div className="text-gray-500 text-xs sm:text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-cyan-500/50 text-sm flex flex-col items-center gap-2"
          >
            <span>Scroll to explore</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Section */}
      <div className="relative z-10 bg-gradient-to-t from-black via-black/80 to-transparent py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
              Ready to Transform Your Financial Journey?
            </h2>
            <p className="text-gray-400 text-base sm:text-lg mb-6 sm:mb-8 px-4">
              Join thousands of users who trust La Casa de Loans for fast, secure, and intelligent lending solutions.
            </p>
            <Link href={userId ? '/' : '/sign-up'}>
              <motion.button
                className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-6 bg-gradient-to-r from-red-600 via-cyan-600 to-red-600 text-white font-bold text-lg sm:text-xl lg:text-2xl rounded-2xl shadow-2xl shadow-red-500/50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {userId ? '🔒 Go to Dashboard' : '🔒 Start Your Journey'}
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
