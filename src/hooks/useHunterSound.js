import useSound from 'use-sound';
import { useGameStore } from '../stores/gameStore';

let audioCtx = null;

export function useHunterSound() {
  const { soundEnabled } = useGameStore();

  const [playClickInternal] = useSound('/sounds/click.mp3', { soundEnabled, volume: 0.5 });
  const [playLevelUpInternal] = useSound('/sounds/rank-up.mp3', { soundEnabled, volume: 0.8 });
  const [playXpGainInternal] = useSound('/sounds/xp-gain.mp3', { soundEnabled, volume: 0.4 });

  const getCtx = () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  };

  const playSynthetic = (freq, type = 'sine', duration = 0.1) => {
    if (!soundEnabled) return;
    try {
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch(e) {}
  };

  const safePlay = (playFn, name, synthFreq) => {
    if (!soundEnabled) return;
    playSynthetic(synthFreq, 'sine', 0.15);
    if (playFn) {
      try { playFn(); } catch (e) {}
    }
  };

  return {
    playClick: () => safePlay(playClickInternal, 'CLICK', 1000),
    playLevelUp: () => {
        playSynthetic(400, 'square', 0.4);
        setTimeout(() => playSynthetic(600, 'square', 0.4), 100);
        setTimeout(() => playSynthetic(800, 'square', 0.4), 200);
        safePlay(playLevelUpInternal, 'RANK_UP', 1000);
    },
    playXpGain: () => safePlay(playXpGainInternal, 'XP_GAIN', 1500),
    playShadowMode: () => playSynthetic(120, 'sawtooth', 0.5),
  };
}
