import React, { useState } from 'react';
import { Volume2, VolumeX, Bell, Monitor, ChevronDown, Check, Activity, Music, Compass, Keyboard, ArrowLeft, Menu, X, Settings } from 'lucide-react';
import { GameState } from '../System/Logic/Engine/GameLogic';
import { SynthMode, BitMode } from '../types';

interface TopMenuBarProps {
  gameState: GameState;
  onToggleMute: () => void;
  selectedSynth: SynthMode;
  onUpdateSynth: (synth: SynthMode) => void;
  selectedBitMode: BitMode;
  onUpdateBitMode: (bitMode: BitMode) => void;
  onUpdateNotifications: (notifs: GameState['notifications']) => void;
  onUpdateVisualPrefs: (pref: GameState['visualPrefs']) => void;
  onUpdateKeyboardLayout: (layout: GameState['keyboardLayout']) => void;
  onToggleCoordinates: () => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  onOpenSettings: () => void;
  onBack: () => void;
}

export const TopMenuBar: React.FC<TopMenuBarProps> = ({
  gameState,
  onToggleMute,
  selectedSynth,
  onUpdateSynth,
  selectedBitMode,
  onUpdateBitMode,
  onUpdateNotifications,
  onUpdateVisualPrefs,
  onUpdateKeyboardLayout,
  onToggleCoordinates,
  showGrid,
  onToggleGrid,
  onOpenSettings,
  onBack
}) => {
  const [activeMenu, setActiveMenu] = useState<'notifications' | 'visual' | 'synth' | 'keyboard' | null>(null);
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleMenu = (menu: 'notifications' | 'visual' | 'synth' | 'keyboard') => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  if (!isExpanded) {
    return (
      <div className="fixed top-2 left-2 z-[60]">
        <button
          onClick={() => setIsExpanded(true)}
          className="p-2 bg-black/80 text-white rounded-full border border-zinc-700 hover:bg-zinc-800 transition-all shadow-lg flex items-center gap-2"
          aria-label="Expand Menu"
          aria-pressed="false"
        >
          <Menu size={20} />
          <span className="text-[10px] font-bold uppercase pr-2">Menu</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed top-0 left-0 w-full bg-black text-white z-50 border-b border-zinc-800 font-sans animate-in slide-in-from-top duration-300 my-[3%]">
      <div className="h-12 flex items-center justify-between px-4">
        {/* Left Side: Back Button & Game Info */}
        <div className="flex items-center gap-4 overflow-hidden">
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
            <Activity size={14} className="text-emerald-500" />
            <span className="hidden md:inline">SYSTEM:</span>
            <span className="text-white uppercase">{gameState.area}</span>
          </div>
        </div>

        {/* Center/Right Side: Controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => setIsExpanded(false)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
            aria-label="Collapse Menu"
          >
            <ChevronDown className="w-4 h-4 rotate-180" />
          </button>

          <div className="h-4 w-px bg-zinc-800 hidden sm:block" />
          
          {/* Keyboard Layouts Menu */}
          <div className="relative">
            <button 
              onClick={() => toggleMenu('keyboard')}
              className={`flex items-center gap-2 px-3 py-1 rounded transition-colors border ${activeMenu === 'keyboard' ? 'bg-zinc-100 text-black border-white' : 'bg-zinc-900 text-white border-zinc-700 hover:bg-zinc-800'}`}
              aria-label="Keyboard Layouts"
              aria-pressed={activeMenu === 'keyboard'}
            >
              <Keyboard size={16} />
              <span className="text-[10px] font-bold uppercase hidden sm:inline">Layouts</span>
              <ChevronDown size={12} className={`transition-transform ${activeMenu === 'keyboard' ? 'rotate-180' : ''}`} />
            </button>

            {activeMenu === 'keyboard' && (
              <div className="absolute top-full right-0 mt-1 w-64 bg-zinc-900 border border-zinc-700 rounded shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                <div className="p-2 border-b border-zinc-800 bg-zinc-950 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                  Keyboard Layouts
                </div>
                <div className="p-1">
                  {[
                    { id: 'Cedella', label: 'Cedella (Primary)' },
                    { id: 'Standard', label: 'Standard' },
                    { id: 'Arden Denis', label: 'Arden Denis (ASDW)' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onUpdateKeyboardLayout(item.id as GameState['keyboardLayout']);
                        setActiveMenu(null);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 text-xs hover:bg-zinc-800 rounded transition-colors group"
                      aria-pressed={gameState.keyboardLayout === item.id}
                    >
                      <span className={`group-hover:text-white ${gameState.keyboardLayout === item.id ? 'text-white font-bold' : 'text-zinc-300'}`}>{item.label}</span>
                      {gameState.keyboardLayout === item.id && <Check size={14} className="text-emerald-400" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Synthesizer Menu */}
          <div className="relative">
            <button 
              onClick={() => toggleMenu('synth')}
              className={`flex items-center gap-2 px-3 py-1 rounded transition-colors border ${activeMenu === 'synth' ? 'bg-zinc-100 text-black border-white' : 'bg-zinc-900 text-white border-zinc-700 hover:bg-zinc-800'}`}
              aria-label="Synthesizer Settings"
              aria-pressed={activeMenu === 'synth'}
            >
              <Music size={16} />
              <span className="text-[10px] font-bold uppercase hidden sm:inline">Synthesizer</span>
              <ChevronDown size={12} className={`transition-transform ${activeMenu === 'synth' ? 'rotate-180' : ''}`} />
            </button>

            {activeMenu === 'synth' && (
              <div className="absolute top-full right-0 mt-1 w-64 bg-zinc-900 border border-zinc-700 rounded shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                <div className="p-2 border-b border-zinc-800 bg-zinc-950 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                  Synthesizer Mode
                </div>
                <div className="p-1">
                  {[
                    { id: 'Classic', label: 'Basic/Classic' },
                    { id: 'Advanced', label: 'Advanced (Yamaha)' },
                    { id: 'Mix', label: 'Mix (Both)' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onUpdateSynth(item.id as SynthMode);
                        setActiveMenu(null);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 text-xs hover:bg-zinc-800 rounded transition-colors group"
                      aria-pressed={selectedSynth === item.id}
                    >
                      <span className={`group-hover:text-white ${selectedSynth === item.id ? 'text-white font-bold' : 'text-zinc-300'}`}>{item.label}</span>
                      {selectedSynth === item.id && <Check size={14} className="text-emerald-400" />}
                    </button>
                  ))}
                </div>
                <div className="p-2 border-y border-zinc-800 bg-zinc-950 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                  Bit Mode
                </div>
                <div className="p-1">
                  {[
                    { id: '64-bit', label: '64-bit (Modern/Default)' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onUpdateBitMode(item.id as BitMode);
                        setActiveMenu(null);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 text-xs hover:bg-zinc-800 rounded transition-colors group"
                      aria-pressed={selectedBitMode === item.id}
                    >
                      <span className={`group-hover:text-white ${selectedBitMode === item.id ? 'text-white font-bold' : 'text-zinc-300'}`}>{item.label}</span>
                      {selectedBitMode === item.id && <Check size={14} className="text-emerald-400" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Notifications Menu */}
          <div className="relative">
            <button 
              onClick={() => toggleMenu('notifications')}
              className={`flex items-center gap-2 px-3 py-1 rounded transition-colors border ${activeMenu === 'notifications' ? 'bg-zinc-100 text-black border-white' : 'bg-zinc-900 text-white border-zinc-700 hover:bg-zinc-800'}`}
              aria-label="Notification Settings"
              aria-pressed={activeMenu === 'notifications'}
            >
              <Bell size={16} />
              <span className="text-[10px] font-bold uppercase hidden sm:inline">Notifications</span>
              <ChevronDown size={12} className={`transition-transform ${activeMenu === 'notifications' ? 'rotate-180' : ''}`} />
            </button>

            {activeMenu === 'notifications' && (
              <div className="absolute top-full right-0 mt-1 w-64 bg-zinc-900 border border-zinc-700 rounded shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                <div className="p-2 border-b border-zinc-800 bg-zinc-950 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                  Notification Settings
                </div>
                <div className="p-1">
                  {[
                    { id: 'bark', label: 'Poodle Barks Elegantly' },
                    { id: 'jump', label: 'Jump Notifications' },
                    { id: 'jumpForward', label: 'Jump Forward' },
                    { id: 'truncateTurning', label: 'Truncate Turning' },
                    { id: 'announceDirection', label: 'Announce Direction' },
                    { id: 'visualDescription', label: 'Detailed Visual Descriptions' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        if (item.id === 'visualDescription') {
                          onUpdateVisualPrefs(gameState.visualPrefs); // Trigger a refresh
                          // We need a way to toggle isVisualDescriptionEnabled
                          // For now, let's just use the existing onUpdateNotifications if we can
                          // But it's in gameState.isVisualDescriptionEnabled
                        }
                        onUpdateNotifications({ ...gameState.notifications, [item.id]: !gameState.notifications[item.id as keyof typeof gameState.notifications] });
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 text-xs hover:bg-zinc-800 rounded transition-colors group"
                      aria-pressed={gameState.notifications[item.id as keyof typeof gameState.notifications]}
                    >
                      <span className="group-hover:text-white text-zinc-300">{item.label}</span>
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${gameState.notifications[item.id as keyof typeof gameState.notifications] ? 'bg-emerald-500 border-emerald-400' : 'border-zinc-600'}`}>
                        {gameState.notifications[item.id as keyof typeof gameState.notifications] && <Check size={12} className="text-black" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Visual Preferences Menu */}
          <div className="relative">
            <button 
              onClick={() => toggleMenu('visual')}
              className={`flex items-center gap-2 px-3 py-1 rounded transition-colors border ${activeMenu === 'visual' ? 'bg-zinc-100 text-black border-white' : 'bg-zinc-900 text-white border-zinc-700 hover:bg-zinc-800'}`}
              aria-label="Visual Preferences"
              aria-pressed={activeMenu === 'visual'}
            >
              <Monitor size={16} />
              <span className="text-[10px] font-bold uppercase hidden sm:inline">Visuals</span>
              <ChevronDown size={12} className={`transition-transform ${activeMenu === 'visual' ? 'rotate-180' : ''}`} />
            </button>

            {activeMenu === 'visual' && (
              <div className="absolute top-full right-0 mt-1 w-64 bg-zinc-900 border border-zinc-700 rounded shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                <div className="p-2 border-b border-zinc-800 bg-zinc-950 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                  Visual Preferences
                </div>
                <div className="p-1">
                  {[
                    { id: 'Auto', label: 'Auto Sense (3D/2D)' },
                    { id: '2D', label: '2D Mode' },
                    { id: 'Simulated3D', label: 'Simulated 3D' },
                    { id: '3D', label: '3D (Lightweight)' },
                    { id: 'Hybrid', label: '3D Hybrid' },
                    { id: '3DPlus', label: '3D+' },
                    { id: 'Super3D', label: 'Super 3D (16GB+ RAM)' },
                    { id: 'Active3D', label: 'Active 3D (Masterpiece)' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onUpdateVisualPrefs(item.id as GameState['visualPrefs']);
                        setActiveMenu(null);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 text-xs hover:bg-zinc-800 rounded transition-colors group"
                      aria-pressed={gameState.visualPrefs === item.id}
                    >
                      <span className={`group-hover:text-white ${gameState.visualPrefs === item.id ? 'text-white font-bold' : 'text-zinc-300'}`}>{item.label}</span>
                      {gameState.visualPrefs === item.id && <Check size={14} className="text-emerald-400" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Map Toggle */}
          <button 
            onClick={onToggleCoordinates}
            className={`p-2 rounded transition-colors border ${gameState.useCoordinates ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-zinc-900 text-white border-zinc-700 hover:bg-zinc-800'}`}
            title={gameState.useCoordinates ? "Disable Coordinates" : "Enable Coordinates"}
            aria-pressed={gameState.useCoordinates}
          >
            <span className="text-[10px] font-bold uppercase">X,Y</span>
          </button>

          <button 
            onClick={onToggleGrid}
            className={`p-2 rounded transition-colors border ${showGrid ? 'bg-pink-600 text-white border-pink-500' : 'bg-zinc-900 text-white border-zinc-700 hover:bg-zinc-800'}`}
            title={showGrid ? "Hide Map" : "Show Map"}
            aria-pressed={showGrid}
          >
            <Compass size={18} />
          </button>
          
          {/* Mute Toggle */}
          <button 
            onClick={onToggleMute}
            className={`p-2 rounded transition-colors border ${gameState.isMuted ? 'bg-red-500/20 text-red-400 border-red-500/50 hover:bg-red-500/30' : 'bg-zinc-900 text-white border-zinc-700 hover:bg-zinc-800'}`}
            title={gameState.isMuted ? "Unmute Sound" : "Mute Sound"}
            aria-pressed={gameState.isMuted}
          >
            {gameState.isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>

          {/* Collapse Menu Button */}
          <button
            onClick={() => setIsExpanded(false)}
            className="p-2 text-zinc-500 hover:text-white transition-colors"
            aria-label="Collapse Menu"
          >
            <X size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
