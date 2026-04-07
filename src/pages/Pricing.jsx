import { motion } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';

const plans = [
  { id: 'free', name: 'Hunter', price: 'Free', period: '', color: 'var(--text-secondary)', features: ['Workout tracking', 'Basic XP system', 'Rank progression', 'E-Rank UI theme'], popular: false },
  { id: 'premium', name: 'Elite Hunter', price: '₹100', period: '/ 6 months', color: 'var(--neon-purple)', features: ['All Free features', '🤖 AI Coach', '📊 Advanced analytics', '📋 Smart missions', '📸 Progress comparison', '🐉 Shadow Mode effects', '🎨 Premium UI themes'], popular: true },
  { id: 'ultra', name: 'Shadow Monarch', price: '₹499', period: '/ lifetime', color: 'var(--neon-gold)', features: ['All Elite features', '🧬 AI workout generator', '🍎 Nutrition AI', '🎙️ Voice coach', '🧍 3D avatar simulation', '⏰ Smart reminders', '👑 Shadow Monarch themes', '⚔️ PvP challenges'], popular: false },
];

export default function Pricing() {
  const { premiumTier, setPremium } = useGameStore();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 24 }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 800, background: 'linear-gradient(135deg,#a855f7,#f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 8 }}>
          💎 ASCEND TO POWER
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: 500, margin: '0 auto' }}>
          Unlock your full potential. Choose your path to becoming the Shadow Monarch.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20, maxWidth: 1000, margin: '0 auto' }}>
        {plans.map((plan) => {
          const isCurrent = premiumTier === plan.id;
          return (
            <motion.div key={plan.id} whileHover={{ y: -8, scale: 1.02 }} className="glass-panel" style={{
              position: 'relative', textAlign: 'center',
              border: plan.popular ? `2px solid ${plan.color}` : '1px solid rgba(168,85,247,0.15)',
              boxShadow: plan.popular ? `0 0 40px ${plan.color}20` : 'none',
              overflow: 'visible',
            }}>
              {plan.popular && (
                <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', padding: '4px 16px', borderRadius: 20, background: 'linear-gradient(135deg,var(--neon-purple),var(--neon-blue))', fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: 1.5, color: 'white', boxShadow: '0 0 15px rgba(168,85,247,0.4)' }}>
                  MOST POPULAR
                </div>
              )}

              <div style={{ fontSize: '2rem', marginBottom: 8, marginTop: plan.popular ? 8 : 0 }}>
                {plan.id === 'free' ? '⚔️' : plan.id === 'premium' ? '💎' : '👑'}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: plan.color, marginBottom: 4 }}>{plan.name}</div>
              <div style={{ marginBottom: 20 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>{plan.price}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{plan.period}</span>
              </div>

              <div style={{ textAlign: 'left', marginBottom: 20 }}>
                {plan.features.map((f, i) => (
                  <div key={i} style={{ padding: '6px 0', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ color: plan.color, fontSize: '0.7rem' }}>✦</span> {f}
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                onClick={() => setPremium(plan.id)}
                style={{
                  width: '100%', padding: '12px', borderRadius: 8, border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-display)', fontSize: '0.8rem', letterSpacing: 1.5, fontWeight: 600,
                  background: isCurrent ? 'rgba(16,185,129,0.2)' : plan.popular ? 'linear-gradient(135deg,var(--neon-purple-dim),var(--neon-blue))' : 'rgba(168,85,247,0.1)',
                  color: isCurrent ? 'var(--neon-green)' : 'white',
                  boxShadow: plan.popular && !isCurrent ? 'var(--shadow-neon)' : 'none',
                }}>
                {isCurrent ? '✓ CURRENT PLAN' : plan.id === 'free' ? 'FREE FOREVER' : 'UPGRADE NOW'}
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
