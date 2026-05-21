"use client";
import { useState, useEffect } from "react";
import {
  CheckCircle2, Circle, Dumbbell, UtensilsCrossed, Clock,
  Calendar, ChevronDown, ChevronUp, Flame, Trophy, TrendingUp, Leaf,
} from "lucide-react";
import { PHASES, EXERCISES_BY_PHASE, WEEKLY_PLAN, RECIPES, FASTING_SCHEDULE } from "@/lib/data";

type CompletedMap = Record<string, boolean>;

function useLocalStorage<T>(key: string, initial: T) {
  const [val, setVal] = useState<T>(initial);
  useEffect(() => {
    try { const s = localStorage.getItem(key); if (s) setVal(JSON.parse(s)); } catch {}
  }, [key]);
  const set = (v: T) => { setVal(v); try { localStorage.setItem(key, JSON.stringify(v)); } catch {} };
  return [val, set] as const;
}

/* Pastel color sets per phase — override lib/data colors inline */
const PHASE_PASTELS = [
  { bg: "#d1fae5", color: "#34d399", text: "#065f46", glow: "rgba(52,211,153,0.25)" },  // 1 mint
  { bg: "#dbeafe", color: "#60a5fa", text: "#1e3a8a", glow: "rgba(96,165,250,0.25)" },  // 2 sky
  { bg: "#ffe4e6", color: "#fb7185", text: "#881337", glow: "rgba(251,113,133,0.25)" }, // 3 rose
  { bg: "#fef3c7", color: "#fbbf24", text: "#78350f", glow: "rgba(251,191,36,0.25)" },  // 4 amber
];

const PhaseIcon = ({ phase }: { phase: number }) => {
  if (phase === 1) return <Leaf size={13} />;
  if (phase === 2) return <TrendingUp size={13} />;
  if (phase === 3) return <Flame size={13} />;
  return <Trophy size={13} />;
};

const TABS = [
  { id: "entreno",  label: "Entrenamiento", icon: <Dumbbell   size={13} /> },
  { id: "recetas",  label: "Recetas",        icon: <UtensilsCrossed size={13} /> },
  { id: "ayuno",    label: "Ayuno 16:8",     icon: <Clock      size={13} /> },
  { id: "progreso", label: "Progreso",       icon: <Calendar   size={13} /> },
] as const;

