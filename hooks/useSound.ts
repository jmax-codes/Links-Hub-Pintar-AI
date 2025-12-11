import { useCallback } from 'react';

// Initialize context lazily to comply with browser autoplay policies
const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
let globalAudioContext: AudioContext | null = null;

const getAudioContext = () => {
    if (!globalAudioContext && AudioContextClass) {
        globalAudioContext = new AudioContextClass();
    }
    return globalAudioContext;
};

export const useSound = () => {
  const playTone = useCallback((
    type: OscillatorType, 
    freq: number, 
    duration: number, 
    vol: number = 0.05,
    rampTo?: number
  ) => {
      const ctx = getAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      if (rampTo) {
          osc.frequency.exponentialRampToValueAtTime(rampTo, ctx.currentTime + duration);
      }
      
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
  }, []);

  const playHover = useCallback(() => {
      // High pitched, short blip for hover
      playTone('sine', 800, 0.05, 0.015);
  }, [playTone]);

  const playClick = useCallback(() => {
      // Punchy click
      playTone('triangle', 300, 0.1, 0.05);
  }, [playTone]);
  
  const playToggle = useCallback((isOn: boolean) => {
     // Ascending or descending tone based on state
     if (isOn) {
        playTone('sine', 440, 0.15, 0.05, 660);
     } else {
        playTone('sine', 660, 0.15, 0.05, 440);
     }
  }, [playTone]);

  const playSuccess = useCallback(() => {
      // Nice chime
      playTone('sine', 523.25, 0.1, 0.05); // C5
      setTimeout(() => playTone('sine', 659.25, 0.2, 0.05), 50); // E5
  }, [playTone]);

  const playDelete = useCallback(() => {
       // Low buzz
       playTone('sawtooth', 150, 0.2, 0.03);
  }, [playTone]);

  return { playHover, playClick, playToggle, playSuccess, playDelete };
};
