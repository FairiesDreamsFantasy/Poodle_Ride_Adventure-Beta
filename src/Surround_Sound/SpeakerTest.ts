export const playSurroundSoundTest = (channel: 'FrontLeft' | 'FrontCenter' | 'FrontRight' | 'BackLeft' | 'BackRight' | 'BackCenter') => {
  const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const panner = audioCtx.createPanner();
  const gainNode = audioCtx.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); // A4 note

  // Position the sound based on the channel
  // PannerNode uses a right-handed coordinate system: x (right), y (up), z (forward)
  switch (channel) {
    case 'FrontLeft':
      panner.setPosition(-1, 0, 1);
      break;
    case 'FrontCenter':
      panner.setPosition(0, 0, 1);
      break;
    case 'FrontRight':
      panner.setPosition(1, 0, 1);
      break;
    case 'BackLeft':
      panner.setPosition(-1, 0, -1);
      break;
    case 'BackRight':
      panner.setPosition(1, 0, -1);
      break;
    case 'BackCenter':
      panner.setPosition(0, 0, -1);
      break;
  }

  oscillator.connect(panner);
  panner.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.5); // Play for 0.5 seconds
  
  // Clean up
  setTimeout(() => audioCtx.close(), 1000);
};
