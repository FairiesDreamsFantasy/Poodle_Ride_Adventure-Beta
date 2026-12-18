import React, { useState } from 'react';
import { X, Keyboard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface KeyboardCommandsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardCommandsModal: React.FC<KeyboardCommandsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'cedella' | 'arden'>('cedella');

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          key="keyboard-modal" 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="keyboard-modal-title"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-4xl max-h-[90vh] bg-zinc-900 border-2 border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-950">
              <div className="flex items-center gap-3">
                <Keyboard className="w-8 h-8 text-pink-500" />
                <div>
                  <h2 id="keyboard-modal-title" className="text-2xl font-bold text-white tracking-tight">Keyboard Commands</h2>
                  <p className="text-zinc-400 text-sm">Master the controls for your adventure</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-full transition-colors"
                aria-label="Close Keyboard Commands"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-zinc-800 bg-zinc-900/50" role="tablist" aria-label="Keyboard Layouts">
              <button
                role="tab"
                aria-selected={activeTab === 'cedella'}
                aria-controls="cedella-panel"
                id="cedella-tab"
                onClick={() => setActiveTab('cedella')}
                className={`flex-1 py-4 text-center font-bold transition-colors ${
                  activeTab === 'cedella' 
                    ? 'bg-zinc-800 text-pink-400 border-b-2 border-pink-500' 
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                }`}
              >
                Cedella Layout (Default)
              </button>
              <button
                role="tab"
                aria-selected={activeTab === 'arden'}
                aria-controls="arden-panel"
                id="arden-tab"
                onClick={() => setActiveTab('arden')}
                className={`flex-1 py-4 text-center font-bold transition-colors ${
                  activeTab === 'arden' 
                    ? 'bg-zinc-800 text-pink-400 border-b-2 border-pink-500' 
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                }`}
              >
                Arden Denis Layout
              </button>
            </div>

            {/* Content */}
            <div 
              className="flex-1 overflow-y-auto p-6 bg-zinc-900" 
              role="tabpanel" 
              id={`${activeTab}-panel`} 
              aria-labelledby={`${activeTab}-tab`}
            >
              {activeTab === 'cedella' ? (
                <div className="space-y-6">
                  <CommandSection title="Movement">
                    <CommandRow keys={['↑']} description="Move Forward" />
                    <CommandRow keys={['↓']} description="Move Backward" />
                    <CommandRow keys={['←']} description="Turn Left" />
                    <CommandRow keys={['→']} description="Turn Right" />
                    <CommandRow keys={['Shift']} description="Sprint / Fast Movement" />
                    <CommandRow keys={['6']} description="Toggle Strafing Mode" />
                    <CommandRow keys={['[']} description="Slow Speeds (Cruise Control)" />
                    <CommandRow keys={[']']} description="Faster Speeds (Cruise Control)" />
                  </CommandSection>
                  
                  <CommandSection title="Actions & Interaction">
                    <CommandRow keys={['Space']} description="Jump" />
                    <CommandRow keys={['I']} description="Information" />
                    <CommandRow keys={['A', 'A']} description="Current Place" />
                    <CommandRow keys={['A', 'A', 'A']} description="Position & Proximity Info" />
                    <CommandRow keys={['S']} description="Poodle's Elegant Bark" />
                    <CommandRow keys={['P']} description="Pet Animal" />
                    <CommandRow keys={['H']} description="Show Love" />
                    <CommandRow keys={['C']} description="Grasp Poodle's Collar" />
                    <CommandRow keys={['Y', 'N']} description="Answer Yes / No prompts" />
                  </CommandSection>

                  <CommandSection title="System">
                    <CommandRow keys={['Shift', 'Z']} description="Toggle Text-to-Speech (TTS)" />
                    <CommandRow keys={['V']} description="Toggle Visual Descriptions" />
                    <CommandRow keys={['Shift', 'M']} description="System Status" />
                  </CommandSection>
                </div>
              ) : (
                <div className="space-y-6">
                  <CommandSection title="Movement">
                    <CommandRow keys={['W']} description="Move Forward" />
                    <CommandRow keys={['S']} description="Move Backward" />
                    <CommandRow keys={['A']} description="Turn Left" />
                    <CommandRow keys={['D']} description="Turn Right" />
                    <CommandRow keys={['I']} description="Increase Target Speed (Cruise Control)" />
                    <CommandRow keys={['K']} description="Decrease Target Speed (Cruise Control)" />
                    <CommandRow keys={['Shift']} description="Sprint / Fast Movement" />
                  </CommandSection>
                  
                  <CommandSection title="Actions & Interaction">
                    <CommandRow keys={['Space']} description="Jump" />
                    <CommandRow keys={['U']} description="Identify Environment / Description" />
                    <CommandRow keys={['O']} description="Bark / Communicate" />
                    <CommandRow keys={['P']} description="Pet Animal" />
                    <CommandRow keys={['H']} description="Show Love" />
                    <CommandRow keys={['Y', 'N']} description="Answer Yes / No prompts" />
                  </CommandSection>

                  <CommandSection title="System">
                    <CommandRow keys={['\\']} description="Toggle Text-to-Speech (TTS)" />
                    <CommandRow keys={['Shift', 'M']} description="System Status" />
                    <CommandRow keys={['V']} description="Toggle Visual Descriptions" />
                  </CommandSection>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const CommandSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-8 last:mb-0">
    <h3 className="text-xl font-bold text-pink-400 mb-4 pb-2 border-b border-zinc-800">{title}</h3>
    <div className="space-y-2">
      {children}
    </div>
  </div>
);

const CommandRow: React.FC<{ keys: string[]; description: string }> = ({ keys, description }) => (
  <div className="flex items-center justify-between p-3 bg-zinc-800/50 rounded-lg hover:bg-zinc-800 transition-colors">
    <span className="text-zinc-300 font-medium">{description}</span>
    <div className="flex gap-2">
      {keys.map((k, i) => (
        <kbd key={i} className="px-3 py-1.5 bg-zinc-950 border border-zinc-700 rounded-md text-sm font-mono text-pink-300 shadow-sm">
          {k}
        </kbd>
      ))}
    </div>
  </div>
);
