/**
 * PoodleSelectionMenu.tsx
 * Accessible menu for switching between poodles.
 * [PRESERVED ARTISTIC CRAFT: DO NOT ALTER WITHOUT PERMISSION]
 */
import React, { useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GameState } from '../../Logic/Core/Types';
import { Animal } from '../../Logic/Core/Types/Animals';
import { 
  getAvailableAnimals, 
  hasOtherAnimals, 
  getSelectionMenuName, 
  getSelectionMenuTerm 
} from './PoodleSelectionHelper';

interface PoodleSelectionMenuProps {
  state: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
  speak: (msg: string) => void;
  audio: any;
}

export const PoodleSelectionMenu: React.FC<PoodleSelectionMenuProps> = ({ state, setGameState, speak, audio }) => {
  const { selectedPoodleIndex, poodleMenuMode, selectedPoodleActionIndex, poodleBarkType, area } = state;

  const availableAnimals = useMemo(() => {
    return getAvailableAnimals(area);
  }, [area]);

  const hasExtraAnimals = hasOtherAnimals(area);
  const menuTitle = getSelectionMenuName(area).toUpperCase();

  const handleSelection = () => {
    if (poodleMenuMode === 'Selection') {
      if (selectedPoodleIndex === -1) { // Go Back option
        setGameState(prev => ({ ...prev, isPoodleSelectionOpen: false }));
        speak("Returning to game.");
      } else {
        const animal = availableAnimals[selectedPoodleIndex];
        setGameState(prev => ({ ...prev, poodleMenuMode: 'Action', selectedPoodleActionIndex: 0 }));
        
        let actionMsg = `Selected ${animal.name}. Choose an action: Ride Now, About, `;
        if (animal.isPoodle) {
          actionMsg += "Bark Type, or Go Back.";
        } else if (animal.type === 'Bird') {
          actionMsg += "Honk Type, or Go Back.";
        } else {
          actionMsg += "Sound Type, or Go Back.";
        }
        speak(actionMsg);
      }
    } else {
      // Action Mode
      const animal = availableAnimals[selectedPoodleIndex];
      const isCurrentlyRiding = animal.name === state.ridingAnimal;

      switch (selectedPoodleActionIndex) {
        case 0: // Ride Now
          if (isCurrentlyRiding) {
            speak(`You are already riding ${animal.name}.`);
          } else {
            handleRideNow(animal.name);
          }
          break;
        case 1: // About
          speak(animal.description);
          break;
        case 2: // Bark/Sound Type
          if (animal.supportsBarkToggle) {
             const currentTypeIdx = animal.barkTypes!.indexOf(poodleBarkType);
             const nextType = animal.barkTypes![(currentTypeIdx + 1) % animal.barkTypes!.length];
             setGameState(prev => ({ ...prev, poodleBarkType: nextType as any }));
             speak(`${animal.type === 'Poodle' ? 'Bark' : 'Sound'} type set to ${nextType}.`);
          } else {
            speak(`${animal.type} sound type is fixed for this ${animal.id === 'abigay' || animal.id === 'anninne' ? 'poodle' : 'animal'} to ensure originality.`);
          }
          break;
        case 3: // Go Back
          setGameState(prev => ({ ...prev, poodleMenuMode: 'Selection' }));
          speak(`Back to ${getSelectionMenuTerm(area)} selection.`);
          break;
      }
    }
  };

  const handleRideNow = (name: string) => {
    audio.playMagicWand(); 
    
    // 2-second delay for the effect
    setTimeout(() => {
      setGameState(prev => {
        let nextGait = prev.movementMode;
        const limitedAnimals = [
          'White Goose', 'goose',
          'Female Opossum', 'opossum',
          'White Rabbit', 'rabbit',
          'Camreon', 'chicken'
        ];
        
        if (limitedAnimals.includes(name) && (nextGait === 'Gallop' || nextGait === 'Canter')) {
          nextGait = 'Trot';
        }

        return { 
          ...prev, 
          ridingAnimal: name, 
          movementMode: nextGait,
          isPoodleSelectionOpen: false,
          poodleMenuMode: 'Selection'
        };
      });
      speak(`${name} is now ready to ride!`);
    }, 2000);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!state.isPoodleSelectionOpen) return;

      // Prevent steering and other game inputs
      e.stopPropagation();
      
      if (e.code === 'ArrowUp') {
        e.preventDefault();
        if (poodleMenuMode === 'Selection') {
          const next = selectedPoodleIndex === -1 ? availableAnimals.length - 1 : selectedPoodleIndex - 1;
          setGameState(prev => ({ ...prev, selectedPoodleIndex: next }));
          speak(next === -1 ? "Go Back" : availableAnimals[next].name);
        } else {
          const next = (selectedPoodleActionIndex - 1 + 4) % 4;
          setGameState(prev => ({ ...prev, selectedPoodleActionIndex: next }));
          const animal = availableAnimals[selectedPoodleIndex];
          const actions = ["Ride Now", "About", animal.isPoodle ? "Bark Type" : "Sound Type", "Go Back"];
          speak(actions[next]);
        }
      } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        if (poodleMenuMode === 'Selection') {
          const next = selectedPoodleIndex === availableAnimals.length - 1 ? -1 : selectedPoodleIndex + 1;
          setGameState(prev => ({ ...prev, selectedPoodleIndex: next }));
          speak(next === -1 ? "Go Back" : availableAnimals[next].name);
        } else {
          const next = (selectedPoodleActionIndex + 1) % 4;
          setGameState(prev => ({ ...prev, selectedPoodleActionIndex: next }));
          const animal = availableAnimals[selectedPoodleIndex];
          const actions = ["Ride Now", "About", animal.isPoodle ? "Bark Type" : "Sound Type", "Go Back"];
          speak(actions[next]);
        }
      } else if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        handleSelection();
      } else if (e.code === 'Escape' || e.code === 'KeyX') {
        e.preventDefault();
        if (poodleMenuMode === 'Action') {
          setGameState(prev => ({ ...prev, poodleMenuMode: 'Selection' }));
          speak("Back to selection.");
        } else {
          setGameState(prev => ({ ...prev, isPoodleSelectionOpen: false }));
          speak("Closing selection menu.");
        }
      } else {
        // Disable other keyboard inputs by catching them here
        if (['ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) {
            e.preventDefault();
        }
      }
    };

    // Use capture phase to ensure we intercept before game logic
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [state.isPoodleSelectionOpen, poodleMenuMode, selectedPoodleIndex, selectedPoodleActionIndex, poodleBarkType, availableAnimals, hasExtraAnimals]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-full max-w-5xl h-[80vh] bg-neutral-900 border-4 border-neutral-700 rounded-3xl overflow-hidden flex shadow-2xl"
      >
        {/* Left Side: Selection Grid */}
        <div className="w-1/2 border-r-4 border-neutral-700 flex flex-col">
          <div className="p-6 bg-neutral-800 border-b-4 border-neutral-700">
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <span className={`w-8 h-8 rounded-full animate-pulse ${hasExtraAnimals ? 'bg-indigo-500' : 'bg-pink-500'}`}></span>
              {menuTitle}
            </h2>
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {/* Go Back Option at the Top */}
            <button
              className={`w-full p-6 rounded-2xl text-left transition-all flex items-center gap-4 ${selectedPoodleIndex === -1 ? 'bg-white text-black scale-[1.02]' : 'bg-neutral-800 text-neutral-400'}`}
              onClick={() => {
                setGameState(prev => ({ ...prev, selectedPoodleIndex: -1 }));
                handleSelection();
              }}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${selectedPoodleIndex === -1 ? 'border-black' : 'border-neutral-600'}`}>
                ←
              </div>
              <span className="text-xl font-bold uppercase tracking-widest">Go Back</span>
            </button>

            {availableAnimals.map((animal, idx) => {
              const isCurrentlyRiding = animal.name === state.ridingAnimal;
              return (
                <button
                  key={animal.id}
                  className={`w-full p-6 rounded-2xl text-left transition-all flex items-center gap-4 ${
                    selectedPoodleIndex === idx 
                      ? 'bg-white text-black scale-[1.02]' 
                      : 'bg-neutral-800 text-neutral-400'
                  } ${isCurrentlyRiding ? 'opacity-40 grayscale-[0.5]' : ''}`}
                  onClick={() => {
                     setGameState(prev => ({ ...prev, selectedPoodleIndex: idx }));
                     handleSelection();
                  }}
                >
                  <div 
                    className="w-12 h-12 rounded-full border-2 border-current shadow-inner flex items-center justify-center overflow-hidden"
                    style={{ backgroundColor: animal.color }}
                  >
                     <span className="text-2xl">
                       {animal.type === 'Poodle' ? '🐩' : 
                        animal.type === 'Bird' ? '🦢' : 
                        animal.type === 'Equine' ? '🐎' : 
                        animal.id === 'fox' ? '🦊' : 
                        animal.id === 'doria' ? '🐕' :
                        animal.id === 'opossum' ? '🐭' : '🐇'}
                     </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xl font-bold uppercase tracking-tight">{animal.name}</span>
                    {isCurrentlyRiding && (
                      <span className="text-[10px] uppercase font-black tracking-widest opacity-60">Currently Riding</span>
                    )}
                    {selectedPoodleIndex === idx && poodleMenuMode === 'Action' && (
                      <div className="mt-2 flex gap-2">
                         {["Ride", "Info", animal.isPoodle ? "Bark" : "Voice", "Exit"].map((a, i) => {
                           let label = a;
                           if (i === 0 && isCurrentlyRiding) label = "Currently Riding";
                           return (
                             <span key={a} className={`px-2 py-1 text-xs rounded border ${selectedPoodleActionIndex === i ? 'bg-black text-white' : 'border-neutral-500'}`}>
                               {label}
                             </span>
                           );
                         })}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Picture & Info */}
        <div className="w-1/2 bg-neutral-950 flex flex-col p-12 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-10">
              <div className="text-9xl font-black text-white uppercase rotate-90 origin-top-right whitespace-nowrap">
                 {availableAnimals[selectedPoodleIndex === -1 ? 0 : selectedPoodleIndex].name}
              </div>
           </div>

           <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8 z-10">
              {selectedPoodleIndex === -1 ? (
                <div className="text-6xl font-black text-white/20">BACK</div>
              ) : (
                <>
                  <div 
                    className="w-64 h-64 rounded-full shadow-2xl border-8 border-white/10 flex items-center justify-center overflow-hidden"
                    style={{ backgroundColor: availableAnimals[selectedPoodleIndex].color }}
                  >
                     <div className="text-8xl">
                       {availableAnimals[selectedPoodleIndex].type === 'Poodle' ? '🐩' : 
                        availableAnimals[selectedPoodleIndex].type === 'Bird' ? '🦢' : 
                        availableAnimals[selectedPoodleIndex].type === 'Equine' ? '🐎' : 
                        availableAnimals[selectedPoodleIndex].id === 'fox' ? '🦊' : 
                        availableAnimals[selectedPoodleIndex].id === 'doria' ? '🐕' :
                        availableAnimals[selectedPoodleIndex].id === 'opossum' ? '🐭' : '🐇'}
                     </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-4xl font-black text-white tracking-tighter uppercase italic">
                       {availableAnimals[selectedPoodleIndex].name}
                    </h3>
                    <p className="text-neutral-400 text-lg leading-relaxed max-w-md mx-auto line-clamp-4">
                       {availableAnimals[selectedPoodleIndex].description}
                    </p>
                  </div>
                </>
              )}
           </div>

           <div className="mt-auto pt-8 border-t border-neutral-800 text-neutral-500 font-mono text-xs uppercase tracking-widest flex justify-between">
              <span>{selectedPoodleIndex === -1 ? 'Exit' : `Slot ${selectedPoodleIndex + 1} / ${availableAnimals.length}`}</span>
              <span>{hasExtraAnimals ? 'Animal Selection v2.0' : 'Poodle Grid v1.0'}</span>
           </div>
        </div>
      </motion.div>
    </div>
  );
};

