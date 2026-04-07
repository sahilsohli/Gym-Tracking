// ═══════════════════════════════════════════════
// 🤖 AI Coach Module — Smart Fitness Intelligence
// ═══════════════════════════════════════════════

export function analyzeWorkoutPatterns(workouts) {
  if (workouts.length < 5) {
    return {
      insights: ['Log more workouts to unlock AI insights! Need at least 5 sessions.'],
      suggestions: [],
      plateauDetected: false,
    };
  }

  const last7Days = workouts.filter(w => {
    const d = new Date(w.timestamp);
    return (Date.now() - d.getTime()) < 7 * 86400000;
  });

  const last14Days = workouts.filter(w => {
    const d = new Date(w.timestamp);
    return (Date.now() - d.getTime()) < 14 * 86400000;
  });

  const insights = [];
  const suggestions = [];

  // Muscle group distribution
  const muscleGroups = {};
  last7Days.forEach(w => {
    muscleGroups[w.muscleGroup] = (muscleGroups[w.muscleGroup] || 0) + 1;
  });

  const overdone = Object.entries(muscleGroups).filter(([, count]) => count > 4);
  const neglected = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms'].filter(g => !muscleGroups[g]);

  if (overdone.length) {
    insights.push(`⚠️ Overtraining detected: ${overdone.map(([g]) => g).join(', ')}. Consider rest days.`);
    suggestions.push({ type: 'rest', message: 'Add a rest day to prevent overtraining injuries.' });
  }

  if (neglected.length) {
    insights.push(`💡 Underworked muscles: ${neglected.join(', ')}. Balance your training.`);
    suggestions.push({ type: 'variety', message: `Add ${neglected[0]} exercises to balance your physique.` });
  }

  // Plateau detection — compare XP trends
  const week1XP = last7Days.reduce((sum, w) => sum + (w.xpGained || 0), 0);
  const prevWeek = last14Days.filter(w => {
    const d = new Date(w.timestamp);
    return (Date.now() - d.getTime()) >= 7 * 86400000;
  });
  const week0XP = prevWeek.reduce((sum, w) => sum + (w.xpGained || 0), 0);

  const plateauDetected = week0XP > 0 && Math.abs(week1XP - week0XP) < week0XP * 0.1;

  if (plateauDetected) {
    insights.push('🔴 PLATEAU DETECTED — Your progress has stalled!');
    suggestions.push(
      { type: 'intensity', message: 'Increase weight by 5-10% on your main lifts.' },
      { type: 'variation', message: 'Try different exercise variations or rep ranges.' },
      { type: 'deload', message: 'Consider a deload week if you\'ve been training intensely.' }
    );
  }

  // Volume analysis
  const avgVolume = last7Days.reduce((sum, w) => sum + (w.weight || 0) * (w.reps || 0) * (w.sets || 0), 0) / Math.max(last7Days.length, 1);
  if (avgVolume > 0) {
    insights.push(`📊 Average session volume: ${Math.round(avgVolume).toLocaleString()} kg`);
  }

  // Consistency
  const uniqueDays = new Set(last7Days.map(w => new Date(w.timestamp).toDateString()));
  if (uniqueDays.size >= 5) {
    insights.push('🔥 Great consistency! 5+ training days this week.');
    suggestions.push({ type: 'recovery', message: 'With high frequency, prioritize sleep and nutrition.' });
  } else if (uniqueDays.size <= 2) {
    insights.push('⚡ Low activity this week. Try to train at least 3 times.');
    suggestions.push({ type: 'motivation', message: 'Even a 20-minute session counts. Start small!' });
  }

  // XP efficiency suggestion
  const cardioCount = last7Days.filter(w => w.type === 'cardio').length;
  const compoundCount = last7Days.filter(w => w.type === 'compound').length;
  if (cardioCount > compoundCount * 2) {
    suggestions.push({ type: 'efficiency', message: 'Add more compound lifts for higher XP gains (1.4x multiplier).' });
  }

  return { insights, suggestions, plateauDetected };
}

export function generateMotivation(rank, streak, totalXP) {
  const motivations = {
    E: [
      "Every monarch started as a shadow. Keep grinding, Hunter! 🐉",
      "The gates have opened. Your journey begins now. ⚔️",
      "Arise. The system has chosen you. 🔮",
    ],
    D: [
      "Your power is growing. The shadows notice you. 👁️",
      "D-Rank is just the beginning. Push beyond your limits! 💪",
      "The weak fear the strong. Keep ascending. ⚡",
    ],
    C: [
      "Mid-tier and climbing. You're becoming a real hunter! 🗡️",
      "The dungeon grows darker, but so does your strength. 🌑",
      "C-Rank hunters change the tide of battle. 🌊",
    ],
    B: [
      "B-Rank... Few reach this level. The elite recognize you. 👑",
      "Your aura grows stronger. Can you feel the power? ✨",
      "The Shadow Monarch's army trembles at your progress. 🐉",
    ],
    A: [
      "A-Rank. You stand among the strongest. Don't stop now! 🔥",
      "Shadow Monarch status is within reach. ARISE! ⚔️",
      "Your power rivals the guild leaders. Extraordinary. 💎",
    ],
    S: [
      "S-RANK! You've transcended mortal limits! 🟨",
      "The nation's strongest hunter... that title could be yours. 👑",
      "Legends are forged in the fire of dedication. You ARE that legend. 🐉",
    ],
    'Shadow Monarch': [
      "THE SHADOW MONARCH. You have ASCENDED. 👑🐉",
      "The shadows bow before you. You've conquered everything. ⚔️",
      "From E-Rank to Monarch... Your legend is complete. 🏆",
    ],
  };

  const rankMotivations = motivations[rank] || motivations.E;
  const idx = Math.floor(Math.random() * rankMotivations.length);

  let extra = '';
  if (streak >= 7) extra = `\n🔥 ${streak}-day streak! Shadow energy courses through you!`;
  else if (streak >= 3) extra = `\n⚡ ${streak}-day streak! The power builds!`;

  return rankMotivations[idx] + extra;
}

export function getWorkoutSplit(workouts, preferences) {
  const splits = {
    3: ['Push (Chest/Shoulders/Triceps)', 'Pull (Back/Biceps)', 'Legs'],
    4: ['Upper Body', 'Lower Body', 'Push', 'Pull'],
    5: ['Chest', 'Back', 'Shoulders', 'Legs', 'Arms'],
    6: ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs'],
  };

  const days = preferences?.daysPerWeek || 4;
  return splits[days] || splits[4];
}
