import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import Button from '@mui/material/Button';
import Tilt from 'react-parallax-tilt';
import Lottie from 'lottie-react';

// Optional ReactBits integration for ranks
function useReactBits() {
  const [reactBits, setReactBits] = useState(null);
  useEffect(() => {
    let active = true;
    const packageName = 'reactbits';
    import(packageName)
      .then(module => {
        if (active) setReactBits(module);
      })
      .catch(() => {
        if (active) setReactBits(null);
      });
    return () => { active = false; };
  }, []);
  return reactBits;
}

import ElectricBorder from './ElectricBorder';
import { loadSlim } from "@tsparticles/slim";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { gsap } from 'gsap';

// ---------------------------------------------------------
// 🟫 E Rank — Minimal Mode
// ---------------------------------------------------------
export function BasicCard({ children, className = '', style = {} }) {
  const reactBits = useReactBits();
  if (reactBits && reactBits.Card) {
    return (
      <reactBits.Card className={className} style={{ ...style, minHeight: 20 }}>
        {children}
      </reactBits.Card>
    );
  }

  return (
    <div className={`glass-panel ${className}`} style={{ 
      ...style, 
      border: '1px solid rgba(255,255,255,0.05)',
      background: 'rgba(255,255,255,0.01)',
      transition: 'none'
    }}>
      {children}
    </div>
  );
}

export function BasicButton({ children, onClick, style = {} }) {
  const reactBits = useReactBits();
  if (reactBits && reactBits.Button) {
    return (
      <reactBits.Button onClick={onClick} style={{ ...style, minWidth: 100 }}>
        {children}
      </reactBits.Button>
    );
  }

  return (
    <button onClick={onClick} className="btn-primary" style={{ ...style, transition: 'none', transform: 'none', background: '#222' }}>
      {children}
    </button>
  );
}

export function FadeWrapper({ children, in: inProp }) {
  return (
    <CSSTransition in={inProp} timeout={300} classNames="fade" unmountOnExit>
      <div>{children}</div>
    </CSSTransition>
  );
}

// ---------------------------------------------------------
// 🟩 D Rank — Enhanced UI
// ---------------------------------------------------------
export function HoverCard({ children, className = '', style = {} }) {
  const reactBits = useReactBits();
  if (reactBits && reactBits.Card) {
    return (
      <reactBits.Card
        whileHover={{ scale: 1.02 }}
        className={`glass-panel ${className}`}
        style={{ ...style, border: '1px solid rgba(255,255,255,0.1)' }}
      >
        {children}
      </reactBits.Card>
    );
  }

  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={`glass-panel ${className}`}
      style={{ ...style, border: '1px solid rgba(255,255,255,0.1)' }}
    >
      {children}
    </motion.div>
  );
}

export function RippleButton({ children, onClick, style = {} }) {
  const reactBits = useReactBits();

  if (reactBits && reactBits.Button) {
    return (
      <reactBits.Button onClick={onClick} style={{ ...style, textTransform: 'none' }}>
        {children}
      </reactBits.Button>
    );
  }

  return (
    <Button 
      variant="contained" 
      onClick={onClick} 
      style={{ ...style, textTransform: 'none', background: 'var(--neon-purple)' }}
    >
      {children}
    </Button>
  );
}

export function ShadowContainer({ children, style = {} }) {
  return (
    <div style={{ ...style, boxShadow: '0 0 20px rgba(0,0,0,0.5)', borderRadius: 12 }}>
      {children}
    </div>
  );
}

