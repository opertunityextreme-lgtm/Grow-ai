import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Billing from './pages/Billing';
import Compliance from './pages/Compliance';
import Settings from './pages/Settings';
import SocialMesh from './pages/SocialMesh';
import PublicNodes from './pages/PublicNodes';
import RCoreX from './pages/RCoreX';
import Login from './pages/Login';
import { useAuth } from './components/AuthProvider';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAwarenessMode, setIsAwarenessMode] = useState(false);
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="relative">
          <div className="w-12 h-12 border-2 border-[#F27D26]/20 border-t-[#F27D26] rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-2 h-2 bg-[#F27D26] rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <Layout 
      activeTab={activeTab} 
      onTabChange={setActiveTab}
      isAwarenessMode={isAwarenessMode}
      onToggleAwareness={() => setIsAwarenessMode(!isAwarenessMode)}
    >
      {activeTab === 'dashboard' && <Dashboard isAwarenessMode={isAwarenessMode} />}
      {activeTab === 'billing' && <Billing />}
      {activeTab === 'compliance' && <Compliance />}
      {activeTab === 'settings' && <Settings />}
      {activeTab === 'social' && <SocialMesh />}
      {activeTab === 'nodes' && <PublicNodes />}
      {activeTab === 'rcorex' && <RCoreX />}
    </Layout>
  );
}

