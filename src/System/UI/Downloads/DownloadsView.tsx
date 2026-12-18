import React from 'react';
import { motion } from 'motion/react';
import { Download, Monitor, Terminal, Gamepad2, Info } from 'lucide-react';

interface DownloadsViewProps {
  onBack: () => void;
}

export const DownloadsView: React.FC<DownloadsViewProps> = ({ onBack }) => {
  const downloads = [
    {
      title: "Web Version (Beta Production)",
      filename: "Poodle_Ride_Adventure_Beta.zip",
      icon: <Monitor className="w-8 h-8" />,
      description: "Optimized beta build for web hosting. Extracted inside a Beta/ folder.",
      requirements: "Modern Web Browser",
      link: "/api/download-production"
    },
    {
      title: "Source Code",
      filename: "Poodle_Ride_Adventure_Source.zip",
      icon: <Terminal className="w-8 h-8" />,
      description: "Full source code for development and self-hosting.",
      requirements: "Node.js, Vite",
      link: "/api/download-source"
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl bg-zinc-900 border-2 border-zinc-800 rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="p-8 border-b border-zinc-800 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Offline Downloads</h2>
            <p className="text-zinc-400 mt-1">Pure offline capabilities for real hardware</p>
          </div>
          <button 
            onClick={onBack}
            className="px-6 py-2 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition-colors"
          >
            BACK TO GAME
          </button>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {downloads.map((dl, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-zinc-800/50 border border-zinc-700/50 p-6 rounded-xl hover:border-white/20 transition-all group"
            >
              <div className="text-white mb-4 group-hover:scale-110 transition-transform">
                {dl.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{dl.title}</h3>
              <p className="text-sm text-zinc-400 mb-4 h-16 overflow-hidden">
                {dl.description}
              </p>
              <div className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
                <Info className="w-4 h-4" />
                <span>{dl.requirements}</span>
              </div>
              <a 
                href={dl.link}
                className="flex items-center justify-center gap-2 w-full py-3 bg-zinc-700 text-white font-bold rounded-lg hover:bg-white hover:text-black transition-all"
              >
                <Download className="w-4 h-4" />
                DOWNLOAD
              </a>
            </motion.div>
          ))}
        </div>

        <div className="p-8 bg-zinc-950/50 border-t border-zinc-800 text-center">
          <p className="text-xs text-zinc-500 uppercase tracking-widest">
            1000% Real Hardware Support • Zero Online Dependencies • Lightweight Core
          </p>
        </div>
      </motion.div>
    </div>
  );
};
