import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Save, RotateCcw, Volume2, Mic, Keyboard, Gamepad, Settings as SettingsIcon, Brain, Sparkles } from 'lucide-react';
import { GameState } from '../../System/Logic/Core/Types/GameState';

interface SettingsScreenProps {
  gameState: GameState;
  onClose: () => void;
  onSave: (settings: Partial<GameState>) => void;
  onReset: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ 
  gameState, 
  onClose, 
  onSave, 
  onReset 
}) => {
  const [localSettings, setLocalSettings] = useState<Partial<GameState>>({
    geminiApiKey: gameState.geminiApiKey,
    aiStrength: gameState.aiStrength,
    ttsVoiceLanguage: gameState.ttsVoiceLanguage,
    ttsVoiceName: gameState.ttsVoiceName,
    ttsRate: gameState.ttsRate,
    ttsPitch: gameState.ttsPitch,
    ttsTimbre: gameState.ttsTimbre,
    ttsInflection: gameState.ttsInflection,
    aiVisualsEnabled: gameState.aiVisualsEnabled,
    aiCharacterTTSEnabled: gameState.aiCharacterTTSEnabled,
    logTTSUsage: gameState.logTTSUsage,
    turnMode: gameState.turnMode,
    rotationSpeed: gameState.rotationSpeed,
    turnTickSounds: gameState.turnTickSounds,
    virtualJoystickEnabled: gameState.virtualJoystickEnabled,
    playMode: gameState.playMode,
    ridingMode: gameState.ridingMode,
  });

  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    const voices = window.speechSynthesis.getVoices();
    setAvailableVoices(voices);
    
    const handleVoicesChanged = () => {
      setAvailableVoices(window.speechSynthesis.getVoices());
    };
    
    window.speechSynthesis.onvoiceschanged = handleVoicesChanged;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const handleInputChange = (key: keyof GameState, value: any) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSave(localSettings);
    onClose();
  };

  const handleTestTTS = () => {
    const utterance = new SpeechSynthesisUtterance("Testing your text-to-speech settings. Everything sounds perfect.");
    if (localSettings.ttsVoiceName) {
      const voice = availableVoices.find(v => v.name === localSettings.ttsVoiceName);
      if (voice) utterance.voice = voice;
    }
    utterance.rate = (localSettings.ttsRate || 50) / 50; 
    utterance.pitch = (localSettings.ttsPitch || 50) / 50;
    window.speechSynthesis.speak(utterance);
  };

  const aiImageDescription = "friendly AI-generated poodle with a person riding on her back, the poodle is gold when AI is set to on; silver when AI is not yet set; and dark-blue when AI is off";
  const hasKey = !!localSettings.geminiApiKey;
  const isAiOn = hasKey && localSettings.aiStrength !== 'Ultra-Low';
  
  const aiStatusColor = isAiOn ? 'text-yellow-400' : (hasKey ? 'text-slate-400' : 'text-blue-600');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md overflow-y-auto text-slate-100 font-sans p-4 md:p-8"
    >
      <div className="max-w-4xl mx-auto space-y-12 pb-24">
        {/* Header */}
        <div 
          className="flex items-center justify-between sticky top-0 bg-slate-950/80 backdrop-blur-sm z-10 py-4 border-b border-slate-800"
          role="banner"
        >
          <div>
            <h1 className="text-4xl font-bold flex items-center gap-3" id="settings-title">
              <SettingsIcon className="w-8 h-8 text-emerald-400" aria-hidden="true" />
              Settings
            </h1>
            <p className="text-slate-400 mt-1">You can use this settings screen to customize your game play experience.</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-full transition-colors"
            aria-label="Close settings"
          >
            <X className="w-8 h-8" aria-hidden="true" />
          </button>
        </div>

        {/* AI Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-l-4 border-emerald-500 pl-4 py-2 bg-emerald-500/5">
            <Brain className="w-6 h-6 text-emerald-400" />
            <h2 className="text-2xl font-bold uppercase tracking-wider">AI</h2>
          </div>
          
          <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 space-y-6">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <p className="text-slate-300">Use this section to add AI to this game. You can use an AI provider by using the text field to input your API key.</p>
                <div className="space-y-2">
                  <label htmlFor="gemini-api-key" className="text-sm font-medium text-slate-400 uppercase tracking-tighter">Enter API Key Here:</label>
                  <div className="flex gap-2">
                    <input 
                      id="gemini-api-key"
                      type="password" 
                      value={localSettings.geminiApiKey}
                      onChange={(e) => handleInputChange('geminiApiKey', e.target.value)}
                      placeholder="Enter Gemini API Key..."
                      className="flex-1 bg-black border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                      aria-describedby="api-key-desc"
                    />
                    <button 
                      onClick={() => handleInputChange('geminiApiKey', '')}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors border border-slate-700"
                      aria-label="Clear API key"
                    >
                      Clear
                    </button>
                  </div>
                  <p id="api-key-desc" className="text-xs text-slate-500 italic">Your key is stored locally and never shared.</p>
                </div>
              </div>
              
              <div className="flex flex-col items-center justify-center p-6 bg-black rounded-xl border border-slate-800 relative overflow-hidden group">
                <div className={`text-6xl mb-4 ${aiStatusColor}`}>
                  <Sparkles className="w-16 h-16" />
                </div>
                <div className="text-center">
                  <p className="font-bold text-lg mb-1">{isAiOn ? 'AI Active' : (hasKey ? 'AI Pending' : 'AI Offline')}</p>
                  <p className="text-xs text-slate-500 max-w-[200px]">{aiImageDescription}</p>
                </div>
                {/* Decorative glow */}
                <div className={`absolute inset-0 opacity-10 pointer-events-none transition-colors ${isAiOn ? 'bg-yellow-400' : 'bg-blue-600'}`} />
              </div>
            </div>

            <hr className="border-slate-800" />

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold" id="ai-strength-label">AI Strength</h3>
                <span className="text-xs px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30">Gemini Pro</span>
              </div>
              <p className="text-sm text-slate-400">
                Allocate generative resources from the AI provider. Rather than adjusting voice attributes (which are handled dedicatedly by the sliders below), this setting optimizes model power. Active AI keys empower the generator to design non-shortcut, complex enemy and companion behaviors styled as "Babylonian by design", and power the dynamic <strong className="text-emerald-400">"Animal Selection Menu"</strong> algorithm to introduce other exotic animals for your poodle to interact with and ride.
              </p>
              <select 
                id="ai-strength-select"
                value={localSettings.aiStrength}
                onChange={(e) => handleInputChange('aiStrength', e.target.value)}
                className="w-full md:w-64 bg-black border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500"
                aria-labelledby="ai-strength-label"
              >
                {[
                  'Ultra-Low', 'Super Low', 'Very Low', 'Low', 'Slightly Low', 
                  'Lower Than Normal', 'Normal', 'About Higher Than Normal', 
                  'Slightly High', 'High', 'Very High', 'Super High', 'Ultra-High'
                ].map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <p className="text-xs text-yellow-500/70">*Optimizes remote processing allocation; does not affect pitch or playback speeds.</p>
            </div>

            <hr className="border-slate-800" />

            {/* TTS Settings */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-emerald-400" />
                TTS Settings
              </h3>
              <p className="text-sm text-slate-400 italic">This setting applies to cloud TTS and high-quality native synthesizers.</p>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label htmlFor="voice-lang-select" className="block text-sm font-medium text-slate-400">Voice Language</label>
                  <select 
                    id="voice-lang-select"
                    value={localSettings.ttsVoiceLanguage}
                    onChange={(e) => handleInputChange('ttsVoiceLanguage', e.target.value)}
                    className="w-full bg-black border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="EN_US">English (United States)</option>
                    <option value="EN_UK">English (United Kingdom)</option>
                    <option value="EN_JM">English (Jamaica)</option>
                    <option value="JA">Japanese</option>
                  </select>
                </div>
                
                <div className="space-y-4">
                  <label htmlFor="voice-name-select" className="block text-sm font-medium text-slate-400">Available Voices</label>
                  <select 
                    id="voice-name-select"
                    value={localSettings.ttsVoiceName}
                    onChange={(e) => handleInputChange('ttsVoiceName', e.target.value)}
                    className="w-full bg-black border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="">Default System Voice</option>
                    {availableVoices.map(v => (
                      <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: 'Rate', key: 'ttsRate' },
                  { label: 'Pitch', key: 'ttsPitch' },
                  { label: 'Timbre', key: 'ttsTimbre' },
                  { label: 'Inflection', key: 'ttsInflection' }
                ].map(({ label, key }) => (
                  <div key={key} className="space-y-2">
                    <label htmlFor={`range-${key}`} className="block text-xs font-bold text-slate-500 uppercase tracking-widest">{label}</label>
                    <input 
                      id={`range-${key}`}
                      type="range"
                      min="0"
                      max="100"
                      value={localSettings[key as keyof GameState] as number}
                      onChange={(e) => handleInputChange(key as keyof GameState, parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                      aria-valuetext={`${localSettings[key as keyof GameState] as number}%`}
                    />
                    <div className="text-right text-[10px] text-slate-500 font-mono" aria-hidden="true">
                      {localSettings[key as keyof GameState] as number}%
                    </div>
                  </div>
                ))}
              </div>

              <div className="overflow-x-auto border border-slate-800 rounded-xl">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-800 text-slate-300">
                    <tr>
                      <th className="px-4 py-3 uppercase tracking-tighter">Function</th>
                      <th className="px-4 py-3 uppercase tracking-tighter">Description</th>
                      <th className="px-4 py-3 uppercase tracking-tighter">Action Switch</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    <tr>
                      <td className="px-4 py-4 font-bold"><label htmlFor="visuals-switch">Smart Visuals</label></td>
                      <td className="px-4 py-4 text-slate-400">Have AI decide which visuals should I use as I play this game. Sets visuals depending on your hardware.</td>
                      <td className="px-4 py-4">
                        <select 
                          id="visuals-switch"
                          value={localSettings.aiVisualsEnabled ? 'ON' : 'OFF'}
                          onChange={(e) => handleInputChange('aiVisualsEnabled', e.target.value === 'ON')}
                          className="bg-black border border-slate-700 rounded px-2 py-1"
                        >
                          <option value="ON">ON</option>
                          <option value="OFF">OFF</option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-4 font-bold"><label htmlFor="char-tts-switch">Character TTS</label></td>
                      <td className="px-4 py-4 text-slate-400">Provide TTS to other characters (if supported). Provides unique voices to each character.</td>
                      <td className="px-4 py-4">
                        <select 
                          id="char-tts-switch"
                          value={localSettings.aiCharacterTTSEnabled ? 'ON' : 'OFF'}
                          onChange={(e) => handleInputChange('aiCharacterTTSEnabled', e.target.value === 'ON')}
                          className="bg-black border border-slate-700 rounded px-2 py-1"
                        >
                          <option value="ON">ON</option>
                          <option value="OFF">OFF</option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-4 font-bold"><label htmlFor="tts-log-switch">TTS Logging</label></td>
                      <td className="px-4 py-4 text-slate-400">LOG TTS usage, and other information via background log. Useful for auditing.</td>
                      <td className="px-4 py-4">
                        <select 
                          id="tts-log-switch"
                          value={localSettings.logTTSUsage ? 'ON' : 'OFF'}
                          onChange={(e) => handleInputChange('logTTSUsage', e.target.value === 'ON')}
                          className="bg-black border border-slate-700 rounded px-2 py-1"
                        >
                          <option value="ON">ON</option>
                          <option value="OFF">OFF</option>
                        </select>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={handleTestTTS}
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-900/20"
                >
                  <Sparkles className="w-4 h-4" />
                  Test
                </button>
                <button 
                  onClick={() => {
                    handleInputChange('ttsRate', 50);
                    handleInputChange('ttsPitch', 50);
                    handleInputChange('ttsTimbre', 50);
                    handleInputChange('ttsInflection', 50);
                  }}
                  className="px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-all font-medium"
                >
                  Defaults
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* General Settings Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-l-4 border-blue-500 pl-4 py-2 bg-blue-500/5">
            <SettingsIcon className="w-6 h-6 text-blue-400" />
            <h2 className="text-2xl font-bold uppercase tracking-wider">General Settings</h2>
          </div>

          <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 space-y-8">
            <div className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Keyboard className="w-5 h-5 text-blue-400" />
                Keyboard Settings
              </h3>
              
              <div className="space-y-4">
                <h4 className="font-bold text-slate-300">Arrow Keys Settings</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <button 
                    onClick={() => handleInputChange('turnMode', 'DPad')}
                    className={`p-4 rounded-xl border text-left transition-all ${localSettings.turnMode === 'DPad' ? 'bg-blue-600/20 border-blue-500' : 'bg-black border-slate-800 hover:border-slate-600'}`}
                  >
                    <p className="font-bold mb-1">Like A D-Pad</p>
                    <p className="text-xs text-slate-400 leading-relaxed">Traditional game pad style. Supports full 360° rotation for fluid navigation.</p>
                  </button>
                  <button 
                    onClick={() => handleInputChange('turnMode', 'Fixed')}
                    className={`p-4 rounded-xl border text-left transition-all ${localSettings.turnMode === 'Fixed' ? 'bg-blue-600/20 border-blue-500' : 'bg-black border-slate-800 hover:border-slate-600'}`}
                  >
                    <p className="font-bold mb-1">Fixed Compass (Default)</p>
                    <p className="text-xs text-slate-400 leading-relaxed">Snaps to 8 fixed compass directions. Ideal for precision mapping.</p>
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label htmlFor="rotation-speed-range" className="block text-sm font-medium text-slate-400">Rotation Speed</label>
                  <input 
                    id="rotation-speed-range"
                    type="range"
                    min="0"
                    max="100"
                    value={localSettings.rotationSpeed}
                    onChange={(e) => handleInputChange('rotationSpeed', parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    aria-valuetext={`${localSettings.rotationSpeed}%`}
                  />
                  <div className="text-right text-[10px] text-slate-500 font-mono" aria-hidden="true">{localSettings.rotationSpeed}%</div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="turn-tick-select" className="block text-sm font-medium text-slate-400">Turn Tick Sounds</label>
                  <select 
                    id="turn-tick-select"
                    value={localSettings.turnTickSounds ? 'ON' : 'OFF'}
                    onChange={(e) => handleInputChange('turnTickSounds', e.target.value === 'ON')}
                    className="w-full bg-black border border-slate-700 rounded-lg px-4 py-2"
                  >
                    <option value="ON">ON</option>
                    <option value="OFF">OFF</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-slate-300">Virtual Joystick</h4>
                <div className="flex items-center gap-4">
                  <select 
                    id="v-joystick-select"
                    aria-label="Virtual Joystick toggle"
                    value={localSettings.virtualJoystickEnabled ? 'ON' : 'OFF'}
                    onChange={(e) => handleInputChange('virtualJoystickEnabled', e.target.value === 'ON')}
                    className="bg-black border border-slate-700 rounded-lg px-4 py-2 w-32"
                  >
                    <option value="ON">ON</option>
                    <option value="OFF">OFF</option>
                  </select>
                  <p className="text-xs text-slate-500 italic">Enables on-screen joystick for touch and mouse control.</p>
                </div>
              </div>
            </div>

            <hr className="border-slate-800" />

            <div className="space-y-8">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Gamepad className="w-5 h-5 text-blue-400" />
                Play Mode
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-black text-rose-400 tracking-tighter">GAME PLAY MODE</h4>
                  <div className="space-y-3 p-4 bg-black rounded-lg border border-slate-800">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-bold underline decoration-rose-500/30">Linear Mode</p>
                        <p className="text-xs text-slate-400">Ride animal forward/backward. Strafe only. Automatic turns.</p>
                      </div>
                      <button 
                        onClick={() => handleInputChange('playMode', 'Linear')}
                        className={`w-5 h-5 rounded-full border-2 ${localSettings.playMode === 'Linear' ? 'bg-rose-500 border-rose-500 shadow-lg shadow-rose-500/30' : 'border-slate-700'}`}
                      />
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-bold underline decoration-blue-500/30">3-D Play (Default)</p>
                        <p className="text-xs text-slate-400">Full immersion in a 3-D world with free movement.</p>
                      </div>
                      <button 
                         onClick={() => handleInputChange('playMode', '3D')}
                         className={`w-5 h-5 rounded-full border-2 ${localSettings.playMode === '3D' ? 'bg-blue-500 border-blue-500 shadow-lg shadow-blue-500/30' : 'border-slate-700'}`}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-black text-emerald-400 tracking-tighter">RIDING MODE</h4>
                  <div className="space-y-4 p-4 bg-black rounded-lg border border-slate-800 max-h-[300px] overflow-y-auto custom-scrollbar">
                    {[
                      { 
                        id: 'Explore' as const, 
                        title: 'Explore By Riding (Default)', 
                        desc: 'Versatile option for vast places. Full control. Recommended for most gamers.' 
                      },
                      { 
                        id: 'Choices' as const, 
                        title: 'Choices Mode', 
                        desc: 'Text-adventure style. Use numbers 1-4 to pick paths. Simplified motor controls. Automatic riding to choices.' 
                      },
                      { 
                        id: 'Automated' as const, 
                        title: 'Automated Riding', 
                        desc: 'AI-driven exploration. Focus on choices while the Poodle navigates autonomously.' 
                      }
                    ].map(mode => (
                      <div 
                        key={mode.id} 
                        className={`p-3 rounded-lg border cursor-pointer transition-all ${localSettings.ridingMode === mode.id ? 'bg-emerald-600/10 border-emerald-500' : 'border-transparent hover:bg-slate-800'}`}
                        onClick={() => handleInputChange('ridingMode', mode.id)}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <p className={`font-bold text-sm ${localSettings.ridingMode === mode.id ? 'text-emerald-400' : 'text-slate-200'}`}>{mode.title}</p>
                          <div className={`w-3 h-3 rounded-full ${localSettings.ridingMode === mode.id ? 'bg-emerald-500 shadow-glow shadow-emerald-500' : 'bg-slate-800'}`} />
                        </div>
                        <p className="text-[10px] text-slate-500 leading-tight">{mode.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer actions */}
        <div className="fixed bottom-6 right-6 flex gap-4 z-50">
          <button 
            onClick={onReset}
            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-full font-bold flex items-center gap-2 transition-all border border-slate-700"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </button>
          <button 
            onClick={handleSave}
            className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full font-bold flex items-center gap-2 transition-all shadow-xl shadow-emerald-900/40"
          >
            <Save className="w-5 h-5" />
            Save Changes
          </button>
        </div>
      </div>
    </motion.div>
  );
};
