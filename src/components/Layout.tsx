import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, CreditCard, ShieldCheck, Menu, X, Bell, User, Eye, Sliders, LogOut, Hash, Radio, Bot } from 'lucide-react';
import { colors } from '../utils/colors';
import RuntimeClock from './RuntimeClock';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import { useAuth } from './AuthProvider';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  isAwarenessMode: boolean;
  onToggleAwareness: () => void;
}

export default function Layout({ children, activeTab, onTabChange, isAwarenessMode, onToggleAwareness }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile default closed
  const { user } = useAuth();

  const handleLogout = () => {
    signOut(auth);
  };

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Observation_HUD' },
    { id: 'rcorex', icon: Bot, label: 'GEO_Observation_Core' },
    { id: 'social', icon: Hash, label: 'Mesh_Sync' },
    { id: 'nodes', icon: Radio, label: 'Grid_Nodes' },
    { id: 'billing', icon: CreditCard, label: 'Resource_Allocation' },
    { id: 'compliance', icon: ShieldCheck, label: 'Sovereign_Protocol' },
    { id: 'settings', icon: Sliders, label: 'Grid_Control' },
  ];

  return (
    <div className={`flex h-screen bg-[#050505] text-white font-sans overflow-hidden transition-all duration-1000 ${isAwarenessMode ? 'bg-[#000]' : ''}`}>
      {/* Immersive Overlay Gradient for Awareness Mode */}
      <AnimatePresence>
        {isAwarenessMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#F27D26_0%,transparent_50%)] blur-[100px]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar / Mobile Menu */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? (window.innerWidth < 768 ? '100%' : 280) : (window.innerWidth < 768 ? 0 : 80) }}
        className={`relative flex flex-col border-r border-white/5 bg-[#050505] z-50 transition-all ${window.innerWidth < 768 && !isSidebarOpen ? 'border-none' : ''}`}
      >
        <div className="p-6 flex items-center justify-between">
          {(isSidebarOpen || window.innerWidth >= 768) && (
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xl font-bold tracking-tighter text-[#00FF00] font-mono"
            >
              R-GEO.HUB
            </motion.h1>
          )}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-[#141414] rounded-lg md:hidden">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onTabChange(item.id);
                if (window.innerWidth < 768) setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-white/5 text-[#F27D26] shadow-lg shadow-[#F27D26]/10' 
                  : 'text-[#8E9299] hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={20} className="shrink-0" />
              {(isSidebarOpen || window.innerWidth >= 768) && <span className="ml-4 font-medium">{item.label}</span>}
              {activeTab === item.id && (isSidebarOpen || window.innerWidth >= 768) && (
                <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-6 mt-auto border-t border-white/5 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#F27D26] to-[#00FF00] p-[1px]">
              <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center overflow-hidden">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <User size={18} />
                )}
              </div>
            </div>
            {(isSidebarOpen || window.innerWidth >= 768) && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate text-[#00FF00]">{user?.displayName || 'Observer_Initiate'}</p>
                <p className="text-[10px] font-mono text-[#8E9299] truncate uppercase tracking-widest">Rank: Sovereign_Alpha</p>
              </div>
            )}
          </div>
          
          {(isSidebarOpen || window.innerWidth >= 768) && (
            <button 
              onClick={handleLogout}
              className="w-full flex items-center p-3 rounded-xl text-[#8E9299] hover:bg-red-500/10 hover:text-red-500 transition-all font-mono text-xs uppercase tracking-widest"
            >
              <LogOut size={16} className="shrink-0" />
              <span className="ml-4">Terminate Session</span>
            </button>
          )}
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative overflow-hidden z-10">
        {/* Header */}
        <header className="h-20 border-b border-white/5 px-4 md:px-8 flex items-center justify-between bg-[#050505]/60 backdrop-blur-3xl z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
              className="p-2 md:hidden block hover:bg-white/5 rounded-lg"
            >
              <Menu size={20} />
            </button>
            <div className="hidden md:flex items-center gap-4">
              <h2 className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#8E9299]">
                OBSERVATION LINK: <span className="text-[#00FF00] font-bold">ESTABLISHED</span>
              </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-4 md:gap-8">
            <button 
              onClick={onToggleAwareness}
              className={`flex items-center gap-2 px-6 py-2 rounded-xl border transition-all ${
                isAwarenessMode 
                  ? 'border-[#00FF00] bg-[#00FF00]/10 text-[#00FF00] shadow-[0_0_20px_rgba(0,255,0,0.1)]' 
                  : 'border-white/10 text-white/40 hover:text-white'
              }`}
            >
              <Eye size={16} className={isAwarenessMode ? 'animate-pulse' : ''} />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] hidden sm:inline font-bold">
                {isAwarenessMode ? 'Grid_View: 20ft' : 'INITIATE_POV'}
              </span>
            </button>

            <RuntimeClock />
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[1600px] mx-auto w-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

