import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface AuditLog {
  id: string;
  timestamp: string;
  service: string;
  status: 'VERIFIED' | 'CAUTION' | 'FAILED';
  detail: string;
}

export default function QualityControlAuditor() {
  const [logs, setLogs] = useState<AuditLog[]>([]);

  const generateLog = () => {
    const services = ['GRID_RES', 'GEO_PHI', 'VECTOR_LOCK', 'SYNC_MESH'];
    const statuses: AuditLog['status'][] = ['VERIFIED', 'VERIFIED', 'VERIFIED', 'CAUTION'];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const service = services[Math.floor(Math.random() * services.length)];
    
    const newLog: AuditLog = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      service,
      status,
      detail: status === 'VERIFIED' ? `NOMINAL_OPERATING_PARAMETER` : `DRIFT_DETECTED: 0.00${Math.floor(Math.random() * 99)}%`
    };

    setLogs(prev => [newLog, ...prev].slice(0, 5));
  };

  useEffect(() => {
    const interval = setInterval(generateLog, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#050505] border border-white/10 rounded-2xl p-4 overflow-hidden">
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck size={14} className="text-[#00FF00]" />
          <h3 className="text-[10px] font-mono font-bold text-white uppercase tracking-[0.2em]">Rigor_Audit_Service</h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00FF00] animate-pulse" />
          <span className="text-[8px] font-mono text-[#00FF00]">REALTIME_QC</span>
        </div>
      </div>

      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {logs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              className="flex items-center justify-between py-2 border-b border-white/[0.03] group hover:bg-white/[0.02] px-2 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-[8px] font-mono text-white/30">{log.timestamp}</span>
                <span className="text-[9px] font-bold text-white/80 w-16">{log.service}</span>
                <span className="text-[8px] font-mono text-[#8E9299] hidden md:block">{log.detail}</span>
              </div>
              <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${
                log.status === 'VERIFIED' ? 'border-[#00FF00]/20 text-[#00FF00] bg-[#00FF00]/5' :
                'border-[#F27D26]/20 text-[#F27D26] bg-[#F27D26]/5'
              }`}>
                {log.status === 'VERIFIED' ? <CheckCircle2 size={10} /> : <AlertTriangle size={10} />}
                <span className="text-[8px] font-mono font-bold">{log.status}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center">
        <div className="flex gap-4">
           <div className="flex flex-col">
              <span className="text-[7px] font-mono text-[#8E9299]">TOTAL_SCANS</span>
              <span className="text-[10px] font-mono text-white">48,932,101</span>
           </div>
           <div className="flex flex-col">
              <span className="text-[7px] font-mono text-[#8E9299]">AUTH_LEVEL</span>
              <span className="text-[10px] font-mono text-[#00FF00]">SOVEREIGN</span>
           </div>
        </div>
        <Activity size={12} className="text-white/20" />
      </div>
    </div>
  );
}
