// ═══════════════════════════════════════════════
// ⚔️ Dashboard — Hunter Command Center
// ═══════════════════════════════════════════════
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import { formatXP, RANKS } from '../utils/xpEngine';
import { generateMotivation } from '../utils/aiCoach';
import { AnimatedCard, AnimatedButton, ProgressBarXP, ElectricBorder } from '../components/REASComponents';
import { useHunterSound } from '../hooks/useHunterSound';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Dashboard({ onNavigate }) {
  const {
    user, totalXP, currentRank, currentStreak, longestStreak,
    workouts, todayWorkouts, dailyXP, shadowModeActive, shadowModeUnlocked,
    bodyStats, weeklyMission, getXPProgress,
  } = useGameStore();
  const { playClick } = useHunterSound();

  const [motivation, setMotivation] = useState('');
  const { xpInRank, xpNeeded, progress } = getXPProgress();

  useEffect(() => {
    setMotivation(generateMotivation(currentRank.name, currentStreak, totalXP));
  }, [currentRank.name, currentStreak, totalXP]);

  const isShadowMonarch = currentRank.name === 'Shadow Monarch';
  const nextRank = RANKS.find(r => r.minXP > currentRank.minXP);
  const todayXP = dailyXP || 0;

  const borderPrefabs = {
    color: '#cc5bff',
    speed: 1.5,
    chaos: 0.16,
    borderRadius: 20,
    style: { marginBottom: 24 },
  };

  const withElectricBorder = (content) => {
    return isShadowMonarch ? (
      <ElectricBorder {...borderPrefabs}>
        {content}
      </ElectricBorder>
    ) : (
      content
    );
  };

  const stats = [
    { label: 'Total XP', value: formatXP(totalXP), icon: '⚡', color: 'var(--neon-purple)' },
    { label: 'Today\'s XP', value: `${todayXP}/700`, icon: '🔥', color: 'var(--neon-gold)' },
    { label: 'Current Streak', value: `${currentStreak} days`, icon: '📅', color: 'var(--neon-cyan)' },
    { label: 'Total Workouts', value: workouts.length, icon: '🏋️', color: 'var(--neon-green)' },
    { label: 'Longest Streak', value: `${longestStreak} days`, icon: '🏆', color: 'var(--neon-gold)' },
    { label: 'BMI', value: bodyStats.bmi || '—', icon: '🧬', color: 'var(--neon-blue-bright)' },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      style={{ padding: '24px' }}
    >
      {/* Header */}
      <motion.div variants={item} style={{ marginBottom: 28, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.4rem, 3vw, 2rem)',
            fontWeight: 800,
            background: 'linear-gradient(135deg, #a855f7, #60a5fa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: 4,
          }}>
            HUNTER COMMAND CENTER
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Welcome back, <span style={{ color: 'var(--neon-purple)', fontWeight: 600 }}>{user?.username || 'Hunter'}</span>
          </p>
        </div>
        
        {/* Solo Leveling System GIF */}
        <motion.img 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.8, scale: 1 }}
          transition={{ duration: 1 }}
          src={currentRank.gif || "https://media.tenor.com/E8H3rF0h6E8AAAAd/solo-leveling-system.gif"} 
          style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, boxShadow: `0 0 15px ${currentRank.color}40` }} 
        />
      </motion.div>

      {/* Rank & XP Bar */}
      {currentRank.name === 'Shadow Monarch' ? (
        <ElectricBorder
          color="#cc5bff"
          speed={1.6}
          chaos={0.2}
          borderRadius={20}
          style={{ marginBottom: 24 }}
        >
          <div style={{ padding: 12, borderRadius: 20 }}>
            <AnimatedCard variants={item} style={{
              marginBottom: 24,
              display: 'flex',
              gap: 24,
              alignItems: 'center',
              flexWrap: 'wrap',
              background: 'rgba(10,11,20,0.72)',
              border: '1px solid rgba(255,255,255,0.08)'
            }}>
              {/* 🐉 Enhanced Rank Badge */}
              <div style={{ position: 'relative' }}>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute', inset: -10, borderRadius: '50%',
                    border: `2px dashed var(--neon-purple)`, opacity: 0.3
                  }}
                />
                <div style={{
                  width: 100, height: 100,
                  borderRadius: '50%',
                  background: `radial-gradient(circle, var(--neon-purple)30, var(--bg-primary))`,
                  border: `3px solid var(--neon-purple)`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 30px var(--neon-purple)40, inset 0 0 20px var(--neon-purple)20`,
                  flexShrink: 0,
                  animation: 'energyPulse 3s ease-in-out infinite',
                  zIndex: 1
                }}>
                  <span style={{ fontSize: '1.8rem' }}>{currentRank.emoji}</span>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.65rem',
                    fontWeight: 900,
                    color: 'var(--neon-purple)',
                    marginTop: 2,
                    letterSpacing: 1
                  }}>
                    {currentRank.name}-RANK
                  </span>
                </div>
              </div>

              {/* XP Progress */}
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  marginBottom: 8,
                }}>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.8rem',
                    color: 'var(--neon-purple)',
                    fontWeight: 600,
                  }}>
                    {currentRank.label}
                  </span>
                  {nextRank && (
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.7rem',
                      color: 'var(--text-muted)',
                    }}>
                      → {nextRank.label}
                    </span>
                  )}
                </div>

                {/* ⚡ Cinematic XP Bar */}
                <ProgressBarXP progress={progress} rankColor="var(--neon-purple)" />

                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  fontSize: '0.75rem', color: 'var(--text-secondary)',
                  marginTop: 6, fontFamily: 'var(--font-display)', fontWeight: 800
                }}>
                  <span style={{ color: 'var(--neon-purple)' }}>{formatXP(xpInRank)} / {formatXP(xpNeeded)} XP</span>
                  <span style={{ color: 'var(--neon-cyan)', letterSpacing: 1 }}>{Math.round(progress)}% ASCENSION</span>
                </div>
              </div>

              {/* Shadow Badge if active */}
              {shadowModeActive && (
                <motion.div
                  animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 8,
                    background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.3), rgba(88, 28, 135, 0.2))',
                    border: '1px solid #9333ea',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.7rem',
                    color: '#c084fc',
                    letterSpacing: 1.5,
                    boxShadow: '0 0 20px rgba(147, 51, 234, 0.4)',
                  }}
                >
                  🌑 SHADOW MODE · 1.15x XP
                </motion.div>
              )}
            </AnimatedCard>
          </div>
        </ElectricBorder>
      ) : (
        <AnimatedCard variants={item} style={{
          marginBottom: 24,
          display: 'flex',
          gap: 24,
          alignItems: 'center',
          flexWrap: 'wrap',
        }}>
          {/* 🐉 Enhanced Rank Badge */}
          <div style={{ position: 'relative' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute', inset: -10, borderRadius: '50%',
                border: `2px dashed var(--neon-purple)`, opacity: 0.3
              }}
            />
            <div style={{
              width: 100, height: 100,
              borderRadius: '50%',
              background: `radial-gradient(circle, var(--neon-purple)30, var(--bg-primary))`,
              border: `3px solid var(--neon-purple)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 30px var(--neon-purple)40, inset 0 0 20px var(--neon-purple)20`,
              flexShrink: 0,
              animation: 'energyPulse 3s ease-in-out infinite',
              zIndex: 1
            }}>
              <span style={{ fontSize: '1.8rem' }}>{currentRank.emoji}</span>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.65rem',
                fontWeight: 900,
                color: 'var(--neon-purple)',
                marginTop: 2,
                letterSpacing: 1
              }}>
                {currentRank.name}-RANK
              </span>
            </div>
          </div>

          {/* XP Progress */}
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: 8,
            }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.8rem',
                color: 'var(--neon-purple)',
                fontWeight: 600,
              }}>
                {currentRank.label}
              </span>
              {nextRank && (
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                }}>
                  → {nextRank.label}
                </span>
              )}
            </div>

            {/* ⚡ Cinematic XP Bar */}
            <ProgressBarXP progress={progress} rankColor="var(--neon-purple)" />

            <div style={{
              display: 'flex', justifyContent: 'space-between',
              fontSize: '0.75rem', color: 'var(--text-secondary)',
              marginTop: 6, fontFamily: 'var(--font-display)', fontWeight: 800
            }}>
              <span style={{ color: 'var(--neon-purple)' }}>{formatXP(xpInRank)} / {formatXP(xpNeeded)} XP</span>
              <span style={{ color: 'var(--neon-cyan)', letterSpacing: 1 }}>{Math.round(progress)}% ASCENSION</span>
            </div>
          </div>

          {/* Shadow Badge if active */}
          {shadowModeActive && (
            <motion.div
              animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                padding: '8px 16px',
                borderRadius: 8,
                background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.3), rgba(88, 28, 135, 0.2))',
                border: '1px solid #9333ea',
                fontFamily: 'var(--font-display)',
                fontSize: '0.7rem',
                color: '#c084fc',
                letterSpacing: 1.5,
                boxShadow: '0 0 20px rgba(147, 51, 234, 0.4)',
              }}
            >
              🌑 SHADOW MODE · 1.15x XP
            </motion.div>
          )}
        </AnimatedCard>
      )}

      {/* Motivation */}
      <motion.div variants={item} style={{
        marginBottom: 24,
        padding: '16px 20px',
        background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.08), rgba(59, 130, 246, 0.05))',
        borderRadius: 10,
        borderLeft: '3px solid var(--neon-purple)',
        fontSize: '0.9rem',
        color: 'var(--text-secondary)',
        fontStyle: 'italic',
        lineHeight: 1.6,
        whiteSpace: 'pre-line',
      }}>
        {motivation}
      </motion.div>

      {currentRank.name === 'Shadow Monarch' ? (
        <ElectricBorder
          color="#cc5bff"
          speed={1.5}
          chaos={0.16}
          borderRadius={20}
          style={{ marginBottom: 24 }}
        >
          <div style={{ padding: 12, borderRadius: 20 }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: 16,
              marginBottom: 24,
            }}>
              {stats.map((stat, i) => (
                <AnimatedCard
                  key={stat.label}
                  variants={item}
                  style={{
                    padding: '16px',
                    textAlign: 'center',
                    cursor: 'default',
                  }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: 6 }}>{stat.icon}</div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    color: stat.color,
                    textShadow: `0 0 10px ${stat.color}40`,
                    marginBottom: 4,
                  }}>
                    {stat.value}
                  </div>
                  <div style={{
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-display)',
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                  }}>
                    {stat.label}
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </ElectricBorder>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 16,
          marginBottom: 24,
        }}>
          {stats.map((stat, i) => (
            <AnimatedCard
              key={stat.label}
              variants={item}
              style={{
                padding: '16px',
                textAlign: 'center',
                cursor: 'default',
              }}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: 6 }}>{stat.icon}</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: stat.color,
                textShadow: `0 0 10px ${stat.color}40`,
                marginBottom: 4,
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-display)',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}>
                {stat.label}
              </div>
            </AnimatedCard>
          ))}
        </div>
      )}

      {/* Daily XP Capacity */}
      {withElectricBorder(
        <motion.div variants={item} className="glass-panel" style={{ marginBottom: 24 }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginBottom: 12,
          }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.8rem',
            color: 'var(--text-primary)',
            letterSpacing: 1,
          }}>
            ⚡ DAILY XP CAPACITY
          </span>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.75rem',
            color: todayXP >= 700 ? 'var(--neon-red)' : 'var(--neon-green)',
          }}>
            {todayXP} / 700
          </span>
        </div>
        <div style={{
          height: 8,
          background: 'rgba(168, 85, 247, 0.1)',
          borderRadius: 4,
          overflow: 'hidden',
        }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((todayXP / 700) * 100, 100)}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{
              height: '100%',
              background: todayXP >= 700
                ? 'linear-gradient(90deg, #ef4444, #dc2626)'
                : 'linear-gradient(90deg, #10b981, #22d3ee)',
              borderRadius: 4,
            }}
          />
        </div>
        {todayXP >= 700 && (
          <div style={{ fontSize: '0.75rem', color: 'var(--neon-red)', marginTop: 8, textAlign: 'center' }}>
            🛡️ Daily cap reached. Rest and recover, Hunter!
          </div>
        )}
      </motion.div>
      )}

      {/* Quick Actions */}
      {withElectricBorder(
        <motion.div variants={item} style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 12,
        }}>
          <AnimatedButton
            onClick={() => { playClick(); onNavigate('workout'); }}
            style={{ padding: '16px', fontSize: '0.85rem' }}
          >
            🏋️ LOG WORKOUT
          </AnimatedButton>
          <AnimatedButton
            onClick={() => { playClick(); onNavigate('ai-coach'); }}
            className="btn-secondary"
            style={{ padding: '16px', fontSize: '0.85rem' }}
          >
            🤖 AI COACH
          </AnimatedButton>
          <AnimatedButton
            onClick={() => { playClick(); onNavigate('missions'); }}
            className="btn-secondary"
            style={{ padding: '16px', fontSize: '0.85rem' }}
          >
            📋 MISSIONS
          </AnimatedButton>
        </motion.div>
      )}

      {/* Weekly Mission Progress - if active */}
      {weeklyMission && !weeklyMission.completed && (
        <motion.div variants={item} className="glass-panel" style={{ marginTop: 24 }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.8rem',
            color: 'var(--neon-cyan)',
            letterSpacing: 1,
            marginBottom: 12,
          }}>
            📋 ACTIVE MISSION
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            fontSize: '0.85rem', color: 'var(--text-secondary)',
            marginBottom: 8,
          }}>
            <span>Target: {weeklyMission.targetDays} days · {weeklyMission.targetXP} XP</span>
          </div>
          <div style={{
            height: 6,
            background: 'rgba(34, 211, 238, 0.1)',
            borderRadius: 3,
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${Math.min((weeklyMission.earnedXP / weeklyMission.targetXP) * 100, 100)}%`,
              height: '100%',
              background: 'linear-gradient(90deg, var(--neon-cyan), var(--neon-blue))',
              borderRadius: 3,
              transition: 'width 0.5s ease',
            }} />
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
