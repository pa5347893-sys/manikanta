import React, { useEffect } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  // Ensure dark mode is active
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-neon-cyan selection:text-black overflow-x-hidden">
      {/* Background Grid Effect */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/5 via-transparent to-neon-magenta/5" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen gap-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2"
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter italic uppercase">
            <span className="text-neon-cyan drop-shadow-[0_0_15px_rgba(0,242,255,0.5)]">Neon</span>
            <span className="text-white">Beats</span>
          </h1>
          <p className="text-neon-magenta font-mono text-sm tracking-[0.3em] uppercase font-bold">
            Snake x Synthwave Experience
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl items-start">
          {/* Left Side: Game */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <SnakeGame />
          </motion.div>

          {/* Right Side: Player & Info */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-8 justify-center lg:justify-start h-full"
          >
            <MusicPlayer />
            
            <div className="p-6 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-md max-w-md">
              <h2 className="text-neon-lime font-bold uppercase tracking-widest text-xs mb-4">System Status</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-white/60 text-sm font-mono">NEURAL_LINK</span>
                  <span className="text-neon-lime text-sm font-mono">ACTIVE</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-white/60 text-sm font-mono">AUDIO_BUFFER</span>
                  <span className="text-neon-cyan text-sm font-mono">SYNCHRONIZED</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/60 text-sm font-mono">LATENCY</span>
                  <span className="text-neon-magenta text-sm font-mono">0.04ms</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1 }}
          className="mt-12 text-[10px] font-mono tracking-widest uppercase text-white/40"
        >
          © 2026 NEON_BEATS_OS // V1.0.42_STABLE
        </motion.footer>
      </main>
    </div>
  );
}
