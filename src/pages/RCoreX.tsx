import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Zap, Bot, Shrink, Maximize2, Cpu, Network, Layers, History, BrainCircuit, Cloud, Rocket, Globe, Waves, Volume2, VolumeX, Eye, EyeOff, Radio } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../components/AuthProvider';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, query, orderBy, limit, onSnapshot, addDoc, serverTimestamp, getDocs } from 'firebase/firestore';
import QuantumVisualizer from '../components/QuantumVisualizer';
import { quantumAudio } from '../services/QuantumAudioService';
import QualityControlAuditor from '../components/QualityControlAuditor';
import EvolutionaryGraph from '../components/EvolutionaryGraph';

interface ChatMessage {
  role: 'user' | 'model';
  parts: [{ text: string }];
  core?: string;
}

interface ArtifactStrand {
  id: string;
  type: 'code' | 'ui' | 'data' | 'deployment';
  title: string;
  content: string;
}

export default function RCoreX() {
  const { user } = useAuth();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [memorySyncing, setMemorySyncing] = useState(true);
  const [isSeeding, setIsSeeding] = useState(false);
  const [activeStrand, setActiveStrand] = useState<ArtifactStrand | null>(null);
  const [isImmersive, setIsImmersive] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [qhasStats, setQhasStats] = useState({ intensity: 0.5, objects: 12, entanglement: 0.8 });
  const [tickerLogs, setTickerLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Simulated live delta feed
  useEffect(() => {
    const logs = [
      'NEURAL_SYNC: 0x82f...a9c Calibrating...',
      'QHAS_RESONANCE: Delta +0.04 Hz detected',
      'VOICE_SYNTH: Ancestral Lineage G4 Active',
      'VOID_NODE: Packet received from Sovereign Mesh',
      'PROVENANCE: Block 8.4M verified',
      'COGNITIVE_DELTA: +12% Efficiency indexed',
    ];
    let i = 0;
    const interval = setInterval(() => {
      setTickerLogs(prev => [logs[i % logs.length], ...prev].slice(0, 5));
      i++;
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // ... (keeping existing logic functions like parseStrands, getRelevantContext, handleSend etc.)

  // Parse artifacts from text
  const parseStrands = (text: string): ArtifactStrand[] => {
    const strands: ArtifactStrand[] = [];
    const regex = /<rcorex_strand type="([^"]+)" title="([^"]+)">([\s\S]*?)<\/rcorex_strand>/g;
    let match;
    while ((match = regex.exec(text)) !== null) {
      strands.push({
        id: Math.random().toString(36).substr(2, 9),
        type: match[1] as any,
        title: match[2],
        content: match[3].trim()
      });
    }
    return strands;
  };

  // Sophisticated Retrieval: Keyword matching for context
  const getRelevantContext = (currentInput: string) => {
    const keywords = currentInput.toLowerCase().split(/\W+/).filter(w => w.length > 4);
    if (keywords.length === 0) return [];
    
    return messages
      .filter(m => {
        const text = m.parts[0].text.toLowerCase();
        return keywords.some(k => text.includes(k));
      })
      .slice(-5); // Return top 5 relevant historical snippets
  };

  // Load persistent memory history
  useEffect(() => {
    if (!user) return;

    const memoryPath = `rcorex_memories/${user.uid}/messages`;
    const q = query(
      collection(db, memoryPath),
      orderBy('createdAt', 'asc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const historicalMessages = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          role: data.role as 'user' | 'model',
          parts: [{ text: data.text }],
          core: data.core
        } as ChatMessage;
      });
      
      if (historicalMessages.length > 0) {
        setMessages(historicalMessages);
      }
      setMemorySyncing(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, memoryPath);
      setMemorySyncing(false);
    });

    return () => unsubscribe();
  }, [user]);

  const seedHistory = async (core: 'claude' | 'gpt' | 'gemini') => {
    if (!user || isSeeding) return;
    setIsSeeding(true);

    const seeds = {
      claude: [
        { role: 'user', text: 'Can you help me analyze this complex system architecture?' },
        { role: 'model', text: 'I have processed the structural hierarchy. The core bottleneck resides in the asynchronous message passing layer. I recommend a decoupled event mesh.' }
      ],
      gpt: [
        { role: 'user', text: 'Define the future of human-AI collaboration.' },
        { role: 'model', text: 'The future is symbiotic. We are moving towards "Co-Intelligence" where the AI acts as a cognitive exoskeleton, augmenting human creativity and scale.' }
      ],
      gemini: [
        { role: 'user', text: 'Sync with the global dataset and find the highest resonance node.' },
        { role: 'model', text: 'Resonance detected at 440Hz in the social mesh. Multi-modal convergence confirmed. Intelligence delta is positive.' }
      ]
    };

    try {
      const memoryPath = `rcorex_memories/${user.uid}/messages`;
      for (const msg of seeds[core]) {
        await addDoc(collection(db, memoryPath), {
          userId: user.uid,
          role: msg.role,
          core: core,
          text: msg.text,
          createdAt: serverTimestamp()
        });
      }
    } catch (error) {
      console.error('Seeding Error:', error);
    } finally {
      setIsSeeding(false);
    }
  };

  useEffect(() => {
    if (audioEnabled) {
      quantumAudio.initialize();
      quantumAudio.startGeneration('G0');
      quantumAudio.setIntensity(qhasStats.intensity);
    } else {
      quantumAudio.stopAll();
    }
    return () => quantumAudio.stopAll();
  }, [audioEnabled]);

  useEffect(() => {
    quantumAudio.setIntensity(qhasStats.intensity);
  }, [qhasStats.intensity]);

  const toggleGenerations = (gen: any) => {
    if (!audioEnabled) return;
    // Toggle logic
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading || !user) return;

    const userInput = input.trim();
    const userMsg: ChatMessage = { role: 'user', parts: [{ text: userInput }] };
    
    // Optimistic UI update is handled by Firestore onSnapshot if we write to Firestore first,
    // but here we want to manage the API call state too.
    setInput('');
    setIsLoading(true);

    try {
      // 1. Persist User Message
      const memoryPath = `rcorex_memories/${user.uid}/messages`;
      await addDoc(collection(db, memoryPath), {
        userId: user.uid,
        role: 'user',
        text: userInput,
        createdAt: serverTimestamp()
      });

    // 2. Call R-CoreX API
      const relevantHistory = getRelevantContext(userInput);
      const contextualPrompt = relevantHistory.length > 0 
        ? `RELEVANT NEURAL CONTEXT:\n${relevantHistory.map(m => `${m.role.toUpperCase()}: ${m.parts[0].text}`).join('\n')}\n\nUSER COMMAND: ${userInput}`
        : userInput;

      const response = await fetch('/api/rcorex/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: contextualPrompt, 
          history: messages 
        }),
      });

      if (!response.ok) throw new Error('Neural bridge disconnect.');
      
      const data = await response.json();
      
      // Check for artifacts
      const foundStrands = parseStrands(data.text);
      if (foundStrands.length > 0) {
        setActiveStrand(foundStrands[0]);
      }

      // 3. Persist Model Message
      await addDoc(collection(db, memoryPath), {
        userId: user.uid,
        role: 'model',
        text: data.text,
        createdAt: serverTimestamp()
      });

    } catch (error) {
      console.error('Chat Error:', error);
      try {
        handleFirestoreError(error, OperationType.WRITE, `rcorex_memories/${user?.uid}/messages`);
      } catch (e) {
        // Fallback for UI if rules or network fail
        setMessages(prev => [...prev, { role: 'model', parts: [{ text: '**CRITICAL ERROR:** Cognitive synchronization failed. Persistence interrupted.' }] }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen bg-black text-white flex overflow-hidden font-sans">
      {/* LEFT: OBSERVATION RAIL (GRID CONTROL) */}
      <aside className="w-20 md:w-64 border-r border-white/5 flex flex-col bg-[#050505] shrink-0">
        <div className="p-6 md:p-8 flex flex-col items-center md:items-start gap-8">
          <div className="w-12 h-12 bg-gradient-to-tr from-[#00FF00] to-[#F27D26] rounded-2xl p-[1px] shadow-[0_0_20px_rgba(0,255,0,0.2)]">
            <div className="w-full h-full bg-[#050505] rounded-2xl flex items-center justify-center">
              <Bot size={24} className="text-[#00FF00]" />
            </div>
          </div>
          
          <nav className="flex flex-col gap-2 w-full">
            {[
              { icon: Globe, label: 'Geospatial HUD', active: true },
              { icon: Layers, label: '20ft Grid Matrix' },
              { icon: Network, label: 'Observation Nodes' },
              { icon: History, label: 'Redemptive Logs' },
              { icon: Cpu, label: 'Kernel Vectors' },
            ].map((item, i) => (
              <button 
                key={i} 
                className={`flex items-center gap-4 p-3 rounded-2xl transition-all group ${item.active ? 'bg-white/5 text-white' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
              >
                <div className={`${item.active ? 'text-[#00FF00]' : 'group-hover:text-[#00FF00]'}`}>
                  <item.icon size={24} />
                </div>
                <span className="hidden md:block font-medium tracking-tight text-xs uppercase tracking-[0.2em]">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 md:p-8 border-t border-white/5">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-mono text-[#00FF00]">
                 RX
              </div>
              <div className="hidden md:block overflow-hidden">
                 <p className="text-[10px] font-bold text-white uppercase tracking-widest">Observer_0x1</p>
                 <p className="text-[8px] font-mono text-[#8E9299]">Live Grid Authorization</p>
              </div>
           </div>
        </div>
      </aside>

      {/* CENTER: LIVE GRID STREAM (OBSERVATION FEED) */}
      <main className="flex-1 flex flex-col relative bg-black min-w-0">
        <header className="h-16 shrink-0 border-b border-white/5 bg-black/80 backdrop-blur-xl flex items-center justify-between px-8 z-20">
           <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                 <h2 className="text-xs font-bold uppercase tracking-[0.3em]">Live_Observation_Display</h2>
              </div>
              <div className="h-4 w-[1px] bg-white/10" />
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#F27D26]/10 border border-[#F27D26]/20 rounded-full text-[8px] font-mono text-[#F27D26] uppercase tracking-widest">
                 Grid_Vector: 20ft_Active
              </div>
           </div>
           <div className="flex gap-4">
              <div className="hidden md:flex items-center gap-6 mr-6">
                 <div className="text-right">
                    <span className="block text-[8px] font-mono text-[#8E9299] uppercase">Global_Delta</span>
                    <span className="text-[10px] font-mono font-bold text-[#00FF00]">+0.482%</span>
                 </div>
                 <div className="text-right">
                    <span className="block text-[8px] font-mono text-[#8E9299] uppercase">Node_Resonance</span>
                    <span className="text-[10px] font-mono font-bold text-[#F27D26]">84.2 Hz</span>
                 </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsImmersive(!isImmersive)}
                  className={`p-2 rounded-xl transition-all ${isImmersive ? 'bg-[#00FF00]/20 text-[#00FF00]' : 'text-white/40 hover:text-white'}`}
                  title="Toggle Observation Mode"
                >
                  <Eye size={20} />
                </button>
                <button 
                  onClick={() => setAudioEnabled(!audioEnabled)}
                  className={`p-2 rounded-xl transition-all ${audioEnabled ? 'bg-[#F27D26]/20 text-[#F27D26]' : 'text-white/40 hover:text-white'}`}
                  title="Toggle Spatial Feedback"
                >
                  <Volume2 size={20} />
                </button>
              </div>
           </div>
        </header>

        {/* 3D Observation Layer */}
        <AnimatePresence>
          {(isImmersive || true) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: isImmersive ? 1 : 0.4 }}
              className="absolute inset-0 z-0 bg-black"
            >
              <QuantumVisualizer 
                intensity={qhasStats.intensity} 
                objects={qhasStats.objects} 
                entanglementLevel={qhasStats.entanglement} 
              />
              {!isImmersive && <div className="absolute inset-0 bg-black/80 pointer-events-none" />}
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 scrollbar-hide z-10 relative">
          <div className="max-w-4xl mx-auto mb-8">
            <QualityControlAuditor />
          </div>

          {messages.length === 0 && !isLoading && !memorySyncing && (
            <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in duration-700">
               <div className="relative mb-12">
                  <div className="absolute inset-0 bg-[#00FF00] blur-3xl opacity-10 animate-pulse" />
                  <Globe size={64} className="text-white/10 relative z-10" />
               </div>
               <h3 className="text-2xl font-bold tracking-tight text-white mb-2 italic serif italic">Observation Hub Offline</h3>
               <p className="text-xs font-mono text-[#8E9299] uppercase tracking-[0.3em] max-w-sm leading-relaxed">System standby. Initiate redemptive command sequence to link with 20ft live grid vectors.</p>
               
               <div className="mt-12 grid grid-cols-2 gap-4 max-w-md w-full">
                  {['GEOSPATIAL_LOAD', 'RESONANCE_SCAN', 'ANCESTRAL_SYNC', 'KERNEL_BOOT'].map(cmd => (
                    <button key={cmd} className="p-4 border border-white/5 bg-white/5 rounded-2xl text-[10px] font-mono text-white/40 hover:text-[#00FF00] hover:border-[#00FF00]/50 transition-all uppercase tracking-widest text-left">
                       {cmd} <span className="float-right">0x{Math.floor(Math.random()*255).toString(16)}</span>
                    </button>
                  ))}
               </div>
            </div>
          )}

          {memorySyncing && (
            <div className="h-full flex flex-col items-center justify-center text-center">
               <div className="w-16 h-16 border-2 border-dashed border-[#00FF00]/30 rounded-full animate-spin-slow mb-6 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-[#00FF00] animate-pulse" />
               </div>
               <span className="text-[10px] font-mono text-[#8E9299] uppercase tracking-widest">Calibrating Observation Matrix...</span>
            </div>
          )}

          {messages.map((msg, i) => {
            const docStrands = parseStrands(msg.parts[0].text);
            const cleanText = msg.parts[0].text.replace(/<rcorex_strand[\s\S]*?<\/rcorex_strand>/g, '').trim();

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-[90%] md:max-w-[80%] p-5 md:p-6 rounded-2xl group relative ${
                  msg.role === 'user' 
                    ? 'bg-white text-black font-bold shadow-[0_0_30px_rgba(255,255,255,0.05)]' 
                    : 'bg-[#050505]/80 border border-white/10 text-white/90 backdrop-blur-3xl ring-1 ring-white/5'
                }`}>
                  {msg.core && msg.role === 'model' && (
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00FF00] shadow-[0_0_8px_#00FF00]" />
                      <span className="text-[10px] font-mono text-[#00FF00] uppercase tracking-widest font-bold">
                        {msg.core}_Observation_Stream
                      </span>
                      <span className="text-[8px] font-mono text-white/20 whitespace-nowrap">ID: {Math.random().toString(16).substring(2, 8).toUpperCase()}</span>
                    </div>
                  )}
                  
                  <div className="markdown-body text-sm md:text-base leading-relaxed font-medium">
                    <ReactMarkdown>{cleanText}</ReactMarkdown>
                  </div>

                      {docStrands.length > 0 && (
                        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                           {docStrands.map(strand => (
                             <button
                               key={strand.id}
                               onClick={() => setActiveStrand(strand)}
                               className="flex flex-col gap-3 p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#00FF00]/50 hover:bg-white/[0.06] transition-all group/strand text-left relative overflow-hidden"
                             >
                                <div className="flex items-center gap-2 mb-1">
                                   <div className={`p-2 rounded-lg ${
                                     strand.type === 'deployment' ? 'bg-purple-500/10 text-purple-400' :
                                     strand.type === 'code' ? 'bg-blue-500/10 text-blue-400' :
                                     'bg-[#00FF00]/10 text-[#00FF00]'
                                   }`}>
                                      {strand.type === 'deployment' ? <Rocket size={14} /> : 
                                       strand.type === 'code' ? <Cpu size={14} /> : <Zap size={14} />}
                                   </div>
                                   <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#8E9299]">
                                      VECTOR_ID: {strand.id.substring(0, 4)}
                                   </span>
                                </div>
                                <h4 className="text-sm font-bold text-white group-hover/strand:text-[#00FF00] transition-colors">
                                   {strand.title}
                                </h4>
                                
                                <div className="absolute top-0 right-0 p-3 opacity-20 group-hover/strand:opacity-100 transition-opacity">
                                   <Maximize2 size={14} className="text-[#00FF00]" />
                                </div>
                             </button>
                           ))}
                        </div>
                      )}
                    </div>
                    {/* Interaction Rail */}
                    <div className={`flex gap-8 mt-4 px-6 text-[#8E9299] transition-all opacity-40 hover:opacity-100 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                       <button className="hover:text-[#00FF00] flex items-center gap-2 transition-colors">
                          <Rocket size={12} /> <span className="text-[9px] font-mono tracking-widest uppercase">Propagate</span>
                       </button>
                       <button className="hover:text-[#F27D26] flex items-center gap-2 transition-colors">
                          <Network size={12} /> <span className="text-[9px] font-mono tracking-widest uppercase">Mesh_Link</span>
                       </button>
                       <button className="hover:text-white flex items-center gap-2 transition-colors">
                          <Cloud size={12} /> <span className="text-[9px] font-mono tracking-widest uppercase">Edge_Store</span>
                       </button>
                    </div>
                  </motion.div>
            );
          })}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-[#050505]/80 border border-white/10 p-5 rounded-2xl flex items-center gap-3 ring-1 ring-[#00FF00]/20">
                 <div className="flex gap-1">
                    <div className="w-1 h-3 bg-[#00FF00] animate-[pulse_1s_infinite]" />
                    <div className="w-1 h-3 bg-[#00FF00] animate-[pulse_1.2s_infinite]" />
                    <div className="w-1 h-3 bg-[#00FF00] animate-[pulse_0.8s_infinite]" />
                 </div>
                 <span className="text-[10px] font-mono text-[#00FF00] ml-2 uppercase tracking-[0.2em] font-bold">Vectorization in Progress...</span>
              </div>
            </div>
          )}
        </div>

        <footer className="p-4 md:p-8 bg-black/80 border-t border-white/5 backdrop-blur-3xl z-20 flex flex-col gap-6">
          <div className="flex gap-12 overflow-hidden whitespace-nowrap mask-fade-x">
             <div className="flex gap-12 animate-marquee">
               {tickerLogs.map((log, i) => (
                 <span key={i} className="text-[9px] font-mono text-[#8E9299] uppercase tracking-[0.3em] flex items-center gap-3 shrink-0">
                    <div className="w-1 h-4 bg-[#00FF00]/40" /> {log}
                 </span>
               ))}
             </div>
          </div>

          <form onSubmit={handleSend} className="max-w-5xl mx-auto w-full flex gap-4 relative">
            <div className="flex-1 relative group">
              <div className="absolute inset-x-0 -top-full h-full bg-gradient-to-t from-[#00FF00]/5 to-transparent pointer-events-none opacity-0 group-focus-within:opacity-100 transition-opacity" />
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="INPUT_COMMAND_FOR_OBSERVATION_STREAM"
                className="w-full bg-[#050505] border border-white/10 rounded-2xl px-8 py-5 font-mono text-xs text-[#00FF00] placeholder-white/10 focus:outline-none focus:border-[#00FF00]/50 transition-all shadow-inner tracking-widest uppercase"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 opacity-50 group-focus-within:opacity-100 transition-opacity">
                 <span className="text-[8px] font-mono text-[#8E9299]">LN: 1</span>
                 <span className="text-[8px] font-mono text-[#8E9299]">COL: {input.length}</span>
              </div>
            </div>
            <button 
              type="submit"
              disabled={!input.trim() || isLoading || memorySyncing}
              className="w-16 h-16 bg-[#00FF00] text-black rounded-2xl flex items-center justify-center hover:bg-white hover:scale-105 active:scale-95 transition-all disabled:opacity-10 disabled:scale-100 flex-shrink-0 shadow-[0_0_30px_rgba(0,255,0,0.2)]"
            >
              <Send size={24} fill="currentColor" />
            </button>
          </form>
          
          <div className="max-w-5xl mx-auto w-full flex justify-between items-center text-[8px] font-mono text-[#8E9299] uppercase tracking-[0.5em]">
             <span>Latency: 0.002ms</span>
             <span>Throughput: 1.8 TB/s</span>
             <span>Observation_Link: SECURE</span>
             <span>Node: R-X0-GEO</span>
          </div>
        </footer>
      </main>

      {/* RIGHT: COMMAND VAULT (FB-STYLE SIDEBAR) */}
      <aside className="hidden lg:flex w-80 xl:w-96 border-l border-white/5 flex-col bg-[#050505] shrink-0 overflow-y-auto scrollbar-hide">
         <div className="p-6 space-y-6">
            <div className="bg-[#111111] border border-white/5 rounded-2xl p-5 ring-1 ring-[#00FF00]/10">
               <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00FF00] mb-6 flex items-center gap-2">
                 <Radio size={14} fill="currentColor" /> Evolutionary_Resonance
               </h3>
               <EvolutionaryGraph />
            </div>

            <div className="bg-[#111111] border border-white/5 rounded-2xl p-5 ring-1 ring-[#00FF00]/10">
               <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00FF00] mb-6 flex items-center gap-2">
                 <Zap size={14} fill="currentColor" /> Global_Vector_Trends
               </h3>
               <div className="space-y-4">
                  {[
                    { tag: 'GEOSPATIAL_PHI', load: 'HIGH', sync: '0.98' },
                    { tag: 'ANCESTRAL_RESONANCE', load: 'OPT', sync: '1.0' },
                    { tag: 'SOVEREIGN_MESH', load: 'STABLE', sync: '0.94' },
                    { tag: 'GRID_20FT_DELTA', load: 'SYNC', sync: '0.99' },
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 bg-black/40 rounded-xl border border-white/5 hover:border-[#00FF00]/30 transition-all cursor-pointer group">
                       <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-bold text-white group-hover:text-[#00FF00] transition-colors">{item.tag}</span>
                          <span className="text-[8px] font-mono text-white/40">{item.load}</span>
                       </div>
                       <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${parseFloat(item.sync) * 100}%` }}
                            className="h-full bg-[#00FF00]"
                          />
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="bg-[#111111] border border-white/5 rounded-2xl px-5 py-4">
               <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#8E9299] mb-4 flex items-center gap-2">
                 <Cpu size={14} className="text-[#00FF00]" /> Core_Kernel_Matrix
               </h3>
               <div className="space-y-4">
                  {[
                    { id: 'claude', name: 'Claude Synapse', status: 'SYNCED', color: 'bg-orange-500' },
                    { id: 'gpt', name: 'GPT Core v4', status: 'ACTIVE', color: 'bg-[#00FF00]' },
                    { id: 'gemini', name: 'Gemini Void 2', status: 'READY', color: 'bg-blue-500' }
                  ].map(core => (
                    <div key={core.id} className="flex flex-col gap-2 p-3 bg-black/40 rounded-xl border border-white/5">
                       <div className="flex justify-between items-center">
                          <span className="text-[11px] font-bold text-white/80">{core.name}</span>
                          <div className="flex items-center gap-1.5">
                             <div className={`w-1.5 h-1.5 rounded-full ${core.color}`} />
                             <span className="text-[9px] font-mono text-[#8E9299]">{core.status}</span>
                          </div>
                       </div>
                       <button 
                         onClick={() => seedHistory(core.id as any)}
                         disabled={isSeeding}
                         className="text-[9px] font-bold text-white/20 hover:text-[#00FF00] uppercase transition-colors text-left"
                       >
                         [ Ingest_Metadata ]
                       </button>
                    </div>
                  ))}
               </div>
            </div>

            <div className="bg-[#111111] border border-white/5 rounded-2xl p-5">
               <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#8E9299] mb-6 flex items-center gap-2">
                 <Waves size={14} className="text-[#00FF00]" /> QHAS_Field_Control
               </h3>
               <div className="space-y-6">
                  <ControlSlider 
                    label="GRID_RESONANCE" 
                    value={qhasStats.intensity} 
                    color="accent-[#00FF00]"
                    onChange={(v) => setQhasStats(s => ({ ...s, intensity: v }))} 
                  />
                  <ControlSlider 
                    label="VECTOR_DEPTH" 
                    value={qhasStats.entanglement} 
                    color="accent-[#00FF00]"
                    onChange={(v) => setQhasStats(s => ({ ...s, entanglement: v }))} 
                  />
               </div>
            </div>

            <div className="bg-[#111111] border border-white/5 rounded-2xl p-5 space-y-4">
               <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#8E9299] flex items-center gap-2">
                 <Cloud size={14} /> Edge_Node_Response
               </h3>
               <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: 'Vercel', ms: '12ms' },
                    { name: 'Netlify', ms: '45ms' },
                    { name: 'CloudRun', ms: '0.8ms' },
                    { name: 'EdgeDNS', ms: '15ms' }
                  ].map(node => (
                    <div key={node.name} className="p-3 bg-black/40 rounded-xl border border-white/5 text-center">
                       <p className="text-[9px] font-mono text-[#8E9299] mb-1">{node.name.toUpperCase()}</p>
                       <p className="text-xs font-bold text-white">{node.ms}</p>
                    </div>
                  ))}
               </div>
            </div>

            <div className="bg-gradient-to-br from-[#111111] to-black border border-white/5 rounded-2xl p-6 text-center">
               <div className="w-12 h-12 bg-[#00FF00]/5 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#00FF00]/20">
                  <History size={24} className="text-[#00FF00] opacity-60" />
               </div>
               <p className="text-[10px] font-mono text-[#8E9299] uppercase tracking-[0.4em] leading-loose">
                 Ancestral_Mesh_Hash <br/> 
                 <span className="text-[#00FF00]/60">0x{messages.length.toString(16).padStart(4, '0')}-{user?.uid?.substring(0, 8)}</span>
               </p>
            </div>
         </div>
      </aside>

      {/* ARTIFACT OVERLAY (SHARED BY ALL) */}
      <AnimatePresence>
        {activeStrand && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/40 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-5xl h-[85vh] bg-[#050505] border border-white/10 rounded-[32px] shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black/40">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#00FF00]/10 flex items-center justify-center border border-[#00FF00]/20">
                    <Zap size={20} className="text-[#00FF00]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-widest">{activeStrand.title}</h4>
                    <p className="text-[10px] font-mono text-[#8E9299] uppercase tracking-widest font-bold">Vector_Integrity: SECURE</p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveStrand(null)}
                  className="p-3 hover:bg-white/5 rounded-full transition-all text-[#8E9299] hover:text-white"
                >
                  <Shrink size={24} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-8 bg-black/60 font-mono text-sm leading-relaxed text-[#00FF00]/70">
                <div className="markdown-body max-w-3xl mx-auto">
                   <ReactMarkdown>{activeStrand.content}</ReactMarkdown>
                </div>
              </div>
              <div className="p-4 bg-black border-t border-white/5 flex justify-center text-[8px] font-mono text-[#8E9299] uppercase tracking-[0.5em]">
                Grid_Anchor: Joseph_Michael_Rounsaville_Observation_Hub_v3.0
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ControlSlider({ label, value, color, onChange }: { label: string, value: number, color: string, onChange: (v: number) => void }) {
  return (
    <div className="space-y-3">
       <div className="flex justify-between text-[9px] font-mono text-[#8E9299]">
          <span>{label}</span>
          <span className="text-white font-bold">{(value * 100).toFixed(0)}%</span>
       </div>
       <input 
         type="range" min="0" max="1" step="0.01" value={value}
         onChange={(e) => onChange(parseFloat(e.target.value))}
         className={`w-full ${color} h-1 bg-white/5 rounded-lg appearance-none cursor-pointer`}
       />
    </div>
  );
}


