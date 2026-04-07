import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import { ElectricBorder } from '../components/REASComponents';

export default function BodyAnalysis() {
  const { bodyStats, currentRank, updateBodyStats } = useGameStore();
  const isShadowMonarch = currentRank?.name === 'Shadow Monarch';
  const borderConfig = { color: '#cc5bff', speed: 1.5, chaos: 0.18, borderRadius: 18, style: { marginBottom: 20 } };
  const wrapShadow = (content) => isShadowMonarch ? <ElectricBorder {...borderConfig}>{content}</ElectricBorder> : content;

  const [h, setH] = useState(bodyStats.height || '');
  const [w, setW] = useState(bodyStats.weight || '');
  const analyze = (e) => { e.preventDefault(); if(h&&w) updateBodyStats(Number(h),Number(w)); };
  const catColor = { Underweight:'var(--neon-blue)', Normal:'var(--neon-green)', Overweight:'var(--neon-gold)', Obese:'var(--neon-red)' };

  const gridContent = (
    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, maxWidth:800 }}>
      <form onSubmit={analyze} className="glass-panel">
        <div style={{ fontFamily:'var(--font-display)', fontSize:'0.8rem', color:'var(--neon-cyan)', letterSpacing:1.5, marginBottom:16 }}>📊 INPUT BIOMETRICS</div>
        <label style={{ fontSize:'0.7rem', color:'var(--text-muted)', fontFamily:'var(--font-display)', letterSpacing:1, display:'block', marginBottom:4 }}>HEIGHT (CM)</label>
        <input className="input-field" type="number" value={h} onChange={e=>setH(e.target.value)} placeholder="175" style={{ marginBottom:14 }} />
        <label style={{ fontSize:'0.7rem', color:'var(--text-muted)', fontFamily:'var(--font-display)', letterSpacing:1, display:'block', marginBottom:4 }}>WEIGHT (KG)</label>
        <input className="input-field" type="number" value={w} onChange={e=>setW(e.target.value)} placeholder="70" style={{ marginBottom:16 }} />
        <motion.button type="submit" className="btn-primary" whileHover={{scale:1.02}} whileTap={{scale:0.97}} style={{ width:'100%' }}>🔍 ANALYZE</motion.button>
      </form>
      {bodyStats.bmi > 0 && (
        <motion.div initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} className="glass-panel">
          <div style={{ fontFamily:'var(--font-display)', fontSize:'0.8rem', color:'var(--neon-purple)', letterSpacing:1.5, marginBottom:16 }}>📈 SCAN RESULTS</div>
          <div style={{ textAlign:'center', marginBottom:20 }}>
            <div style={{ width:100, height:100, borderRadius:'50%', background:`radial-gradient(circle,${catColor[bodyStats.category]||'var(--neon-blue)'}25,transparent)`, border:`3px solid ${catColor[bodyStats.category]||'var(--neon-blue)'}`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', margin:'0 auto', boxShadow:`0 0 30px ${catColor[bodyStats.category]||'var(--neon-blue)'}30` }}>
              <span style={{ fontFamily:'var(--font-display)', fontSize:'1.6rem', fontWeight:800, color:catColor[bodyStats.category] }}>{bodyStats.bmi}</span>
              <span style={{ fontSize:'0.6rem', color:'var(--text-muted)' }}>BMI</span>
            </div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            <div style={{ display:'flex', justifyContent:'space-between', padding:'8px 12px', background:'rgba(168,85,247,0.05)', borderRadius:6 }}>
              <span style={{ fontSize:'0.8rem', color:'var(--text-secondary)' }}>Category</span>
              <span style={{ fontSize:'0.85rem', fontWeight:600, color:catColor[bodyStats.category] }}>{bodyStats.category}</span>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', padding:'8px 12px', background:'rgba(168,85,247,0.05)', borderRadius:6 }}>
              <span style={{ fontSize:'0.8rem', color:'var(--text-secondary)' }}>Ideal Range</span>
              <span style={{ fontSize:'0.85rem', fontWeight:600, color:'var(--neon-green)' }}>{bodyStats.idealRange.min} – {bodyStats.idealRange.max} kg</span>
            </div>
            {bodyStats.kgToChange !== 0 && (
              <div style={{ display:'flex', justifyContent:'space-between', padding:'8px 12px', background:'rgba(168,85,247,0.05)', borderRadius:6 }}>
                <span style={{ fontSize:'0.8rem', color:'var(--text-secondary)' }}>
                  {bodyStats.category==='Underweight'?'Need to Gain':'Need to Lose'}
                </span>
                <span style={{ fontSize:'0.85rem', fontWeight:600, color:bodyStats.category==='Underweight'?'var(--neon-cyan)':'var(--neon-red)' }}>
                  {Math.abs(bodyStats.kgToChange)} kg
                </span>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} style={{padding:24}}>
      <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.3rem,2.5vw,1.8rem)', fontWeight:800, background:'linear-gradient(135deg,#22d3ee,#3b82f6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', marginBottom:6 }}>🧬 BODY ANALYSIS SYSTEM</h1>
      <p style={{ color:'var(--text-secondary)', fontSize:'0.9rem', marginBottom:24 }}>Advanced biometric scanning</p>
      {wrapShadow(gridContent)}
    </motion.div>
  );
}
