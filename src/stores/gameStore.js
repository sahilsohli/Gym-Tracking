// ═══════════════════════════════════════════════
// 🐉 HUNTER FITNESS RPG — Zustand Game Store
// ═══════════════════════════════════════════════
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { calculateXP, getRankFromXP, RANKS } from '../utils/xpEngine';
import axios from 'axios';
import { io } from 'socket.io-client';

const API_URL = 'http://localhost:5000/api';
let socket = null;

const initialState = {
  // User Profile
  user: null,
  isAuthenticated: false,
  isPremium: false,
  premiumTier: 'free', // 'free' | 'premium' | 'ultra'
  trials: {
    'ai-coach': null,
    'missions': null,
    'progress': null,
    'themes': null,
    'dungeon': null
  },
  
  // Customization
  activeTheme: null, // persistent theme config
  previewTheme: null, // temporary theme config for previewing app-wide

  // XP & Rank
  totalXP: 0,
  dailyXP: 0,
  currentRank: RANKS[0],
  lastRank: RANKS[0], // For triggering level-up animations
  xpHistory: [], 
  lastXPReset: Date.now(),
  level: 1,

  // Workout & Planner
  workouts: [],
  todayWorkouts: [],
  dailyXPLog: {},
  weeklyPlan: {
    Monday: { muscle: 'Chest', exercises: [], completed: false },
    Tuesday: { muscle: 'Back', exercises: [], completed: false },
    Wednesday: { muscle: 'Legs', exercises: [], completed: false },
    Thursday: { muscle: 'Shoulders', exercises: [], completed: false },
    Friday: { muscle: 'Arms', exercises: [], completed: false },
    Saturday: { muscle: 'Full Body', exercises: [], completed: false },
    Sunday: { muscle: 'Rest', exercises: [], completed: false },
  },

  // Streaks
  currentStreak: 0,
  longestStreak: 0,
  lastWorkoutDate: null,
  shadowModeUnlocked: false,
  shadowModeActive: false,

  // Missions
  weeklyMission: null,
  completedMissions: [],

  // Settings
  performanceMode: false,
  soundEnabled: true,
  
  // Body Stats
  bodyStats: {
    height: 0,
    weight: 0,
    bmi: 0,
    category: '',
    idealRange: { min: 0, max: 0 },
  },

  // Progress Photos
  progressPhotos: [],

  // Anti-cheat
  exerciseCooldowns: {},

  // UI state
  showRankUpAnimation: false,
  newRank: null,
  previousRank: null,
  notifications: [],
};

