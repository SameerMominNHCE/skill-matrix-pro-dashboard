import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ReactFlowProvider } from '@xyflow/react';
import { Toaster } from 'sonner';

import { LoadingScreen } from '@/components/UI/LoadingScreen';
import { ParticleBackground } from '@/components/UI/ParticleBackground';
import { Navbar } from '@/components/UI/Navbar';
import { LeftSidebar } from '@/components/Panels/LeftSidebar';
import { RightPanel } from '@/components/Panels/RightPanel';
import { GraphCanvas } from '@/components/Graph/GraphCanvas';
import { AddPersonModal } from '@/components/Modals/AddPersonModal';
import { AddSkillModal } from '@/components/Modals/AddSkillModal';
import { AddConnectionModal } from '@/components/Modals/AddConnectionModal';
import { useStore } from '@/store/useStore';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showAddPerson, setShowAddPerson] = useState(false);
  const [showAddSkill, setShowAddSkill] = useState(false);
  const [showAddConnection, setShowAddConnection] = useState(false);
  const setSelectedNode = useStore((s) => s.setSelectedNode);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  // Keyboard shortcuts
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement) return;

    switch (e.key.toLowerCase()) {
      case 'n':
        e.preventDefault();
        setShowAddPerson(true);
        break;
      case 'e':
        e.preventDefault();
        setShowAddConnection(true);
        break;
      case '/':
        e.preventDefault();
        const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
        searchInput?.focus();
        break;
      case 'escape':
        setSelectedNode(null, null);
        setShowAddPerson(false);
        setShowAddSkill(false);
        setShowAddConnection(false);
        break;
    }
  }, [setSelectedNode]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <ReactFlowProvider>
      <div className="h-screen w-screen flex flex-col bg-slate-950 overflow-hidden relative font-sans">
        {/* Background Effects */}
        <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 z-0" />
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.05),transparent_50%)] z-0" />
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(99,102,241,0.05),transparent_50%)] z-0" />
        <ParticleBackground />

        {/* Loading Screen */}
        <AnimatePresence>
          {loading && <LoadingScreen />}
        </AnimatePresence>

        {/* Main Layout */}
        <div className="relative z-10 flex flex-col h-full">
          <Navbar
            onAddPerson={() => setShowAddPerson(true)}
            onAddSkill={() => setShowAddSkill(true)}
            onAddConnection={() => setShowAddConnection(true)}
          />

          <div className="flex flex-1 overflow-hidden">
            <LeftSidebar />

            {/* Graph Canvas */}
            <main className="flex-1 relative overflow-hidden">
              <GraphCanvas />
            </main>

            <RightPanel />
          </div>
        </div>

        {/* Modals */}
        <AddPersonModal open={showAddPerson} onClose={() => setShowAddPerson(false)} />
        <AddSkillModal open={showAddSkill} onClose={() => setShowAddSkill(false)} />
        <AddConnectionModal open={showAddConnection} onClose={() => setShowAddConnection(false)} />

        {/* Toast */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1e293b',
              border: '1px solid rgba(255,255,255,0.06)',
              color: '#f8fafc',
              borderRadius: '12px',
            },
          }}
        />
      </div>
    </ReactFlowProvider>
  );
}
