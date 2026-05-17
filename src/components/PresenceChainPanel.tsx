import React from 'react';
import { motion } from 'motion/react';
import { Wallet, ArrowUpRight, History, CreditCard } from 'lucide-react';
import { colors } from '../utils/colors';

export default function PresenceChainPanel() {
  const transactions = [
    { id: 'tx-1', type: 'Node Staking', amount: '-500 REDM', date: '2 min ago', status: 'Confirmed' },
    { id: 'tx-2', type: 'Reward Distr.', amount: '+12.4 REDM', date: '15 min ago', status: 'Confirmed' },
    { id: 'tx-3', type: 'Mesh Access', amount: '-2.5 REDM', date: '1 hour ago', status: 'Confirmed' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-[#F27D26] to-[#FF4e00] p-8 rounded-3xl relative overflow-hidden group">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl">
              <Wallet size={20} className="text-white" />
            </div>
            <span className="text-sm font-semibold text-white/80 uppercase tracking-widest">PresenceChain Wallet</span>
          </div>
          <p className="text-5xl font-bold text-white tracking-tighter mb-2">12,450.00 <span className="text-2xl font-light opacity-60">REDM</span></p>
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <span className="font-mono">≈ $42,105.50 USD</span>
            <span className="text-[#00FF00] font-bold">+5.2%</span>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-2">Creator Cashtag</p>
            <a 
              href="https://cash.app/$Josephrounsaville00" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm font-bold text-white hover:text-black transition-colors"
            >
              $Josephrounsaville00
            </a>
          </div>
        </div>
        
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-white/20 transition-all duration-700" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-2xl -ml-10 -mb-10" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button className="flex flex-col items-center justify-center p-6 bg-[#151619] border border-[#141414] rounded-2xl hover:border-[#F27D26]/50 transition-all gap-3 overflow-hidden group">
          <div className="p-3 bg-[#050505] rounded-xl group-hover:scale-110 transition-transform">
            <ArrowUpRight size={24} className="text-[#F27D26]" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#8E9299]">Stake Tokens</span>
        </button>
        <button className="flex flex-col items-center justify-center p-6 bg-[#151619] border border-[#141414] rounded-2xl hover:border-[#F27D26]/50 transition-all gap-3 overflow-hidden group">
          <div className="p-3 bg-[#050505] rounded-xl group-hover:scale-110 transition-transform">
            <CreditCard size={24} className="text-[#F27D26]" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#8E9299]">Top Up</span>
        </button>
      </div>

      <div className="bg-[#151619] border border-[#141414] rounded-3xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-bold tracking-tight flex items-center gap-2">
            <History size={16} className="text-[#F27D26]" /> 
            RECENT LEDGER
          </h3>
          <button className="text-[10px] font-mono text-[#8E9299] hover:text-white uppercase tracking-widest">View All</button>
        </div>
        <div className="space-y-4">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-3 bg-[#050505] rounded-xl border border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00FF00]" />
                <div>
                  <p className="text-xs font-bold">{tx.type}</p>
                  <p className="text-[10px] text-[#8E9299]">{tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-xs font-bold ${tx.amount.startsWith('-') ? 'text-white' : 'text-[#00FF00]'}`}>
                  {tx.amount}
                </p>
                <p className="text-[9px] font-mono text-[#8E9299]">{tx.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