// ---------------------------------------------------------
// 🟦 C Rank — Interactive UI
// ---------------------------------------------------------
// Internal logic exported as CAnimatedCard for matrix consistency
function AnimatedCardInternal({ children, className = '', style = {}, ...props }) {
  return (
    <motion.div 
      layout
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`glass-panel ${className}`}
      style={{ ...style }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function ProgressBarXP({ progress, rankColor = 'var(--neon-purple)' }) {
  return (
    <div style={{ height: 10, width: '100%', background: 'rgba(0,0,0,0.3)', borderRadius: 5, overflow: 'hidden' }}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(progress, 100)}%` }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        style={{ height: '100%', background: rankColor }}
      />
    </div>
  );
}

// ---------------------------------------------------------
// 🟪 B Rank — Advanced Effects
// ---------------------------------------------------------
export function GlowCard({ children, className = '', style = {} }) {
  const { currentRank } = useGameStore();
  return (
    <motion.div 
      whileHover={{ scale: 1.02, boxShadow: `0 0 20px ${currentRank.color}40` }}
      className={`glass-panel ${className}`}
      style={{ ...style, borderColor: `${currentRank.color}40` }}
    >
      {children}
    </motion.div>
  );
}

export function ParticleBackground() {
  const { currentRank, performanceMode } = useGameStore();
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const show = ['B', 'A', 'S', 'Shadow Monarch'].includes(currentRank.name) && !performanceMode;
  if (!init || !show) return null;

  return (
    <Particles
      id="tsparticles"
      options={{
        background: { opacity: 0 },
        particles: {
          color: { value: currentRank.color },
          move: { enable: true, speed: 1 },
          number: { value: 20 },
          opacity: { value: 0.2 },
          size: { value: 1.5 },
        },
      }}
    />
  );
}

// ---------------------------------------------------------
// 🟥 A Rank — Elite UI
// ---------------------------------------------------------
export function FloatingCard({ children, className = '', style = {} }) {
  return (
    <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.03} transitionSpeed={2000}>
      <div className={`glass-panel ${className}`} style={{ ...style }}>
        {children}
      </div>
    </Tilt>
  );
}

export function MouseGlowEffect() {
  const { currentRank, performanceMode } = useGameStore();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  const show = ['A', 'S', 'Shadow Monarch'].includes(currentRank.name) && !performanceMode;
  if (!show) return null;

  return (
    <motion.div 
      style={{ 
        position: 'fixed', left: 0, top: 0, width: 600, height: 600, 
        background: `radial-gradient(circle, ${currentRank.color}15, transparent 70%)`,
        x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%',
        pointerEvents: 'none', zIndex: -5
      }}
    />
  );
}

// ---------------------------------------------------------
// 🟨 S Rank — Legendary Mode
// ---------------------------------------------------------
export function AuraWrapper({ children }) {
  const { currentRank, performanceMode } = useGameStore();
  const isS = ['S', 'Shadow Monarch'].includes(currentRank.name) && !performanceMode;
  
  return (
    <div style={{ position: 'relative' }}>
      {isS && (
        <motion.div
          animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ 
            position: 'absolute', inset: -10, borderRadius: 'inherit',
            background: `radial-gradient(circle, ${currentRank.color}30, transparent 70%)`,
            filter: 'blur(15px)', zIndex: 0
          }}
        />
      )}
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </div>
  );
}

// ---------------------------------------------------------
// ⚡ FACTORY & CORE DISPATCHER
// ---------------------------------------------------------
export const RankContext = React.createContext(null);
export function RankProvider({ children }) {
  const store = useGameStore();
  return <RankContext.Provider value={store}>{children}</RankContext.Provider>;
}

export function RankWrapper({ children }) {
  const { currentRank } = useGameStore();
  const rank = currentRank.name.toLowerCase().replace(' ', '-');
  return <div className={`rank-scope rank-${rank}`}>{children}</div>;
}

export function PageTransitionWrapper({ children, pageKey = 'default' }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pageKey}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.28, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function AnimatedRankBadge({ size = 80, label }) {
  const { currentRank } = useGameStore();
  const rankLabel = label || currentRank.name;
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.45, type: 'spring', stiffness: 180 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: size,
        height: size,
        borderRadius: '50%',
        background: `${currentRank.color}25`,
        border: `2px solid ${currentRank.color}`,
        color: currentRank.color,
        fontWeight: 800,
        fontFamily: 'var(--font-display)',
        textTransform: 'uppercase',
        boxShadow: `0 0 22px ${currentRank.color}50`,
      }}
    >
      <span style={{ fontSize: size * 0.3 }}>{currentRank.emoji}</span>
      <span style={{ marginLeft: 8, fontSize: size * 0.14 }}>{rankLabel}</span>
    </motion.div>
  );
}

export function PulseEffect({ color = 'var(--neon-purple)', ...props }) {
  return (
    <motion.div
      animate={{ boxShadow: [`0 0 0 0 rgba(255,255,255,0)`, `0 0 20px ${color}45`, `0 0 0 0 rgba(255,255,255,0)`] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ borderRadius: 999, position: 'relative', ...props.style }}
      {...props}
    />
  );
}

export function EnergyWaveBackground() {
  const { currentRank, performanceMode } = useGameStore();
  const isActive = ['A', 'S', 'Shadow Monarch'].includes(currentRank.name) && !performanceMode;
  if (!isActive) return null;

  return (
    <motion.div
      animate={{ backgroundPosition: ['0% 30%', '100% 70%'] }}
      transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -3,
        pointerEvents: 'none',
        background: `linear-gradient(135deg, ${currentRank.color}10, transparent 45%, ${currentRank.secondary}10)`,
        opacity: 0.25,
        backdropFilter: 'blur(1px)',
      }}
    />
  );
}

export function CinematicOverlay() {
  const { currentRank, performanceMode } = useGameStore();
  const isActive = ['S', 'Shadow Monarch'].includes(currentRank.name) && !performanceMode;
  if (!isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.15, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9998,
        pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(255,255,255,0.06), transparent 45%)',
      }}
    />
  );
}

export function ScreenShake({ children, shake }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!shake || !ref.current) return;
    const tl = gsap.timeline();
    tl.to(ref.current, { x: 10, duration: 0.04, repeat: 4, yoyo: true })
      .to(ref.current, { x: -10, duration: 0.04, repeat: 4, yoyo: true })
      .to(ref.current, { x: 0, y: 0, duration: 0.04 });
  }, [shake]);

  return <div ref={ref}>{children}</div>;
}

export function PerformanceToggle() {
  const { performanceMode, togglePerformanceMode } = useGameStore();
  return (
    <button className="btn-tertiary" onClick={togglePerformanceMode} style={{ marginRight: 8 }}>
      {performanceMode ? '🔋 Perf: Low' : '⚡ Perf: High'}
    </button>
  );
}

export function SoundToggle() {
  const { soundEnabled, toggleSound } = useGameStore();
  return (
    <button className="btn-tertiary" onClick={toggleSound}>
      {soundEnabled ? '🔊 Sound On' : '🔇 Sound Off'}
    </button>
  );
}

/**
 * 🐉 AnimatedCard: Main Application Node
 * Evolves: BasicCard (E) -> HoverCard (D) -> AnimatedCard (C) -> GlowCard (B) -> FloatingCard (A+)
 */
export function AnimatedCard({ children, ...props }) {
  const { currentRank } = useGameStore();
  const r = currentRank.name;
  
  if (r === 'E') return <BasicCard {...props}>{children}</BasicCard>;
  if (r === 'D') return <HoverCard {...props}>{children}</HoverCard>;
  if (r === 'C') return <AnimatedCardInternal {...props}>{children}</AnimatedCardInternal>;
  if (r === 'B') return <GlowCard {...props}>{children}</GlowCard>;
  return <FloatingCard {...props}>{children}</FloatingCard>;
}

// Rank-specific aliases for testing gallery (AdminTerminal)
export { BasicCard as ERankCard, HoverCard as DRankCard, AnimatedCardInternal as CRankCard, GlowCard as BRankCard, FloatingCard as ARankCard, FloatingCard as MonarchCard };

// Matrix consistency export
export { AnimatedCardInternal as CAnimatedCard };

/**
 * 🐉 AnimatedButton: Tactical Feedback Hub
 * Evolves: BasicButton (E) -> RippleButton (D) -> AnimatedButton (C+)
 */
export function AnimatedButton({ children, onClick, ...props }) {
  const { currentRank } = useGameStore();
  const r = currentRank.name;

  if (r === 'E') return <BasicButton onClick={onClick} {...props}>{children}</BasicButton>;
  if (r === 'D') return <RippleButton onClick={onClick} {...props}>{children}</RippleButton>;
  
  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`btn-primary ${props.className || ''}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export { ElectricBorder };
