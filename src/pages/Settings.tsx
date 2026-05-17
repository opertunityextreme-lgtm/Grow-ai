import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Zap, Radio, Shield, Fingerprint, Activity, ChevronRight, Sliders } from 'lucide-react';

interface EvolutionSetting {
  id: string;
  name: string;
  level: number;
  maxLevel: number;
  description: string;
  icon: any;
  color: string;
}

export default function Settings() {
  const [settings, setSettings] = useState<EvolutionSetting[]>([
    { 
      id: 'presence', 
      name: 'Mesh Sensitivity', 
      level: 4, 
      maxLevel: 10, 
      description: 'Granularity of lifeform awareness detection in the third-person POV.',
      icon: Radio,
      color: '#00FF00'
    },
    { 
      id: 'bloodline', 
      name: 'Generational Depth', 
      level: 2, 
      maxLevel: 5, 
      description: 'Historical lookback depth for the Ancestral Bloodline explorer.',
      icon: Fingerprint,
      color: '#D4AF37'
    },
    { 
      id: 'beam', 
      name: 'Beam Superposition', 
      level: 7, 
      maxLevel: 10, 
      description: 'Interference pattern complexity for satellite pixel-forming.',
      icon: Zap,
      color: '#F27D26'
    },
    { 
      id: 'compliance', 
      name: 'Audit Persistence', 
      level: 1, 
      maxLevel: 3, 
      description: 'Continuous runtime check interval for mesh integrity.',
      icon: Shield,
      color: '#F27D26'
    },
  ]);

  const handleUpgrade = (id: string) => {
    setSettings(prev => prev.map(s => {
      if (s.id === id && s.level < s.maxLevel) {
        return { ...s, level: s.level + 1 };
      }
      return s;
    }));
  };

  return (
    <div className="space-y-12 pb-20">
      <div className="max-w-3xl">
        <h2 className="text-4xl font-bold tracking-tighter italic serif mb-4">System Evolution</h2>
        <p className="text-[#8E9299] text-lg leading-relaxed">
          Evolve the underlying parameters of your sovereign SaaS environment. Higher levels unlock deeper awareness persistence and technical granularity.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {settings.map((setting) => (
          <div key={setting.id} className="bg-[#151619] border border-[#141414] rounded-3xl p-8 group hover:border-white/10 transition-all">
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#050505] rounded-2xl border border-white/5 text-white/80 group-hover:text-white transition-colors">
                  <setting.icon size={24} style={{ color: setting.color }} />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{setting.name}</h3>
                  <p className="text-[10px] font-mono text-[#8E9299] uppercase tracking-widest">Stage {setting.level} of {setting.maxLevel}</p>
                </div>
              </div>
              <div className="flex gap-1">
                {[...Array(setting.maxLevel)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-1.5 h-6 rounded-full transition-all duration-500 ${
                      i < setting.level ? 'opacity-100' : 'bg-white/5'
                    }`} 
                    style={{ backgroundColor: i < setting.level ? setting.color : undefined }}
                  />
                ))}
              </div>
            </div>

            <p className="text-sm text-[#8E9299] mb-10 leading-relaxed min-h-[40px]">
              {setting.description}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 bg-[#050505] px-4 py-2 rounded-xl border border-white/5">
                <Activity size={14} className="text-[#8E9299]" />
                <span className="text-xs font-mono text-white/60">EVOLUTION COST: <span className="text-white">{(setting.level * 100).toFixed(0)} REDM</span></span>
              </div>
              <button 
                onClick={() => handleUpgrade(setting.id)}
                disabled={setting.level === setting.maxLevel}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all ${
                  setting.level === setting.maxLevel 
                    ? 'bg-[#141414] text-[#8E9299] cursor-not-allowed' 
                    : 'bg-white text-black hover:scale-105 active:scale-95'
                }`}
              >
                {setting.level === setting.maxLevel ? 'MAX EVOLVED' : 'EVOLVE'}
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-gradient-to-tr from-[#151619] to-transparent border border-[#141414] rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 rounded-full border-4 border-dashed border-[#F27D26]/20 flex items-center justify-center animate-spin-slow">
              <Cpu size={32} className="text-[#F27D26]" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h4 className="text-lg font-bold mb-2">Automated Optimization Engine</h4>
              <p className="text-sm text-[#8E9299]">Allow the sovereign mesh to auto-evolve settings based on real-time lifeform density markers.</p>
            </div>
            <button className="px-8 py-4 bg-[#141414] border border-white/5 rounded-2xl text-[10px] font-mono font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
              Enable Auto-Flow
            </button>
        </div>
        
        <div className="bg-[#151619] border border-[#141414] rounded-3xl p-8 flex flex-col items-center justify-center text-center">
            <Sliders size={24} className="text-[#8E9299] mb-4" />
            <h4 className="text-sm font-bold uppercase tracking-widest mb-2">Architect Mode</h4>
            <p className="text-[10px] font-mono text-[#8E9299]">ADVANCED PARAMETER ACCESS REQUIRED</p>
        </div>
      </div>
    </div>
  );
}
