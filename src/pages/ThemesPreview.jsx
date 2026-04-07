import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import { RANKS } from '../utils/xpEngine';
import { ElectricBorder } from '../components/REASComponents';

const PREMIUM_THEMES = [
  { id: 'blood_monarch', name: 'Blood Monarch', color: '#ef4444', secondary: '#7f1d1d', emoji: '🩸' },
  { id: 'frost_sovereign', name: 'Frost Sovereign', color: '#06b6d4', secondary: '#155e75', emoji: '❄️' },
  { id: 'lightning_emp', name: 'Lightning Emperor', color: '#fbbf24', secondary: '#b45309', emoji: '⚡' },
  { id: 'abyssal_void', name: 'Abyssal Void', color: '#10b981', secondary: '#064e3b', emoji: '🌌' },
];

export default function ThemesPreview({ onNavigate }) {
  const { currentRank, premiumTier, activeTheme, setTheme, setPreviewTheme, previewTheme } = useGameStore();
  const isShadowMonarch = currentRank?.name === 'Shadow Monarch';
  const borderConfig = { color: '#cc5bff', speed: 1.5, chaos: 0.18, borderRadius: 18, style: { marginBottom: 20 } };
  const wrapShadow = (content) => isShadowMonarch ? <ElectricBorder {...borderConfig}>{content}</ElectricBorder> : content;
  
  const [selectedTheme, setSelectedTheme] = useState(RANKS[0]);

  const auraVariants = {
    animate: {
      boxShadow: [
        `0 0 20px ${selectedTheme.color}40`,
        `0 0 60px ${selectedTheme.color}80, 0 0 100px ${selectedTheme.color}40`,
        `0 0 20px ${selectedTheme.color}40`,
      ],
      transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
    },
  };

  const bgParticles = Array.from({ length: 40 }, (_, i) => ({
    id: i, x: (Math.random() - 0.5) * 400, y: (Math.random() - 0.5) * 400,
    size: Math.random() * 4 + 1, duration: Math.random() * 3 + 2, delay: Math.random() * 2,
  }));

  const handleEquip = () => {
    setTheme(selectedTheme);
  };

  const canEquip = () => {
    if (selectedTheme.minXP !== undefined) {
      // It's a Rank theme
      return currentRank.minXP >= selectedTheme.minXP;
    }
    // It's a premium theme, now free for everyone
    return true;
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 24, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.3rem,2.5vw,1.8rem)', fontWeight: 800, background: 'linear-gradient(135deg,#a855f7,#3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 6 }}>
        🎨 AURA THEMES
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 24 }}>Unlock and equip auras to transform your interface.</p>

      {wrapShadow(
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: 24, flex: 1 }}>
          
          {/* Sidebar */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 16, overflowY: 'auto', maxHeight: '70vh' }}>
          
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--neon-purple)', letterSpacing: 1.5, marginBottom: 8, marginTop: 8 }}>PREMIUM THEMES</div>
          {PREMIUM_THEMES.map((theme) => (
            <motion.button
              key={theme.name} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setSelectedTheme(theme)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 8, cursor: 'pointer', textAlign: 'left',
                background: selectedTheme.name === theme.name ? `${theme.color}20` : 'transparent',
                border: selectedTheme.name === theme.name ? `1px solid ${theme.color}` : '1px solid rgba(255,255,255,0.05)',
                boxShadow: selectedTheme.name === theme.name ? `0 0 15px ${theme.color}40` : 'none',
              }}
            >
              <span style={{ fontSize: '1.2rem' }}>{theme.emoji}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 600, color: selectedTheme.name === theme.name ? theme.color : 'var(--text-muted)' }}>
                {theme.name}
              </span>
            </motion.button>
          ))}

          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--neon-cyan)', letterSpacing: 1.5, marginBottom: 8, marginTop: 16 }}>FREE RANK AURAS</div>
          {RANKS.map((rank) => (
            <motion.button
              key={rank.name} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setSelectedTheme(rank)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 8, cursor: 'pointer', textAlign: 'left',
                background: selectedTheme.name === rank.name ? `${rank.color}20` : 'transparent',
                border: selectedTheme.name === rank.name ? `1px solid ${rank.color}` : '1px solid rgba(255,255,255,0.05)',
                boxShadow: selectedTheme.name === rank.name ? `0 0 15px ${rank.color}40` : 'none',
              }}
            >
              <span style={{ fontSize: '1.2rem' }}>{rank.emoji}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 600, color: selectedTheme.name === rank.name ? rank.color : 'var(--text-muted)' }}>
                {rank.name}-Rank
              </span>
              {currentRank.minXP < rank.minXP && <span style={{ marginLeft: 'auto', fontSize: '0.7rem' }}>🔒</span>}
            </motion.button>
          ))}
        </div>

        {/* Live Preview Area */}
        <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', border: `1px solid ${selectedTheme.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 400 }}>
          <motion.div
            animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute', inset: 0,
              background: `radial-gradient(circle at center, ${selectedTheme.color}15 0%, transparent 60%), repeating-linear-gradient(45deg, ${selectedTheme.color}05 0px, ${selectedTheme.color}05 2px, transparent 2px, transparent 10px)`,
              backgroundSize: '200% 200%', zIndex: 0,
            }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTheme.name}
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <motion.div
                variants={auraVariants} animate="animate"
                style={{
                  width: 150, height: 150, borderRadius: '50%', position: 'relative',
                  background: `linear-gradient(135deg, ${selectedTheme.color}, #000)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem',
                  border: `2px solid ${selectedTheme.color}`,
                }}
              >
                {selectedTheme.emoji}
                {bgParticles.map(p => (
                  <motion.div
                    key={p.id}
                    animate={{ x: [0, p.x], y: [0, p.y], opacity: [0, 1, 0], scale: [0, 1, 0] }}
                    transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeOut' }}
                    style={{ position: 'absolute', width: p.size, height: p.size, borderRadius: '50%', background: selectedTheme.color, boxShadow: `0 0 10px ${selectedTheme.color}` }}
                  />
                ))}
              </motion.div>

              <div style={{ marginTop: 32, textAlign: 'center' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900, color: selectedTheme.color, textShadow: `0 0 20px ${selectedTheme.color}`, letterSpacing: 4 }}>
                  {selectedTheme.name.toUpperCase()}
                </h2>
                <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>
                  {selectedTheme.minXP !== undefined ? `Requirement: ${selectedTheme.minXP} XP` : 'Exclusive Hunter Edition Persona'}
                </p>

                {selectedTheme.ability && (
                  <div style={{ marginTop: 12, padding: '6px 16px', borderRadius: 20, background: `${selectedTheme.color}20`, border: `1px solid ${selectedTheme.color}40`, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: '0.7rem', color: selectedTheme.color, fontFamily: 'var(--font-display)', fontWeight: 800 }}>ABILITY: {selectedTheme.ability.toUpperCase()}</span>
                  </div>
                )}
                
                {canEquip() ? (
                  <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                    <motion.button 
                      whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                      onClick={() => setPreviewTheme(selectedTheme)}
                      style={{ padding: '12px 24px', borderRadius: 8, background: 'transparent', color: selectedTheme.color, border: `2px solid ${selectedTheme.color}`, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer' }}
                    >
                      PREVIEW SYSTEM
                    </motion.button>
                    <motion.button 
                      whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleEquip}
                      style={{ padding: '12px 32px', borderRadius: 8, background: activeTheme?.name === selectedTheme.name ? 'transparent' : selectedTheme.color, color: activeTheme?.name === selectedTheme.name ? selectedTheme.color : '#000', border: `2px solid ${selectedTheme.color}`, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer', boxShadow: activeTheme?.name === selectedTheme.name ? 'none' : `0 0 20px ${selectedTheme.color}` }}
                    >
                      {activeTheme?.name === selectedTheme.name ? 'EQUIPPED' : 'EQUIP THEME'}
                    </motion.button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24, justifyContent: 'center' }}>
                    <motion.button 
                      whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                      onClick={() => setPreviewTheme(selectedTheme)}
                      style={{ padding: '12px 24px', borderRadius: 8, background: 'transparent', color: selectedTheme.color, border: `2px solid ${selectedTheme.color}`, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer' }}
                    >
                      PREVIEW SYSTEM
                    </motion.button>
                    <div style={{ padding: '12px 32px', borderRadius: 8, background: 'rgba(0,0,0,0.5)', color: 'var(--text-muted)', border: `1px solid ${selectedTheme.color}40`, fontFamily: 'var(--font-display)', fontSize: '0.9rem' }}>
                      🔒 {selectedTheme.minXP !== undefined ? 'INSUFFICIENT XP' : 'LOCKED'}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      )}
    </motion.div>
  );
}
