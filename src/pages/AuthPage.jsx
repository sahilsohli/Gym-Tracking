import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';

export default function AuthPage() {
  const { register, addNotification } = useGameStore();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ username: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username || !form.password) { 
        addNotification('System requires all credentials. Fill all fields.', 'error'); 
        return; 
    }
    if (mode === 'register' && !form.email) { 
        addNotification('Communication ID required. Email is missing.', 'error'); 
        return; 
    }
    register({ username: form.username, email: form.email || `${form.username}@hunter.rpg` });
    addNotification(`Authorization Successful. Welcome, Hunter ${form.username}.`);
  };

  // Floating particles for background
  const bgParticles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: `url('/Shadow Monarch.gif') center/cover no-repeat`,
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Dark Overlay over GIF */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(6, 6, 15, 0.85)', zIndex: 0 }} />

      {/* Background particles */}
      {bgParticles.map(p => (
        <motion.div key={p.id}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
          style={{ position: 'absolute', left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size, borderRadius: '50%', background: 'var(--neon-purple)', boxShadow: '0 0 6px var(--neon-purple)', pointerEvents: 'none' }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-panel"
        style={{ width: '100%', maxWidth: 420, padding: 32, position: 'relative', zIndex: 1 }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              width: 70, height: 70, borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(168,85,247,0.3), rgba(59,130,246,0.2))',
              border: '2px solid var(--neon-purple)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px', fontSize: '2rem',
              boxShadow: '0 0 30px rgba(168,85,247,0.4)',
            }}
          >🐉</motion.div>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 800,
            background: 'linear-gradient(135deg,#a855f7,#60a5fa)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 4,
          }}>HUNTER FITNESS RPG</h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-display)', letterSpacing: 2 }}>
            MONARCH EDITION
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: 4 }}>
          {['login', 'register'].map(m => (
            <button key={m} onClick={() => { setMode(m); }}
              style={{
                flex: 1, padding: '8px', borderRadius: 6, border: 'none', cursor: 'pointer',
                background: mode === m ? 'rgba(168,85,247,0.2)' : 'transparent',
                color: mode === m ? 'var(--neon-purple)' : 'var(--text-muted)',
                fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: 1.5, fontWeight: 600,
                textTransform: 'uppercase', transition: 'all 0.2s',
              }}
            >{m === 'login' ? '⚔️ LOGIN' : '🛡️ REGISTER'}</button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-display)', letterSpacing: 1, display: 'block', marginBottom: 4 }}>HUNTER NAME</label>
          <input className="input-field" placeholder="Enter your hunter name" value={form.username}
            onChange={e => setForm({ ...form, username: e.target.value })} style={{ marginBottom: 14 }} />

          {mode === 'register' && (
            <>
              <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-display)', letterSpacing: 1, display: 'block', marginBottom: 4 }}>EMAIL</label>
              <input className="input-field" type="email" placeholder="hunter@email.com" value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })} style={{ marginBottom: 14 }} />
            </>
          )}

          <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-display)', letterSpacing: 1, display: 'block', marginBottom: 4 }}>PASSWORD</label>
          <input className="input-field" type="password" placeholder="••••••••" value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })} style={{ marginBottom: 20 }} />


          <motion.button type="submit" className="btn-primary" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            style={{ width: '100%', padding: 14, fontSize: '0.9rem' }}>
            {mode === 'login' ? '⚡ ENTER THE SYSTEM' : '🐉 BECOME A HUNTER'}
          </motion.button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 16, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          {mode === 'login' ? "Don't have an account?" : 'Already a hunter?'}{' '}
          <span onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            style={{ color: 'var(--neon-purple)', cursor: 'pointer', fontWeight: 600 }}>
            {mode === 'login' ? 'Register' : 'Login'}
          </span>
        </p>
      </motion.div>
    </div>
  );
}
