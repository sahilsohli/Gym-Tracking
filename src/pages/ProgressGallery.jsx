import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import PremiumOverlay from '../components/PremiumOverlay';

export default function ProgressGallery({ onNavigate }) {
  const { progressPhotos, addProgressPhoto, premiumTier, trials } = useGameStore();
  const [comparing, setComparing] = useState(false);
  const [sliderPos, setSliderPos] = useState(50);
  const fileRef = useRef();

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => addProgressPhoto(ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 24 }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.3rem,2.5vw,1.8rem)', fontWeight: 800, background: 'linear-gradient(135deg,#ec4899,#f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 6 }}>
        📸 PROGRESS GALLERY
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 24 }}>Track your transformation journey</p>

      <div style={{ pointerEvents: 'auto' }}>
        <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <motion.button className="btn-primary" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => fileRef.current?.click()}>
          📷 UPLOAD PHOTO
        </motion.button>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} style={{ display: 'none' }} />
        {progressPhotos.length >= 2 && (
          <motion.button className="btn-secondary" whileHover={{ scale: 1.02 }} onClick={() => setComparing(!comparing)}>
            {comparing ? '🔙 GALLERY' : '🔄 COMPARE'}
          </motion.button>
        )}
      </div>

      {comparing && progressPhotos.length >= 2 ? (
        <div className="glass-panel" style={{ maxWidth: 600 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--neon-purple)', letterSpacing: 1.5, marginBottom: 14 }}>🔄 BEFORE / AFTER</div>
          <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 8, height: 400 }}>
            <img src={progressPhotos[progressPhotos.length - 1].url} alt="After" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', top: 0, left: 0, width: `${sliderPos}%`, height: '100%', overflow: 'hidden' }}>
              <img src={progressPhotos[0].url} alt="Before" style={{ width: `${100 / (sliderPos / 100)}%`, height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'absolute', top: 0, left: `${sliderPos}%`, transform: 'translateX(-50%)', width: 3, height: '100%', background: 'var(--neon-purple)', boxShadow: '0 0 10px var(--neon-purple)' }} />
            <input type="range" min={0} max={100} value={sliderPos} onChange={e => setSliderPos(Number(e.target.value))} style={{ position: 'absolute', bottom: 10, left: '10%', width: '80%', opacity: 0.8 }} />
            <div style={{ position: 'absolute', top: 10, left: 10, padding: '4px 10px', borderRadius: 4, background: 'rgba(0,0,0,0.7)', fontSize: '0.7rem', color: 'var(--neon-cyan)', fontFamily: 'var(--font-display)' }}>DAY {progressPhotos[0].day}</div>
            <div style={{ position: 'absolute', top: 10, right: 10, padding: '4px 10px', borderRadius: 4, background: 'rgba(0,0,0,0.7)', fontSize: '0.7rem', color: 'var(--neon-gold)', fontFamily: 'var(--font-display)' }}>DAY {progressPhotos[progressPhotos.length - 1].day}</div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: 14 }}>
          {progressPhotos.length === 0 ? (
            <div className="glass-panel" style={{ gridColumn: '1/-1', textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: '3rem', marginBottom: 12, opacity: 0.5 }}>📸</div>
              <p style={{ color: 'var(--text-muted)' }}>No progress photos yet. Start documenting your journey!</p>
            </div>
          ) : (
            progressPhotos.map((photo, i) => (
              <motion.div key={photo.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
                <img src={photo.url} alt={`Day ${photo.day}`} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                <div style={{ padding: '10px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: 'var(--neon-cyan)', fontWeight: 600 }}>DAY {photo.day}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{new Date(photo.date).toLocaleDateString()}</span>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}
      </div>
    </motion.div>
  );
}
