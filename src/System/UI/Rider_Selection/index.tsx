import React, { useState } from 'react';
import { RIDER_OPTIONS, Rider_Selection_General } from './General';

interface RiderSelectionProps {
  onStartGame: (riderId: 'Fairy-Rider' | 'Philip') => void;
  onBack?: () => void;
}

export const RiderSelection: React.FC<RiderSelectionProps> = ({ onStartGame, onBack }) => {
  const [selectedRider, setSelectedRider] = useState<'Fairy-Rider' | 'Philip'>('Fairy-Rider');

  const handleStart = () => {
    onStartGame(selectedRider);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-between p-6 md:p-12 font-sans w-full">
      <header className="text-center mt-8 md:mt-12 mb-4">
        <h1 className="text-4xl md:text-6xl font-black text-pink-500 uppercase italic leading-none tracking-tighter">
          Poodle Ride<br />Adventure
        </h1>
      </header>

      <main className="max-w-md w-full space-y-6 bg-stone-900 border-2 border-pink-500 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col items-center">
        <h2 className="text-xl md:text-2xl font-bold text-pink-400 uppercase italic tracking-tight text-center">
          Pick A Rider/Character
        </h2>

        <div className="w-full flex flex-col gap-3">
          <button
            onClick={() => setSelectedRider('Fairy-Rider')}
            className={`w-full py-3.5 rounded-xl font-bold text-lg transition-all border-2 active:scale-95 ${
              selectedRider === 'Fairy-Rider'
                ? 'bg-pink-600 border-white text-white shadow-lg shadow-pink-600/30'
                : 'bg-stone-850 border-transparent text-stone-400 hover:bg-stone-800'
            }`}
          >
            Fairy-Rider
          </button>
          
          <button
            onClick={() => setSelectedRider('Philip')}
            className={`w-full py-3.5 rounded-xl font-bold text-lg transition-all border-2 active:scale-95 ${
              selectedRider === 'Philip'
                ? 'bg-red-600 border-white text-white shadow-lg shadow-red-600/30'
                : 'bg-stone-850 border-transparent text-stone-400 hover:bg-stone-800'
            }`}
          >
            Philip
          </button>
        </div>

        <div className="bg-stone-950 p-4 rounded-xl border border-white/5 w-full text-center">
          <p className="text-stone-300 font-semibold mb-1 text-sm md:text-base">
            Partner: {Rider_Selection_General.getRider(selectedRider).poodlePartner}
          </p>
          <p className="text-stone-400 text-xs md:text-sm italic">
            {Rider_Selection_General.getRider(selectedRider).description}
          </p>
        </div>

        <button
          onClick={handleStart}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-full text-xl md:text-2xl transition-all shadow-lg active:scale-95 border-2 border-emerald-400"
        >
          Start
        </button>

        {onBack && (
          <button 
            onClick={onBack}
            className="text-stone-500 hover:text-stone-300 transition-colors text-xs md:text-sm underline mt-1"
          >
            Back to Main Menu
          </button>
        )}
      </main>

      <footer className="mb-4">
      </footer>
    </div>
  );
};
export default RiderSelection;