export const useGameStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      // ── Auth ──
      login: async (username, password) => {
        try {
          const res = await axios.post(`${API_URL}/auth/login`, { username, password });
          const { token, user } = res.data;
          
          localStorage.setItem('hunter_token', token);
          
          if (!socket) {
            socket = io('http://localhost:5000');
          }

          set({ 
            user: user, 
            isAuthenticated: true,
            totalXP: user.totalXP || 0,
            currentRank: getRankFromXP(user.totalXP || 0)
          });
          return { success: true };
        } catch (err) {
          return { success: false, error: err.response?.data?.error || "Neural Link Failed." };
        }
      },

      logout: () => {
        localStorage.removeItem('hunter_token');
        if (socket) socket.disconnect();
        set({ ...initialState, user: null, isAuthenticated: false });
      },

      register: async (username, password) => {
        try {
          await axios.post(`${API_URL}/auth/register`, { username, password });
          return { success: true };
        } catch (err) {
          return { success: false, error: err.response?.data?.error || "Registration Error." };
        }
      },

      // ── Customization ──
      setTheme: (themeConfig) => set({ activeTheme: themeConfig }),
      setPreviewTheme: (themeConfig) => set({ previewTheme: themeConfig }),

      // ── Premium ──
      setPremium: (tier) => set({ isPremium: tier !== 'free', premiumTier: tier }),
      
      startTrial: (feature) => set((state) => ({
        trials: { ...state.trials, [feature]: Date.now() }
      })),

      // ── Workout Logging ──
      logWorkout: (exercise) => {
        const state = get();
        const today = new Date().toDateString();
        const dailyXP = state.dailyXPLog[today] || 0;

        // Anti-cheat: Daily cap
        if (dailyXP >= 700) {
          return { success: false, reason: 'Daily XP cap (700) reached. Rest and come back tomorrow!' };
        }

        // Anti-cheat: Cooldown check (5 minutes per exercise)
        const cooldownKey = exercise.name;
        const lastTime = state.exerciseCooldowns[cooldownKey];
        if (lastTime && (Date.now() - lastTime) < 300000) {
          const remaining = Math.ceil((300000 - (Date.now() - lastTime)) / 60000);
          return { success: false, reason: `Cooldown active for ${exercise.name}. Wait ${remaining} more minute(s).` };
        }

        // Anti-cheat: Unrealistic values
        if (exercise.weight > 500 || exercise.reps > 100 || exercise.sets > 20) {
          return { success: false, reason: 'Unrealistic values detected. Please enter valid data.' };
        }

        // Calculate XP
        const shadowMultiplier = state.shadowModeActive ? 1.15 : 1.0;
        const xpGained = calculateXP(exercise, shadowMultiplier);
        const cappedXP = Math.min(xpGained, 700 - dailyXP);

        const newTotalXP = state.totalXP + cappedXP;
        const newRank = getRankFromXP(newTotalXP);
        const oldRank = state.currentRank;

        const workoutEntry = {
          id: Date.now().toString(),
          ...exercise,
          xpGained: cappedXP,
          timestamp: new Date().toISOString(),
          date: today,
        };

        const isRankUp = newRank.name !== oldRank.name;

        set({
          totalXP: newTotalXP,
          dailyXP: dailyXP + cappedXP,
          dailyXPLog: { ...state.dailyXPLog, [today]: dailyXP + cappedXP },
          currentRank: newRank,
          workouts: [...state.workouts, workoutEntry],
          todayWorkouts: today === new Date().toDateString()
            ? [...state.todayWorkouts.filter(w => w.date === today), workoutEntry]
            : [workoutEntry],
          exerciseCooldowns: {
            ...state.exerciseCooldowns,
            [cooldownKey]: Date.now(),
          },
          ...(isRankUp ? {
            showRankUpAnimation: true,
            newRank: newRank,
            previousRank: oldRank,
          } : {}),
        });

        // Sync with Backend
        if (socket && state.user?._id) {
          socket.emit('sync_xp', { 
            userId: state.user._id, 
            newXP: newTotalXP, 
            xpGain: cappedXP,
            isRankUp 
          });
        }

        return { success: true, xpGained: cappedXP, totalXP: newTotalXP, isRankUp, newRank };
      },

      // ── Notifications ──
      addNotification: (message, type = 'system') => {
        const id = Date.now().toString();
        set(state => ({
           notifications: [...state.notifications, { id, message, type }]
        }));
        
        // Auto-remove after 4 seconds
        setTimeout(() => {
           get().removeNotification(id);
        }, 4000);
      },

      removeNotification: (id) => set(state => ({
         notifications: state.notifications.filter(n => n.id !== id)
      })),

      dismissRankUp: () => set({
        showRankUpAnimation: false,
        newRank: null,
        previousRank: null,
      }),

      // ── Streak Management ──
      updateStreak: () => {
        const state = get();
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();

        if (state.lastWorkoutDate === today) return;

        let newStreak = 1;
        if (state.lastWorkoutDate === yesterday) {
          newStreak = state.currentStreak + 1;
        }

        const shadowUnlock = newStreak >= 7;

        set({
          currentStreak: newStreak,
          longestStreak: Math.max(newStreak, state.longestStreak),
          lastWorkoutDate: today,
          shadowModeUnlocked: state.shadowModeUnlocked || shadowUnlock,
        });
      },

      toggleShadowMode: () => {
        set(state => ({ 
          shadowModeActive: !state.shadowModeActive,
          shadowModeUnlocked: true 
        }));
      },

      // ── Planner Actions ──
      updateDayMuscle: (day, muscle) => set((state) => ({
        weeklyPlan: {
          ...state.weeklyPlan,
          [day]: { ...state.weeklyPlan[day], muscle }
        }
      })),

      addExerciseToPlan: (day, exercise) => set((state) => {
        // Smart Matching: Fetch last performed exercise
        const previousInstance = [...state.workouts].reverse().find(w => w.name.toLowerCase() === exercise.name.toLowerCase());
        
        // Final exercise properties
        let finalExercise = { ...exercise, id: Date.now().toString() };
        
        // Apply auto-increment if enabled on last instance
        if (previousInstance && previousInstance.autoIncrement) {
          const val = previousInstance.incrementValue || 0;
          if (previousInstance.incrementType === 'weight') finalExercise.weight = Number(previousInstance.weight) + Number(val);
          else if (previousInstance.incrementType === 'reps') finalExercise.reps = Number(previousInstance.reps) + Number(val);
          else if (previousInstance.incrementType === 'sets') finalExercise.sets = Number(previousInstance.sets) + Number(val);
          
          // Propagate settings for next time
          finalExercise.autoIncrement = true;
          finalExercise.incrementValue = previousInstance.incrementValue;
          finalExercise.incrementType = previousInstance.incrementType;
        }

        return {
          weeklyPlan: {
            ...state.weeklyPlan,
            [day]: {
              ...state.weeklyPlan[day],
              exercises: [...state.weeklyPlan[day].exercises, finalExercise]
            }
          }
        };
      }),

      updatePlanExercise: (day, exerciseId, updates) => set((state) => ({
        weeklyPlan: {
          ...state.weeklyPlan,
          [day]: {
            ...state.weeklyPlan[day],
            exercises: state.weeklyPlan[day].exercises.map(e => e.id === exerciseId ? { ...e, ...updates } : e)
          }
        }
      })),

      removeExerciseFromPlan: (day, exerciseId) => set((state) => ({
        weeklyPlan: {
          ...state.weeklyPlan,
          [day]: {
            ...state.weeklyPlan[day],
            exercises: state.weeklyPlan[day].exercises.filter(e => e.id !== exerciseId)
          }
        }
      })),

      overloadDay: (day, weightInc = 2.5, repInc = 1) => set((state) => ({
        weeklyPlan: {
          ...state.weeklyPlan,
          [day]: {
            ...state.weeklyPlan[day],
            exercises: state.weeklyPlan[day].exercises.map(e => ({
              ...e,
              weight: e.weight + weightInc,
              reps: e.reps + repInc
            }))
          }
        }
      })),

      completeDayWorkout: (day) => {
        const state = get();
        const workoutData = state.weeklyPlan[day];
        if (workoutData.completed || workoutData.exercises.length === 0) return;

        // Calculate total XP and prepare history entries
        let totalXPGained = 0;
        const today = new Date().toDateString();
        const timestamp = new Date().toISOString();
        
        const historyEntries = workoutData.exercises.map(ex => {
          const xp = calculateXP(ex, state.shadowModeActive ? 1.15 : 1.0);
          totalXPGained += xp;
          return {
            ...ex,
            id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
            xpGained: xp,
            timestamp,
            date: today,
          };
        });

        // Apply Auto-Increments to the weekly plan for matching future exercises
        const updatedWeeklyPlan = { ...state.weeklyPlan };
        workoutData.exercises.forEach(finishedEx => {
          if (finishedEx.autoIncrement) {
            const val = finishedEx.incrementValue || 0;
            const type = finishedEx.incrementType || 'weight';
            
            // Update all matching exercises in the plan (future sessions)
            Object.keys(updatedWeeklyPlan).forEach(planDay => {
              updatedWeeklyPlan[planDay].exercises = updatedWeeklyPlan[planDay].exercises.map(ex => {
                if (ex.name.toLowerCase() === finishedEx.name.toLowerCase() && !ex.completedInHistory) {
                  let newValues = { ...ex };
                  if (type === 'weight') newValues.weight = Number(ex.weight) + Number(val);
                  else if (type === 'reps') newValues.reps = Number(ex.reps) + Number(val);
                  else if (type === 'sets') newValues.sets = Number(ex.sets) + Number(val);
                  return newValues;
                }
                return ex;
              });
            });
          }
        });

        const newTotalXP = state.totalXP + totalXPGained;
        const newRank = getRankFromXP(newTotalXP);
        const isRankUp = newRank.name !== state.currentRank.name;

        set({
          totalXP: newTotalXP,
          currentRank: newRank,
          lastRank: state.currentRank,
          showRankUpAnimation: isRankUp,
          workouts: [...state.workouts, ...historyEntries],
          weeklyPlan: {
            ...updatedWeeklyPlan,
            [day]: { ...workoutData, completed: true }
          }
        });

        get().addNotification(`Dungeon Cleared! +${totalXPGained.toFixed(0)} XP ACQUIRED.`);
      },

      resetWeeklyPlan: () => set({ weeklyPlan: initialState.weeklyPlan }),

      // ── Body Analysis ──
      updateBodyStats: (height, weight) => {
        const heightM = height / 100;
        const bmi = weight / (heightM * heightM);
        let category = '';
        if (bmi < 18.5) category = 'Underweight';
        else if (bmi < 25) category = 'Normal';
        else if (bmi < 30) category = 'Overweight';
        else category = 'Obese';

        const idealMin = 18.5 * heightM * heightM;
        const idealMax = 24.9 * heightM * heightM;

        set({
          bodyStats: {
            height, weight, bmi: Math.round(bmi * 10) / 10,
            category,
            idealRange: { min: Math.round(idealMin * 10) / 10, max: Math.round(idealMax * 10) / 10 },
            kgToChange: category === 'Normal' ? 0 :
              category === 'Underweight' ? Math.round((idealMin - weight) * 10) / 10 :
              Math.round((weight - idealMax) * 10) / 10,
          },
        });
      },

      // ── Weekly Mission ──
      setWeeklyMission: (days, xpGoal) => {
        set({
          weeklyMission: {
            id: Date.now().toString(),
            targetDays: days,
            targetXP: xpGoal,
            startDate: new Date().toISOString(),
            completedDays: 0,
            earnedXP: 0,
            completed: false,
          },
        });
      },

      // ── Progress Photos ──
      addProgressPhoto: (photoUrl) => {
        const state = get();
        const dayNumber = state.progressPhotos.length + 1;
        set({
          progressPhotos: [...state.progressPhotos, {
            id: Date.now().toString(),
            url: photoUrl,
            day: dayNumber,
            date: new Date().toISOString(),
            weight: state.bodyStats.weight,
          }],
        });
      },

      // ── Computed Helpers ──
      getXPProgress: () => {
        const state = get();
        const rank = state.currentRank;
        const nextRank = RANKS.find(r => r.minXP > rank.minXP) || rank;
        const xpInRank = state.totalXP - rank.minXP;
        const xpNeeded = nextRank.minXP - rank.minXP;
        return { xpInRank, xpNeeded, progress: xpNeeded > 0 ? (xpInRank / xpNeeded) * 100 : 100 };
      },

      // ── Reset Today ──
      resetDaily: () => {
        const today = new Date().toDateString();
        set(state => ({
          dailyXP: state.dailyXPLog[today] || 0,
          todayWorkouts: state.workouts.filter(w => w.date === today),
        }));
      },

      // ── REAS Configuration ──
      togglePerformanceMode: () => set(state => ({ performanceMode: !state.performanceMode })),
      toggleSound: () => set(state => ({ soundEnabled: !state.soundEnabled })),

      // ── Admin/Dev Overrides ──
      setTotalXP: (newXP) => {
        const state = get();
        const nextRank = getRankFromXP(newXP);
        const isRankUp = nextRank.name !== state.currentRank.name;
        
        set({ 
          totalXP: newXP,
          currentRank: nextRank,
          previousRank: isRankUp ? state.currentRank : state.previousRank,
          newRank: isRankUp ? nextRank : state.newRank,
          showRankUpAnimation: isRankUp
        });

        if (socket && state.user?._id) {
          socket.emit('sync_xp', { 
            userId: state.user._id, 
            newXP: newXP, 
            xpGain: newXP - state.totalXP,
            isRankUp 
          });
        }
      },
      setPremiumTier: (tier) => set({ premiumTier: tier }),

      // ── Rank Handlers ──
      checkRankUp: () => {
        const state = get();
        const nextRank = getRankFromXP(state.totalXP);
        if (nextRank.name !== state.currentRank.name) {
          set({
            showRankUpAnimation: true,
            previousRank: state.currentRank,
            newRank: nextRank,
            currentRank: nextRank,
          });
        }
      },
      dismissRankUp: () => set({ showRankUpAnimation: false }),
      triggerRankUp: (prev, next) => set({ 
        showRankUpAnimation: true, 
        previousRank: prev, 
        newRank: next,
        currentRank: next 
      }),
    }),
    {
      name: 'hunter-fitness-rpg-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        isPremium: state.isPremium,
        premiumTier: state.premiumTier,
        totalXP: state.totalXP,
        dailyXPLog: state.dailyXPLog,
        currentRank: state.currentRank,
        workouts: state.workouts,
        currentStreak: state.currentStreak,
        longestStreak: state.longestStreak,
        lastWorkoutDate: state.lastWorkoutDate,
        shadowModeUnlocked: state.shadowModeUnlocked,
        shadowModeActive: state.shadowModeActive,
        weeklyMission: state.weeklyMission,
        completedMissions: state.completedMissions,
        bodyStats: state.bodyStats,
        progressPhotos: state.progressPhotos,
        trials: state.trials,
        activeTheme: state.activeTheme,
        weeklyPlan: state.weeklyPlan,
        performanceMode: state.performanceMode,
        soundEnabled: state.soundEnabled,
      }),
    }
  )
);
