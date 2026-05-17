import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Globe, Shield } from 'lucide-react';

const tiers = [
  {
    name: 'Essence',
    price: '0',
    description: 'Entry level generational mapping',
    features: ['3 Ancestral Nodes', 'Daily Compliance Scan', 'Standard Presence Mesh'],
    color: '#8E9299'
  },
  {
    name: 'Legacy',
    price: '49',
    description: 'Full bloodline explorer with real-time sync',
    features: ['Unlimited Ancestral Nodes', '15 min Compliance Scan', 'Turbo Presence Mesh', 'Staking Rewards'],
    color: '#F27D26',
    popular: true
  },
  {
    name: 'Sovereign',
    price: '299',
    description: 'Enterprise grade redemptive infrastructure',
    features: ['Dedicated Mesh Relay', 'Real-time Compliance Audit', 'Priority Staking', 'White-glove Genealogy'],
    color: '#D4AF37'
  }
];

export default function Billing() {
  return (
    <div className="space-y-12 pb-20">
      <div className="max-w-3xl">
        <h2 className="text-4xl font-bold tracking-tighter italic serif mb-4">Scale your Presence</h2>
        <p className="text-[#8E9299] text-lg leading-relaxed">
          Choose a plan that fits your generational mapping needs. All plans include PresenceChain integrated security.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {tiers.map((tier) => (
          <div 
            key={tier.name}
            className={`bg-[#151619] border rounded-3xl p-8 relative flex flex-col ${
              tier.popular ? 'border-[#F27D26]' : 'border-[#141414]'
            }`}
          >
            {tier.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#F27D26] text-black text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                Most Chosen
              </div>
            )}
            
            <div className="mb-8">
              <h3 className="text-2xl font-bold tracking-tight mb-2" style={{ color: tier.color }}>{tier.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tighter">${tier.price}</span>
                <span className="text-[#8E9299] text-sm font-mono uppercase">/mo</span>
              </div>
              <p className="text-sm text-[#8E9299] mt-4">{tier.description}</p>
            </div>

            <div className="space-y-4 flex-1 mb-10">
              {tier.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <div className="mt-0.5 p-0.5 rounded-full bg-[#00FF00]/20 text-[#00FF00]">
                    <Check size={12} />
                  </div>
                  <span className="text-sm text-white/80">{feature}</span>
                </div>
              ))}
            </div>

            <a 
              href="https://cash.app/$Josephrounsaville00"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-4 rounded-2xl font-bold tracking-widest uppercase text-xs transition-all text-center flex items-center justify-center gap-2 ${
                tier.popular 
                  ? 'bg-[#F27D26] text-black hover:bg-[#F27D26]/90' 
                  : 'bg-[#050505] text-white border border-[#141414] hover:border-white/20'
              }`}
            >
              Initialize {tier.name} via Cash App
            </a>
          </div>
        ))}
      </div>

      <div className="bg-[#151619] border border-[#141414] rounded-3xl p-10 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 space-y-4">
          <div className="p-3 bg-[#F27D26]/20 rounded-2xl w-fit text-[#F27D26]">
            <Zap size={24} />
          </div>
          <h3 className="text-2xl font-bold tracking-tight italic serif">Need more power?</h3>
          <p className="text-[#8E9299] max-w-md">
            Our Custom Infrastructure plans allow for dedicated multi-regional node deployment and advanced compliance routing.
          </p>
        </div>
        <a 
          href="https://cash.app/$Josephrounsaville00"
          target="_blank"
          rel="noopener noreferrer"
          className="px-10 py-5 bg-white text-black font-bold rounded-2xl hover:bg-white/90 transition-all uppercase tracking-widest text-xs text-center"
        >
          Sponsor Creator via Cash App
        </a>
      </div>
    </div>
  );
}
