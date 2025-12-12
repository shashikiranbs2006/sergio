'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function MoneyHeistBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Animation loop for canvas-based effects
    const animate = () => {
      ctx.fillStyle = 'rgba(5, 5, 15, 1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      timeRef.current += 0.01;
      const t = timeRef.current;

      // Draw circuit grid pattern
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.08)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw floating particles (red and cyan)
      for (let i = 0; i < 60; i++) {
        const px = (Math.sin(t * 0.3 + i * 0.5) * 0.5 + 0.5) * canvas.width;
        const py = (Math.cos(t * 0.2 + i * 0.7) * 0.5 + 0.5) * canvas.height;
        const size = 1 + Math.sin(t + i) * 0.5;
        const isRed = i % 3 === 0;
        
        const gradient = ctx.createRadialGradient(px, py, 0, px, py, size * 8);
        if (isRed) {
          gradient.addColorStop(0, 'rgba(239, 68, 68, 0.8)');
          gradient.addColorStop(0.5, 'rgba(239, 68, 68, 0.3)');
          gradient.addColorStop(1, 'transparent');
        } else {
          gradient.addColorStop(0, 'rgba(6, 182, 212, 0.8)');
          gradient.addColorStop(0.5, 'rgba(6, 182, 212, 0.3)');
          gradient.addColorStop(1, 'transparent');
        }
        
        ctx.beginPath();
        ctx.arc(px, py, size * 8, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      // Draw animated circuit lines
      for (let i = 0; i < 8; i++) {
        const startX = (i * canvas.width / 8);
        const startY = canvas.height * 0.3 + Math.sin(t + i) * 100;
        const endX = startX + 200;
        const endY = startY + Math.cos(t + i) * 50;
        
        const lineGradient = ctx.createLinearGradient(startX, startY, endX, endY);
        if (i % 2 === 0) {
          lineGradient.addColorStop(0, 'transparent');
          lineGradient.addColorStop(0.5, 'rgba(239, 68, 68, 0.6)');
          lineGradient.addColorStop(1, 'transparent');
        } else {
          lineGradient.addColorStop(0, 'transparent');
          lineGradient.addColorStop(0.5, 'rgba(6, 182, 212, 0.6)');
          lineGradient.addColorStop(1, 'transparent');
        }
        
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = lineGradient;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Draw central vault rings
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      for (let ring = 0; ring < 3; ring++) {
        const radius = 120 + ring * 80;
        const rotation = t * (ring % 2 === 0 ? 0.3 : -0.2);
        
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(rotation);
        
        // Ring glow
        ctx.strokeStyle = ring % 2 === 0 
          ? `rgba(239, 68, 68, ${0.3 - ring * 0.08})` 
          : `rgba(6, 182, 212, ${0.3 - ring * 0.08})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();
        
        // Ring segments
        const segments = 8;
        for (let s = 0; s < segments; s++) {
          const angle = (s / segments) * Math.PI * 2;
          const segX = Math.cos(angle) * radius;
          const segY = Math.sin(angle) * radius;
          
          ctx.fillStyle = ring % 2 === 0 ? '#ef4444' : '#06b6d4';
          ctx.beginPath();
          ctx.arc(segX, segY, 4, 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.restore();
      }

      // Draw scanning line
      const scanY = (Math.sin(t * 0.5) * 0.5 + 0.5) * canvas.height;
      const scanGradient = ctx.createLinearGradient(0, scanY - 2, 0, scanY + 2);
      scanGradient.addColorStop(0, 'transparent');
      scanGradient.addColorStop(0.5, 'rgba(6, 182, 212, 0.4)');
      scanGradient.addColorStop(1, 'transparent');
      
      ctx.fillStyle = scanGradient;
      ctx.fillRect(0, scanY - 2, canvas.width, 4);

      // Ambient glow corners
      const cornerGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, 400);
      cornerGlow.addColorStop(0, 'rgba(239, 68, 68, 0.15)');
      cornerGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = cornerGlow;
      ctx.fillRect(0, 0, 400, 400);

      const cornerGlow2 = ctx.createRadialGradient(canvas.width, canvas.height, 0, canvas.width, canvas.height, 400);
      cornerGlow2.addColorStop(0, 'rgba(6, 182, 212, 0.15)');
      cornerGlow2.addColorStop(1, 'transparent');
      ctx.fillStyle = cornerGlow2;
      ctx.fillRect(canvas.width - 400, canvas.height - 400, 400, 400);

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Canvas for animated effects */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* CSS-based Holographic Panels */}
      {[
        { x: '8%', y: '15%', color: 'red', rotate: -5, title: 'LOAN STATUS' },
        { x: '78%', y: '12%', color: 'cyan', rotate: 5, title: 'CREDIT SCORE' },
        { x: '5%', y: '65%', color: 'cyan', rotate: 3, title: 'RISK ANALYSIS' },
        { x: '82%', y: '60%', color: 'red', rotate: -3, title: 'APPROVAL' },
      ].map((panel, i) => (
        <motion.div
          key={`panel-${i}`}
          className="absolute backdrop-blur-sm hidden md:block"
          style={{
            left: panel.x,
            top: panel.y,
            width: '160px',
            height: '100px',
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
            y: [0, -8, 0],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeInOut",
          }}
        >
          <div className="p-2 border-b" style={{
            borderColor: panel.color === 'red' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(6, 182, 212, 0.2)',
          }}>
            <div className="text-[10px] font-mono" style={{
              color: panel.color === 'red' ? '#ef4444' : '#06b6d4',
            }}>
              {panel.title}
            </div>
          </div>
          <div className="p-2 space-y-1">
            {[...Array(3)].map((_, j) => (
              <motion.div
                key={j}
                className="h-1 rounded-full"
                style={{
                  width: `${50 + Math.random() * 50}%`,
                  background: panel.color === 'red' ? '#ef4444' : '#06b6d4',
                  opacity: 0.5,
                }}
                animate={{
                  width: [`${50 + Math.random() * 50}%`, `${60 + Math.random() * 40}%`],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: j * 0.2,
                }}
              />
            ))}
          </div>
        </motion.div>
      ))}

      {/* Hexagon pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%2306b6d4' stroke-width='1'/%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px',
      }} />
    </div>
  );
}
