import React from 'react';
import { DollarSign, Heart } from 'lucide-react';

export const ThanksForPlaying = ({ score, onRestart, onBack }: { score: number, onRestart: () => void, onBack?: () => void }) => {
  return (
    <div 
      id="Love_This_Game"
      className="min-h-screen bg-white text-black flex flex-col items-center justify-center p-8 text-center border-[3px]"
      style={{ borderColor: '#FF6347' }} // RedOrange
    >
      <h1 className="text-5xl font-black mb-6 uppercase italic tracking-tighter">Thanks for playing!</h1>
      <p className="text-xl mb-8 max-w-2xl">
        Love this game, and you want to support us, use the links below:
      </p>
      
      <div className="bg-stone-100 p-6 rounded-2xl mb-10 w-full max-w-md shadow-inner">
        <h2 className="text-2xl font-bold mb-4 text-pink-600">Final Score: {score}</h2>
        <ul className="space-y-4 text-left">
          <li className="flex items-center gap-3 p-3 bg-white rounded-xl border border-stone-200 hover:border-pink-500 transition-all">
            <DollarSign className="text-emerald-600" />
            <a href="https://paypal.me/FairiesDreamsFantasy" target="_blank" rel="noopener noreferrer" className="font-bold hover:text-pink-600">
              Support Us Via PayPal
            </a>
          </li>
          <li className="flex items-center gap-3 p-3 bg-white rounded-xl border border-stone-200 hover:border-pink-500 transition-all">
            <Heart className="text-red-500" />
            <a href="https://liberapay.com/Fairies_Dreams_Fantasy" target="_blank" rel="noopener noreferrer" className="font-bold hover:text-pink-600">
              Support Us Via liberapay.com
            </a>
          </li>
        </ul>
      </div>

      <div className="flex flex-col gap-4 items-center">
        <div className="flex flex-wrap gap-4 justify-center">
          <button 
            onClick={onRestart}
            className="px-10 py-4 bg-pink-600 hover:bg-pink-500 text-white rounded-full font-bold text-xl transition-all shadow-lg shadow-pink-600/20 active:scale-95"
          >
            Play Again
          </button>
          {onBack && (
            <button 
              onClick={onBack}
              className="px-10 py-4 bg-stone-600 hover:bg-stone-500 text-white rounded-full font-bold text-xl transition-all shadow-lg shadow-stone-600/20 active:scale-95"
            >
              Back to Title
            </button>
          )}
        </div>
        
        <a 
          href="https://arcade.fairiesdreamsfantasy.com"
          className="px-10 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold text-xl transition-all shadow-lg shadow-blue-600/20 active:scale-95 no-underline"
        >
          Back To Fairies Dreams and Fantasy Arcade
        </a>
      </div>
      
      <div className="mt-12 text-stone-600 text-sm space-y-2 max-w-2xl text-left">
        <p className="font-bold text-stone-800">Licensing Information:</p>
        <p>This work is licensed under a <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:underline">Creative Commons Attribution-ShareAlike 4.0 International License</a>.</p>
        <p>The source code is licensed under the <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:underline">GNU General Public License v3.0</a>.</p>
        
        <div className="pt-4">
          <p className="font-bold text-stone-800 mb-2">Download for Self-Hosting:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><a href="/api/download-source" className="text-pink-600 hover:underline">Download Source Code (.zip)</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};
