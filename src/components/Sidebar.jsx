// ═══════════════════════════════════════════════
// 🐉 Sidebar Navigation — System HUD
// ═══════════════════════════════════════════════
import { useState } from 'react';
import { useGameStore } from '../stores/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { PerformanceToggle, SoundToggle } from './REASComponents';
import { formatXP } from '../utils/xpEngine';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '⚔️', description: 'Command Center', tier: 'free' },
  { id: 'workout', label: 'Workout', icon: '🏋️', description: 'Battle Arena', tier: 'free' },
  { id: 'ranks', label: 'Ranks', icon: '🏆', description: 'Power Levels', tier: 'free' },
  { id: 'body', label: 'Body Scan', icon: '🧬', description: 'Analysis', tier: 'free' },
  { id: 'missions', label: 'Missions', icon: '📋', description: 'Weekly Quests', tier: 'free' },
  { id: 'ai-coach', label: 'AI Coach', icon: '🤖', description: 'Intelligence', tier: 'premium' },
  { id: 'progress', label: 'Progress', icon: '📸', description: 'Gallery', tier: 'free' },
  { id: 'themes', label: 'Aura Themes', icon: '🎨', description: 'Themes', tier: 'free' },
  { id: 'dungeon', label: 'Dungeon Gates', icon: '🌌', description: 'Raids', tier: 'ultra' },
  { id: 'leaderboard', label: 'Leaders', icon: '🏅', description: 'Rankings', tier: 'free' },
  { id: 'pricing', label: 'Premium', icon: '💎', description: 'Upgrade', tier: 'free' },
  { id: 'admin', label: 'System Override', icon: '🛡️', description: 'Dev Terminal', tier: 'free' },
];

