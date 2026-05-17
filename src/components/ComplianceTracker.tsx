import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ShieldCheck, AlertCircle, Clock, Search } from 'lucide-react';

const data = [
  { time: '00:00', compliance: 98 },
  { time: '04:00', compliance: 95 },
  { time: '08:00', compliance: 99 },
  { time: '12:00', compliance: 97 },
  { time: '16:00', compliance: 94 },
  { time: '20:00', compliance: 98 },
  { time: '24:00', compliance: 100 },
];

const logs = [
  { id: '1', event: 'Quantum Handshake verified', status: 'clean', time: '12:45' },
  { id: '2', event: 'Mesh Node LA-01 heartbeat', status: 'clean', time: '12:40' },
  { id: '3', event: 'Anomaly detected in NY-4', status: 'violation', time: '12:35' },
  { id: '4', event: 'Compliance re-sync initiated', status: 'pending', time: '12:30' },
];

export default function ComplianceTracker() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#151619] border border-[#141414] rounded-3xl p-6 flex flex-col justify-between">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck size={20} className="text-[#00FF00]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#8E9299]">Current Score</span>
          </div>
          <p className="text-4xl font-bold tracking-tighter">99.8%</p>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-mono text-[#00FF00]">
            <Clock size={12} />
            <span>LAST SCAN: RECENTLY</span>
          </div>
        </div>
        <div className="col-span-2 bg-[#151619] border border-[#141414] rounded-3xl p-6">
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#141414" />
                <XAxis dataKey="time" stroke="#8E9299" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis hide domain={[80, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#151619', border: '1px solid #141414', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="compliance" stroke="#D4AF37" strokeWidth={2} fillOpacity={1} fill="url(#colorComp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-[#151619] border border-[#141414] rounded-3xl p-6">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-sm font-bold tracking-tight flex items-center gap-2 uppercase">
            <Search size={16} className="text-[#D4AF37]" />
            LIVE COMPLIANCE LEDGER
          </h3>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-[#050505] rounded-full text-[10px] font-mono text-white border border-white/5">FILTER: ALL</span>
          </div>
        </div>

        <div className="space-y-2">
          {logs.map((log) => (
            <div key={log.id} className="grid grid-cols-12 items-center p-4 bg-[#050505] rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="col-span-1">
                {log.status === 'clean' && <ShieldCheck size={16} className="text-[#00FF00]" />}
                {log.status === 'violation' && <AlertCircle size={16} className="text-[#FF4444]" />}
                {log.status === 'pending' && <Clock size={16} className="text-[#FFD700]" />}
              </div>
              <div className="col-span-9">
                <p className="text-sm font-medium">{log.event}</p>
                <p className="text-[10px] font-mono text-[#8E9299]">EV-ID: 78234-AX-99</p>
              </div>
              <div className="col-span-2 text-right">
                <span className="text-xs font-mono text-[#8E9299]">{log.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
