import React from 'react';
import { Download } from 'lucide-react';

export const DownloadLinks: React.FC = () => {
  return (
    <div className="flex flex-wrap justify-center gap-4 py-6">
      <a 
        href="./Poodle_Ride_Adventure_Source.zip" 
        className="flex items-center gap-2 px-6 py-3 bg-stone-800 hover:bg-stone-700 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest border border-white/10 transition-all group"
      >
        <Download className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
        Download Source Code
      </a>
      <a 
        href="/api/download-production" 
        className="flex items-center gap-2 px-6 py-3 bg-stone-800 hover:bg-stone-700 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest border border-white/10 transition-all group"
      >
        <Download className="w-4 h-4 text-pink-500 group-hover:scale-110 transition-transform" />
        Download Beta Production Build (Poodle_Ride_Adventure_Beta.zip)
      </a>
    </div>
  );
};
