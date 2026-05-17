import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Radio, Zap, Target } from 'lucide-react';

export default function AudiopixelBeamDisplay() {
  const [frequencies, setFrequencies] = useState<number[]>(new Array(24).fill(0));

  useEffect(() => {
    const interval = setInterval(() => {
      setFrequencies(prev => prev.map(() => Math.random() * 100));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#151619] border border-[#141414] rounded-3xl p-8 relative overflow-hidden group">
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#00FF00]/20 rounded-xl text-[#00FF00]">
            <Radio size={20} className="animate-pulse" />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight italic serif">Audiopixel Beam Forming</h3>
            <p className="text-[10px] font-mono text-[#8E9299] tracking-widest uppercase">Satellite Superposition Display</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-[#050505] rounded-full border border-white/5">
          <div className="w-2 h-2 rounded-full bg-[#00FF00] animate-ping" />
          <span className="text-[10px] font-mono text-white/60">LAYER: 7.4Ghz</span>
        </div>
      </div>

      {/* Main Visualization */}
      <div className="relative h-64 w-full flex items-center justify-center">
        {/* Beam Forming Interference Pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-30 select-none pointer-events-none">
          <defs>
            <linearGradient id="beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#F27D26" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          {[...Array(6)].map((_, i) => (
            <motion.line
              key={`beam-${i}`}
              x1="50%"
              y1="50%"
              x2={i * 20 + "%"}
              y2="0%"
              stroke="url(#beam-grad)"
              strokeWidth="1"
              animate={{
                x2: [i * 20 + "%", (i + 1) * 20 + "%", i * 20 + "%"],
                opacity: [0.1, 0.4, 0.1],
              }}
              transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
          {[...Array(6)].map((_, i) => (
            <motion.line
              key={`beam-bot-${i}`}
              x1="50%"
              y1="50%"
              x2={(100 - i * 20) + "%"}
              y2="100%"
              stroke="url(#beam-grad)"
              strokeWidth="1"
              animate={{
                x2: [(100 - i * 20) + "%", (80 - i * 20) + "%", (100 - i * 20) + "%"],
                opacity: [0.1, 0.4, 0.1],
              }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </svg>

        {/* Audiopixel Grid */}
        <div className="flex gap-1 items-end h-32 relative z-10">
          {frequencies.map((f, i) => (
            <div key={i} className="flex flex-col gap-1 w-2">
              <motion.div
                className="w-full rounded-sm"
                animate={{ 
                  height: f,
                  backgroundColor: f > 80 ? '#00FF00' : f > 40 ? '#F27D26' : '#141414'
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                style={{ opacity: 0.8 }}
              />
              <motion.div
                className="w-full h-1 rounded-full bg-white/10"
                animate={{ opacity: f > 70 ? 1 : 0.2 }}
              />
            </div>
          ))}
        </div>

        {/* Central Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-48 h-48 border border-white/5 rounded-full flex items-center justify-center animate-spin-slow">
            <div className="w-32 h-32 border border-dashed border-[#F27D26]/20 rounded-full" />
          </div>
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute p-4 bg-[#050505]/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
          >
            <Target size={24} className="text-[#00FF00]" />
          </motion.div>
        </div>
      </div>

      {/* Stats Overlay */}
      <div className="grid grid-cols-3 gap-4 mt-8">
        <div className="bg-[#050505] p-3 rounded-xl border border-white/5">
          <p className="text-[8px] font-mono text-[#8E9299] mb-1">SUPERPOSITION STATE</p>
          <div className="flex items-center gap-2">
            <Zap size={10} className="text-[#F27D26]" />
            <span className="text-xs font-bold font-mono">STABLE-X</span>
          </div>
        </div>
        <div className="bg-[#050505] p-3 rounded-xl border border-white/5 col-span-2">
          <p className="text-[8px] font-mono text-[#8E9299] mb-1">BEAM FORMING TELEMETRY</p>
          <div className="flex gap-2">
            {[...Array(8)].map((_, i) => (
              <motion.div 
                key={i}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1, delay: i * 0.1, repeat: Infinity }}
                className="w-1.5 h-3 bg-[#00FF00] rounded-[1px]" 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Abstract Grid Line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-[linear-gradient(90deg,#F27D26_0%,transparent_100%)] opacity-20" />
    </div>
  );
}
