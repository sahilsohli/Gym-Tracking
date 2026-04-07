import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import PremiumOverlay from '../components/PremiumOverlay';

const DUNGEON_GATES = [
  { id: 'e_rank', rank: 'E', name: 'Goblin Hideout', color: '#94a3b8', difficulty: 'Low', monsters: 'Goblins, Direwolves', reward: '500 XP' },
  { id: 'c_rank', rank: 'C', name: 'Vampire Castle', color: '#3b82f6', difficulty: 'Medium', monsters: 'Vampires, Blood Golems', reward: '1,500 XP' },
  { id: 'a_rank', rank: 'A', name: 'High-Orc Settlement', color: '#ef4444', difficulty: 'High', monsters: 'High Orcs, Shaman', reward: '5,000 XP' },
  { id: 's_rank', rank: 'S', name: 'Demon King Castle', color: '#eab308', difficulty: 'Extreme', monsters: 'Demon Nobles, Dragon', reward: '20,000 XP' },
];

export default function DungeonGates({ onNavigate }) {
  const { currentRank, premiumTier, trials } = useGameStore();
  const startTime = trials['dungeon'];
  const isTrialActive = startTime && (Date.now() - startTime < 14 * 86400000);
  const isLocked = premiumTier !== 'ultra' && !isTrialActive;

  const [selectedGate, setSelectedGate] = useState(null);
  const [generatorPhase, setGeneratorPhase] = useState(0);

  const handleEnterGate = (gate) => {
    setSelectedGate(gate);
    setGeneratorPhase(1);
    setTimeout(() => setGeneratorPhase(2), 1500);
    setTimeout(() => setGeneratorPhase(3), 3500);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 24, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.3rem,2.5vw,1.8rem)', fontWeight: 800, background: 'linear-gradient(135deg,#ef4444,#f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 6 }}>
        🌌 DUNGEON GATES
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 24 }}>Ultra Premium: Enter a Dungeon Gate and let the AI generate a survival workout protocol.</p>

      {premiumTier !== 'ultra' && <PremiumOverlay featureId="dungeon" onUpgrade={() => onNavigate('pricing')} />}

      <div style={{ flex: 1, position: 'relative', pointerEvents: isLocked ? 'none' : 'auto' }}>
        <AnimatePresence mode="wait">
          {!selectedGate ? (
            <motion.div key="gates" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 20 }}>
              {DUNGEON_GATES.map((gate) => (
                <motion.div
                  key={gate.id}
                  whileHover={{ y: -8, scale: 1.02, boxShadow: `0 0 30px ${gate.color}40` }}
                  className="glass-panel"
                  style={{ position: 'relative', overflow: 'hidden', borderCenter: `1px solid ${gate.color}60`, cursor: 'pointer' }}
                  onClick={() => handleEnterGate(gate)}
                >
                  <div style={{ position: 'absolute', top: -50, right: -50, width: 100, height: 100, background: gate.color, filter: 'blur(50px)', opacity: 0.3 }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: gate.color }}>{gate.rank}-RANK GATE</span>
                    <span style={{ fontSize: '0.7rem', padding: '4px 8px', background: 'rgba(255,255,255,0.1)', borderRadius: 12 }}>{gate.difficulty}</span>
                  </div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 8 }}>{gate.name}</h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>👾 {gate.monsters}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--neon-gold)' }}>💎 {gate.reward}</div>
                  <div style={{ marginTop: 16, padding: '10px', textAlign: 'center', background: 'rgba(0,0,0,0.5)', borderRadius: 8, fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'white', border: `1px solid ${gate.color}40` }}>
                    ENTER DUNGEON
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div key="generator" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel" style={{ minHeight: 400, border: `2px solid ${selectedGate.color}`, boxShadow: `0 0 40px ${selectedGate.color}20` }}>
              <button 
                onClick={() => setSelectedGate(null)} 
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: 20, fontFamily: 'var(--font-display)', fontSize: '0.8rem' }}
              >
                ⬅ ABANDON GATES
              </button>

              <div style={{ textAlign: 'center', marginTop: 20 }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: selectedGate.color, marginBottom: 8 }}>
                  {selectedGate.name} ({selectedGate.rank}-Rank)
                </h2>
                
                {generatorPhase === 1 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div style={{ width: 40, height: 40, border: `3px solid ${selectedGate.color}`, borderTopColor: 'transparent', borderRadius: '50%', margin: '40px auto', animation: 'spin 1s linear infinite' }} />
                    <p style={{ color: 'var(--neon-cyan)', fontFamily: 'var(--font-display)', letterSpacing: 2 }}>SCANNING MAGIC BEASTS...</p>
                  </motion.div>
                )}

                {generatorPhase === 2 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div style={{ width: 40, height: 40, border: `3px solid ${selectedGate.color}`, borderTopColor: 'transparent', borderRadius: '50%', margin: '40px auto', animation: 'spin 1s linear infinite' }} />
                    <p style={{ color: 'var(--neon-green)', fontFamily: 'var(--font-display)', letterSpacing: 2 }}>GENERATING SURVIVAL WORKOUT...</p>
                  </motion.div>
                )}

                {generatorPhase === 3 && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: 40 }}>
                    <p style={{ color: 'white', fontSize: '1.1rem', marginBottom: 24 }}>The System has assigned your combat protocol.</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, textAlign: 'left' }}>
                      {['1. 100 Pushups (Boss Mitigation)', '2. 100 Situps (Core Resilience)', '3. 100 Squats (Evasion Training)', '4. 10km Run (Stamina Check)'].map((ex, i) => (
                        <div key={i} style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, borderLeft: `4px solid ${selectedGate.color}` }}>
                          {ex}
                        </div>
                      ))}
                    </div>
                    <button className="btn-primary" style={{ marginTop: 32, padding: '16px 32px', background: selectedGate.color, color: 'black', fontWeight: 800, fontSize: '1.1rem', boxShadow: `0 0 20px ${selectedGate.color}60` }}>
                      COMMENCE RAID
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `@keyframes spin { to { transform: rotate(360deg); } }` }} />
    </motion.div>
  );
}