export default function FitPlan() {
  const [tab,       setTab]       = useState<typeof TABS[number]["id"]>("entreno");
  const [phase,     setPhase]     = useState(1);
  const [completed, setCompleted] = useLocalStorage<CompletedMap>("fitplan_completed", {});
  const [weekDays,  setWeekDays]  = useLocalStorage<Record<string, boolean>>("fitplan_days", {});
  const [openRecipe, setOpenRecipe] = useState<string | null>(null);

  const todayKey  = new Date().toISOString().slice(0, 10);
  const exercises = EXERCISES_BY_PHASE[phase];
  const pastel    = PHASE_PASTELS[(phase - 1) % PHASE_PASTELS.length];

  const toggleEx  = (key: string) => setCompleted({ ...completed, [key]: !completed[key] });
  const toggleDay = (day: string) => {
    const k = `${todayKey}_${day}`;
    setWeekDays({ ...weekDays, [k]: !weekDays[k] });
  };

  const phaseExKeys         = exercises.map((_, i) => `p${phase}_ex${i}`);
  const phaseCompletedCount = phaseExKeys.filter(k => completed[k]).length;
  const phasePct            = Math.round((phaseCompletedCount / exercises.length) * 100);
  const totalDaysCompleted  = Object.values(weekDays).filter(Boolean).length;

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>

      {/* ── Header ── */}
      <header
        className="sticky top-0 z-30 glass"
        style={{ borderBottom: "1.5px solid var(--border-soft)" }}
      >
        <div className="max-w-3xl mx-auto px-5 pt-5 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo pill */}
            <div
              className="w-9 h-9 rounded-2xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #c4b5fd, #a78bfa)", boxShadow: "0 4px 14px rgba(167,139,250,0.4)" }}
            >
              <Dumbbell size={17} color="#fff" />
            </div>
            <div>
              <h1 className="font-display text-xl font-800 tracking-tight" style={{ color: "var(--text)", lineHeight: 1.1 }}>
                FitPlan
              </h1>
              <p className="text-xs font-600" style={{ color: "var(--muted)" }}>12 semanas · Sin gym</p>
            </div>
          </div>

          {/* Streak badge */}
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-2xl font-display font-700"
            style={{ background: "linear-gradient(135deg, #fef3c7, #fde68a)", color: "#78350f", fontSize: 13 }}
          >
            <Flame size={14} color="#f59e0b" />
            {totalDaysCompleted} días
          </div>
        </div>

        {/* Nav tabs */}
        <div className="max-w-3xl mx-auto px-5 py-3 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`tab-btn flex items-center gap-1.5 ${tab === t.id ? "active" : ""}`}
            >
              {t.icon}{t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 fade-up">

        {/* ══════════════════ ENTRENAMIENTO ══════════════════ */}
        {tab === "entreno" && (
          <div>
            {/* Phase selector */}
            <div className="flex gap-2 flex-wrap mb-5">
              {PHASE_PASTELS.map((p, i) => {
                const ph = PHASES[i];
                if (!ph) return null;
                const active = phase === ph.id;
                return (
                  <button
                    key={ph.id}
                    onClick={() => setPhase(ph.id)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-display font-700 transition-all"
                    style={{
                      background:  active ? p.color : p.bg,
                      color:       active ? "#fff"   : p.text,
                      boxShadow:   active ? `0 4px 16px ${p.glow}` : "none",
                      transform:   active ? "translateY(-1px)" : "none",
                    }}
                  >
                    <PhaseIcon phase={ph.id} />
                    {ph.label} · {ph.weeks}
                  </button>
                );
              })}
            </div>

            {/* Progress card */}
            <div className="card p-5 mb-4" style={{ borderColor: pastel.bg }}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-display font-700 text-sm" style={{ color: "var(--text)" }}>Progreso de fase</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                    {phaseCompletedCount} de {exercises.length} ejercicios
                  </p>
                </div>
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center font-display font-800 text-lg"
                  style={{ background: pastel.bg, color: pastel.text, boxShadow: `0 0 0 4px ${pastel.bg}` }}
                >
                  {phasePct}%
                </div>
              </div>
              <div className="h-2.5 rounded-full overflow-hidden" style={{ background: pastel.bg }}>
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${phasePct}%`,
                    background: `linear-gradient(90deg, ${pastel.color}cc, ${pastel.color})`,
                    boxShadow: `0 0 8px ${pastel.glow}`,
                  }}
                />
              </div>
            </div>

            {/* Weekly plan */}
            <p className="font-display font-700 text-xs mb-3 tracking-widest" style={{ color: "var(--muted)" }}>PLAN SEMANAL</p>
            <div className="grid grid-cols-7 gap-2 mb-5">
              {WEEKLY_PLAN.map((d) => {
                const k    = `${todayKey}_${d.day}`;
                const done = !!weekDays[k];
                const dp   = PHASE_PASTELS[WEEKLY_PLAN.indexOf(d) % PHASE_PASTELS.length];
                return (
                  <button
                    key={d.day}
                    onClick={() => toggleDay(d.day)}
                    className="rounded-2xl p-2.5 flex flex-col items-center gap-1.5 transition-all"
                    title={`${d.day} — ${d.focus}`}
                    style={{
                      background: done ? dp.color : "#fff",
                      border:     `2px solid ${done ? dp.color : "var(--border)"}`,
                      boxShadow:  done ? `0 4px 12px ${dp.glow}` : "none",
                      transform:  done ? "translateY(-2px)" : "none",
                    }}
                  >
                    <span className="font-display font-800 text-xs" style={{ color: done ? "#fff" : "var(--muted)" }}>
                      {d.day.slice(0, 2)}
                    </span>
                    {done
                      ? <CheckCircle2 size={13} color="#fff" />
                      : <div className="w-3 h-3 rounded-full" style={{ border: "2px solid var(--border)" }} />
                    }
                  </button>
                );
              })}
            </div>

            {/* Exercise list */}
            <p className="font-display font-700 text-xs mb-3 tracking-widest" style={{ color: "var(--muted)" }}>
              EJERCICIOS — FASE {phase}
            </p>
            <div className="flex flex-col gap-2.5">
              {exercises.map((ex, i) => {
                const key  = `p${phase}_ex${i}`;
                const done = !!completed[key];
                return (
                  <button
                    key={key}
                    onClick={() => toggleEx(key)}
                    className="card p-4 flex items-center gap-4 w-full text-left transition-all"
                    style={{
                      background:   done ? pastel.bg : "#fff",
                      borderColor:  done ? pastel.color + "66" : "var(--border-soft)",
                      transform:    done ? "none" : "none",
                    }}
                  >
                    <div className="flex-shrink-0">
                      {done
                        ? <CheckCircle2 size={22} className="check-pop" style={{ color: pastel.color }} />
                        : <Circle       size={22} style={{ color: "var(--border)" }} />
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className="font-display font-700 text-sm"
                        style={{
                          color:          done ? pastel.text : "var(--text)",
                          textDecoration: done ? "line-through" : "none",
                          opacity:        done ? 0.7 : 1,
                        }}
                      >
                        {ex.name}
                      </p>
                      {ex.note && (
                        <p className="text-xs mt-0.5 font-500" style={{ color: "var(--muted)" }}>{ex.note}</p>
                      )}
                    </div>
                    <div
                      className="text-right flex-shrink-0 px-3 py-2 rounded-xl"
                      style={{ background: done ? pastel.color + "22" : "var(--surface)", minWidth: 72 }}
                    >
                      <p className="font-display font-800 text-sm" style={{ color: pastel.color }}>
                        {ex.sets} × {ex.reps}
                      </p>
                      <p className="text-xs font-500" style={{ color: "var(--muted)" }}>{ex.rest}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {phasePct === 100 && (
              <div
                className="card p-4 mt-4 flex items-center gap-4"
                style={{ background: "linear-gradient(135deg, #d1fae5, #a7f3d0)", borderColor: "#6ee7b7" }}
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "#fff" }}>
                  <Trophy size={22} style={{ color: "#34d399" }} />
                </div>
                <div>
                  <p className="font-display font-800 text-sm" style={{ color: "#065f46" }}>¡Fase completada!</p>
                  <p className="text-xs font-500 mt-0.5" style={{ color: "#047857" }}>
                    Estás listo para avanzar a la siguiente fase.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ══════════════════ RECETAS ══════════════════ */}
        {tab === "recetas" && (
          <div>
            {/* Ingredients */}
            <div className="card p-4 mb-5" style={{ background: "linear-gradient(135deg, #f0fdf4, #dcfce7)", borderColor: "#a7f3d0" }}>
              <p className="font-display font-700 text-sm mb-3" style={{ color: "#065f46" }}>
                🥦 Tus ingredientes disponibles
              </p>
              <div className="flex flex-wrap gap-2">
                {["Chuleta de cerdo", "Papas", "Huevos", "Condimentos", "Pasta", "Arroz"].map(item => (
                  <span
                    key={item}
                    className="badge"
                    style={{ background: "#fff", color: "#065f46", border: "1.5px solid #a7f3d0", fontWeight: 600 }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {RECIPES.map(r => {
                const open = openRecipe === r.id;
                return (
                  <div key={r.id} className="card overflow-hidden">
                    <button
                      className="w-full p-4 flex items-center gap-4 text-left"
                      onClick={() => setOpenRecipe(open ? null : r.id)}
                    >
                      {/* Color dot */}
                      <div
                        className="w-2 h-10 rounded-full flex-shrink-0"
                        style={{ background: r.tagColor + "99" }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span
                            className="badge"
                            style={{ background: r.tagColor + "18", color: r.tagColor }}
                          >
                            {r.tag}
                          </span>
                          <span className="text-xs font-600" style={{ color: "var(--muted)" }}>{r.meal}</span>
                        </div>
                        <p className="font-display font-800 text-base">{r.name}</p>
                        <p className="text-xs font-500 mt-0.5" style={{ color: "var(--muted)" }}>
                          ⏱ {r.time} · 🔥 {r.kcal}
                        </p>
                      </div>
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: "var(--surface)" }}
                      >
                        {open
                          ? <ChevronUp   size={16} style={{ color: "var(--muted)" }} />
                          : <ChevronDown size={16} style={{ color: "var(--muted)" }} />
                        }
                      </div>
                    </button>

                    {open && (
                      <div className="px-4 pb-4 fade-up">
                        <div style={{ height: 1.5, background: "var(--border-soft)", marginBottom: 18 }} />

                        <p className="font-display font-700 text-xs mb-3 tracking-widest" style={{ color: "var(--muted)" }}>
                          INGREDIENTES
                        </p>
                        <div className="grid grid-cols-2 gap-2 mb-5">
                          {r.ingredients.map((ing, i) => (
                            <div
                              key={i}
                              className="rounded-2xl p-3"
                              style={{ background: r.tagColor + "0d", border: `1.5px solid ${r.tagColor}22` }}
                            >
                              <p className="text-xs font-600" style={{ color: r.tagColor + "cc" }}>{ing.qty}</p>
                              <p className="font-display font-700 text-sm mt-0.5">{ing.name}</p>
                            </div>
                          ))}
                        </div>

                        <p className="font-display font-700 text-xs mb-3 tracking-widest" style={{ color: "var(--muted)" }}>
                          PREPARACIÓN
                        </p>
                        <div className="flex flex-col gap-3.5 mb-5">
                          {r.steps.map((s, i) => (
                            <div key={i} className="flex gap-3">
                              <div
                                className="w-6 h-6 rounded-xl flex items-center justify-center flex-shrink-0 font-display font-800 text-xs"
                                style={{ background: r.tagColor + "20", color: r.tagColor }}
                              >
                                {i + 1}
                              </div>
                              <p className="text-sm font-500 pt-0.5" style={{ color: "var(--text)" }}>{s}</p>
                            </div>
                          ))}
                        </div>

                        <div
                          className="rounded-2xl p-4 flex gap-3"
                          style={{ background: "#fefce8", border: "1.5px solid #fde68a" }}
                        >
                          <span className="text-lg flex-shrink-0">💡</span>
                          <p className="text-sm font-500" style={{ color: "#713f12" }}>{r.tip}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ══════════════════ AYUNO ══════════════════ */}
        {tab === "ayuno" && (
          <div>
            {/* Hero card */}
            <div
              className="card p-5 mb-4"
              style={{ background: "linear-gradient(135deg, #dbeafe 0%, #ede9fe 100%)", borderColor: "#c4b5fd" }}
            >
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: "#fff", boxShadow: "0 4px 16px rgba(99,91,255,0.2)" }}
                >
                  <Clock size={24} style={{ color: "var(--purple)" }} />
                </div>
                <div>
                  <p className="font-display font-800 text-xl" style={{ color: "var(--purple-dark)" }}>Ayuno 16:8</p>
                  <p className="text-sm font-600" style={{ color: "var(--muted)" }}>16 h ayuno · 8 h ventana de comida</p>
                </div>
              </div>

              <div className="flex flex-col">
                {FASTING_SCHEDULE.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className="w-3.5 h-3.5 rounded-full mt-1 flex-shrink-0"
                        style={{
                          background: item.isFast ? "#c4b5fd" : "var(--green)",
                          boxShadow:  item.isFast ? "none" : "0 0 0 3px rgba(52,211,153,0.25)",
                        }}
                      />
                      {i < FASTING_SCHEDULE.length - 1 && (
                        <div className="w-0.5 flex-1 my-1" style={{ background: "rgba(99,91,255,0.15)" }} />
                      )}
                    </div>
                    <div className={`pb-5 ${i === FASTING_SCHEDULE.length - 1 ? "pb-0" : ""}`}>
                      <p className="text-xs font-display font-700" style={{ color: item.isFast ? "var(--purple)" : "var(--green-dark)" }}>
                        {item.time}
                      </p>
                      <p className="font-display font-800 text-sm mt-0.5" style={{ color: item.isFast ? "var(--muted)" : "var(--text)" }}>
                        {item.label}
                      </p>
                      <p className="text-sm font-500" style={{ color: "var(--muted)" }}>{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rules */}
            <div className="card p-5 mb-4">
              <p className="font-display font-800 text-sm mb-4" style={{ color: "var(--text)" }}>Reglas del ayuno</p>
              {[
                { icon: "☕", text: "Café negro, té o agua no rompen el ayuno.", color: "#fef3c7" },
                { icon: "🏃", text: "Entrena dentro de la ventana o justo antes de abrirla.", color: "#dbeafe" },
                { icon: "🍗", text: "La cena post-entreno es tu comida más importante del día.", color: "#d1fae5" },
                { icon: "😴", text: "Duermes la mayor parte del ayuno — es más fácil de lo que parece.", color: "#ede9fe" },
                { icon: "📅", text: "Las primeras 5 días puedes sentir hambre en la mañana. Pasa con el tiempo.", color: "#ffe4e6" },
              ].map((r, i) => (
                <div
                  key={i}
                  className="flex gap-3 p-3 rounded-2xl mb-2 last:mb-0"
                  style={{ background: r.color }}
                >
                  <span className="text-lg flex-shrink-0">{r.icon}</span>
                  <p className="text-sm font-500" style={{ color: "var(--text)" }}>{r.text}</p>
                </div>
              ))}
            </div>

            {/* Weekly meal plan */}
            <div className="card p-5">
              <p className="font-display font-800 text-sm mb-4">Plan semanal de comidas</p>
              {[
                { dia: "Lunes",     c1: "Huevos revueltos con papa",    c2: "Chuleta a la sartén con papa"  },
                { dia: "Martes",    c1: "Pasta con huevo y ajo",         c2: "Arroz con huevo y chuleta"     },
                { dia: "Miércoles", c1: "Tortilla de papa y huevo",      c2: "Chuleta con pasta al ajo"      },
                { dia: "Jueves",    c1: "Huevos revueltos con papa",    c2: "Arroz con huevo y chuleta"     },
                { dia: "Viernes",   c1: "Pasta con huevo y ajo",         c2: "Chuleta a la sartén con papa"  },
                { dia: "Sábado",    c1: "Tortilla de papa y huevo",      c2: "Chuleta con pasta al ajo"      },
                { dia: "Domingo",   c1: "Arroz con huevo y chuleta",    c2: "Huevos revueltos con papa"     },
              ].map((d, i) => (
                <div
                  key={i}
                  className="flex gap-4 py-3"
                  style={{ borderBottom: i < 6 ? "1.5px solid var(--border-soft)" : "none" }}
                >
                  <p
                    className="font-display font-800 text-sm flex-shrink-0 w-24 pt-0.5"
                    style={{ color: PHASE_PASTELS[i % 4].color }}
                  >
                    {d.dia}
                  </p>
                  <div>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: 12 }}>☀️</span>
                      <p className="text-xs font-500" style={{ color: "var(--text)" }}>
                        <span style={{ color: "var(--muted)" }}>12 pm — </span>{d.c1}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span style={{ fontSize: 12 }}>🌙</span>
                      <p className="text-xs font-500" style={{ color: "var(--text)" }}>
                        <span style={{ color: "var(--muted)" }}>7:30 pm — </span>{d.c2}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══════════════════ PROGRESO ══════════════════ */}
        {tab === "progreso" && (
          <div>
            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                { label: "Días",       value: totalDaysCompleted,                                   p: PHASE_PASTELS[0] },
                { label: "Ejercicios", value: Object.values(completed).filter(Boolean).length,      p: PHASE_PASTELS[2] },
                { label: "Fase",       value: phase,                                                p: PHASE_PASTELS[3] },
              ].map((s, i) => (
                <div
                  key={i}
                  className="card p-4 text-center"
                  style={{ background: s.p.bg, borderColor: s.p.color + "44" }}
                >
                  <p
                    className="font-display font-900 text-4xl"
                    style={{ color: s.p.color, lineHeight: 1.1 }}
                  >
                    {s.value}
                  </p>
                  <p className="text-xs font-700 mt-1.5" style={{ color: s.p.text }}>{s.label}</p>
                </div>
              ))}
            </div>

            {/* Phase progress */}
            <div className="card p-5 mb-4">
              <p className="font-display font-800 text-sm mb-5">Progreso por fase</p>
              {PHASE_PASTELS.map((p, i) => {
                const ph = PHASES[i];
                if (!ph) return null;
                const exs   = EXERCISES_BY_PHASE[ph.id];
                const keys  = exs.map((_, j) => `p${ph.id}_ex${j}`);
                const count = keys.filter(k => completed[k]).length;
                const pct   = Math.round((count / exs.length) * 100);
                return (
                  <div key={ph.id} className="mb-5 last:mb-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="badge"
                          style={{ background: p.bg, color: p.text }}
                        >
                          {ph.label}
                        </span>
                        <span className="text-xs font-600" style={{ color: "var(--muted)" }}>{ph.weeks}</span>
                      </div>
                      <span className="font-display font-800 text-sm" style={{ color: p.color }}>{pct}%</span>
                    </div>
                    <div className="h-3 rounded-full overflow-hidden" style={{ background: p.bg }}>
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${pct}%`,
                          background: `linear-gradient(90deg, ${p.color}bb, ${p.color})`,
                          boxShadow: `0 0 8px ${p.glow}`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Weekly calendar */}
            <div className="card p-5 mb-4">
              <div className="flex items-center justify-between mb-4">
                <p className="font-display font-800 text-sm">Días de esta semana</p>
                <p className="text-xs font-600" style={{ color: "var(--muted)" }}>Toca para marcar</p>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {WEEKLY_PLAN.map((d, idx) => {
                  const k      = `${todayKey}_${d.day}`;
                  const done   = !!weekDays[k];
                  const dp     = PHASE_PASTELS[idx % PHASE_PASTELS.length];
                  const isRest = d.type === "Descanso";
                  return (
                    <button
                      key={d.day}
                      onClick={() => toggleDay(d.day)}
                      className="rounded-2xl p-2.5 flex flex-col items-center gap-1.5 transition-all"
                      style={{
                        background:  done ? dp.color : dp.bg,
                        opacity:     isRest && !done ? 0.5 : 1,
                        boxShadow:   done ? `0 4px 12px ${dp.glow}` : "none",
                        transform:   done ? "translateY(-2px)" : "none",
                      }}
                    >
                      <span className="font-display font-800 text-xs" style={{ color: done ? "#fff" : dp.text }}>
                        {d.day.slice(0, 2)}
                      </span>
                      <span style={{ fontSize: 11 }}>
                        {isRest ? "💤" : done ? "✓" : "○"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reset */}
            <button
              onClick={() => {
                if (confirm("¿Resetear todo el progreso?")) {
                  setCompleted({});
                  setWeekDays({});
                }
              }}
              className="w-full card p-3 text-center text-sm font-display font-700 transition-all"
              style={{ color: "#fb7185", background: "#fff1f2", borderColor: "#fecdd3" }}
            >
              🗑 Resetear progreso
            </button>
          </div>
        )}
      </main>
    </div>
  );
}