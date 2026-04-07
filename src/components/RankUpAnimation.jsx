import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import { gsap } from 'gsap';
import { useHunterSound } from '../hooks/useHunterSound';

export default function RankUpAnimation() {
  const { showRankUpAnimation, newRank, previousRank, dismissRankUp, performanceMode } = useGameStore();
  const { playLevelUp } = useHunterSound();
  const screenRef = useRef(null);
  const flashRef = useRef(null);
  const badgeRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    if (!showRankUpAnimation || !newRank || performanceMode) return;

    playLevelUp(); // Play sound when animation starts

    const tl = gsap.timeline({
      onComplete: () => {
        // Keep it visible for interaction, or auto-dismiss
        // setTimeout(dismissRankUp, 5000);
      }
    });

    // ⚡ Phase 1: Sudden Impact & Screen Crack
    tl.to(flashRef.current, { opacity: 1, duration: 0.1 })
      .to(flashRef.current, { opacity: 0, duration: 0.5, ease: 'power4.out' })
      .fromTo(screenRef.current, { scale: 0.95 }, { scale: 1, duration: 0.8, ease: 'elastic.out(1, 0.3)' }, 0)
      .fromTo(badgeRef.current, { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, duration: 1, ease: 'back.out(1.7)' }, 0.5)
      
      // 🚀 Phase 2: Screen Shake & Text Elevation
      .to(screenRef.current, { 
        x: 'random(-10, 10)', 
        y: 'random(-10, 10)', 
        duration: 0.1, 
        repeat: 5, 
        yoyo: true, 
        ease: 'none' 
      }, 0.5)
      .fromTo(textRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 1);

    return () => tl.kill();
  }, [showRankUpAnimation, newRank, performanceMode]);

  if (!showRankUpAnimation || !newRank) return null;

  return (
    <div
      ref={screenRef}
      onClick={dismissRankUp}
      style={{
        position: 'fixed', inset: 0, zIndex: 10000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(0,0,0,0.92)', cursor: 'pointer', overflow: 'hidden',
      }}
    >
      {/* ⚡ Cinematic Flash Overlay */}
      <div ref={flashRef} style={{ position: 'absolute', inset: 0, background: 'white', opacity: 0, zIndex: 100, pointerEvents: 'none' }} />

      {/* 🌌 Background Evolution Glow */}
      <motion.div
        animate={{ opacity: [0.1, 0.4, 0.1], scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle, ${newRank.color}40 0%, transparent 70%)`, pointerEvents: 'none' }}
      />

      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10 }}>
        {/* 🛡️ Rank Badge */}
        <div 
          ref={badgeRef}
          style={{
            width: 180, height: 180, borderRadius: '50%',
            background: `radial-gradient(circle, ${newRank.color}30, transparent)`,
            border: `4px solid ${newRank.color}`,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 50px ${newRank.color}60, 0 0 100px ${newRank.color}30`,
            marginBottom: 40
          }}
        >
          {newRank.gif ? (
             <img src={newRank.gif} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
          ) : (
             <span style={{ fontSize: '4rem' }}>{newRank.emoji}</span>
          )}
          <div style={{ position: 'absolute', bottom: -15, background: 'rgba(0,0,0,0.8)', padding: '4px 15px', borderRadius: 8, border: `1px solid ${newRank.color}` }}>
             <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 900, color: newRank.color }}>{newRank.name}-RANK</span>
          </div>
        </div>

        {/* 📖 Text Block */}
        <div ref={textRef} style={{ textAlign: 'center' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 900,
            color: newRank.color, letterSpacing: 10, textTransform: 'uppercase',
            textShadow: `0 0 20px ${newRank.color}`, marginBottom: 12
          }}>
            LEVEL UP
          </h1>
          <p style={{
            fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--text-secondary)',
            letterSpacing: 4, textTransform: 'uppercase'
          }}>
            {previousRank?.name || 'TRAINEE'} → {newRank.name}-RANK ASCENSION
          </p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute', bottom: 40, fontFamily: 'var(--font-display)',
          fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: 4
        }}
      >
        CLICK TO AUTHENTICATE UPGRADE
      </motion.div>
    </div>
  );
}
