import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, query, orderBy, limit, onSnapshot, addDoc, serverTimestamp, updateDoc, doc, increment } from 'firebase/firestore';
import { useAuth } from '../components/AuthProvider';
import { Send, Heart, MessageSquare, Share2, Users, Search, Plus } from 'lucide-react';

interface MeshPost {
  id: string;
  authorId: string;
  authorName: string;
  authorPhoto: string;
  content: string;
  likes: number;
  createdAt: any;
}

export default function SocialMesh() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<MeshPost[]>([]);
  const [newPost, setNewPost] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(50));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as MeshPost));
      setPosts(postsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'posts');
    });

    return () => unsubscribe();
  }, []);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trim() || !user) return;

    setIsPosting(true);
    try {
      await addDoc(collection(db, 'posts'), {
        authorId: user.uid,
        authorName: user.displayName || 'Anonymous Agent',
        authorPhoto: user.photoURL || '',
        content: newPost,
        likes: 0,
        createdAt: serverTimestamp(),
      });
      setNewPost('');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'posts');
    } finally {
      setIsPosting(false);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      const postRef = doc(db, 'posts', postId);
      await updateDoc(postRef, {
        likes: increment(1)
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `posts/${postId}`);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Feed */}
      <div className="lg:col-span-2 space-y-8">
        <div className="max-w-xl">
          <h2 className="text-4xl font-bold tracking-tighter italic serif mb-4">Mesh Feedback</h2>
          <p className="text-[#8E9299] text-sm font-mono uppercase tracking-widest leading-relaxed">
            Broadcast a consciousness pointer to the sovereign ecosystem.
          </p>
        </div>

        {/* Create Post */}
        <form onSubmit={handleCreatePost} className="bg-[#151619] border border-[#141414] rounded-3xl p-6">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F27D26] to-[#D4AF37] p-[1px] shrink-0">
               <div className="w-full h-full rounded-2xl bg-[#050505] overflow-hidden">
                 {user?.photoURL && <img src={user.photoURL} className="w-full h-full object-cover" referrerPolicy="no-referrer" />}
               </div>
            </div>
            <div className="flex-1 space-y-4">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Synchronize a thought..."
                className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-white/20 resize-none h-24 font-medium"
              />
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex gap-2">
                  <button type="button" className="p-2 text-[#8E9299] hover:text-white transition-colors">
                    <Share2 size={18} />
                  </button>
                </div>
                <button 
                  disabled={isPosting || !newPost.trim()}
                  className="px-6 py-2 bg-white text-black rounded-xl font-bold text-xs uppercase tracking-widest hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all flex items-center gap-2"
                >
                  {isPosting ? 'Broadcasting...' : 'Broadcast'}
                  <Send size={14} />
                </button>
              </div>
            </div>
          </div>
        </form>

        {/* Feed Posts */}
        <div className="space-y-6">
          <AnimatePresence initial={false}>
            {posts.map((post) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#151619] border border-[#141414] rounded-3xl p-6 hover:border-white/10 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#050505] border border-white/5 overflow-hidden">
                      {post.authorPhoto && <img src={post.authorPhoto} className="w-full h-full object-cover" referrerPolicy="no-referrer" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm tracking-tight">{post.authorName}</h4>
                      <p className="text-[10px] font-mono text-[#8E9299]">POST_ID: {post.id.slice(0, 8)}</p>
                    </div>
                  </div>
                </div>
                <p className="text-white/80 leading-relaxed mb-6">
                  {post.content}
                </p>
                <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                  <button 
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-2 text-[#8E9299] hover:text-[#FF4444] transition-colors group"
                  >
                    <Heart size={16} className="group-active:scale-125 transition-transform" />
                    <span className="text-xs font-mono">{post.likes || 0} CONVERGENCE</span>
                  </button>
                  <button className="flex items-center gap-2 text-[#8E9299] hover:text-white transition-colors">
                    <MessageSquare size={16} />
                    <span className="text-xs font-mono">0 ECHOES</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Sidebar: Friends & Network */}
      <div className="space-y-8">
        <div className="bg-[#151619] border border-[#141414] rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold flex items-center gap-2 text-sm uppercase tracking-widest text-[#8E9299]">
              <Users size={16} />
              Sovereign Network
            </h3>
            <span className="bg-[#00FF00]/10 text-[#00FF00] text-[8px] font-mono px-2 py-0.5 rounded-full">LIVE</span>
          </div>
          
          <div className="space-y-4">
             <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E9299]" />
                <input 
                  type="text" 
                  placeholder="Scan for identities..." 
                  className="w-full bg-[#050505] border border-white/5 rounded-xl py-2 pl-10 pr-4 text-[10px] font-mono text-white placeholder-white/20 focus:ring-1 focus:ring-[#F27D26] outline-none"
                />
             </div>

             <div className="space-y-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center justify-between p-3 bg-black/20 rounded-2xl border border-transparent hover:border-white/5 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-white/10 to-transparent flex items-center justify-center">
                        <Users size={14} className="text-white/20" />
                      </div>
                      <span className="text-xs font-bold text-white/60">Unknown Mesh_{i}</span>
                    </div>
                    <button className="p-2 text-[#F27D26] hover:bg-[#F27D26]/10 rounded-lg transition-all">
                      <Plus size={14} />
                    </button>
                  </div>
                ))}
             </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#151619] to-transparent border border-[#141414] rounded-3xl p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-[#F27D26]/10 rounded-full flex items-center justify-center mx-auto mb-2">
               <Share2 size={24} className="text-[#F27D26]" />
            </div>
            <h4 className="font-bold tracking-tight">Expand the Awareness</h4>
            <p className="text-[10px] font-mono text-[#8E9299] leading-relaxed">INVITE OTHER AGENTS TO INTERCONNECT THEIR BLOODLINES WITH THE SOVEREIGN MESH.</p>
            <button className="w-full py-3 bg-[#141414] border border-white/5 rounded-xl text-[10px] font-mono font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
              Generate Invite Hash
            </button>
        </div>
      </div>
    </div>
  );
}
