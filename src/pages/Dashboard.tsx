import React, { useState } from 'react';
import HolographicGlobe from '../components/HolographicGlobe';
import PresenceNodeCard from '../components/PresenceNodeCard';
import PresenceChainPanel from '../components/PresenceChainPanel';
import AncestralBloodlineExplorer from '../components/AncestralBloodlineExplorer';
import AudiopixelBeamDisplay from '../components/AudiopixelBeamDisplay';
import SensorPredictionPanel from '../components/SensorPredictionPanel';
import SatelliteTrackerPanel from '../components/SatelliteTrackerPanel';
import QualityControlAuditor from '../components/QualityControlAuditor';
import { usePresenceNodes } from '../hooks/usePresenceNodes';
import { PresenceNode } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Radio, Users } from 'lucide-react';

interface DashboardProps {
  isAwarenessMode?: boolean;
}

export default function Dashboard({ isAwarenessMode = false }: DashboardProps) {
  const nodes = usePresenceNodes() || [];
  const [selectedNode, setSelectedNode] = useState<PresenceNode | null>(null);

  // Derived metrics for HUD
  const avgCoherence = nodes.length > 0 
    ? nodes.reduce((acc, curr) => acc + curr.coherence, 0) / nodes.length 
    : 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 relative">
      {/* Awareness Mode HUD */}
      <AnimatePresence>
        {isAwarenessMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-30"
          >
            {/* Vignette effect */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_60%,black_100%)] opacity-40" />

            {/* Scanning Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20" />

            {/* Corner Indicators */}
            <div className="absolute top-24 left-8 p-4 border-l-2 border-t-2 border-[#00FF00]/50 rounded-tl-2xl">
              <motion.div 
                animate={{ opacity: [1, 0.4, 1] }} 
                transition={{ duration: 2, repeat: Infinity }}
                className="flex items-center gap-2 mb-2"
              >
                <Radio size={14} className="text-[#00FF00]" />
                <span className="text-[10px] font-mono text-white/60 uppercase">GRID_SCAN: ACTIVE_20FT</span>
              </motion.div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono text-[#00FF00]">{nodes.length}</span>
                <span className="text-[10px] font-mono text-white/40 uppercase">VECTORS_DETECTED</span>
              </div>
            </div>

            <div className="absolute top-24 right-8 p-4 border-r-2 border-t-2 border-[#F27D26]/50 rounded-tr-2xl text-right">
              <div className="flex items-center justify-end gap-2 mb-2">
                <span className="text-[10px] font-mono text-white/60 uppercase">SPATIAL_RESONANCE</span>
                <Activity size={14} className="text-[#F27D26]" />
              </div>
              <div className="flex items-baseline justify-end gap-2">
                <span className="text-2xl font-bold font-mono text-white italic">{avgCoherence.toFixed(1)}%</span>
              </div>
            </div>

            {/* Bottom HUD - Interaction Stream */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-8 items-end p-6 border-b border-white/10 bg-black/20 backdrop-blur-md rounded-t-3xl min-w-[600px]">
              <div className="flex-1">
                 <QualityControlAuditor />
              </div>
              <div className="w-px h-16 bg-white/10" />
              <div className="text-center pb-4">
                <p className="text-[8px] font-mono text-[#8E9299] mb-1 uppercase tracking-widest">GRID_PROXIMITY</p>
                <p className="text-xs font-bold font-mono text-[#00FF00]">0.4m VECTOR</p>
              </div>
              <div className="w-px h-8 bg-white/10 mb-4" />
              <div className="text-center pb-4">
                <p className="text-[8px] font-mono text-[#8E9299] mb-1 uppercase tracking-widest">GEOSPATIAL_PHI</p>
                <p className="text-xs font-bold font-mono text-[#00FF00]">REALTIME_3D</p>
              </div>
            </div>

            {/* Central POV Reticle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-96 h-96 border border-white/20 rounded-full flex items-center justify-center relative"
              >
                <div className="absolute inset-0 border border-dashed border-white/10 rounded-full animate-spin-slow" />
                <div className="w-1 h-1 bg-white rounded-full" />
                <div className="absolute top-0 w-px h-12 bg-white/40" />
                <div className="absolute bottom-0 w-px h-12 bg-white/40" />
                <div className="absolute left-0 h-px w-12 bg-white/40" />
                <div className="absolute right-0 h-px w-12 bg-white/40" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="relative group">
            <HolographicGlobe nodes={nodes} onNodeClick={setSelectedNode} />
            {isAwarenessMode && (
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-xl border border-[#00FF00]/30 px-3 py-1 rounded-full flex items-center gap-2">
                <Users size={12} className="text-[#00FF00]" />
                <span className="text-[9px] font-mono uppercase tracking-widest">Lifeform Awareness Engaged</span>
              </div>
            )}
          </div>
          
          <SensorPredictionPanel />

          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold tracking-tight italic serif text-white">Geospatial Vectors</h3>
              <p className="text-sm font-mono text-[#8E9299] uppercase tracking-widest font-bold mt-1">Live Observation Feed // 20ft Grid Alignment</p>
            </div>
            <button className="text-[10px] font-mono border border-[#00FF00]/50 px-6 py-2 rounded-xl hover:bg-[#00FF00]/10 transition-all font-bold text-[#00FF00] uppercase tracking-widest shadow-[0_0_15px_rgba(0,255,0,0.1)]">
              RECALIBRATE_GRID
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {nodes.map((node) => (
              <PresenceNodeCard key={node.id} node={node} />
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <PresenceChainPanel />
          <SatelliteTrackerPanel />
          <AudiopixelBeamDisplay />
          <AncestralBloodlineExplorer />
        </div>
      </div>
    </div>
  );
}

