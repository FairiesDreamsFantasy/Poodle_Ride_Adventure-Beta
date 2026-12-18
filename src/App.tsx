import React, { useState } from 'react';
import PoodleRideAdventure from './System/UI/Play_Area/PoodleRideAdventure';

import { DownloadsView } from './System/UI/Downloads/DownloadsView';

export default function App() {
  const [view, setView] = useState<'main' | 'downloads'>('main');

  return (
    <div className="relative min-h-screen bg-black">
      {view === 'main' ? (
        <div className="relative">
          <PoodleRideAdventure />
          <button 
            onClick={() => setView('downloads')}
            className="fixed bottom-4 right-4 z-50 px-6 py-2 bg-white/10 text-white/50 hover:bg-white hover:text-black font-bold rounded-full transition-all backdrop-blur-sm border border-white/10"
          >
            OFFLINE DOWNLOADS
          </button>
        </div>
      ) : (
        <DownloadsView onBack={() => setView('main')} />
      )}
    </div>
  );
}
