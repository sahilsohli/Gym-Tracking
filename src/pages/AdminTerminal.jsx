import React from 'react';
import { useGameStore } from '../stores/gameStore';
import { 
  AnimatedCard, AnimatedButton, 
  ERankCard, DRankCard, CRankCard, BRankCard, ARankCard, MonarchCard 
} from '../components/REASComponents';
import { useHunterSound } from '../hooks/useHunterSound';
import { RANKS } from '../utils/xpEngine';

export default function AdminTerminal() {
  const { 
    totalXP, setTotalXP, addNotification, 
    shadowModeUnlocked, shadowModeActive, toggleShadowMode,
    premiumTier, setPremiumTier, 
    triggerRankUp, currentRank,
    resetDaily, resetWeeklyPlan
  } = useGameStore();
  
  const { playClick, playLevelUp, playXpGain, playShadowMode } = useHunterSound();

  const handleInjectXP = (amt) => {
    setTotalXP(totalXP + amt);
    playXpGain();
    addNotification(`[ PROTOCOL ] Injected ${amt} XP into Neural Link.`);
  };

  const testNotify = (type) => {
    addNotification(`System Test: ${type.toUpperCase()} Protocol Sequence Active.`, type);
  };

  return (
    <div style={{ padding: 24 }}>
      <h1 className="font-display" style={{ fontSize: '1.8rem', color: 'var(--neon-purple)', marginBottom: 24, textShadow: '0 0 10px var(--neon-purple)' }}>
        🛡️ SYSTEM OVERRIDE TERMINAL
      </h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
        
        {/* XP & Ranks */}
        <AnimatedCard>
          <h3 className="font-display" style={{ fontSize: '0.9rem', marginBottom: 16, color: 'var(--neon-cyan)' }}>DATA INJECTION</h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <AnimatedButton onClick={() => handleInjectXP(5000)}>+5K XP</AnimatedButton>
            <AnimatedButton onClick={() => handleInjectXP(25000)}>+25K XP</AnimatedButton>
            <AnimatedButton onClick={() => handleInjectXP(100000)}>MAX XP</AnimatedButton>
            <AnimatedButton onClick={() => {setTotalXP(0); playClick();}} className="btn-secondary" style={{ borderColor: 'var(--neon-red)', color: 'var(--neon-red)' }}>RESET XP</AnimatedButton>
          </div>
          <div style={{ marginTop: 20 }}>
             <AnimatedButton onClick={() => { triggerRankUp(currentRank, RANKS.find(r => r.minXP > totalXP) || RANKS[0]); playLevelUp(); }}>
                TRIGGER RANK UP FX
             </AnimatedButton>
          </div>
        </AnimatedCard>

        {/* System Notifications */}
        <AnimatedCard>
          <h3 className="font-display" style={{ fontSize: '0.9rem', marginBottom: 16, color: 'var(--neon-purple)' }}>NOTIFICATION PROTOCOLS</h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <AnimatedButton onClick={() => testNotify('success')}>SUCCESS</AnimatedButton>
            <AnimatedButton onClick={() => testNotify('error')}>ERROR</AnimatedButton>
            <AnimatedButton onClick={() => testNotify('info')}>SYSTEM INFO</AnimatedButton>
          </div>
        </AnimatedCard>

        {/* Permissions & States */}
        <AnimatedCard>
          <h3 className="font-display" style={{ fontSize: '0.9rem', marginBottom: 16, color: 'var(--neon-gold)' }}>STATE MANIPULATION</h3>
          <div style={{ display: 'flex', gap: 10, flexDirection: 'column' }}>
            <div style={{ display: 'flex', gap: 10 }}>
                <AnimatedButton onClick={() => { toggleShadowMode(); playShadowMode(); }}>
                   {shadowModeActive ? 'DISABLE SHADOW' : 'ENABLE SHADOW'}
                </AnimatedButton>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                <AnimatedButton onClick={() => { setPremiumTier('free') }} className="btn-secondary">SET: FREE</AnimatedButton>
                <AnimatedButton onClick={() => { setPremiumTier('premium') }} className="btn-secondary">SET: PREMIUM</AnimatedButton>
                <AnimatedButton onClick={() => { setPremiumTier('ultra') }} className="btn-secondary">SET: ULTRA</AnimatedButton>
            </div>
          </div>
        </AnimatedCard>

        {/* Audio Systems */}
        <AnimatedCard>
          <h3 className="font-display" style={{ fontSize: '0.9rem', marginBottom: 16, color: 'var(--neon-blue)' }}>AUDIO CALIBRATION</h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <AnimatedButton onClick={playClick} className="btn-secondary">PLAY CLICK</AnimatedButton>
            <AnimatedButton onClick={playLevelUp} className="btn-secondary">PLAY RANK UP</AnimatedButton>
            <AnimatedButton onClick={playXpGain} className="btn-secondary">PLAY XP</AnimatedButton>
          </div>
        </AnimatedCard>

        {/* System & Reset */}
        <AnimatedCard>
          <h3 className="font-display" style={{ fontSize: '0.9rem', marginBottom: 16, color: '#ef4444' }}>DANGER ZONE / RESETS</h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <AnimatedButton onClick={() => { resetDaily(); playClick(); }} className="btn-secondary">RESET DAILY XP</AnimatedButton>
            <AnimatedButton onClick={() => { resetWeeklyPlan(); playClick(); }} className="btn-secondary" style={{ borderColor: 'var(--neon-red)', color: 'var(--neon-red)' }}>WIPE WEEKLY PLAN</AnimatedButton>
          </div>
        </AnimatedCard>
      </div>

      {/* 🧬 Rank Component Gallery (Visual Test) */}
      <div style={{ marginTop: 40 }}>
        <h2 className="font-display" style={{ fontSize: '1.2rem', color: 'var(--neon-gold)', marginBottom: 20 }}>🧬 RANK VISUAL IDENTITY MATRIX</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 15 }}>
          <ERankCard><div style={{ padding: 10 }}>E-RANK<br/>Minimalist Card</div></ERankCard>
          <DRankCard><div style={{ padding: 10 }}>D-RANK<br/>Enhanced Card</div></DRankCard>
          <CRankCard><div style={{ padding: 10 }}>C-RANK<br/>HUD HUD Card</div></CRankCard>
          <BRankCard><div style={{ padding: 10 }}>B-RANK<br/>Glow Pulse Card</div></BRankCard>
          <ARankCard><div style={{ padding: 10 }}>A-RANK<br/>3D Parallax Card</div></ARankCard>
          <MonarchCard><div style={{ padding: 10 }}>MONARCH<br/>Cinematic Aura</div></MonarchCard>
        </div>
      </div>

      <div style={{ marginTop: 40, padding: 20, background: 'rgba(239, 68, 68, 0.1)', border: '1px dashed #ef4444', borderRadius: 8 }}>
         <p style={{ color: '#ef4444', fontSize: '0.8rem', textAlign: 'center' }}>
            ⚠ WARNING: SYSTEM OVERRIDE ACTIVE. CHANGES ARE PERSISTED IN THE NEURAL LINK (LOCAL STORAGE).
         </p>
      </div>
    </div>
  );
}
