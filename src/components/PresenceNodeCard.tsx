import React from 'react';
import { motion } from 'motion/react';
import { Activity, Shield, MapPin } from 'lucide-react';
import { PresenceNode } from '../types';
import { getCoherenceColor } from '../utils/colors';

interface PresenceNodeCardProps {
  node: PresenceNode;
  key?: React.Key;
}

export default function PresenceNodeCard({ node }: PresenceNodeCardProps) {
  const coherenceColor = getCoherenceColor(node.coherence);

  return (
    <motion.div
      layout
      className="bg-[#151619] rounded-2xl border border-[#141414] p-5 hover:border-white/10 transition-colors group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#050505] flex items-center justify-center border border-white/5">
            <MapPin size={18} className="text-[#8E9299] group-hover:text-white transition-colors" />
          </div>
          <div>
            <h4 className="text-sm font-bold tracking-tight">{node.label}</h4>
            <p className="text-[10px] font-mono text-[#8E9299] uppercase">{node.id}</p>
          </div>
        </div>
        <div 
          className="px-2 py-1 rounded-md text-[10px] font-mono"
          style={{ backgroundColor: `${coherenceColor}20`, color: coherenceColor }}
        >
          {node.coherence.toFixed(1)}% COH
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] font-mono text-[#8E9299] uppercase">Quantum Coherence</span>
          </div>
          <div className="h-1.5 w-full bg-[#050505] rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${node.coherence}%` }}
              className="h-full rounded-full"
              style={{ backgroundColor: coherenceColor }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-[#050505] p-2 rounded-lg border border-white/5">
            <div className="flex items-center gap-2 mb-1">
              <Activity size={12} className="text-[#F27D26]" />
              <span className="text-[9px] font-mono text-[#8E9299]">THROUGHPUT</span>
            </div>
            <p className="text-xs font-bold">1.2 GB/s</p>
          </div>
          <div className="bg-[#050505] p-2 rounded-lg border border-white/5">
            <div className="flex items-center gap-2 mb-1">
              <Shield size={12} className="text-[#00FF00]" />
              <span className="text-[9px] font-mono text-[#8E9299]">STABILITY</span>
            </div>
            <p className="text-xs font-bold">OPTIMAL</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