export default function Sidebar({ currentPage, onNavigate }) {
  const [collapsed, setCollapsed] = useState(false);
  const { 
    user, totalXP, currentRank, currentStreak, shadowModeActive, 
    shadowModeUnlocked, toggleShadowMode, logout, premiumTier,
    performanceMode, soundEnabled, togglePerformanceMode, toggleSound
  } = useGameStore();

  const isUnlocked = (reqTier) => {
    if (reqTier === 'free') return true;
    if (reqTier === 'premium') return premiumTier === 'premium' || premiumTier === 'ultra';
    if (reqTier === 'ultra') return premiumTier === 'ultra';
    return false;
  };

  return (
    <motion.aside
      className="sidebar"
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.3 }}
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        background: 'rgba(6, 6, 15, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid rgba(168, 85, 247, 0.3)',
        boxShadow: '10px 0 30px rgba(0,0,0,0.5)',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Scanline pattern for HUD feel */}
      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(168,85,247,0.03) 1px, rgba(168,85,247,0.03) 2px)', pointerEvents: 'none' }} />

      {/* Logo */}
      <div style={{
        padding: collapsed ? '16px 12px' : '20px',
        borderBottom: '1px solid rgba(168, 85, 247, 0.15)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        cursor: 'pointer',
      }} onClick={() => setCollapsed(!collapsed)}>
        <div style={{
          width: 40, height: 40,
          background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
          borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20,
          boxShadow: '0 0 20px rgba(168, 85, 247, 0.4)',
          flexShrink: 0,
        }}>
          🐉
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}
            >
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: 2,
                color: 'var(--neon-purple)',
                textShadow: '0 0 10px rgba(168, 85, 247, 0.5)',
              }}>
                HUNTER RPG
              </div>
              <div style={{
                fontSize: '0.65rem',
                color: 'var(--text-muted)',
                letterSpacing: 1,
                fontFamily: 'var(--font-display)',
              }}>
                MONARCH EDITION
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* User Info */}
      {!collapsed && user && (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
                padding: '24px 20px',
                background: 'rgba(255,255,255,0.02)',
                borderBottom: '1px solid rgba(168, 85, 247, 0.15)',
                marginBottom: '10px',
                position: 'relative'
            }}
        >
            {/* 🌀 Dynamic Rank Aura Ring */}
            <motion.div
                animate={{ 
                    rotate: 360,
                    scale: [1, 1.05, 1],
                    opacity: [0.6, 1, 0.6]
                }}
                transition={{ 
                    rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
                    scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                    opacity: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                }}
                style={{
                    position: 'absolute', top: 22, left: 18, width: 48, height: 48,
                    borderRadius: '50%', border: `1.5px dashed var(--neon-purple)`,
                    boxShadow: '0 0 15px var(--neon-purple)40',
                    pointerEvents: 'none'
                }}
            />

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12, position: 'relative', zIndex: 1 }}>
                <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: `linear-gradient(135deg, var(--neon-purple)40, var(--neon-purple)20)`,
                    border: `2px solid var(--neon-purple)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 22,
                    boxShadow: `0 0 15px var(--neon-purple)50`,
                }}>
                    {user.avatar}
                    <div style={{ position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: '50%', background: '#22c55e', border: '2px solid #06060f', boxShadow: '0 0 10px #22c55e' }} />
                </div>
                <div style={{ overflow: 'hidden' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', fontFamily: 'var(--font-display)' }}>
                        {user.username.toUpperCase()}
                    </div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--neon-purple)', fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: 1 }}>
                        {currentRank.emoji} {currentRank.label.toUpperCase()}
                    </div>
                </div>
            </div>
            <div style={{
                fontSize: '0.7rem', color: 'var(--text-muted)',
                display: 'flex', justifyContent: 'space-between',
                fontFamily: 'var(--font-display)',
                letterSpacing: 0.5
            }}>
                <span style={{ color: 'var(--neon-purple)', fontWeight: 800 }}>⚡ {formatXP(totalXP)} XP</span>
                <span style={{ color: 'var(--neon-gold)', fontWeight: 800 }}>🔥 {currentStreak}D</span>
            </div>
        </motion.div>
      )}

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '8px', overflowY: 'auto' }}>
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          const unlocked = isUnlocked(item.tier);
          return (
            <motion.button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
              }}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
              title={!unlocked ? 'Requires Upgrade' : ''}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: collapsed ? '12px' : '10px 16px',
                marginBottom: 2,
                border: 'none',
                borderRadius: 8,
                cursor: 'pointer',
                background: isActive
                  ? 'rgba(168, 85, 247, 0.1)'
                  : 'transparent',
                color: isActive ? 'var(--neon-purple)' : !unlocked ? 'var(--text-muted)' : 'var(--text-secondary)',
                justifyContent: collapsed ? 'center' : 'flex-start',
                position: 'relative',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                fontFamily: 'var(--font-display)',
                fontSize: '0.85rem',
                letterSpacing: 0.5,
                opacity: unlocked ? 1 : 0.6,
                borderLeft: isActive ? '3px solid var(--neon-purple)' : '3px solid transparent',
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNavGlow"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, rgba(168, 85, 247, 0.15), transparent)',
                    zIndex: -1,
                  }}
                />
              )}
              <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{item.icon}</span>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ fontWeight: isActive ? 600 : 400, flex: 1, textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                  >
                    {item.label.toUpperCase()}
                    {!unlocked && (
                      <span style={{ 
                        fontSize: '0.55rem', 
                        padding: '2px 8px', 
                        background: 'linear-gradient(135deg, #ef4444, #991b1b)', 
                        color: 'white', 
                        borderRadius: 4, 
                        fontWeight: 800,
                        letterSpacing: 1, 
                        fontFamily: 'var(--font-display)',
                        boxShadow: '0 0 10px rgba(239, 68, 68, 0.3)'
                      }}>
                        PAID
                      </span>
                    )}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </nav>

      {/* Shadow Mode Toggle */}
      {!collapsed && shadowModeUnlocked && (
        <div style={{
          padding: '12px 16px',
          borderTop: '1px solid rgba(168, 85, 247, 0.1)',
        }}>
          <motion.button
            onClick={toggleShadowMode}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              width: '100%',
              padding: '10px',
              border: shadowModeActive ? '1px solid #9333ea' : '1px solid rgba(168, 85, 247, 0.2)',
              borderRadius: 8,
              background: shadowModeActive
                ? 'linear-gradient(135deg, rgba(147, 51, 234, 0.3), rgba(88, 28, 135, 0.2))'
                : 'transparent',
              color: shadowModeActive ? '#c084fc' : 'var(--text-muted)',
              cursor: 'pointer',
              fontFamily: 'var(--font-display)',
              fontSize: '0.7rem',
              letterSpacing: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              boxShadow: shadowModeActive ? '0 0 20px rgba(147, 51, 234, 0.3)' : 'none',
            }}
          >
            🌑 SHADOW MODE {shadowModeActive ? 'ON' : 'OFF'}
          </motion.button>
        </div>
      )}

      {/* System Settings (REAS) */}
      {!collapsed && (
        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(168, 85, 247, 0.1)', display: 'flex', gap: 10 }}>
          <button 
            onClick={togglePerformanceMode} 
            title={performanceMode ? "High Octane Mode" : "Battery Saver Mode"}
            style={{ 
              flex: 1, padding: 8, borderRadius: 6, border: '1px solid rgba(255,255,255,0.1)', 
              background: performanceMode ? 'rgba(239, 68, 68, 0.1)' : 'transparent',
              color: performanceMode ? '#ef4444' : 'var(--text-muted)', cursor: 'pointer',
              fontSize: '0.6rem', fontWeight: 900
            }}
          >
            {performanceMode ? '⚡ PERF ON' : '⚙️ PERF OFF'}
          </button>
          <button 
            onClick={toggleSound} 
            title={soundEnabled ? "Audio Active" : "Silent Protocol"}
            style={{ 
              flex: 1, padding: 8, borderRadius: 6, border: '1px solid rgba(255,255,255,0.1)', 
              background: soundEnabled ? 'rgba(168, 85, 247, 0.1)' : 'transparent',
              color: soundEnabled ? 'var(--neon-purple)' : 'var(--text-muted)', cursor: 'pointer',
              fontSize: '0.6rem', fontWeight: 900
            }}
          >
            {soundEnabled ? '🔊 SOUND ON' : '🔇 MUTE'}
          </button>
        </div>
      )}

      {/* Logout */}
      {!collapsed && (
        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(168, 85, 247, 0.1)' }}>
          <button
            onClick={logout}
            style={{
              width: '100%',
              padding: '8px',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              borderRadius: 8,
              background: 'transparent',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              fontSize: '0.8rem',
              transition: 'all 0.2s',
            }}
            onMouseOver={e => { e.target.style.borderColor = '#ef4444'; e.target.style.color = '#ef4444'; }}
            onMouseOut={e => { e.target.style.borderColor = 'rgba(239,68,68,0.2)'; e.target.style.color = 'var(--text-muted)'; }}
          >
            ⬅ Logout
          </button>
        </div>
      )}
    </motion.aside>
  );
}
