/**
 * 🐉 HUNTER THEME SYSTEM — MONARCH EDITION
 * Central configuration for rank-based UI transformations.
 * Each theme defines a completely different visual world.
 */

export const THEMES = {
  E: {
    id: 'E',
    name: 'BASIC HUNTER',
    colors: {
      primary: '#8B7355',
      secondary: '#2d2d2d',
      bgGlow: '#8B735505',
      textGlow: '#8B7355'
    },
    styles: {
      panel: {
        background: 'rgba(20, 20, 30, 0.4)',
        border: '1px solid rgba(139, 115, 85, 0.1)',
        backdropFilter: 'none',
        borderRadius: '4px',
        boxShadow: 'none'
      },
      button: {
        background: '#8B735520',
        border: '1px solid #8B735540',
        borderRadius: '2px',
        glow: 'none'
      },
      particles: 'none',
      font: "'Inter', sans-serif"
    }
  },
  D: {
    id: 'D',
    name: 'AWAKENED NOVICE',
    colors: {
      primary: '#22c55e',
      secondary: '#15803d',
      bgGlow: '#22c55e10',
      textGlow: '#22c55e'
    },
    styles: {
      panel: {
        background: 'rgba(10, 20, 15, 0.6)',
        border: '1px solid rgba(34, 197, 94, 0.2)',
        backdropFilter: 'blur(4px)',
        borderRadius: '8px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
      },
      button: {
        background: 'linear-gradient(135deg, #22c55e20, #15803d20)',
        border: '1px solid #22c55e40',
        borderRadius: '6px',
        glow: '0 0 10px #22c55e20'
      },
      particles: 'soft-drift',
      font: "'Rajdhani', sans-serif"
    }
  },
  C: {
    id: 'C',
    name: 'VETERAN STRIKER',
    colors: {
      primary: '#3b82f6',
      secondary: '#1d4ed8',
      bgGlow: '#3b82f615',
      textGlow: '#60a5fa'
    },
    styles: {
      panel: {
        background: 'rgba(15, 20, 40, 0.5)',
        border: '1px solid rgba(59, 130, 246, 0.3)',
        backdropFilter: 'blur(12px)',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
      },
      button: {
        background: 'rgba(59, 130, 246, 0.1)',
        border: '1px solid #3b82f680',
        borderRadius: '10px',
        glow: '0 0 15px #3b82f630'
      },
      particles: 'mana-flow',
      font: "'Rajdhani', sans-serif"
    }
  },
  B: {
    id: 'B',
    name: 'NEON ASSASSIN',
    colors: {
      primary: '#a855f7',
      secondary: '#7c3aed',
      bgGlow: '#a855f720',
      textGlow: '#c084fc'
    },
    styles: {
      panel: {
        background: 'rgba(15, 10, 30, 0.7)',
        border: '1px solid rgba(168, 85, 247, 0.5)',
        backdropFilter: 'blur(16px)',
        borderRadius: '16px',
        boxShadow: '0 0 20px rgba(168, 85, 247, 0.2)',
        edgeGlow: '0 0 10px rgba(168, 85, 247, 0.4)'
      },
      button: {
        background: 'linear-gradient(135deg, #a855f730, #7c3aed30)',
        border: '1px solid #a855f7',
        borderRadius: '12px',
        glow: '0 0 20px #a855f750'
      },
      particles: 'neon-lines',
      font: "'Orbitron', sans-serif"
    }
  },
  A: {
    id: 'A',
    name: 'BLAZING COMMANDER',
    colors: {
      primary: '#ef4444',
      secondary: '#b91c1c',
      bgGlow: '#ef444425',
      textGlow: '#f87171'
    },
    styles: {
      panel: {
        background: 'rgba(25, 10, 10, 0.8)',
        border: '2px solid rgba(239, 68, 68, 0.4)',
        backdropFilter: 'blur(20px)',
        borderRadius: '20px',
        boxShadow: '0 0 40px rgba(239, 68, 68, 0.2)',
        aura: 'pulsing'
      },
      button: {
        background: 'linear-gradient(135deg, #ef4444, #b91c1c)',
        border: 'none',
        borderRadius: '14px',
        glow: '0 0 25px #ef444460'
      },
      particles: 'embers',
      font: "'Orbitron', sans-serif"
    }
  },
  S: {
    id: 'S',
    name: 'RULER OF SPACE',
    colors: {
      primary: '#f59e0b',
      secondary: '#b45309',
      bgGlow: '#f59e0b30',
      textGlow: '#fbbf24'
    },
    styles: {
      panel: {
        background: 'rgba(20, 15, 5, 0.9)',
        border: '2px solid #f59e0b',
        backdropFilter: 'blur(24px)',
        borderRadius: '24px',
        boxShadow: '0 0 50px rgba(245, 158, 11, 0.3)',
        borderPulse: true
      },
      button: {
        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
        border: '1px solid rgba(255,255,255,0.4)',
        borderRadius: '16px',
        glow: '0 0 35px #f59e0b80'
      },
      particles: 'space-dust',
      font: "'Orbitron', sans-serif"
    }
  },
  'Shadow Monarch': {
    id: 'Shadow Monarch',
    name: 'SHADOW MONARCH',
    colors: {
      primary: '#9333ea',
      secondary: '#000000',
      bgGlow: '#9333ea40',
      textGlow: '#c084fc',
      accent: '#fbbf24'
    },
    styles: {
      panel: {
        background: 'rgba(5, 5, 15, 0.95)',
        border: '2px solid rgba(147, 51, 234, 0.8)',
        backdropFilter: 'blur(30px)',
        borderRadius: '30px',
        boxShadow: '0 0 80px rgba(147, 51, 234, 0.4)',
        lighting: 'dynamic',
        aura: 'monarch'
      },
      button: {
        background: 'linear-gradient(135deg, #9333ea, #581c87)',
        border: '2px solid var(--accent)',
        borderRadius: '20px',
        glow: '0 0 40px rgba(147, 51, 234, 0.8)'
      },
      particles: 'shadow-army',
      font: "'Orbitron', sans-serif"
    }
  }
};

export const getThemeForRank = (rankName) => THEMES[rankName] || THEMES.E;
