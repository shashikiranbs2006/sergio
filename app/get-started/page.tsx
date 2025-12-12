'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

// Interactive 3D Robot with Cursor Tracking (Spline-inspired)
const Interactive3DRobot = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMounted, setIsMounted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // More sensitive tracking for Spline-like effect
        const x = Math.max(-1, Math.min(1, (e.clientX - centerX) / 300));
        const y = Math.max(-1, Math.min(1, (e.clientY - centerY) / 300));
        
        setMousePosition({ x, y });
        
        // Check if hovering over robot
        const distance = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));
        setIsHovering(distance < 200);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMounted]);

  return (
    <motion.div
      ref={containerRef}
      className="relative"
      initial={{ scale: 0, rotateY: -180 }}
      animate={{ scale: 1, rotateY: 0 }}
      transition={{ type: 'spring', duration: 1.5, bounce: 0.4 }}
    >
      {/* Outer Glow Rings */}
      <motion.div
        className="absolute inset-[-40px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, rgba(220,38,38,0.2) 50%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.8, 0.4],
          rotate: [0, 360],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      <motion.div
        className="absolute inset-[-20px] rounded-full bg-gradient-to-r from-purple-500/20 via-red-500/20 to-purple-500/20 blur-2xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      
      {/* Robot Container with 3D perspective */}
      <motion.div
        className="relative w-80 h-80 md:w-[450px] md:h-[450px]"
        animate={{
          y: isHovering ? -20 : [0, -15, 0],
          rotateY: isMounted ? mousePosition.x * 20 : 0,
          rotateX: isMounted ? -mousePosition.y * 15 : 0,
          scale: isHovering ? 1.1 : 1,
        }}
        transition={{ 
          duration: isHovering ? 0.3 : 3, 
          repeat: isHovering ? 0 : Infinity,
          type: 'spring',
          stiffness: 100,
        }}
        style={{ 
          transformStyle: 'preserve-3d',
          perspective: '1000px',
        }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
          <defs>
            {/* Enhanced Gradients */}
            <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#f0f0f0" />
              <stop offset="100%" stopColor="#d4d4d4" />
            </linearGradient>
            
            <linearGradient id="suitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="50%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
            
            <radialGradient id="eyeGlow">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="1" />
              <stop offset="70%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.4" />
            </radialGradient>

            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Shadow */}
          <motion.ellipse
            cx="100"
            cy="180"
            rx="60"
            ry="8"
            fill="rgba(0,0,0,0.3)"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          
          {/* Body - Sleek Spline Style */}
          <motion.g
            animate={{
              y: isMounted ? mousePosition.y * 12 : 0,
              rotate: isMounted ? mousePosition.x * 3 : 0,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            style={{ transformOrigin: '100px 110px' }}
          >
            {/* Main Body - More rounded and modern */}
            <ellipse cx="100" cy="115" rx="48" ry="58" fill="url(#bodyGradient)" />
            <ellipse cx="94" cy="102" rx="14" ry="20" fill="rgba(255,255,255,0.5)" />
            
            {/* Sleek Purple Suit */}
            <path
              d="M 65 95 Q 65 115, 82 132 L 82 145 Q 82 155, 95 156 L 105 156 Q 118 155, 118 145 L 118 132 Q 135 115, 135 95 Q 135 78, 100 76 Q 65 78, 65 95"
              fill="url(#suitGradient)"
              opacity="0.95"
            />
            
            {/* Animated Chest Core - More prominent */}
            <motion.circle
              cx="100"
              cy="120"
              r="10"
              fill="#60a5fa"
              filter="url(#glow)"
              animate={{
                opacity: isHovering ? [0.8, 1, 0.8] : [0.5, 1, 0.5],
                scale: isHovering ? [1, 1.4, 1] : [1, 1.2, 1],
              }}
              transition={{ duration: isHovering ? 1 : 2, repeat: Infinity }}
            />
            <motion.circle 
              cx="100" 
              cy="120" 
              r="5" 
              fill="white" 
              opacity="0.9"
              animate={{
                scale: [1, 1.3, 1],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            
            {/* Chest detail lines */}
            <line x1="100" y1="105" x2="100" y2="135" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            <line x1="85" y1="120" x2="115" y2="120" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          </motion.g>
          
          {/* Head with enhanced tracking */}
          <motion.g
            animate={{
              x: isMounted ? mousePosition.x * 18 : 0,
              y: isMounted ? mousePosition.y * 10 : 0,
              rotate: isMounted ? mousePosition.x * 8 : 0,
            }}
            transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            style={{ transformOrigin: '100px 58px' }}
          >
            {/* Modern Helmet/Head - Smoother design */}
            <ellipse cx="100" cy="58" rx="38" ry="40" fill="url(#bodyGradient)" />
            <ellipse cx="94" cy="48" rx="12" ry="14" fill="rgba(255,255,255,0.6)" />
            
            {/* Sleek Visor */}
            <ellipse cx="100" cy="58" rx="32" ry="20" fill="#0a0a1a" opacity="0.95" />
            
            {/* Highly Responsive Eyes */}
            <motion.g>
              {/* Left Eye */}
              <motion.ellipse
                cx={80 + (isMounted ? mousePosition.x * 12 : 0)}
                cy={58 + (isMounted ? mousePosition.y * 8 : 0)}
                rx="10"
                ry="12"
                fill="url(#eyeGlow)"
                filter="url(#glow)"
                animate={{
                  scale: isHovering ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.5 }}
              />
              {/* Right Eye */}
              <motion.ellipse
                cx={120 + (isMounted ? mousePosition.x * 12 : 0)}
                cy={58 + (isMounted ? mousePosition.y * 8 : 0)}
                rx="10"
                ry="12"
                fill="url(#eyeGlow)"
                filter="url(#glow)"
                animate={{
                  scale: isHovering ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.5 }}
              />
              
              {/* Animated Pupils */}
              <motion.circle 
                cx={80 + (isMounted ? mousePosition.x * 14 : 0)} 
                cy={58 + (isMounted ? mousePosition.y * 9 : 0)} 
                r="3.5" 
                fill="#000033"
                animate={{
                  scale: isHovering ? [1, 0.8, 1] : 1,
                }}
                transition={{ duration: 0.3 }}
              />
              <motion.circle 
                cx={120 + (isMounted ? mousePosition.x * 14 : 0)} 
                cy={58 + (isMounted ? mousePosition.y * 9 : 0)} 
                r="3.5" 
                fill="#000033"
                animate={{
                  scale: isHovering ? [1, 0.8, 1] : 1,
                }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Eye Shine/Highlights */}
              <circle 
                cx={76 + (isMounted ? mousePosition.x * 10 : 0)} 
                cy={54 + (isMounted ? mousePosition.y * 6 : 0)} 
                r="3" 
                fill="white" 
                opacity="0.95" 
              />
              <circle 
                cx={116 + (isMounted ? mousePosition.x * 10 : 0)} 
                cy={54 + (isMounted ? mousePosition.y * 6 : 0)} 
                r="3" 
                fill="white" 
                opacity="0.95" 
              />
            </motion.g>
            
            {/* Glowing Antenna */}
            <line x1="100" y1="26" x2="100" y2="10" stroke="url(#suitGradient)" strokeWidth="4" strokeLinecap="round" />
            <motion.circle
              cx="100"
              cy="8"
              r="7"
              fill="#8b5cf6"
              animate={{
                opacity: [0.5, 1, 0.5],
                scale: isHovering ? [1, 1.5, 1] : [1, 1.3, 1],
              }}
              transition={{ duration: isHovering ? 1 : 1.5, repeat: Infinity }}
              filter="url(#glow)"
            />
            <circle cx="100" cy="8" r="2.5" fill="white" opacity="1" />
          </motion.g>
          
          {/* Floating Particles */}
          {[...Array(6)].map((_, i) => (
            <motion.circle
              key={i}
              cx={60 + i * 15}
              cy={150 + Math.sin(i) * 20}
              r="2"
              fill="#8b5cf6"
              opacity="0.6"
              animate={{
                y: [-20, 20, -20],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </svg>
      </motion.div>
      
      {/* Interactive hint */}
      <motion.div
        className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-purple-400 text-sm font-medium"
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Move your cursor to interact →
      </motion.div>
    </motion.div>
  );
};

export default function GetStartedPage() {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 via-red-950 to-slate-900 overflow-hidden">
      {/* Navbar */}
      <Navbar />
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-red-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        />
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 5 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>



      {/* Welcome Animation */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="text-center"
            >
              <div className="text-6xl mb-4">🎭</div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-red-400 to-amber-400 bg-clip-text text-transparent">
                Welcome to La Casa de Loans
              </h1>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-12 pt-24">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 min-h-[calc(100vh-96px)]">
          {/* Left Side - Robot */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex-1 flex items-center justify-center"
          >
            <Interactive3DRobot />
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex-1 max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-400 via-red-400 to-amber-400 bg-clip-text text-transparent">
                  Get Started
                </span>
                <br />
                <span className="text-white">With AI Lending</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Experience the future of lending with our AI-powered platform. 
                Quick approvals, smart risk assessment, and seamless document verification.
              </p>

              <div className="grid gap-4 mb-10">
                {[
                  { icon: '🤖', title: 'AI-Powered Chat Agent', desc: 'Smart intake with El Profesor Bot' },
                  { icon: '⚡', title: 'Instant Verification', desc: 'Real-time document analysis' },
                  { icon: '🔒', title: 'Secure & Encrypted', desc: 'Bank-grade security' },
                  { icon: '📊', title: 'Smart Analytics', desc: 'Data-driven decisions' },
                ].map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + i * 0.1 }}
                    className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-purple-500/50 transition-all"
                  >
                    <div className="text-3xl">{feature.icon}</div>
                    <div>
                      <h3 className="text-white font-semibold">{feature.title}</h3>
                      <p className="text-gray-400 text-sm">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-4">
                <motion.button
                  onClick={() => router.push('/')}
                  className="w-full px-8 py-5 bg-gradient-to-r from-purple-600 via-red-600 to-amber-600 text-white font-bold text-lg rounded-2xl shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6 }}
                >
                  🚀 Explore Platform
                </motion.button>

                <p className="text-center text-gray-500 text-sm">
                  Welcome aboard! You're all set to use our AI-powered lending platform.
                </p>
              </div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="mt-12 grid grid-cols-3 gap-4 text-center"
              >
                {[
                  { value: '10K+', label: 'Loans Approved' },
                  { value: '99%', label: 'Success Rate' },
                  { value: '5 Min', label: 'Avg. Process Time' },
                ].map((stat, i) => (
                  <div key={i} className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                    <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-red-400 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
