import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "../stores/gameStore";
import {
  EXERCISE_PRESETS,
  EXERCISE_TYPES,
  calculateXP,
} from "../utils/xpEngine";
import { ElectricBorder } from "../components/REASComponents";

// 📋 Muscle Group Icons
const MUSCLE_ICONS = {
  Chest: "🛡️",
  Back: "🐉",
  Legs: "⚡",
  Shoulders: "🦅",
  Arms: "⚔️",
  "Full Body": "🌀",
  Cardio: "🏃",
  Rest: "🛌",
};

const MotionCard = motion.div;

export default function WorkoutTracker() {
  const {
    weeklyPlan,
    updateDayMuscle,
    addExerciseToPlan,
    removeExerciseFromPlan,
    completeDayWorkout,
    updatePlanExercise,
    overloadDay,
    currentRank,
    shadowModeActive,
    addNotification,
  } = useGameStore();

  const isShadowMonarch = currentRank?.name === "Shadow Monarch";
  const borderConfig = {
    color: "#cc5bff",
    speed: 1.5,
    chaos: 0.18,
    borderRadius: 20,
    style: { marginBottom: 24 },
  };
  const wrapBorder = (content) =>
    isShadowMonarch ? (
      <ElectricBorder {...borderConfig}>{content}</ElectricBorder>
    ) : (
      content
    );

  const [view, setView] = useState("quest"); // 'quest' (Today) or 'planner' (Weekly)
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const [activeDay, setActiveDay] = useState(today);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // 📝 Local form state for adding exercise
  const [newExercise, setNewExercise] = useState({
    name: "",
    sets: 3,
    reps: 10,
    weight: 0,
    type: "compound",
    autoIncrement: false,
    incrementValue: 2.5,
    incrementType: "weight",
  });

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const handleAddExercise = (e) => {
    if (e) e.preventDefault();
    if (!newExercise.name || newExercise.weight <= 0) {
      addNotification(
        "Incomplete credentials. Provide an exercise name and valid weight.",
        "error",
      );
      return;
    }

    addExerciseToPlan(activeDay, newExercise);
    setNewExercise({
      name: "",
      sets: 3,
      reps: 10,
      weight: 0,
      type: "compound",
      autoIncrement: false,
      incrementValue: 2.5,
      incrementType: "weight",
    });
    setIsAdding(false);
  };

  const calculateVolume = (exercises) => {
    return exercises.reduce(
      (acc, ex) => acc + ex.sets * ex.reps * ex.weight,
      0,
    );
  };

  const calculateDayXP = (exercises) => {
    return exercises.reduce(
      (acc, ex) => acc + calculateXP(ex, shadowModeActive ? 1.15 : 1.0),
      0,
    );
  };

  const triggerOverload = (day, exId) => {
    const exercise = weeklyPlan[day].exercises.find((e) => e.id === exId);
    if (!exercise) return;

    if (exercise.autoIncrement) {
      const val = exercise.incrementValue || 0;
      const type = exercise.incrementType || "weight";

      let updates = {};
      if (type === "weight")
        updates.weight = Number(exercise.weight) + Number(val);
      else if (type === "reps")
        updates.reps = Number(exercise.reps) + Number(val);
      else if (type === "sets")
        updates.sets = Number(exercise.sets) + Number(val);

      updatePlanExercise(day, exId, updates);
      addNotification(
        `Evolution complete. ${exercise.name} augmented by ${val} ${type.toUpperCase()}.`,
      );
    } else {
      addNotification(
        "Manual Overload requires active Smart-Increment config. Edit exercise to enable.",
        "error",
      );
    }
  };

  // 🛡️ Focused Component for an Exercise Card
  const ExerciseCard = ({ ex, day, isCompleted }) => (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      style={{
        background: "rgba(255,255,255,0.03)",
        border: `1px solid ${editingId === ex.id ? "var(--neon-purple)" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 20,
        padding: "24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
      }}
    >
      {editingId === ex.id ? (
        <div
          style={{
            display: "flex",
            gap: 15,
            flex: 1,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <input
            className="input-field"
            style={{ flex: "2 1 200px" }}
            value={ex.name}
            onChange={(e) =>
              updatePlanExercise(day, ex.id, { name: e.target.value })
            }
            placeholder="Exercise Name"
          />
          <div style={{ display: "flex", gap: 8, flex: "1 1 150px" }}>
            <input
              type="number"
              className="input-field"
              style={{ width: "60px" }}
              value={ex.sets}
              onChange={(e) =>
                updatePlanExercise(day, ex.id, { sets: Number(e.target.value) })
              }
            />
            <input
              type="number"
              className="input-field"
              style={{ width: "60px" }}
              value={ex.reps}
              onChange={(e) =>
                updatePlanExercise(day, ex.id, { reps: Number(e.target.value) })
              }
            />
            <input
              type="number"
              className="input-field"
              style={{ width: "80px" }}
              value={ex.weight}
              onChange={(e) =>
                updatePlanExercise(day, ex.id, {
                  weight: Number(e.target.value),
                })
              }
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "rgba(255,255,255,0.02)",
              padding: "10px 15px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                cursor: "pointer",
                fontSize: "0.75rem",
                fontWeight: 800,
                color: ex.autoIncrement
                  ? "var(--neon-purple)"
                  : "var(--text-muted)",
              }}
            >
              <input
                type="checkbox"
                checked={ex.autoIncrement || false}
                onChange={(e) =>
                  updatePlanExercise(day, ex.id, {
                    autoIncrement: e.target.checked,
                  })
                }
              />
              🔁 AUTO
            </label>
            {ex.autoIncrement && (
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input
                  type="number"
                  className="input-field"
                  style={{ width: "70px", padding: "6px" }}
                  value={ex.incrementValue}
                  onChange={(e) =>
                    updatePlanExercise(day, ex.id, {
                      incrementValue: Number(e.target.value),
                    })
                  }
                />
                <select
                  className="input-field"
                  style={{ padding: "6px", width: "90px" }}
                  value={ex.incrementType}
                  onChange={(e) =>
                    updatePlanExercise(day, ex.id, {
                      incrementType: e.target.value,
                    })
                  }
                >
                  <option value="weight">KG</option>
                  <option value="reps">REPS</option>
                  <option value="sets">SETS</option>
                </select>
              </div>
            )}
          </div>
          <button
            onClick={() => setEditingId(null)}
            className="btn-primary"
            style={{ padding: "10px 24px" }}
          >
            SAVE
          </button>
        </div>
      ) : (
        <>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontWeight: 900,
                fontSize: "1.2rem",
                color: "white",
                marginBottom: 6,
              }}
            >
              {ex.name}
            </div>
            <div
              style={{
                display: "flex",
                gap: 20,
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                fontWeight: 700,
              }}
            >
              <span>{ex.sets} SETS</span>
              <span>{ex.reps} REPS</span>
              <span style={{ color: "var(--neon-purple)" }}>
                {ex.weight} KG
              </span>
              {ex.autoIncrement && (
                <span
                  style={{
                    color: "var(--neon-cyan)",
                    borderLeft: "1px solid rgba(255,255,255,0.1)",
                    paddingLeft: 15,
                  }}
                >
                  🔁 +{ex.incrementValue} {ex.incrementType.toUpperCase()}
                </span>
              )}
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            {!isCompleted && (
              <>
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    background: "rgba(168, 85, 247, 0.2)",
                  }}
                  onClick={() => triggerOverload(day, ex.id)}
                  style={{
                    background: "rgba(168, 85, 247, 0.1)",
                    border: "1px solid var(--neon-purple)40",
                    color: "var(--neon-purple)",
                    padding: "8px 14px",
                    borderRadius: 10,
                    fontSize: "0.65rem",
                    fontWeight: 900,
                    cursor: "pointer",
                    fontFamily: "var(--font-display)",
                  }}
                >
                  ⚡ OVERLOAD
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1, color: "var(--neon-purple)" }}
                  onClick={() => setEditingId(ex.id)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--text-muted)",
                    cursor: "pointer",
                    fontSize: "1.1rem",
                  }}
                >
                  ✎
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1, color: "#ef4444" }}
                  onClick={() => removeExerciseFromPlan(day, ex.id)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--text-muted)",
                    cursor: "pointer",
                    fontSize: "1.1rem",
                  }}
                >
                  🗑️
                </motion.button>
              </>
            )}
          </div>
        </>
      )}
    </motion.div>
  );

  return (
    <div className="workout-planner" style={{ padding: "24px" }}>
      {/* 🚀 Top Navigation Tabs */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: 40,
          gap: 10,
        }}
      >
        {["quest", "planner"].map((v) => (
          <motion.button
            key={v}
            onClick={() => setView(v)}
            style={{
              padding: "16px 32px",
              borderRadius: 16,
              border: "none",
              background:
                view === v ? "var(--neon-purple)" : "rgba(255,255,255,0.03)",
              color: view === v ? "white" : "var(--text-secondary)",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 10,
              boxShadow: view === v ? "0 0 30px var(--neon-purple)40" : "none",
            }}
          >
            <span>{v === "quest" ? "🔥" : "⚔️"}</span>{" "}
            {v === "quest" ? "TODAY'S QUEST" : "BATTLE PREP"}
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {view === "quest"
          ? wrapBorder(
              <MotionCard
                key="quest"
                className="glass-panel"
                style={{
                  padding: "40px",
                  maxWidth: 850,
                  margin: "0 auto",
                  background: "rgba(5, 5, 10, 0.8)",
                  border: "2px solid rgba(168, 85, 247, 0.2)",
                }}
              >
                <div style={{ textAlign: "center", marginBottom: 40 }}>
                  <div
                    style={{
                      fontSize: "0.7rem",
                      color: "var(--neon-purple)",
                      letterSpacing: 4,
                      marginBottom: 12,
                    }}
                  >
                    BATTLEGROUND ACTIVE
                  </div>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "2.5rem",
                      fontWeight: 900,
                      color: "white",
                    }}
                  >
                    {today.toUpperCase()}
                  </h2>
                </div>

                {weeklyPlan[today].exercises.length === 0 ? (
                  <div
                    style={{
                      textAlign: "center",
                      color: "var(--text-muted)",
                      padding: "60px",
                    }}
                  >
                    <p>No Quest scheduled for today.</p>
                    <button
                      className="btn-primary"
                      style={{ marginTop: 20 }}
                      onClick={() => setView("planner")}
                    >
                      ASSIGN OBJECTIVES
                    </button>
                  </div>
                ) : (
                  <div>
                    {weeklyPlan[today].exercises.map((ex) => (
                      <ExerciseCard
                        key={ex.id}
                        ex={ex}
                        day={today}
                        isCompleted={weeklyPlan[today].completed}
                      />
                    ))}
                    <div style={{ marginTop: 40, textAlign: "center" }}>
                      <motion.button
                        disabled={weeklyPlan[today].completed}
                        onClick={() => completeDayWorkout(today)}
                        className="btn-primary"
                        style={{
                          padding: "20px 60px",
                          background: weeklyPlan[today].completed
                            ? "#10b981"
                            : "var(--neon-purple)",
                        }}
                      >
                        {weeklyPlan[today].completed
                          ? "OBJECTIVE SECURED ✓"
                          : "MANIFEST VICTORY"}
                      </motion.button>
                    </div>
                  </div>
                )}
              </MotionCard>,
            )
          : wrapBorder(
              <div key="planner">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                    marginBottom: 32
                  }}
                >
                  <h1
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "2rem",
                      background:
                        "linear-gradient(135deg, var(--neon-purple), var(--neon-cyan))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      fontWeight: 900,
                    }}
                  >
                    THE PLANNER
                  </h1>
                  <div
                    style={{
                      textAlign: "right",
                      fontSize: "1.5rem",
                      fontWeight: 900,
                      color: "var(--neon-gold)",
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    {calculateVolume(
                      weeklyPlan[activeDay].exercises,
                    ).toLocaleString()}{" "}
                    KG VOLUME
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    overflowX: "auto",
                    paddingBottom: 20,
                    marginBottom: 24,
                  }}
                >
                  {days.map((d) => (
                    <button
                      key={d}
                      onClick={() => setActiveDay(d)}
                      style={{
                        padding: "12px 24px",
                        borderRadius: 12,
                        border: "none",
                        background:
                          activeDay === d
                            ? "var(--neon-purple)"
                            : "var(--panel-bg)",
                        color:
                          activeDay === d ? "white" : "var(--text-secondary)",
                        fontWeight: 800,
                        cursor: "pointer",
                      }}
                    >
                      {d.toUpperCase()}
                    </button>
                  ))}
                </div>

                <MotionCard
                  key={activeDay}
                  className="glass-panel"
                  style={{ padding: "32px" }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 15,
                      marginBottom: 30,
                    }}
                  >
                    <span style={{ fontSize: "1.5rem" }}>
                      {MUSCLE_ICONS[weeklyPlan[activeDay].muscle] || "🌀"}
                    </span>
                    <select
                      value={
                        Object.keys(MUSCLE_ICONS).includes(
                          weeklyPlan[activeDay].muscle,
                        )
                          ? weeklyPlan[activeDay].muscle
                          : "Custom"
                      }
                      onChange={(e) => {
                        if (e.target.value !== "Custom")
                          updateDayMuscle(activeDay, e.target.value);
                      }}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "var(--neon-purple)",
                        fontWeight: 800,
                        fontSize: "1.2rem",
                        cursor: "pointer",
                        outline: "none",
                      }}
                    >
                      {Object.keys(MUSCLE_ICONS).map(
                        (m) =>
                          m !== "Custom" && (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ),
                      )}
                      <option value="Custom">Other...</option>
                    </select>
                    {(!Object.keys(MUSCLE_ICONS).includes(
                      weeklyPlan[activeDay].muscle,
                    ) ||
                      weeklyPlan[activeDay].muscle === "Custom") && (
                      <input
                        placeholder="Type muscle..."
                        value={
                          weeklyPlan[activeDay].muscle === "Custom"
                            ? ""
                            : weeklyPlan[activeDay].muscle
                        }
                        onChange={(e) =>
                          updateDayMuscle(activeDay, e.target.value)
                        }
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid var(--neon-purple)40",
                          color: "white",
                          padding: "6px 12px",
                          borderRadius: 8,
                        }}
                      />
                    )}
                  </div>

                  {weeklyPlan[activeDay].exercises.map((ex) => (
                    <ExerciseCard
                      key={ex.id}
                      ex={ex}
                      day={activeDay}
                      isCompleted={false}
                    />
                  ))}

                  {isAdding ? (
                    <form
                      onSubmit={handleAddExercise}
                      style={{
                        background: "rgba(255,255,255,0.02)",
                        border: "1px dashed var(--neon-purple)",
                        borderRadius: 24,
                        padding: "32px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 20,
                      }}
                    >
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "2fr 1fr 1fr 1fr",
                          gap: 15,
                          alignItems: "end",
                        }}
                      >
                        <div style={{ minWidth: "150px" }}>
                          <label
                            style={{
                              fontSize: "0.65rem",
                              color: "var(--text-muted)",
                              display: "block",
                              marginBottom: 8,
                            }}
                          >
                            EXERCISE NAME
                          </label>
                          <input
                            className="input-field"
                            value={newExercise.name}
                            onChange={(e) =>
                              setNewExercise({
                                ...newExercise,
                                name: e.target.value,
                              })
                            }
                            placeholder="e.g. Squat"
                          />
                        </div>
                        <div>
                          <label
                            style={{
                              fontSize: "0.65rem",
                              color: "var(--text-muted)",
                              display: "block",
                              marginBottom: 8,
                            }}
                          >
                            WEIGHT (KG)
                          </label>
                          <input
                            type="number"
                            className="input-field"
                            value={newExercise.weight}
                            onChange={(e) =>
                              setNewExercise({
                                ...newExercise,
                                weight: Number(e.target.value),
                              })
                            }
                          />
                        </div>
                        <div>
                          <label
                            style={{
                              fontSize: "0.65rem",
                              color: "var(--text-muted)",
                              display: "block",
                              marginBottom: 8,
                            }}
                          >
                            SETS
                          </label>
                          <input
                            type="number"
                            className="input-field"
                            value={newExercise.sets}
                            onChange={(e) =>
                              setNewExercise({
                                ...newExercise,
                                sets: Number(e.target.value),
                              })
                            }
                          />
                        </div>
                        <div>
                          <label
                            style={{
                              fontSize: "0.65rem",
                              color: "var(--text-muted)",
                              display: "block",
                              marginBottom: 8,
                            }}
                          >
                            REPS
                          </label>
                          <input
                            type="number"
                            className="input-field"
                            value={newExercise.reps}
                            onChange={(e) =>
                              setNewExercise({
                                ...newExercise,
                                reps: Number(e.target.value),
                              })
                            }
                          />
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          marginTop: 10,
                        }}
                      >
                        <label
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            cursor: "pointer",
                            fontSize: "0.85rem",
                            fontWeight: 900,
                            color: newExercise.autoIncrement
                              ? "var(--neon-purple)"
                              : "var(--text-muted)",
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={newExercise.autoIncrement}
                            onChange={(e) =>
                              setNewExercise({
                                ...newExercise,
                                autoIncrement: e.target.checked,
                              })
                            }
                            style={{ width: 18, height: 18 }}
                          />
                          🔁 ENABLE AUTO INCREMENT
                        </label>

                        <AnimatePresence>
                          {newExercise.autoIncrement && (
                            <motion.div
                              initial={{ opacity: 0, width: 0 }}
                              animate={{ opacity: 1, width: "auto" }}
                              exit={{ opacity: 0, width: 0 }}
                              style={{
                                display: "flex",
                                gap: 10,
                                alignItems: "center",
                                overflow: "hidden",
                              }}
                            >
                              <input
                                type="number"
                                className="input-field"
                                style={{ width: "100px", padding: "10px" }}
                                placeholder="Value"
                                value={newExercise.incrementValue}
                                onChange={(e) =>
                                  setNewExercise({
                                    ...newExercise,
                                    incrementValue: Number(e.target.value),
                                  })
                                }
                              />
                              <select
                                className="input-field"
                                style={{ width: "120px", padding: "10px" }}
                                value={newExercise.incrementType}
                                onChange={(e) =>
                                  setNewExercise({
                                    ...newExercise,
                                    incrementType: e.target.value,
                                  })
                                }
                              >
                                <option value="weight">KG (WEIGHT)</option>
                                <option value="reps">REPS</option>
                                <option value="sets">SETS</option>
                              </select>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <button
                          type="submit"
                          className="btn-primary"
                          style={{ marginLeft: "auto", padding: "15px 40px" }}
                        >
                          ➕ INITIALIZE
                        </button>
                      </div>
                    </form>
                  ) : (
                    <button
                      onClick={() => setIsAdding(true)}
                      style={{
                        width: "100%",
                        border: "2px dashed rgba(168, 85, 247, 0.3)",
                        background: "transparent",
                        color: "var(--neon-purple)",
                        padding: "20px",
                        borderRadius: 20,
                        fontWeight: 800,
                        cursor: "pointer",
                        marginTop: 15,
                      }}
                    >
                      ➕ CONSTRUCT NEW OBJECTIVE
                    </button>
                  )}
                </MotionCard>
              </div>,
            )}
      </AnimatePresence>
    </div>
  );
}
