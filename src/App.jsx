import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from './stores/gameStore';
import Sidebar from './components/Sidebar';
import RankUpAnimation from './components/RankUpAnimation';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import WorkoutTracker from './pages/WorkoutTracker';
import RankSystem from './pages/RankSystem';
import BodyAnalysis from './pages/BodyAnalysis';
import WeeklyMissions from './pages/WeeklyMissions';
import AICoach from './pages/AICoach';
import ProgressGallery from './pages/ProgressGallery';
import Leaderboard from './pages/Leaderboard';
import Pricing from './pages/Pricing';
import DungeonGates from './pages/DungeonGates';
import ThemesPreview from './pages/ThemesPreview';
import SystemNotification from './components/SystemNotification';
import { RankProvider, RankWrapper, ParticleBackground, MouseGlowEffect, EnergyWaveBackground, CinematicOverlay, ScreenShake, PageTransitionWrapper, ElectricBorder } from './components/REASComponents';
import NationalRankEffect from './components/NationalRankEffect';
import MagicRings from './components/MagicRings';
import AdminTerminal from './pages/AdminTerminal';
import { getThemeForRank } from './utils/themeSystem';
import './App.css';

const pages = {
  dashboard: Dashboard,
  workout: WorkoutTracker,
  ranks: RankSystem,
  body: BodyAnalysis,
  missions: WeeklyMissions,
  'ai-coach': AICoach,
  progress: ProgressGallery,
  leaderboard: Leaderboard,
  pricing: Pricing,
  themes: ThemesPreview,
  dungeon: DungeonGates,
  admin: AdminTerminal,
};

// 🌀 Global Interaction Effects
function GlobalClickEffect({ themePrimary }) {
  const { currentRank } = useGameStore();
  const [clicks, setClicks] = useState([]);
  
  useEffect(() => {
    // Only above C-rank
    const isInteractive = ['C', 'B', 'A', 'S', 'Shadow Monarch'].includes(currentRank.name);
    if (!isInteractive) return;

    const handleGlobalClick = (e) => {
      const id = Date.now() + Math.random();
      setClicks(prev => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setClicks(prev => prev.filter(c => c.id !== id)), 600);
    };
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, [currentRank.name]);

  return (
    <AnimatePresence>
      {clicks.map(click => (
        <motion.div
          key={click.id}
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 2, opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'fixed', left: click.x, top: click.y,
            width: 40, height: 40, borderRadius: '50%',
            background: `radial-gradient(circle, ${themePrimary}80, transparent)`,
            pointerEvents: 'none', zIndex: 9999, translateX: '-50%', translateY: '-50%'
          }}
        />
      ))}
    </AnimatePresence>
  );
}

