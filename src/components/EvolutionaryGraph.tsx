import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface EvolutionaryPoint {
  generation: string;
  mutation: number;
  integrity: number;
}

export default function EvolutionaryGraph() {
  const data: EvolutionaryPoint[] = useMemo(() => [
    { generation: 'G5', mutation: 0.1, integrity: 0.99 },
    { generation: 'G4', mutation: 0.25, integrity: 0.95 },
    { generation: 'G3', mutation: 0.4, integrity: 0.88 },
    { generation: 'G2', mutation: 0.6, integrity: 0.82 },
    { generation: 'G1', mutation: 0.75, integrity: 0.75 },
    { generation: 'G0', mutation: 0.9, integrity: 0.65 },
  ], []);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end h-24 gap-1">
        {data.map((point, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
            <div className="w-full relative flex flex-col justify-end h-full">
              {/* Integrity Bar */}
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${point.integrity * 100}%` }}
                className="w-full bg-[#00FF00]/20 border-t border-[#00FF00] rounded-t-sm relative z-10"
              />
              {/* Mutation Line */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ bottom: `${point.mutation * 100}%` }}
                className="absolute inset-x-0 h-[2px] bg-[#F27D26] shadow-[0_0_8px_#F27D26] z-20"
              />
            </div>
            <span className="text-[7px] font-mono text-[#8E9299] group-hover:text-white transition-colors">
              {point.generation}
            </span>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-[8px] font-mono">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-[#00FF00]" />
          <span className="text-[#8E9299]">INTEGRITY_INDEX</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-[#F27D26]" />
          <span className="text-[#8E9299]">MUTATION_RATE</span>
        </div>
      </div>
    </div>
  );
}
