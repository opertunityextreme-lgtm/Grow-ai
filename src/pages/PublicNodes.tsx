import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, query, orderBy, limit, onSnapshot, addDoc, serverTimestamp, getDocs } from 'firebase/firestore';
import { useAuth } from '../components/AuthProvider';
import { MessageSquare, Send, Hash, Activity, Users, Radio, AtSign } from 'lucide-react';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderPhoto?: string;
  text: string;
  createdAt: any;
}

interface MeshUser {
  uid: string;
  displayName: string;
  photoURL?: string;
}

const CHANNELS = [
  { id: 'global', name: 'Global Mesh', description: 'Universal synchronization across all bloodlines' },
  { id: 'tech', name: 'Technical Flux', description: 'Hardware and protocol discussions' },
  { id: 'sov', name: 'Sovereign Core', description: 'Privacy and data ownership strategies' },
];

export default function PublicNodes() {
  const { user } = useAuth();
  const [activeChannel, setActiveChannel] = useState(CHANNELS[0]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [allUsers, setAllUsers] = useState<MeshUser[]>([]);
  const [mentionQuery, setMentionQuery] = useState('');
  const [showMentions, setShowMentions] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const q = query(collection(db, 'users'), limit(50));
        const snapshot = await getDocs(q);
        const users = snapshot.docs.map(doc => doc.data() as MeshUser);
        setAllUsers(users);
      } catch (error) {
        console.error("Failed to fetch users for mentions", error);
      }
    };
    fetchUsers();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNewMessage(value);

    const lastWord = value.split(' ').pop() || '';
    if (lastWord.startsWith('@')) {
      setMentionQuery(lastWord.slice(1).toLowerCase());
      setShowMentions(true);
    } else {
      setShowMentions(false);
    }
  };

  const insertMention = (displayName: string) => {
    const words = newMessage.split(' ');
    words.pop(); // Remove the @query
    const updatedValue = [...words, `@${displayName} `].join(' ');
    setNewMessage(updatedValue);
    setShowMentions(false);
  };

  const filteredUsers = allUsers.filter(u => 
    u.displayName.toLowerCase().includes(mentionQuery)
  ).slice(0, 5);

  useEffect(() => {
    const q = query(
      collection(db, 'chats', activeChannel.id, 'messages'),
      orderBy('createdAt', 'asc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Message));
      setMessages(msgs);
      setTimeout(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
      }, 100);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `chats/${activeChannel.id}/messages`);
    });

    return () => unsubscribe();
  }, [activeChannel]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !user) return;

    try {
      await addDoc(collection(db, 'chats', activeChannel.id, 'messages'), {
        senderId: user.uid,
        senderName: user.displayName || 'Anonymous Agent',
        senderPhoto: user.photoURL || '',
        text: newMessage,
        createdAt: serverTimestamp(),
      });
      setNewMessage('');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `chats/${activeChannel.id}/messages`);
    }
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex gap-8">
      {/* Channels Sidebar */}
      <div className="w-64 shrink-0 flex flex-col gap-6">
        <div className="p-4 bg-[#151619] border border-[#141414] rounded-3xl">
          <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#8E9299] mb-4 px-2">Public Nodes</h3>
          <div className="space-y-1">
            {CHANNELS.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setActiveChannel(channel)}
                className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all ${
                  activeChannel.id === channel.id 
                    ? 'bg-[#F27D26]/10 text-[#F27D26]' 
                    : 'text-[#8E9299] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Hash size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">{channel.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-black/40 border border-white/5 rounded-3xl p-6 flex-1">
          <div className="flex items-center gap-2 mb-4 text-[#00FF00]">
            <Activity size={14} className="animate-pulse" />
            <span className="text-[10px] font-mono uppercase">Mesh Health</span>
          </div>
          <div className="space-y-4">
             <div>
                <p className="text-[8px] font-mono text-[#8E9299] uppercase mb-1">Online Agents</p>
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-6 h-6 rounded-lg bg-[#141414] border border-black flex items-center justify-center text-[8px] font-bold">
                       {i}
                    </div>
                  ))}
                  <div className="w-6 h-6 rounded-lg bg-[#F27D26]/20 border border-black flex items-center justify-center text-[8px] font-bold text-[#F27D26]">
                    +12
                  </div>
                </div>
             </div>
             <div>
                <p className="text-[8px] font-mono text-[#8E9299] uppercase mb-1">Latency</p>
                <p className="text-xs font-bold font-mono">14ms</p>
             </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-[#151619] border border-[#141414] rounded-[40px] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black/20">
          <div className="flex items-center gap-4">
             <div className="p-3 bg-[#F27D26]/10 rounded-2xl text-[#F27D26]">
                <Radio size={20} />
             </div>
             <div>
                <h2 className="text-xl font-bold tracking-tight italic serif">{activeChannel.name}</h2>
                <p className="text-[10px] font-mono text-[#8E9299] tracking-widest uppercase">{activeChannel.description}</p>
             </div>
          </div>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
                <Users size={14} className="text-[#8E9299]" />
                <span className="text-xs font-mono text-white/40">156 PRESENT</span>
             </div>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
          <AnimatePresence>
            {messages.map((msg, i) => {
              const isOwn = msg.senderId === user?.uid;
              return (
                <motion.div
                  key={msg.id || i}
                  initial={{ opacity: 0, x: isOwn ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex items-start gap-4 ${isOwn ? 'flex-row-reverse' : ''}`}
                >
                  <div className="w-8 h-8 rounded-lg bg-[#050505] border border-white/5 overflow-hidden shrink-0">
                    {msg.senderPhoto && <img src={msg.senderPhoto} className="w-full h-full object-cover" referrerPolicy="no-referrer" />}
                  </div>
                  <div className={`space-y-1 ${isOwn ? 'items-end' : ''}`}>
                    <div className="flex items-center gap-2 px-2">
                      <span className="text-[10px] font-bold text-[#8E9299] uppercase tracking-wider">{msg.senderName}</span>
                      <span className="text-[8px] font-mono text-white/20">
                        {msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Now'}
                      </span>
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      isOwn ? 'bg-[#F27D26] text-black font-medium' : 'bg-black/40 text-white/80 border border-white/5'
                    }`}>
                      {msg.text.split(/(@\w+)/g).map((part, i) => {
                        if (part.startsWith('@')) {
                          return (
                            <span key={i} className={`font-bold italic px-1 rounded ${
                              isOwn ? 'bg-black/10' : 'text-[#F27D26] bg-[#F27D26]/10'
                            }`}>
                              {part}
                            </span>
                          );
                        }
                        return part;
                      })}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Input */}
        <div className="p-6 bg-black/20 border-t border-white/5 relative">
          <AnimatePresence>
            {showMentions && filteredUsers.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-full mb-4 left-6 right-6 bg-[#151619] border border-white/10 rounded-2xl p-2 shadow-2xl z-20"
              >
                <div className="p-2 border-b border-white/5 mb-1">
                  <span className="text-[10px] font-mono text-[#8E9299] uppercase tracking-widest flex items-center gap-2">
                    <AtSign size={10} /> Mention Agent
                  </span>
                </div>
                {filteredUsers.map((u) => (
                  <button
                    key={u.uid}
                    onClick={() => insertMention(u.displayName)}
                    className="w-full flex items-center gap-3 p-2 hover:bg-[#F27D26]/10 rounded-xl group transition-all"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#050505] border border-white/5 overflow-hidden">
                      {u.photoURL && <img src={u.photoURL} className="w-full h-full object-cover" referrerPolicy="no-referrer" />}
                    </div>
                    <span className="text-xs font-bold text-white group-hover:text-[#F27D26]">{u.displayName}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          <form onSubmit={handleSendMessage} className="flex gap-4">
            <input 
              value={newMessage}
              onChange={handleInputChange}
              placeholder={`Synchronize with #${activeChannel.name.toLowerCase()}...`}
              className="flex-1 bg-[#050505] border border-white/5 rounded-2xl px-6 font-medium text-white placeholder-white/10 focus:ring-1 focus:ring-[#F27D26] outline-none"
            />
            <button 
              type="submit"
              disabled={!newMessage.trim()}
              className="p-4 bg-white text-black rounded-2xl hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
