import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import { analyzeWorkoutPatterns, generateMotivation, getWorkoutSplit } from '../utils/aiCoach';
import PremiumOverlay from '../components/PremiumOverlay';
import { ElectricBorder } from '../components/REASComponents';

export default function AICoach({ onNavigate }) {
  const { workouts, currentRank, currentStreak, totalXP, premiumTier, trials } = useGameStore();
  const isShadowMonarch = currentRank?.name === 'Shadow Monarch';

  const borderConfig = {
    color: '#cc5bff',
    speed: 1.5,
    chaos: 0.18,
    borderRadius: 18,
    style: { marginBottom: 16 }
  };

  const wrapShadow = (content) =>
    isShadowMonarch ? <ElectricBorder {...borderConfig}>{content}</ElectricBorder> : content;

  const startTime = trials['ai-coach'];
  const isTrialActive = startTime && (Date.now() - startTime < 14 * 86400000);
  const isLocked = premiumTier === 'free' && !isTrialActive;

  const [analysis, setAnalysis] = useState(null);
  const [motivation, setMotivation] = useState('');
  const [split, setSplit] = useState([]);
  const [daysPerWeek, setDaysPerWeek] = useState(4);
  const [isComputing, setIsComputing] = useState(true);

  useEffect(() => {
    setIsComputing(true);
    const computeTimer = setTimeout(() => setIsComputing(false), 2500);

    setAnalysis(analyzeWorkoutPatterns(workouts));
    setMotivation(generateMotivation(currentRank.name, currentStreak, totalXP));
    setSplit(getWorkoutSplit(workouts, { daysPerWeek }));

    return () => clearTimeout(computeTimer);
  }, [workouts.length, daysPerWeek, currentRank.name, currentStreak, totalXP]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 24 }}>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.3rem,2.5vw,1.8rem)',
          fontWeight: 800,
          background: 'linear-gradient(135deg,#a855f7,#ec4899)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: 6
        }}
      >
        🤖 AI FITNESS COACH
      </h1>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 24 }}>
        Intelligent analysis & recommendations
      </p>

      {premiumTier === 'free' && (
        <PremiumOverlay featureId="ai-coach" onUpgrade={() => onNavigate('pricing')} />
      )}

      {isComputing ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            padding: 40,
            textAlign: 'center',
            filter: premiumTier === 'free' ? 'blur(4px)' : 'none'
          }}
        >
          <div
            style={{
              width: 50,
              height: 50,
              border: '4px solid var(--neon-purple)',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              margin: '0 auto 20px',
              animation: 'spin 1s linear infinite'
            }}
          />

          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--neon-purple)',
              letterSpacing: 3
            }}
          >
            ANALYZING HUNTER METRICS...
          </motion.div>
        </motion.div>
      ) : (
        <div style={{ pointerEvents: isLocked ? 'none' : 'auto' }}>
          {/* Motivation */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              padding: '16px 20px',
              background:
                'linear-gradient(135deg,rgba(168,85,247,0.08),rgba(236,72,153,0.05))',
              borderRadius: 10,
              borderLeft: '3px solid var(--neon-purple)',
              marginBottom: 24,
              fontSize: '0.95rem',
              color: 'var(--text-secondary)',
              fontStyle: 'italic',
              lineHeight: 1.6,
              whiteSpace: 'pre-line'
            }}
          >
            {motivation}
          </motion.div>

          {/* 🔥 FIX IS HERE (extra closing parenthesis added) */}
          {wrapShadow(
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))',
                gap: 20
              }}
            >
              <div className="glass-panel">
                <div style={{ marginBottom: 14 }}>🧠 INSIGHTS</div>
                {analysis?.insights?.length ? (
                  analysis.insights.map((ins, i) => <div key={i}>{ins}</div>)
                ) : (
                  <p>Log more workouts.</p>
                )}
              </div>

              <div className="glass-panel">
                <div style={{ marginBottom: 14 }}>💡 SUGGESTIONS</div>
                {analysis?.suggestions?.length ? (
                  analysis.suggestions.map((s, i) => <div key={i}>{s.message}</div>)
                ) : (
                  <p>No suggestions yet.</p>
                )}
              </div>

              <div className="glass-panel">
                <div style={{ marginBottom: 14 }}>📅 SPLIT</div>
                {split.map((day, i) => (
                  <div key={i}>
                    Day {i + 1}: {day}
                  </div>
                ))}
              </div>
            </div>
          )} {/* ✅ FIXED: properly closed wrapShadow */}
        </div>
      )}

      {/* style tag is now safe */}
      <style
        dangerouslySetInnerHTML={{
          __html: `@keyframes spin { to { transform: rotate(360deg); } }`
        }}
      />
    </motion.div>
  );
}