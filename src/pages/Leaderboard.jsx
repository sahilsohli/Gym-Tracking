import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import { RANKS, formatXP } from '../utils/xpEngine';

// Generate some mock leaderboard data
const mockUsers = [
  { username: 'ShadowMonarch', totalXP: 162000, rank: RANKS[6], streak: 45, avatar: '👑' },
  { username: 'BeastSlayer', totalXP: 134500, rank: RANKS[5], streak: 30, avatar: '⚔️' },
  { username: 'IronWill99', totalXP: 98000, rank: RANKS[4], streak: 22, avatar: '🔥' },
  { username: 'GymReaper', totalXP: 72300, rank: RANKS[4], streak: 18, avatar: '💀' },
  { username: 'NeonFist', totalXP: 51000, rank: RANKS[3], streak: 14, avatar: '👊' },
  { username: 'PhoenixRise', totalXP: 38200, rank: RANKS[3], streak: 12, avatar: '🐦' },
  { username: 'TitanForge', totalXP: 22800, rank: RANKS[2], streak: 9, avatar: '🔨' },
  { username: 'StormBringer', totalXP: 15600, rank: RANKS[2], streak: 7, avatar: '⛈️' },
  { username: 'WolfPack', totalXP: 8900, rank: RANKS[1], streak: 5, avatar: '🐺' },
  { username: 'RookieOne', totalXP: 1200, rank: RANKS[0], streak: 2, avatar: '🌱' },
];

export default function Leaderboard() {
  const { user, totalXP, currentRank, currentStreak } = useGameStore();
  const [tab, setTab] = useState('global');

  const board = useMemo(() => {
    const all = [...mockUsers];
    if (user) {
      const me = { username: user.username, totalXP, rank: currentRank, streak: currentStreak, avatar: user.avatar, isMe: true };
      const exists = all.findIndex(u => u.username === user.username);
      if (exists >= 0) all[exists] = me; else all.push(me);
    }
    return all.sort((a, b) => b.totalXP - a.totalXP);
  }, [user, totalXP]);

  const myPos = board.findIndex(u => u.isMe) + 1;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 24 }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.3rem,2.5vw,1.8rem)', fontWeight: 800, background: 'linear-gradient(135deg,#f59e0b,#ef4444)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 6 }}>
        🏅 GLOBAL LEADERBOARD
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 24 }}>
        {myPos > 0 ? `Your position: #${myPos}` : 'Compete with hunters worldwide'}
      </p>

      <div className="glass-panel" style={{ overflow: 'hidden', padding: 0 }}>
        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 100px 90px 80px', gap: 8, padding: '14px 20px', background: 'rgba(168,85,247,0.08)', borderBottom: '1px solid rgba(168,85,247,0.15)', fontFamily: 'var(--font-display)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: 1.5 }}>
          <span>RANK</span><span>HUNTER</span><span>XP</span><span>LEVEL</span><span>STREAK</span>
        </div>
        {board.map((u, i) => (
          <motion.div key={u.username} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
            style={{ display: 'grid', gridTemplateColumns: '60px 1fr 100px 90px 80px', gap: 8, padding: '12px 20px', alignItems: 'center', borderBottom: '1px solid rgba(168,85,247,0.06)', background: u.isMe ? 'rgba(168,85,247,0.1)' : 'transparent', transition: 'background 0.2s' }}
            onMouseOver={e => { if (!u.isMe) e.currentTarget.style.background = 'rgba(168,85,247,0.04)'; }}
            onMouseOut={e => { if (!u.isMe) e.currentTarget.style.background = 'transparent'; }}
          >
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: i === 0 ? '#fbbf24' : i === 1 ? '#94a3b8' : i === 2 ? '#cd7f32' : 'var(--text-muted)' }}>
              {i === 0 ? '👑' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '1.2rem' }}>{u.avatar}</span>
              <span style={{ fontSize: '0.9rem', fontWeight: u.isMe ? 700 : 500, color: u.isMe ? 'var(--neon-purple)' : 'var(--text-primary)' }}>
                {u.username} {u.isMe && '(YOU)'}
              </span>
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--neon-gold)' }}>{formatXP(u.totalXP)}</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: u.rank.color, fontWeight: 600 }}>{u.rank.emoji} {u.rank.name}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>🔥 {u.streak}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
