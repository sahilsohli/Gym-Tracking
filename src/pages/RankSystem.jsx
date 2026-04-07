import { motion } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import { RANKS, formatXP } from '../utils/xpEngine';
import { ElectricBorder } from '../components/REASComponents';

export default function RankSystem() {
  const { totalXP, currentRank } = useGameStore();
  const isShadowMonarch = currentRank?.name === 'Shadow Monarch';
  const borderConfig = { color: '#cc5bff', speed: 1.5, chaos: 0.18, borderRadius: 20, style: { marginBottom: 14 } };

  const wrapBorder = (content) => isShadowMonarch ? <ElectricBorder {...borderConfig}>{content}</ElectricBorder> : content;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 24 }}>
      <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.3rem,2.5vw,1.8rem)', fontWeight:800, background:'linear-gradient(135deg,#f59e0b,#ef4444)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', marginBottom:24 }}>
        🏆 HUNTER RANK SYSTEM
      </h1>
      <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
        {RANKS.map((rank, i) => {
          const isMe = rank.name === currentRank.name;
          const done = totalXP >= rank.minXP;
          let pct = 0;
          if (isMe && RANKS[i+1]) pct = ((totalXP - rank.minXP) / (RANKS[i+1].minXP - rank.minXP)) * 100;
          else if (isMe) pct = 100;

          const row = (
            <motion.div key={rank.name} whileHover={done?{scale:1.01,x:4}:{}} className="glass-panel" style={{ display:'flex', alignItems:'center', gap:18, opacity:done?1:0.4, border:isMe?`2px solid ${rank.color}`:'1px solid rgba(168,85,247,0.1)', boxShadow:isMe?`0 0 30px ${rank.color}30`:'none', position: 'relative', overflow: 'hidden' }}>
              {/* Background Rank Glow/Preview */}
              {isMe && rank.gif && <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '150px', background: `linear-gradient(90deg, transparent, ${rank.color}20), url('${rank.gif}') center/cover no-repeat`, opacity: 0.3, zIndex: 0 }} />}
              
              <div style={{ width:75, height:75, borderRadius:12, background:rank.gif ? `url('${rank.gif}') center/cover no-repeat` : `radial-gradient(circle,${rank.color}30,transparent)`, border:`2px solid ${done?rank.color:rank.color+'40'}`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', flexShrink:0, boxShadow:isMe?`0 0 25px ${rank.color}40`:'none', position: 'relative', zIndex: 1 }}>
                {!rank.gif && <span style={{ fontSize:'1.4rem' }}>{rank.emoji}</span>}
                <div style={{ position:'absolute', bottom: 4, left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.6)', padding: '2px 8px', borderRadius: 4, backdropFilter: 'blur(4px)', border: `1px solid ${rank.color}40` }}>
                   <span style={{ fontFamily:'var(--font-display)', fontSize:'0.7rem', fontWeight:900, color:rank.color }}>{rank.name}</span>
                </div>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                  <span style={{ fontFamily:'var(--font-display)', fontSize:'0.95rem', fontWeight:700, color:done?rank.color:'var(--text-muted)' }}>{rank.label}</span>
                  <span style={{ fontFamily:'var(--font-display)', fontSize:'0.65rem', padding:'3px 8px', borderRadius:4, background:isMe?`${rank.color}20`:'transparent', color:isMe?rank.color:'var(--text-muted)', border:`1px solid ${isMe?rank.color+'40':'transparent'}` }}>
                    {isMe?'◆ CURRENT':done?'✓ ACHIEVED':'🔒 LOCKED'}
                  </span>
                </div>
                <div style={{ fontSize:'0.78rem', color:'var(--text-secondary)', marginBottom:6 }}>
                  {formatXP(rank.minXP)} — {rank.maxXP===Infinity?'∞':formatXP(rank.maxXP)} XP · {rank.difficulty}
                </div>
                {isMe && <div style={{ height:5, background:`${rank.color}15`, borderRadius:3, overflow:'hidden' }}>
                  <motion.div initial={{width:0}} animate={{width:`${pct}%`}} transition={{duration:1.5}} style={{ height:'100%', background:`linear-gradient(90deg,${rank.color},${rank.color}cc)`, borderRadius:3, boxShadow:`0 0 8px ${rank.color}60` }} />
                </div>}
              </div>
            </motion.div>
          );
          return wrapBorder(row);
        })}
      </div>
    </motion.div>
  );
}