export default function App() {
  const { 
    isAuthenticated, shadowModeActive, resetDaily, 
    activeTheme, previewTheme, 
    currentRank, lastRank
  } = useGameStore();
  
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [showMorphTransition, setShowMorphTransition] = useState(false);

  // 💎 Central Theme Engine Orchestration
  const activeUI = previewTheme || activeTheme || getThemeForRank(currentRank.name);
  const theme = activeUI.styles ? activeUI : getThemeForRank(activeUI.name || activeUI.id || currentRank.name);
  
  const colorPrimary = theme.colors.primary;
  const colorSecondary = theme.colors.secondary;

  const rankHierarchy = {
    'E': 0,
    'D': 1,
    'C': 2,
    'B': 3,
    'A': 4,
    'S': 5,
    'National': 6,
    'Shadow Monarch': 7
  };
  const rankLevel = rankHierarchy[currentRank.name] || 0;

  useEffect(() => { resetDaily(); }, []);

  // ⚡ Detect Rank Up for Full-Screen Morph Transition
  useEffect(() => {
    if (lastRank && currentRank.name !== lastRank.name) {
      setShowMorphTransition(true);
      const timer = setTimeout(() => setShowMorphTransition(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [currentRank.name]);

  const PageComponent = pages[currentPage] || Dashboard;

  return (
    <RankProvider>
      <ScreenShake shake={showMorphTransition}>
        <RankWrapper>
          <div className={`app-container ${!isAuthenticated ? 'auth-mode' : ''} ${shadowModeActive ? 'shadow-mode' : ''} theme-${theme.id.toLowerCase().replace(' ', '-')}`}>
      {/* 🚀 Dynamic UI Overrides via CSS Variables */}
      <style>{`
        :root {
          --neon-purple: ${colorPrimary};
          --neon-purple-dim: ${colorSecondary};
          --neon-blue: ${colorSecondary};
          --neon-cyan: ${theme.colors.textGlow};
          --neon-gold: ${theme.colors.accent || '#f59e0b'};
          --font-main: ${theme.styles.font};
          --panel-bg: ${theme.styles.panel.background};
          --panel-border: ${theme.styles.panel.border};
          --panel-blur: ${theme.styles.panel.backdropFilter};
          --panel-radius: ${theme.styles.panel.borderRadius};
          --btn-glow: ${theme.styles.button.glow};
        }
        
        body { font-family: var(--font-main); }
        .glass-panel { 
          box-shadow: ${theme.styles.panel.boxShadow};
          ${theme.styles.panel.edgeGlow ? `outline: 1px solid ${theme.styles.panel.edgeGlow};` : ''}
        }
        
        ${theme.styles.panel.aura === 'pulsing' ? `
          .glass-panel::after {
            content: ''; position: absolute; inset: 0; 
            box-shadow: inset 0 0 30px ${colorPrimary}20;
            animation: auraPulse 4s infinite; pointer-events: none;
          }
        ` : ''}
        
        @keyframes auraPulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
      `}</style>
      
      {/* 🌌 Background Evolution System */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, background: 'var(--bg-primary)', overflow: 'hidden' }}>
        <motion.div 
          animate={{ 
            opacity: [0.4, 0.6, 0.4],
            scale: [1, 1.2, 1] 
          }}
          transition={{ duration: 10, repeat: Infinity }}
          style={{ 
            position: 'absolute', top: '-20%', left: '-10%', width: '70%', height: '70%', 
            background: `radial-gradient(circle, ${colorPrimary}20 0%, transparent 70%)`, filter: 'blur(120px)' 
          }} 
        />
        <motion.div 
          animate={{ 
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.1, 1] 
          }}
          transition={{ duration: 15, repeat: Infinity }}
          style={{ 
            position: 'absolute', bottom: '-20%', right: '-10%', width: '60%', height: '60%', 
            background: `radial-gradient(circle, ${colorSecondary}15 0%, transparent 70%)`, filter: 'blur(100px)' 
          }} 
        />
      </div>

      {/* ⚡ Full-Screen Morph Transition Overlay */}
      <AnimatePresence>
        {showMorphTransition && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 100000,
              background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 20, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 1.5 }}
              style={{ width: 100, height: 100, borderRadius: '50%', background: colorPrimary, filter: 'blur(20px)' }}
            />
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 2 }}
              style={{ position: 'absolute', fontFamily: 'var(--font-display)', color: 'black', fontSize: '4rem', fontWeight: 900, letterSpacing: 10 }}
            >
              LEVEL UP
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      <ParticleBackground />
      <EnergyWaveBackground />
      <CinematicOverlay />
      <MouseGlowEffect />
      <NationalRankEffect />
      <SystemNotification />
      <RankUpAnimation />
      <GlobalClickEffect themePrimary={colorPrimary} />
      {isAuthenticated && <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />}
      
      {rankLevel >= 5 ? (
        <div style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <MagicRings
              color="#fc42ff"
              colorTwo="#42fcff"
              ringCount={6}
              speed={1}
              attenuation={10}
              lineThickness={2}
              baseRadius={0.35}
              radiusStep={0.1}
              scaleRate={0.1}
              opacity={1}
              blur={0}
              noiseAmount={0.1}
              rotation={0}
              ringGap={1.5}
              fadeIn={0.7}
              fadeOut={0.5}
              followMouse={false}
              mouseInfluence={0.2}
              hoverScale={1.2}
              parallax={0.05}
              clickBurst={false}
            />
          </div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            {rankLevel >= 7 ? (
              <ElectricBorder>
                <main className="main-content">
                  {!isAuthenticated ? (
                    <AuthPage />
                  ) : (
                    <PageTransitionWrapper pageKey={currentPage}>
                      <PageComponent onNavigate={setCurrentPage} />
                    </PageTransitionWrapper>
                  )}
                </main>
              </ElectricBorder>
            ) : (
              <main className="main-content">
                {!isAuthenticated ? (
                  <AuthPage />
                ) : (
                  <PageTransitionWrapper pageKey={currentPage}>
                    <PageComponent onNavigate={setCurrentPage} />
                  </PageTransitionWrapper>
                )}
              </main>
            )}
          </div>
        </div>
      ) : (
        <main className="main-content">
          {!isAuthenticated ? (
            <AuthPage />
          ) : (
            <PageTransitionWrapper pageKey={currentPage}>
              <PageComponent onNavigate={setCurrentPage} />
            </PageTransitionWrapper>
          )}
        </main>
      )}

      <div style={{ position: 'fixed', bottom: 30, right: 30, zIndex: 1000, pointerEvents: 'none' }}>
        <AnimatePresence>
          {currentRank.ability && (
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 50, opacity: 0 }}
              style={{
                background: 'var(--panel-bg)', backdropFilter: 'blur(10px)', 
                border: '1px solid var(--neon-purple)', borderRadius: 12, padding: '12px 20px',
                boxShadow: 'var(--shadow-neon)', display: 'flex', alignItems: 'center', gap: 12
              }}
            >
              <div style={{ fontSize: '1.5rem', filter: `drop-shadow(0 0 5px ${colorPrimary})` }}>⚡</div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'white', fontWeight: 800 }}>{currentRank.ability.toUpperCase()}</div>
                <div style={{ fontSize: '0.6rem', color: 'var(--neon-cyan)', letterSpacing: 1 }}>RANK {currentRank.name} PERK ACTIVE</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
    </RankWrapper>
   </ScreenShake>
  </RankProvider>
  );
}
