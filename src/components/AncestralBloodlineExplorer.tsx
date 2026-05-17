import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GitBranch, User, ChevronRight, ChevronDown, Info } from 'lucide-react';
import { AncestorNode } from '../types';

import { MOCK_ANCESTORS } from '../constants';

interface NodeProps {
  node: AncestorNode;
  depth?: number;
  key?: React.Key;
}

function Node({ node, depth = 0 }: NodeProps) {
  const [isOpen, setIsOpen] = useState(depth < 1);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="relative">
      <div 
        className={`flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer mb-2 ${
          isOpen ? 'bg-[#151619] border-[#F27D26]/30' : 'bg-[#050505] border-[#141414] hover:border-white/10'
        }`}
        onClick={() => setIsOpen(!isOpen)}
        style={{ marginLeft: `${depth * 24}px` }}
      >
        <div className="w-10 h-10 rounded-full bg-[#141414] flex items-center justify-center border border-white/5 text-[#F27D26]">
          <User size={18} />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-bold">{node.name}</h4>
          <p className="text-[10px] font-mono text-[#8E9299] uppercase">{node.role} • {node.year}</p>
        </div>
        {hasChildren && (
          <div className="text-[#8E9299]">
            {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
        )}
      </div>

      <AnimatePresence>
        {isOpen && hasChildren && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="absolute top-0 left-[20px] bottom-0 w-px bg-[#141414] -z-10" 
                 style={{ left: `${depth * 24 + 20}px` }} 
            />
            {node.children!.map(child => (
              <Node key={child.id} node={child} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AncestralBloodlineExplorer() {
  return (
    <div className="bg-[#151619] border border-[#141414] rounded-3xl p-8 relative overflow-hidden">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#F27D26]/20 rounded-xl text-[#F27D26]">
            <GitBranch size={20} />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight italic serif">Ancestral Bloodline</h3>
            <p className="text-xs font-mono text-[#8E9299] tracking-widest uppercase">Generational Coherence Mapping</p>
          </div>
        </div>
        <button className="p-2 text-[#8E9299] hover:text-white transition-colors">
          <Info size={20} />
        </button>
      </div>

      <div className="space-y-4 max-h-[600px] overflow-y-auto pr-4 scrollbar-hide">
        {MOCK_ANCESTORS.map(node => (
          <Node key={node.id} node={node} />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#151619] to-transparent pointer-events-none" />
    </div>
  );
}
