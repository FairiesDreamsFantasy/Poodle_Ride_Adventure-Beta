import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { POODLE_CORE, GAME_CORE_FEATURES } from './Characters/Poodles/Abigay_Rose_Kone/PoodleCore';
import { drawPoodleRiderView } from './Characters/Poodles/Abigay_Rose_Kone/Animations/PoodleRenderer';
import { drawPoodlePOV } from './Characters/Riders/Fairy-Rider/Animations/RiderRenderer';

const CreditsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="credits-title"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-stone-900 border-2 border-pink-500 rounded-3xl p-8 shadow-2xl overflow-hidden"
          >
            <div 
              className="absolute top-4 right-4 text-stone-500 hover:text-white cursor-pointer transition-colors" 
              onClick={onClose}
              role="button"
              aria-label="Close Credits"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onClose()}
            >
              <X size={32} />
            </div>
            
            <h2 id="credits-title" className="text-4xl font-black text-pink-500 uppercase italic mb-8 tracking-tighter">Poodle Ride Credits</h2>
            
            <div className="space-y-6 text-stone-300 overflow-y-auto max-h-[60vh] pr-4 custom-scrollbar">
              <section>
                <h3 className="text-pink-400 font-bold uppercase text-sm mb-2">Development & Concept</h3>
                <p className="text-lg">Fairies Dreams & Fantasy Arcade Staff</p>
                <p className="text-stone-500 italic">"Poodle Ride Adventure is a work of art, a Rastafarian dream, and an exercise in pure craftsmanship."</p>
              </section>

              <section>
                <h3 className="text-pink-400 font-bold uppercase text-sm mb-2">Lead Characters</h3>
                <ul className="space-y-1">
                  <li><span className="text-white font-bold">Abigay Rose Kone</span> — The Majestic Massive White Poodle</li>
                  <li><span className="text-white font-bold">Fairy-Rider</span> — The Protagonist</li>
                </ul>
              </section>

              <section>
                <h3 className="text-pink-400 font-bold uppercase text-sm mb-2">Visuals & Animation</h3>
                <p>Bespoke 2D/3D Hybrid Rendering Engine</p>
                <p className="text-stone-500 text-xs italic">All character designs and animations are original handcrafted works.</p>
              </section>

              <section>
                <h3 className="text-pink-400 font-bold uppercase text-sm mb-2">Soundtrack & Audio</h3>
                <p>Procedural Soundscapes & System Announcements</p>
                <p className="text-stone-500 text-xs italic">Ambient recordings from Rasta Manor surroundings.</p>
              </section>

              <section>
                <h3 className="text-pink-400 font-bold uppercase text-sm mb-2">License</h3>
                <p>Licensed under Creative Commons BY-SA 4.0</p>
                <p>Source Code under GNU GPL v3.0</p>
              </section>
            </div>
            
            <div className="mt-10 pt-6 border-t border-white/10 flex justify-center">
              <button 
                onClick={onClose}
                className="px-12 py-3 bg-pink-600 hover:bg-pink-500 text-white font-bold rounded-full transition-all active:scale-95 shadow-lg shadow-pink-600/20"
              >
                Close Credits
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const PoodleLandingPage = ({ onStart, onBack, onOpenKeyboardModal, onOpenSettings, isExternalModalOpen }: { onStart: (viewMode: 'Rider' | 'POV', rider?: 'Fairy-Rider' | 'Philip') => void, onBack?: () => void, onOpenKeyboardModal: () => void, onOpenSettings: () => void, isExternalModalOpen?: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [viewMode, setViewMode] = useState<'Rider' | 'POV'>('Rider');
  const [rider, setRider] = useState<'Fairy-Rider' | 'Philip'>('Fairy-Rider');
  const [isCreditsOpen, setIsCreditsOpen] = useState(false);

  const testSpeakerSettings = async () => {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const convolver = audioCtx.createConvolver();
    
    // Create a simple impulse response for hallway reverb
    const sampleRate = audioCtx.sampleRate;
    const length = sampleRate * 1.5; // 1.5 seconds
    const impulse = audioCtx.createBuffer(2, length, sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const channelData = impulse.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
      }
    }
    convolver.buffer = impulse;
    convolver.connect(audioCtx.destination);

    const channels = ["Front Left", "Front Center", "Front Right", "Back Left", "Back Right", "Back Center"];
    
    for (const channel of channels) {
      const utterance = new SpeechSynthesisUtterance(channel);
      const voices = window.speechSynthesis.getVoices();
      utterance.voice = voices.find(v => v.name.includes('Female')) || voices[0];
      utterance.rate = 0.8;
      
      window.speechSynthesis.speak(utterance);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
    audioCtx.close();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationFrameId: number;
    let lastTime = 0;
    const render = (time: number) => {
      // Completely halt drawing when the tab is out of sight (hidden/minimized)
      if (document.visibilityState === 'hidden') {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      // Throttle the static preview to 30 FPS (15 FPS when blurred/unfocused) to keep the system cool and silent
      const isFocused = document.hasFocus();
      const targetFPS = isFocused ? 30 : 15;
      const interval = 1000 / targetFPS;
      if (time - lastTime < interval) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }
      lastTime = time;

      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      if (viewMode === 'Rider') {
        drawPoodleRiderView(ctx, canvas.width, canvas.height, false, false, time / 1000);
      } else {
        drawPoodlePOV(ctx, canvas.width, canvas.height, false, false, false, time / 1000);
      }
      
      animationFrameId = requestAnimationFrame(render);
    };
    
    render(0);
    return () => cancelAnimationFrame(animationFrameId);
  }, [viewMode]);

  return (
    <div 
      className="min-h-screen bg-black text-white flex flex-col items-center p-6 font-sans overflow-y-auto w-full"
      aria-hidden={isCreditsOpen || isExternalModalOpen}
    >
      <header id="Header" className="text-center mb-8">
        <h1 className="text-5xl md:text-7xl font-black text-pink-500 uppercase italic leading-none tracking-tighter">
          Beta Edition Of:<br/>Poodle Ride<br/>Adventure
        </h1>
      </header>

      {/* Navigation Links Bar */}
      <nav 
        style={{ display: 'block', marginTop: '0%', marginBottom: '0%', width: '99%', maxWidth: '99%' }}
        aria-label="Arcade and Site Links"
      >
        <style dangerouslySetInnerHTML={{ __html: `
          #VirtualPages {
            display: block;
            width: 99%;
            max-width: 99%;
            margin-top: 0%;
            border-width: 0%;
          }
          #VirtualPages li {
            display: inline-block;
            list-style-type: none;
          }
          #VirtualPages li a {
            text-align: center;
            color: LightBlue;
            background-color: #000000;
            border-width: 0%;
            padding: 5px 10px;
          }
          #VirtualPages li a:hover {
            border-width: 2px;
            border-style: solid;
            border-color: #FFFFFF;
            font-weight: bold;
            color: #000000;
            background-color: LightBlue;
            text-decoration: none;
          }
          #VirtualPages li a:visited {
            color: LightGreen;
            background-color: #000000;
            border-width: 0px;
          }
        `}} />
        <ul id="VirtualPages">
          <li><a href="https://arcade.fairiesdreamsfantasy.com">&lt;Back To Fairies Dreams &amp; Fantasy Arcade</a></li>
          <li><a href="https://arcade.fairiesdreamsfantasy.com/Browse">Browse</a></li>
          <li><a href="https://arcade.fairiesdreamsfantasy.com/Blog"> The Fairies Dreams &amp; Fantasy Arcade Blog</a></li>
          <li><a href="https://fairiesdreamsfantasy.com">Go to fairiesdreamsfantasy.com</a></li>
          <li><a href="https://wiki.fairiesdreamsfantasy.com">The Fairies Dreams &amp; Fantasy Wiki</a></li>
          <li><a href="https://news.fairiesdreamsfantasy.com">The Fairies Dreams &amp; Fantasy News</a></li>
          <li><a href="https://books.fairiesdreamsfantasy.com">Fairies Dreams &amp; Fantasy Books</a></li>
          <li><a href="https://premium.fairiesdreamsfantasy.com">Fairies Dreams &amp; Fantasy Premium</a></li>
          <li><a href="https://channel.fairiesdreamsfantasy.com">Fairies Dreams &amp; Fantasy Channel</a></li>
        </ul>
        <form 
          style={{ 
            maxWidth: '99%', 
            display: 'block', 
            borderWidth: '3px', 
            borderStyle: 'solid',
            borderColor: '#0000FF', 
            backgroundColor: 'indigo', 
            color: 'LightYellow', 
            fontWeight: 'bold', 
            fontFamily: 'Monospace', 
            padding: '2%', 
            width: '99%', 
            marginTop: '0px', 
            marginBottom: '5%' 
          }} 
          action="https://arcade.fairiesdreamsfantasy.com/Search_Results" 
          method="get"
          role="search"
          aria-label="Arcade Search"
        >
          <label htmlFor="landing-search" className="sr-only">Type your search prompt, and press enter</label>
          <input 
            id="landing-search"
            style={{ 
              color: '#90EE90', 
              backgroundColor: '#000000', 
              borderWidth: '3%', 
              borderStyle: 'solid',
              borderColor: 'Amber',
              display: 'block', 
              fontWeight: 'bold', 
              fontSize: '112pt',
              width: '100%'
            }} 
            type="search" 
            name="s" 
            placeholder="Type your search prompt, and press enter" 
          />
          <button type="submit" style={{ color: '#FF0000', backgroundColor: 'LightYellow', borderWidth: '1%', borderStyle: 'solid', borderColor: 'RedOrange', display: 'block', fontWeight: 'bold', marginTop: '10px' }}>Search</button>
          <button type="reset" style={{ color: '#FFFFFF', backgroundColor: 'DarkBlue', borderWidth: '1%', borderStyle: 'solid', borderColor: 'LightBlue', display: 'block', marginTop: '10px' }}>Clear</button>
        </form>
      </nav>
      
      <main className="max-w-4xl w-full space-y-12">
        <div 
          id="POV-Demonstration"
          className="w-[95%] mx-auto my-8 border-4 rounded-2xl overflow-hidden bg-stone-900 aspect-video flex flex-col items-center justify-center relative group"
          style={{ borderColor: '#FF6347' }} // red-orange
        >
          <canvas 
            ref={canvasRef} 
            width={800} 
            height={600} 
            className="w-full h-full object-contain"
            aria-label={viewMode === 'Rider' 
              ? "A 3rd-person view of me riding Abigay, a massive white poodle standing 6 feet tall at the shoulder (10 feet total height including her enlarged tiara perched on top of her iconic larger head), 8 feet long and 50 inches wide. My legs are fused into her thick white fur as we ride together."
              : "A 1st-person point of view from the rider's seat, looking down at Abigay's massive white head, her pink collar with white diamonds, and her pink button nose. My hands in blue onesie sleeves are visible reaching forward."}
          />
          
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 p-2 rounded-full backdrop-blur-sm">
            <button 
              onClick={() => setViewMode('Rider')}
              className={`px-4 py-1 rounded-full text-xs font-bold transition-all ${viewMode === 'Rider' ? 'bg-pink-600 text-white' : 'bg-stone-800 text-stone-400 hover:bg-stone-700'}`}
            >
              Rider View
            </button>
            <button 
              onClick={() => setViewMode('POV')}
              className={`px-4 py-1 rounded-full text-xs font-bold transition-all ${viewMode === 'POV' ? 'bg-pink-600 text-white' : 'bg-stone-800 text-stone-400 hover:bg-stone-700'}`}
            >
              POV View
            </button>
          </div>
        </div>
        
        <div className="space-y-8 text-stone-300 leading-relaxed text-lg">
          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-pink-500 uppercase italic tracking-tighter">Iconic Core Features</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-medium">
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5 md:col-span-2">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.design.appearance}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.identity.description}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.design.height}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.identity.rastafarian}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.identity.opposesBabylon}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.identity.onlyDog}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.mechanics.gallopRhythm}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.mechanics.screenReaderFirst}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.rider.role}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.identity.ageGroup}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{GAME_CORE_FEATURES.controls.barkS}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{GAME_CORE_FEATURES.controls.loveH}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.mechanics.glassBarrierTip}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{GAME_CORE_FEATURES.physics.runningJump}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.design.size}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.environment.checkedFlooring}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.environment.grandTapestry}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.environment.artwork}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.environment.ambientSound}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.environment.gardenAndFoyer}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{GAME_CORE_FEATURES.notifications.barkToggle}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{GAME_CORE_FEATURES.notifications.directionToggle}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{GAME_CORE_FEATURES.notifications.jumpNotifications}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.environment.nightSky}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{POODLE_CORE.environment.lighting}</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-900/50 p-3 rounded-xl border border-white/5">
                <span className="text-pink-500">◆</span>
                <span>{GAME_CORE_FEATURES.physics.gallopPhysics}</span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-pink-400 uppercase italic">Rider's Perspective</h2>
            <div className="bg-stone-900/50 p-4 rounded-xl border border-white/5 text-stone-300 space-y-2">
              <p>As you ride atop Abigay, you'll feel the rhythmic 1-2-3 gallop that defines her majestic movement. From your high vantage point, 10 feet in the air, the world takes on a new scale. You can see the intricate details of her pink tiara and the shimmering heart-shaped gem that catches the light.</p>
              <p>Your hands are securely placed on her soft, thick fur, or grasping her pink collar with its horizontal white diamonds. The fused appearance of your legs with her fur ensures a stable and comfortable ride as you navigate the expansive foyer and garden.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-pink-400 uppercase italic">Environmental Immersion</h2>
            <div className="bg-stone-900/50 p-4 rounded-xl border border-white/5 text-stone-300 space-y-2">
              <p>The environment is designed to be as immersive as the ride itself. The pink and white checked ceramic flooring of the foyer provides a striking contrast to the lush green of the garden. At night, the sky transforms into an "Ultra Black" canvas, dotted with vibrant stars and illuminated by a large, glowing moon.</p>
              <p>The ambient sounds of the street to the north and the gentle rustle of the garden plants create a living, breathing world. Whether you're exploring the grand tapestry in the foyer or galloping through the garden, every detail is crafted for a high-quality, accessible experience.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-pink-400 uppercase italic">Core Developer's Comments</h2>
            <div className="bg-stone-900/50 p-4 rounded-xl border border-white/5 italic text-stone-300 space-y-2">
              <p>"{POODLE_CORE.developerComments.dream}"</p>
              <p>"{POODLE_CORE.developerComments.status}"</p>
              <p className="text-right text-pink-500 font-bold">— {POODLE_CORE.developerComments.role}</p>
            </div>
          </section>

          <p>
            {POODLE_CORE.developerComments.gameDescription}
          </p>
          <p>
            This path allows you to start an adventure within "Poodle Ride Adventure" and practice your poodle riding skills. 
            Typically, you go through the Adventure house first, an expansive house that is designed to be extensive, and get started with an adventure as you, the Fairy-Rider, ride <a href="https://wiki.fairiesdreamsfantasy.com/abigay_kone" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:underline font-bold">Abigay Rose Kone</a>, a massive white poodle standing 6 feet tall at the shoulder, with her head perched on top of her neck reaching 9 feet, and 10 feet tall at the tip of her tiara. She is a massive 8 feet long and 50 inches wide, providing a sturdy and majestic ride.
          </p>
          <p>
            However; this path is going to have expansive places where you can go through as a course, and you can use these paths that are fun to gallop along.
          </p>
        </div>
        
        <p className="text-stone-500 font-mono text-sm">Version: 1.1 Beta</p>
        
        <div 
          className="mt-4 p-4 border-2 border-stone-800 rounded-lg flex items-center gap-4 bg-stone-900/30"
          role="img"
          aria-label="Black-developed Game - Officially Rastafarian by design as a work of art"
        >
          <div className="flex flex-col w-8 h-12 border border-stone-700 overflow-hidden rounded-sm shrink-0">
            <div className="flex-1 bg-[#E70000]"></div>
            <div className="flex-1 bg-[#FFD700]"></div>
            <div className="flex-1 bg-[#008542]"></div>
          </div>
          <div>
            <p className="text-stone-300 font-bold">Black-developed Game</p>
            <p className="text-stone-500 text-xs italic">This game is officially Rastafarian by design as a work of art.</p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-4 justify-center py-8">
          <div className="flex flex-col gap-4 items-center">
            <div className="flex gap-4 p-2 bg-stone-900 rounded-2xl border border-white/10 mb-2">
              <button 
                onClick={() => setRider('Fairy-Rider')}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${rider === 'Fairy-Rider' ? 'bg-pink-600 text-white shadow-lg' : 'bg-stone-800 text-stone-400 hover:bg-stone-750'}`}
              >
                Fairy-Rider
              </button>
              <button 
                onClick={() => setRider('Philip')}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${rider === 'Philip' ? 'bg-red-600 text-white shadow-lg' : 'bg-stone-800 text-stone-400 hover:bg-stone-750'}`}
              >
                Philip
              </button>
            </div>
            <button 
              onClick={() => onStart(viewMode, rider)}
              className="px-10 py-4 bg-pink-600 hover:bg-pink-500 text-white rounded-full font-bold text-xl transition-all shadow-lg shadow-pink-600/20 active:scale-95"
            >
              Start Game as {rider}
            </button>
            <button 
              onClick={onOpenSettings}
              className="px-10 py-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-full font-bold text-xl transition-all shadow-lg shadow-zinc-800/20 active:scale-95 text-center border border-emerald-500/20"
            >
              Settings
            </button>
          </div>
          <div className="flex flex-col gap-4">
            <button 
              onClick={testSpeakerSettings}
              className="px-10 py-4 bg-stone-700 hover:bg-stone-600 text-white rounded-full font-bold text-xl transition-all shadow-lg shadow-stone-600/20 active:scale-95"
            >
              Test Speaker Settings
            </button>
            <button 
              onClick={onOpenKeyboardModal}
              className="px-10 py-4 bg-stone-700 hover:bg-stone-600 text-white rounded-full font-bold text-xl transition-all shadow-lg shadow-stone-600/20 active:scale-95 text-center"
            >
              List of Keyboard Commands
            </button>
            <button 
              onClick={() => setIsCreditsOpen(true)}
              className="px-10 py-4 bg-stone-800 hover:bg-stone-700 text-white rounded-full font-bold text-xl transition-all shadow-lg shadow-stone-800/20 active:scale-95 text-center border border-pink-500/20"
            >
              Credits
            </button>
          </div>
        </div>
        
        <CreditsModal isOpen={isCreditsOpen} onClose={() => setIsCreditsOpen(false)} />
        
        <div className="mt-8 p-6 bg-stone-900/50 rounded-xl border border-white/5 text-stone-400 text-sm space-y-3">
          <p className="font-bold text-stone-300">Licensing Information:</p>
          <p>This work is licensed under a <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:underline">Creative Commons Attribution-ShareAlike 4.0 International License</a>.</p>
          <p>The source code is licensed under the <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:underline">GNU General Public License v3.0</a>.</p>
          
          <div className="pt-4 border-t border-white/10">
            <p className="font-bold text-stone-300 mb-2">Download for Self-Hosting:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><a href="/api/download-source" className="text-pink-500 hover:underline">Download Source Code (.zip)</a></li>
            </ul>
          </div>
        </div>
      </main>

      {/* Useful Links Footer */}
      <footer style={{ marginTop: '50px', padding: '20px', borderTop: '1px solid #333', width: '100%' }}>
        <h3 style={{ textAlign: 'center', display: 'block', verticalAlign: 'top', color: 'LightBlue' }}>Useful Links</h3>
        <style dangerouslySetInnerHTML={{ __html: `
          #UsefulLinks {
            text-align: center;
            display: block;
          }
          #UsefulLinks li {
            display: block;
            list-style-type: none;
            margin-bottom: 10px;
          }
          #UsefulLinks li a {
            text-align: center;
            color: Yellow;
            background-color: #000000;
            border-width: 0%;
            padding: 5px 15px;
            text-decoration: none;
          }
          #UsefulLinks li a:hover {
            color: #000000;
            background-color: Yellow;
            border-width: 0%;
            font-weight: bold;
          }
        `}} />
        <ul id="UsefulLinks" aria-label="Support and policy links">
          <li><a href="https://arcade.fairiesdreamsfantasy.com/About">About</a></li>
          <li><a href="https://arcade.fairiesdreamsfantasy.com/Disclosure">Disclosure</a></li>
          <li><a href="https://support.fairiesdreamsfantasy.com/arcade">Fairies Dreams &amp; Fantasy Arcade Support</a></li>
          <li><a href="https://arcade.fairiesdreamsfantasy.com/Privacy_Policy">Privacy Policy</a></li>
        </ul>
      </footer>
    </div>
  );
};
