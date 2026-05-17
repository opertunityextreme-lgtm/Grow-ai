import React from 'react';
import { motion } from 'motion/react';
import { Satellite, Crosshair, Zap, Repeat } from 'lucide-react';

interface Tracker {
  id: string;
  signature: string;
  persistence: number;
  status: 'locked' | 'tracking' | 'searching';
  latency: string;
}

const activeTrackers: Tracker[] = [
  { id: 'T-101', signature: 'HUMAN_BIO_01', persistence: 98.4, status: 'locked', latency: '24ms' },
  { id: 'T-102', signature: 'HUMAN_BIO_02', persistence: 42.1, status: 'tracking', latency: '110ms' },
  { id: 'T-103', signature: 'ALPHA_LIFE_09', persistence: 12.5, status: 'searching', latency: '---' },
  { id: 'T-104', signature: 'BETA_WAVE_X', persistence: 88.2, status: 'locked', latency: '42ms' },
];

export default function SatelliteTrackerPanel() {
  return (
    <div className="bg-[#151619] border border-[#141414] rounded-3xl p-8 relative overflow-hidden group">
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#F27D26]/20 rounded-xl text-[#F27D26]">
            <Satellite size={20} />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight italic serif text-white">Sovereign Trackers</h3>
            <p className="text-[10px] font-mono text-[#8E9299] tracking-widest uppercase">Satellite Beamforming Sensors</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-[#050505] rounded-full border border-white/5">
          <Repeat size={12} className="text-[#00FF00] animate-spin-slow" />
          <span className="text-[10px] font-mono text-white/60">ACTIVE SCAN</span>
        </div>
      </div>

      <div className="space-y-4">
        {activeTrackers.map((tracker) => (
          <div 
            key={tracker.id} 
            className="p-4 bg-[#050505] rounded-2xl border border-white/5 hover:border-[#F27D26]/30 transition-all flex flex-col gap-3 group/item"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  tracker.status === 'locked' ? 'bg-[#00FF00]' : 
                  tracker.status === 'tracking' ? 'bg-[#F27D26]' : 'bg-[#8E9299]'
                } ${tracker.status !== 'searching' ? 'animate-pulse' : ''}`} />
                <span className="text-xs font-bold font-mono tracking-tighter text-white">{tracker.signature}</span>
              </div>
              <div className="flex items-center gap-4 text-[10px] font-mono text-[#8E9299]">
                <span>PID: {tracker.id}</span>
                <span className="text-white/40">{tracker.latency}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${tracker.persistence}%` }}
                  className="h-full bg-[#F27D26] shadow-[0_0_10px_#F27D26]"
                />
              </div>
              <span className="text-[10px] font-mono font-bold text-white w-12 text-right">{tracker.persistence}%</span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/5">
              <div className="flex gap-2">
                <div className="p-1.5 bg-[#141414] rounded-md">
                  <Crosshair size={12} className={tracker.status === 'locked' ? 'text-[#00FF00]' : 'text-white/20'} />
                </div>
                <div className="p-1.5 bg-[#141414] rounded-md">
                  <Zap size={12} className={tracker.persistence > 50 ? 'text-[#D4AF37]' : 'text-white/20'} />
                </div>
              </div>
              <button className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#F27D26] hover:text-white transition-colors">
                Enforce Lock
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-8 border-t border-white/5">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#8E9299]">Sensor Convergence</h4>
          <span className="text-[10px] font-mono text-[#00FF00]">PHASE: SYNCED</span>
        </div>
        <div className="grid grid-cols-4 gap-1">
          {[...Array(12)].map((_, i) => (
            <motion.div 
              key={i}
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 2, delay: i * 0.15, repeat: Infinity }}
              className="h-1 bg-[#F27D26]/40 rounded-full"
            />
          ))}
        </div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(242,125,38,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(242,125,38,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none opacity-20" />
    </div>
  );
}
