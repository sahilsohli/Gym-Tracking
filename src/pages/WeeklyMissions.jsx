import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import PremiumOverlay from '../components/PremiumOverlay';
import { ElectricBorder } from '../components/REASComponents';

export default function WeeklyMissions({ onNavigate }) {
  const { weeklyMission, setWeeklyMission, totalXP, workouts, currentRank, premiumTier, trials } = useGameStore();
  const isShadowMonarch = currentRank?.name === 'Shadow Monarch';
  const borderConfig = { color: '#cc5bff', speed: 1.5, chaos: 0.18, borderRadius: 18, style: { marginBottom: 20 } };
  const wrapShadow = (content) => isShadowMonarch ? <ElectricBorder {...borderConfig}>{content}</ElectricBorder> : content;

  const [days, setDays] = useState(5);
  const [xpGoal, setXpGoal] = useState(1500);
  const hasMission = weeklyMission && !weeklyMission.completed;

  // Calculate mission progress
  const missionProgress = (() => {
    if (!weeklyMission) return { days: 0, xp: 0 };
    const start = new Date(weeklyMission.startDate);
    const workoutDays = new Set(
      workouts.filter(w => new Date(w.timestamp) >= start).map(w => new Date(w.timestamp).toDateString())
    );
    const xpEarned = workouts.filter(w => new Date(w.timestamp) >= start).reduce((s, w) => s + (w.xpGained || 0), 0);
    return { days: workoutDays.size, xp: xpEarned };
  })();

  const rewards = [
    { threshold: 0.5, label: '🥉 Bronze Badge', xpBonus: 200 },
    { threshold: 0.75, label: '🥈 Silver Badge', xpBonus: 350 },
    { threshold: 1.0, label: '🥇 Gold Badge', xpBonus: 500 },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 24 }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.3rem,2.5vw,1.8rem)', fontWeight: 800, background: 'linear-gradient(135deg,#22d3ee,#10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 6 }}>
        📋 WEEKLY MISSIONS
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 24 }}>Set your goals. Earn bonus rewards.</p>

      <div style={{ pointerEvents: 'auto' }}>
        {!hasMission ? (
          wrapShadow(
            <div className="glass-panel" style={{ maxWidth: 500 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--neon-cyan)', letterSpacing: 1.5, marginBottom: 16 }}>🎯 SET NEW MISSION</div>
              <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-display)', letterSpacing: 1, display: 'block', marginBottom: 4 }}>WORKOUT DAYS TARGET</label>
              <input className="input-field" type="number" min={1} max={7} value={days} onChange={e => setDays(Number(e.target.value))} style={{ marginBottom: 14 }} />
              <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-display)', letterSpacing: 1, display: 'block', marginBottom: 4 }}>XP GOAL</label>
              <input className="input-field" type="number" min={100} step={100} value={xpGoal} onChange={e => setXpGoal(Number(e.target.value))} style={{ marginBottom: 16 }} />
              <motion.button className="btn-primary" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} style={{ width: '100%' }} onClick={() => setWeeklyMission(days, xpGoal)}>
                ⚔️ ACCEPT MISSION
              </motion.button>
            </div>
          )
        ) : (
          wrapShadow(
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 800 }}>
              <div className="glass-panel">
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--neon-purple)', letterSpacing: 1.5, marginBottom: 16 }}>📊 MISSION PROGRESS</div>
                {/* Days */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <span>📅 Training Days</span>
                    <span style={{ color: 'var(--neon-cyan)', fontWeight: 600 }}>{missionProgress.days} / {weeklyMission.targetDays}</span>
                  </div>
                  <div style={{ height: 6, background: 'rgba(34,211,238,0.1)', borderRadius: 3, overflow: 'hidden' }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min((missionProgress.days / weeklyMission.targetDays) * 100, 100)}%` }} transition={{ duration: 1 }} style={{ height: '100%', background: 'linear-gradient(90deg,var(--neon-cyan),var(--neon-blue))', borderRadius: 3 }} />
                  </div>
                </div>
                {/* XP */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <span>⚡ XP Earned</span>
                    <span style={{ color: 'var(--neon-gold)', fontWeight: 600 }}>{missionProgress.xp} / {weeklyMission.targetXP}</span>
                  </div>
                  <div style={{ height: 6, background: 'rgba(245,158,11,0.1)', borderRadius: 3, overflow: 'hidden' }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min((missionProgress.xp / weeklyMission.targetXP) * 100, 100)}%` }} transition={{ duration: 1 }} style={{ height: '100%', background: 'linear-gradient(90deg,var(--neon-gold),#ef4444)', borderRadius: 3 }} />
                  </div>
                </div>
              </div>
              <div className="glass-panel">
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--neon-gold)', letterSpacing: 1.5, marginBottom: 16 }}>🎁 REWARDS</div>
                {rewards.map((r, i) => {
                  const earned = (missionProgress.xp / weeklyMission.targetXP) >= r.threshold;
                  return (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', marginBottom: 8, borderRadius: 8, background: earned ? 'rgba(245,158,11,0.1)' : 'rgba(255,255,255,0.02)', border: `1px solid ${earned ? 'var(--neon-gold)' : 'rgba(255,255,255,0.05)'}`, opacity: earned ? 1 : 0.5 }}>
                      <span style={{ fontSize: '0.85rem', color: earned ? 'var(--text-primary)' : 'var(--text-muted)' }}>{r.label}</span>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: 'var(--neon-gold)' }}>+{r.xpBonus} XP</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )
        )}
      </div>
    </motion.div>
  );
}
