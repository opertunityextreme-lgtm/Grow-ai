import React from 'react';
import ComplianceTracker from '../components/ComplianceTracker';
import { motion } from 'motion/react';
import { FileText, Download, Filter, Search } from 'lucide-react';

export default function Compliance() {
  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold tracking-tighter italic serif mb-2">Compliance Governance</h2>
          <p className="text-[#8E9299] font-mono text-xs uppercase tracking-[0.2em]">Live Integrity Monitoring & Audit Ledger</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-[#151619] border border-[#141414] rounded-2xl hover:border-white/10 transition-all">
            <Download size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">Export Audit</span>
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-[#F27D26] text-black rounded-2xl font-bold hover:opacity-90 transition-all">
            <FileText size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">Generate Report</span>
          </button>
        </div>
      </div>

      <ComplianceTracker />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 bg-[#151619] border border-[#141414] rounded-3xl p-6 h-fit sticky top-8">
          <h3 className="text-sm font-bold tracking-widest uppercase mb-6 flex items-center gap-2">
            <Filter size={16} className="text-[#F27D26]" />
            Regulatory Filters
          </h3>
          <div className="space-y-4">
            {['GDPR-Q', 'HIPAA-MESH', 'SEC-Presence', 'SOC2-Quantum'].map(filter => (
              <label key={filter} className="flex items-center gap-3 cursor-pointer group">
                <div className="w-5 h-5 rounded border border-[#141414] bg-[#050505] flex items-center justify-center group-hover:border-[#F27D26]/50 transition-all">
                  <div className="w-2 h-2 rounded-sm bg-[#F27D26] opacity-0 group-has-[:checked]:opacity-100" />
                </div>
                <input type="checkbox" className="hidden" />
                <span className="text-sm text-[#8E9299] group-hover:text-white transition-colors">{filter}</span>
              </label>
            ))}
          </div>
          <div className="mt-8 pt-8 border-t border-[#141414]">
            <p className="text-[10px] font-mono text-[#8E9299] leading-relaxed uppercase">
              Compliance frameworks are updated automatically via the sovereign mesh.
            </p>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-[#151619] border border-[#141414] rounded-3xl p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold tracking-tight">Governance Entities</h3>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E9299]" />
                <input 
                  type="text" 
                  placeholder="SEARCH ENTITIES..." 
                  className="bg-[#050505] border border-[#141414] rounded-xl pl-10 pr-4 py-2 text-xs font-mono focus:outline-none focus:border-[#F27D26]/50 transition-all"
                />
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#141414]">
                    <th className="pb-4 text-[10px] font-mono text-[#8E9299] uppercase pr-4">Entity Path</th>
                    <th className="pb-4 text-[10px] font-mono text-[#8E9299] uppercase pr-4">Status</th>
                    <th className="pb-4 text-[10px] font-mono text-[#8E9299] uppercase pr-4">Authority</th>
                    <th className="pb-4 text-[10px] font-mono text-[#8E9299] uppercase text-right">Integrity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141414]">
                  {[
                    { path: 'mesh.nodes.la-01', status: 'VERIFIED', auth: 'Mesh Central', integrity: '100%' },
                    { path: 'chain.ledger.main', status: 'VERIFIED', auth: 'PresenceChain', integrity: '100%' },
                    { path: 'users.profiles.encrypted', status: 'AUDITING', auth: 'Privacy Shield', integrity: '98.5%' },
                    { path: 'mesh.relays.sea-04', status: 'VERIFIED', auth: 'Mesh Central', integrity: '100%' },
                  ].map((row, i) => (
                    <tr key={i} className="group hover:bg-white/5 transition-colors">
                      <td className="py-4 font-mono text-xs pr-4">{row.path}</td>
                      <td className="py-4 pr-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          row.status === 'VERIFIED' ? 'bg-[#00FF00]/10 text-[#00FF00]' : 'bg-[#FFD700]/10 text-[#FFD700]'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-4 text-xs text-[#8E9299] pr-4">{row.auth}</td>
                      <td className="py-4 text-xs font-bold text-right">{row.integrity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
