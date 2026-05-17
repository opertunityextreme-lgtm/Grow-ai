import React from 'react';
import { motion } from 'motion/react';
import { auth } from '../lib/firebase';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { Shield, Lock, Fingerprint, ChevronRight } from 'lucide-react';

export default function Login() {
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F27D26]/5 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00FF00]/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-[#151619] border border-white/5 rounded-[40px] p-10 relative z-10 shadow-2xl"
      >
        <div className="text-center mb-10">
          <div className="inline-flex p-4 bg-[#F27D26]/20 rounded-3xl text-[#F27D26] mb-6 shadow-[0_0_20px_rgba(242,125,38,0.2)]">
            <Shield size={32} />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter italic serif mb-3 italic">Sovereign Access</h1>
          <p className="text-[#8E9299] font-mono text-xs uppercase tracking-[0.2em]">Runtime Terminal v4.2.0</p>
        </div>

        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-4 p-4 bg-black/40 rounded-2xl border border-white/5">
            <Lock size={18} className="text-white/40" />
            <p className="text-xs text-white/60 leading-relaxed font-mono">ENCRYPTED SESSION MESH ACTIVE</p>
          </div>
          <div className="flex items-center gap-4 p-4 bg-black/40 rounded-2xl border border-white/5">
            <Fingerprint size={18} className="text-white/40" />
            <p className="text-xs text-white/60 leading-relaxed font-mono">BIOMETRIC HANDSHAKE REQUIRED</p>
          </div>
        </div>

        <button 
          onClick={handleGoogleLogin}
          className="w-full bg-white text-black py-4 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] group"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
          Authenticate with Google
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="mt-8 text-center">
          <p className="text-[10px] font-mono text-[#8E9299] uppercase tracking-widest leading-loose">
            By accessing this mesh you agree to the <br /> 
            <span className="text-[#F27D26] cursor-pointer hover:underline">Sovereign Data Protocols</span>
          </p>
        </div>
      </motion.div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(242,125,38,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(242,125,38,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20" />
    </div>
  );
}
