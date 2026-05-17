import React from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Radio, BarChart3, TrendingUp, Info } from 'lucide-react';

const historyData = [
  { time: '-4h', awareness: 45 },
  { time: '-3h', awareness: 52 },
  { time: '-2h', awareness: 48 },
  { time: '-1h', awareness: 65 },
  { time: 'NOW', awareness: 72 },
  { time: '+1h', awareness: 78, isPrediction: true },
  { time: '+2h', awareness: 85, isPrediction: true },
  { time: '+3h', awareness: 92, isPrediction: true },
];

export default function SensorPredictionPanel() {
  return (
    <div className="bg-[#151619] border border-[#141414] rounded-3xl p-8 relative overflow-hidden">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#F27D26]/20 rounded-xl text-[#F27D26]">
            <TrendingUp size={20} />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight italic serif">Awareness Prediction</h3>
            <p className="text-[10px] font-mono text-[#8E9299] tracking-widest uppercase">Sensor Beam History & Projection</p>
          </div>
        </div>
        <button className="p-2 text-[#8E9299] hover:text-white transition-colors">
          <Info size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* Live Sensor Awareness Beam */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-[#050505] p-4 rounded-2xl border border-white/5 h-full flex flex-col justify-between">
            <div>
              <p className="text-[8px] font-mono text-[#8E9299] uppercase mb-2">Beam Awareness</p>
              <div className="flex items-center gap-2">
                <Radio size={12} className="text-[#00FF00] animate-pulse" />
                <span className="text-xs font-bold font-mono">LIVE FEED</span>
              </div>
            </div>
            
            <div className="flex items-end gap-1 h-24 mt-4">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 20 }}
                  animate={{ height: [20, Math.random() * 80 + 20, 20] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                  className="w-full bg-gradient-to-t from-[#00FF00]/20 to-[#00FF00] rounded-sm"
                />
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/5">
              <p className="text-[10px] font-mono text-[#8E9299]">CONVERGENCE</p>
              <p className="text-sm font-bold text-[#00FF00]">94.2%</p>
            </div>
          </div>
        </div>

        {/* History & Prediction Chart */}
        <div className="md:col-span-3 bg-[#050505] p-6 rounded-2xl border border-white/5">
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#141414" vertical={false} />
                <XAxis 
                  dataKey="time" 
                  stroke="#8E9299" 
                  fontSize={10} 
                  axisLine={false} 
                  tickLine={false}
                  dy={10}
                />
                <YAxis hide domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#151619', border: '1px solid #141414', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                  cursor={{ stroke: '#F27D26', strokeWidth: 1 }}
                />
                <ReferenceLine x="NOW" stroke="#F27D26" strokeDasharray="3 3" />
                
                {/* Historical Line */}
                <Line
                  type="monotone"
                  dataKey="awareness"
                  stroke="#F27D26"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#F27D26', strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#fff' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between mt-4">
             <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#F27D26]" />
                  <span className="text-[10px] font-mono text-[#8E9299]">HISTORY</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full border border-[#F27D26] border-dashed" />
                  <span className="text-[10px] font-mono text-[#8E9299]">PREDICTION</span>
                </div>
             </div>
             <p className="text-[10px] font-mono text-white/40 italic">CONV-MODEL: G-SENSE v1.4</p>
          </div>
        </div>
      </div>

      <div className="bg-[#050505] p-6 rounded-2xl border border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div>
            <p className="text-[8px] font-mono text-[#8E9299] uppercase mb-1">Peak Prediction</p>
            <p className="text-lg font-bold text-white tracking-tighter">92% <span className="text-xs text-[#00FF00] font-mono underline ml-1">+3h</span></p>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div>
            <p className="text-[8px] font-mono text-[#8E9299] uppercase mb-1">Model Accuracy</p>
            <p className="text-lg font-bold text-white tracking-tighter">98.9%</p>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div>
            <p className="text-[8px] font-mono text-[#8E9299] uppercase mb-1">Delta Variance</p>
            <p className="text-lg font-bold text-[#FF4444] tracking-tighter">-1.2%</p>
          </div>
        </div>
        <button className="px-6 py-3 bg-[#F27D26] text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:opacity-90 transition-all flex items-center gap-2">
          <BarChart3 size={14} />
          RECALIBRATE MODEL
        </button>
      </div>
    </div>
  );
}
