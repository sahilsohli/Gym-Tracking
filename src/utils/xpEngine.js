// ═══════════════════════════════════════════════
// 🐉 XP ENGINE — Locked Formula (Do Not Modify)
// ═══════════════════════════════════════════════

export const EXERCISE_TYPES = {
  compound: { label: 'Compound', factor: 1.4, icon: '🏋️' },
  machine: { label: 'Machine', factor: 1.2, icon: '⚙️' },
  isolation: { label: 'Isolation', factor: 1.0, icon: '💪' },
  cardio: { label: 'Cardio', factor: 0.8, icon: '🏃' },
};

export const RANKS = [
  { name: 'E', label: 'E-Rank Hunter', emoji: '🟫', color: '#8B7355', secondary: '#2d2d2d', minXP: 0, maxXP: 3000, difficulty: 'Very Easy', ability: 'Neural Link', gif: '/E rank.gif' },
  { name: 'D', label: 'D-Rank Hunter', emoji: '🟩', color: '#22c55e', secondary: '#15803d', minXP: 3000, maxXP: 10000, difficulty: 'Easy', ability: 'Stealth Burst', gif: '/D rank.gif' },
  { name: 'C', label: 'C-Rank Hunter', emoji: '🟦', color: '#3b82f6', secondary: '#1d4ed8', minXP: 10000, maxXP: 25000, difficulty: 'Medium', ability: 'Mana Sense', gif: '/C rank.gif' },
  { name: 'B', label: 'B-Rank Hunter', emoji: '🟪', color: '#a855f7', secondary: '#7c3aed', minXP: 25000, maxXP: 55000, difficulty: 'Hard', ability: 'Temporal Flux', gif: '/B rank.gif' },
  { name: 'A', label: 'A-Rank Hunter', emoji: '🟥', color: '#ef4444', secondary: '#b91c1c', minXP: 55000, maxXP: 100000, difficulty: 'Very Hard', ability: 'Berserk Aura', gif: '/A rank.gif' },
  { name: 'S', label: 'S-Rank Hunter', emoji: '🟨', color: '#f59e0b', secondary: '#b45309', minXP: 100000, maxXP: 150000, difficulty: 'Extreme', ability: 'Ruler\'s Command', gif: '/Shadow Monarch.gif' },
  { name: 'Shadow Monarch', label: 'Shadow Monarch', emoji: '👑', color: '#9333ea', secondary: '#000000', minXP: 150000, maxXP: Infinity, difficulty: 'Legendary', ability: 'Shadow Extraction', gif: '/Shadow Monarch.gif' },
];

export const EXERCISE_PRESETS = [
  // Compound
  { name: 'Bench Press', type: 'compound', muscleGroup: 'Chest' },
  { name: 'Squat', type: 'compound', muscleGroup: 'Legs' },
  { name: 'Deadlift', type: 'compound', muscleGroup: 'Back' },
  { name: 'Overhead Press', type: 'compound', muscleGroup: 'Shoulders' },
  { name: 'Barbell Row', type: 'compound', muscleGroup: 'Back' },
  { name: 'Pull Up', type: 'compound', muscleGroup: 'Back' },
  { name: 'Dips', type: 'compound', muscleGroup: 'Chest' },
  { name: 'Lunges', type: 'compound', muscleGroup: 'Legs' },
  // Machine
  { name: 'Leg Press', type: 'machine', muscleGroup: 'Legs' },
  { name: 'Lat Pulldown', type: 'machine', muscleGroup: 'Back' },
  { name: 'Chest Press Machine', type: 'machine', muscleGroup: 'Chest' },
  { name: 'Cable Rows', type: 'machine', muscleGroup: 'Back' },
  { name: 'Leg Extension', type: 'machine', muscleGroup: 'Legs' },
  { name: 'Leg Curl', type: 'machine', muscleGroup: 'Legs' },
  { name: 'Pec Deck', type: 'machine', muscleGroup: 'Chest' },
  // Isolation
  { name: 'Bicep Curl', type: 'isolation', muscleGroup: 'Arms' },
  { name: 'Tricep Pushdown', type: 'isolation', muscleGroup: 'Arms' },
  { name: 'Lateral Raise', type: 'isolation', muscleGroup: 'Shoulders' },
  { name: 'Face Pull', type: 'isolation', muscleGroup: 'Shoulders' },
  { name: 'Calf Raise', type: 'isolation', muscleGroup: 'Legs' },
  { name: 'Hammer Curl', type: 'isolation', muscleGroup: 'Arms' },
  // Cardio
  { name: 'Running', type: 'cardio', muscleGroup: 'Cardio' },
  { name: 'Cycling', type: 'cardio', muscleGroup: 'Cardio' },
  { name: 'Jump Rope', type: 'cardio', muscleGroup: 'Cardio' },
  { name: 'Rowing Machine', type: 'cardio', muscleGroup: 'Cardio' },
  { name: 'Stair Climber', type: 'cardio', muscleGroup: 'Cardio' },
];

/**
 * XP = log(1 + (weight × reps × sets) / 100) × 14 × factor × fatigue_bonus − penalties
 * LOCKED — DO NOT MODIFY
 */
export function calculateXP(exercise, shadowMultiplier = 1.0) {
  const { weight = 0, reps = 0, sets = 0, type = 'isolation' } = exercise;
  const factor = EXERCISE_TYPES[type]?.factor || 1.0;

  // Core formula
  const rawXP = Math.log(1 + (weight * reps * sets) / 100) * 14 * factor;

  // Apply shadow mode multiplier
  const finalXP = rawXP * shadowMultiplier;

  return Math.round(Math.max(1, finalXP));
}

export function getRankFromXP(totalXP) {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (totalXP >= RANKS[i].minXP) {
      return RANKS[i];
    }
  }
  return RANKS[0];
}

export function getNextRank(currentRank) {
  const idx = RANKS.findIndex(r => r.name === currentRank.name);
  return idx < RANKS.length - 1 ? RANKS[idx + 1] : null;
}

export function formatXP(xp) {
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}K`;
  return xp.toString();
}
