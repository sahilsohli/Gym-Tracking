import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';

export default function PremiumOverlay({ featureId, onUpgrade }) {
  const { trials, startTrial } = useGameStore();
  
  const startTime = trials[featureId];
  const TRIAL_DURATION = 14 * 86400000; // 14 days in ms
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    // Only update 'now' occasionally if trial is active, or we can just rely on mount
    const timer = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  const isTrialActive = startTime && (now - startTime < TRIAL_DURATION);
  const isTrialExpired = startTime && (now - startTime >= TRIAL_DURATION);
  const daysLeft = startTime ? Math.ceil((TRIAL_DURATION - (now - startTime)) / 86400000) : 14;

  if (isTrialActive) {
    return (
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{
          position: 'fixed', top: 20, left: '50%', transform: 'translateX(-50%)', zIndex: 9999,
          background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.5)',
          padding: '8px 20px', borderRadius: 20, backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', gap: 10,
          boxShadow: '0 0 15px rgba(239, 68, 68, 0.2)',
          pointerEvents: 'auto',
        }}
      >
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444', animation: 'pulse 2s infinite' }} />
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: 1, fontSize: '0.8rem' }}>
          TRIAL ACTIVE: <strong style={{ color: '#ef4444' }}>{daysLeft} DAYS LEFT</strong>
        </span>
      </motion.div>
    );
  }

  if (isTrialExpired) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          position: 'absolute', inset: 0, zIndex: 1000,
          background: 'rgba(6, 6, 15, 0.6)', backdropFilter: 'blur(8px)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          borderRadius: 16, border: '1px solid rgba(168, 85, 247, 0.2)',
        }}
      >
        <div style={{ textAlign: 'center', padding: 40, background: 'rgba(10, 10, 30, 0.95)', borderRadius: 20, boxShadow: '0 0 50px rgba(168, 85, 247, 0.3)', border: '1px solid var(--neon-purple)', maxWidth: 450 }}>
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>⏳</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: '#ef4444', marginBottom: 8 }}>
            TRIAL EXPIRED
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 24, lineHeight: 1.5 }}>
            Your 14-day trial has concluded. Upgrade to Elite Hunter or Shadow Monarch to permanently unlock this power.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(168, 85, 247, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
            onClick={onUpgrade}
            style={{ width: '100%', fontSize: '0.9rem', padding: 14 }}
          >
            ⚡ ASCEND NOW
          </motion.button>
        </div>
      </motion.div>
    );
  }

  // Preview Mode — Pre-trial
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 1000,
        background: 'rgba(10, 10, 30, 0.9)', backdropFilter: 'blur(15px)',
        display: 'flex', alignItems: 'center', gap: 20, padding: '16px 24px', borderRadius: 16,
        border: '1px solid var(--neon-purple)', boxShadow: '0 0 40px rgba(168, 85, 247, 0.3)',
        width: 'auto', maxWidth: 'calc(100% - 48px)',
      }}
    >
      <div style={{ fontSize: '2rem' }}>💎</div>
      <div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--text-primary)', textShadow: '0 0 10px var(--neon-purple)', gap: 8, display: 'flex', alignItems: 'center', marginBottom: 4 }}>
          PREVIEW MODE <span style={{ fontSize: '0.6rem', padding: '2px 6px', background: 'rgba(239,68,68,0.2)', color: '#ef4444', borderRadius: 4, letterSpacing: 1 }}>PAID</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', lineHeight: 1.3, maxWidth: 350 }}>
          You're viewing a premium feature. Test it out fully for 14 days.
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => startTrial(featureId)}
          style={{ padding: '8px 24px', fontSize: '0.75rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', borderRadius: 8, fontFamily: 'var(--font-display)', cursor: 'pointer', whiteSpace: 'nowrap' }}
        >
          ⏱️ START 14-DAY TRIAL
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(168, 85, 247, 0.4)' }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary"
          onClick={onUpgrade}
          style={{ padding: '8px 24px', fontSize: '0.75rem', whiteSpace: 'nowrap' }}
        >
          ⚡ ASCEND NOW
        </motion.button>
      </div>
    </motion.div>
  );
}
