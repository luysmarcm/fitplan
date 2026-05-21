"use client";
import { useState, useEffect } from "react";
import { CheckCircle2, Circle, Dumbbell, UtensilsCrossed, Clock, Calendar, ChevronDown, ChevronUp, Flame, Trophy, TrendingUp, Leaf } from "lucide-react";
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

const PhaseIcon = ({ phase }: { phase: number }) => {
  if (phase === 1) return <Leaf size={14} />;
  if (phase === 2) return <TrendingUp size={14} />;
  if (phase === 3) return <Flame size={14} />;
  return <Trophy size={14} />;
};

export default function FitPlan() {
  const [tab, setTab] = useState<"entreno" | "recetas" | "ayuno" | "progreso">("entreno");
  const [phase, setPhase] = useState(1);
  const [completed, setCompleted] = useLocalStorage<CompletedMap>("fitplan_completed", {});
  const [weekDays, setWeekDays] = useLocalStorage<Record<string, boolean>>("fitplan_days", {});
  const [openRecipe, setOpenRecipe] = useState<string | null>(null);

  const todayKey = new Date().toISOString().slice(0, 10);
  const exercises = EXERCISES_BY_PHASE[phase];

  const toggleEx = (key: string) => {
    setCompleted({ ...completed, [key]: !completed[key] });
  };

  const toggleDay = (day: string) => {
    const k = `${todayKey}_${day}`;
    setWeekDays({ ...weekDays, [k]: !weekDays[k] });
  };

  const phaseExKeys = exercises.map((_, i) => `p${phase}_ex${i}`);
  const phaseCompletedCount = phaseExKeys.filter(k => completed[k]).length;
  const phasePct = Math.round((phaseCompletedCount / exercises.length) * 100);

  const totalDaysCompleted = Object.values(weekDays).filter(Boolean).length;

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      {/* Header */}
      <header className="sticky top-0 z-30" style={{ background: "rgba(250,250,249,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
              FitPlan
            </h1>
            <p className="text-xs" style={{ color: "var(--muted)", fontFamily: "var(--font-body)" }}>12 semanas · Sin gym</p>
          </div>
          <div className="flex items-center gap-2 text-sm" style={{ color: "var(--muted)" }}>
            <span className="font-display font-600 text-base" style={{ color: "var(--green)" }}>{totalDaysCompleted}</span>
            <span style={{ fontFamily: "var(--font-body)" }}>días completados</span>
          </div>
        </div>
        {/* Nav */}
        <div className="max-w-3xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {[
            { id: "entreno",  label: "Entrenamiento", icon: <Dumbbell size={13} /> },
            { id: "recetas",  label: "Recetas",        icon: <UtensilsCrossed size={13} /> },
            { id: "ayuno",    label: "Ayuno 16:8",     icon: <Clock size={13} /> },
            { id: "progreso", label: "Progreso",       icon: <Calendar size={13} /> },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={`tab-btn flex items-center gap-1.5 whitespace-nowrap ${tab === t.id ? "active" : ""}`}
            >
              {t.icon}{t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 fade-up">

        {/* ─── ENTRENAMIENTO ─── */}
        {tab === "entreno" && (
          <div>
            {/* Phase selector */}
            <div className="flex gap-2 flex-wrap mb-5">
              {PHASES.map(p => (
                <button
                  key={p.id}
                  onClick={() => setPhase(p.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-display font-600 transition-all"
                  style={{
                    background: phase === p.id ? p.color : p.bg,
                    color: phase === p.id ? "#fff" : p.text,
                    border: `1.5px solid ${phase === p.id ? p.color : "transparent"}`,
                  }}
                >
                  <PhaseIcon phase={p.id} />
                  {p.label} · {p.weeks}
                </button>
              ))}
            </div>

            {/* Progress bar */}
            <div className="card p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-display font-600 text-sm">Progreso de fase</span>
                <span className="font-display font-700 text-lg" style={{ color: PHASES[phase-1].color }}>
                  {phasePct}%
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: PHASES[phase-1].bg }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${phasePct}%`, background: PHASES[phase-1].color }}
                />
              </div>
              <p className="text-xs mt-2" style={{ color: "var(--muted)" }}>
                {phaseCompletedCount} de {exercises.length} ejercicios marcados
              </p>
            </div>

            {/* Weekly plan */}
            <p className="font-display font-600 text-sm mb-3" style={{ color: "var(--muted)" }}>PLAN SEMANAL</p>
            <div className="grid grid-cols-7 gap-1.5 mb-5">
              {WEEKLY_PLAN.map((d) => {
                const k = `${todayKey}_${d.day}`;
                const done = !!weekDays[k];
                return (
                  <button
                    key={d.day}
                    onClick={() => toggleDay(d.day)}
                    className="rounded-xl p-2 flex flex-col items-center gap-1 transition-all"
                    style={{
                      background: done ? d.color : d.bg,
                      border: `1.5px solid ${done ? d.color : "transparent"}`,
                    }}
                    title={`${d.day} — ${d.focus}`}
                  >
                    <span className="font-display font-700 text-xs" style={{ color: done ? "#fff" : d.color }}>
                      {d.day.slice(0, 2)}
                    </span>
                    {done && <CheckCircle2 size={12} color="#fff" />}
                  </button>
                );
              })}
            </div>

            {/* Exercise list */}
            <p className="font-display font-600 text-sm mb-3" style={{ color: "var(--muted)" }}>EJERCICIOS — FASE {phase}</p>
            <div className="flex flex-col gap-2">
              {exercises.map((ex, i) => {
                const key = `p${phase}_ex${i}`;
                const done = !!completed[key];
                return (
                  <button
                    key={key}
                    onClick={() => toggleEx(key)}
                    className="card p-4 flex items-center gap-4 w-full text-left transition-all"
                    style={{ background: done ? "#f0fdf4" : undefined, borderColor: done ? "#bbf7d0" : undefined }}
                  >
                    <div className="flex-shrink-0">
                      {done
                        ? <CheckCircle2 size={22} className="check-pop" style={{ color: "var(--green)" }} />
                        : <Circle size={22} style={{ color: "#d6d3d1" }} />
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-600 text-sm" style={{ color: done ? "var(--green-dark)" : "var(--text)", textDecoration: done ? "line-through" : "none" }}>
                        {ex.name}
                      </p>
                      {ex.note && <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{ex.note}</p>}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-display font-700 text-sm" style={{ color: PHASES[phase-1].color }}>
                        {ex.sets} × {ex.reps}
                      </p>
                      <p className="text-xs" style={{ color: "var(--muted)" }}>descanso {ex.rest}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {phasePct === 100 && (
              <div className="card p-4 mt-4 flex items-center gap-3" style={{ background: "#f0fdf4", borderColor: "#bbf7d0" }}>
                <Trophy size={24} style={{ color: "var(--green)" }} />
                <div>
                  <p className="font-display font-700 text-sm" style={{ color: "var(--green-dark)" }}>¡Fase completada!</p>
                  <p className="text-xs" style={{ color: "var(--green)" }}>Estás listo para avanzar a la siguiente fase.</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ─── RECETAS ─── */}
        {tab === "recetas" && (
          <div>
            <div className="card p-4 mb-5" style={{ background: "#f0fdf4", borderColor: "#bbf7d0" }}>
              <p className="font-display font-600 text-sm" style={{ color: "var(--green-dark)" }}>Tus ingredientes</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {["Chuleta de cerdo","Papas","Huevos","Condimentos","Pasta","Arroz"].map(i => (
                  <span key={i} className="badge" style={{ background: "#dcfce7", color: "#14532d" }}>{i}</span>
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
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="badge" style={{ background: r.tagColor + "22", color: r.tagColor }}>{r.tag}</span>
                          <span className="text-xs" style={{ color: "var(--muted)" }}>{r.meal}</span>
                        </div>
                        <p className="font-display font-700 text-base">{r.name}</p>
                        <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                          {r.time} · {r.kcal}
                        </p>
                      </div>
                      {open ? <ChevronUp size={18} style={{ color: "var(--muted)", flexShrink: 0 }} /> : <ChevronDown size={18} style={{ color: "var(--muted)", flexShrink: 0 }} />}
                    </button>

                    {open && (
                      <div className="px-4 pb-4 fade-up">
                        <div style={{ height: 1, background: "var(--border)", marginBottom: 16 }} />

                        <p className="font-display font-600 text-xs mb-2" style={{ color: "var(--muted)", letterSpacing: "0.06em" }}>INGREDIENTES</p>
                        <div className="grid grid-cols-2 gap-2 mb-4">
                          {r.ingredients.map((ing, i) => (
                            <div key={i} className="rounded-xl p-3" style={{ background: "var(--surface)" }}>
                              <p className="text-xs" style={{ color: "var(--muted)" }}>{ing.qty}</p>
                              <p className="font-display font-600 text-sm">{ing.name}</p>
                            </div>
                          ))}
                        </div>

                        <p className="font-display font-600 text-xs mb-2" style={{ color: "var(--muted)", letterSpacing: "0.06em" }}>PREPARACIÓN</p>
                        <div className="flex flex-col gap-3 mb-4">
                          {r.steps.map((s, i) => (
                            <div key={i} className="flex gap-3">
                              <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 font-display font-700 text-xs"
                                style={{ background: r.tagColor + "22", color: r.tagColor }}>
                                {i + 1}
                              </div>
                              <p className="text-sm pt-0.5" style={{ color: "var(--text)" }}>{s}</p>
                            </div>
                          ))}
                        </div>

                        <div className="rounded-xl p-3 flex gap-2" style={{ background: "#fef9c3", borderLeft: "3px solid #eab308" }}>
                          <span className="text-base flex-shrink-0">💡</span>
                          <p className="text-sm" style={{ color: "#713f12" }}>{r.tip}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── AYUNO ─── */}
        {tab === "ayuno" && (
          <div>
            <div className="card p-5 mb-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "#dbeafe" }}>
                  <Clock size={22} style={{ color: "#2563eb" }} />
                </div>
                <div>
                  <p className="font-display font-700 text-lg">Ayuno 16:8</p>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>16 h ayuno · 8 h ventana de comida</p>
                </div>
              </div>

              <div className="flex flex-col">
                {FASTING_SCHEDULE.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
                        style={{ background: item.isFast ? "#d6d3d1" : "var(--green)", border: `2px solid ${item.isFast ? "#a8a29e" : "var(--green)"}` }} />
                      {i < FASTING_SCHEDULE.length - 1 && (
                        <div className="w-0.5 flex-1 my-1" style={{ background: "var(--border)" }} />
                      )}
                    </div>
                    <div className={`pb-5 ${i === FASTING_SCHEDULE.length - 1 ? "pb-0" : ""}`}>
                      <p className="text-xs font-display font-600" style={{ color: "var(--muted)" }}>{item.time}</p>
                      <p className="font-display font-700 text-sm mt-0.5" style={{ color: item.isFast ? "var(--muted)" : "var(--text)" }}>{item.label}</p>
                      <p className="text-sm" style={{ color: "var(--muted)" }}>{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-4 mb-3" style={{ background: "#f0fdf4", borderColor: "#bbf7d0" }}>
              <p className="font-display font-700 text-sm mb-3" style={{ color: "var(--green-dark)" }}>Reglas del ayuno</p>
              {[
                { icon: "☕", text: "Café negro, té o agua no rompen el ayuno." },
                { icon: "🏃", text: "Entrena dentro de la ventana o justo antes de abrirla." },
                { icon: "🍗", text: "La cena post-entreno es tu comida más importante del día." },
                { icon: "😴", text: "Duermes la mayor parte del ayuno — es más fácil de lo que parece." },
                { icon: "📅", text: "Las primeras 5 días puedes sentir hambre en la mañana. Pasa con el tiempo." },
              ].map((r, i) => (
                <div key={i} className="flex gap-3 mb-2 last:mb-0">
                  <span className="text-base flex-shrink-0">{r.icon}</span>
                  <p className="text-sm" style={{ color: "var(--text)" }}>{r.text}</p>
                </div>
              ))}
            </div>

            <div className="card p-4">
              <p className="font-display font-700 text-sm mb-3">Plan semanal de comidas</p>
              {[
                { dia: "Lunes",     c1: "Huevos revueltos con papa", c2: "Chuleta a la sartén con papa" },
                { dia: "Martes",    c1: "Pasta con huevo y ajo",     c2: "Arroz con huevo y chuleta" },
                { dia: "Miércoles", c1: "Tortilla de papa y huevo",  c2: "Chuleta con pasta al ajo" },
                { dia: "Jueves",    c1: "Huevos revueltos con papa", c2: "Arroz con huevo y chuleta" },
                { dia: "Viernes",   c1: "Pasta con huevo y ajo",     c2: "Chuleta a la sartén con papa" },
                { dia: "Sábado",    c1: "Tortilla de papa y huevo",  c2: "Chuleta con pasta al ajo" },
                { dia: "Domingo",   c1: "Arroz con huevo y chuleta", c2: "Huevos revueltos con papa" },
              ].map((d, i) => (
                <div key={i} className="flex gap-3 py-2.5" style={{ borderBottom: i < 6 ? "1px solid var(--border)" : "none" }}>
                  <p className="font-display font-600 text-sm w-24 flex-shrink-0">{d.dia}</p>
                  <div>
                    <p className="text-xs" style={{ color: "var(--muted)" }}>☀️ 12 pm — {d.c1}</p>
                    <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>🌙 7:30 pm — {d.c2}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── PROGRESO ─── */}
        {tab === "progreso" && (
          <div>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                { label: "Días completados", value: totalDaysCompleted, color: "var(--green)" },
                { label: "Ejercicios hechos", value: Object.values(completed).filter(Boolean).length, color: "var(--purple)" },
                { label: "Fase actual", value: phase, color: "var(--amber)" },
              ].map((s, i) => (
                <div key={i} className="card p-4 text-center">
                  <p className="font-display font-800 text-3xl" style={{ color: s.color }}>{s.value}</p>
                  <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>{s.label}</p>
                </div>
              ))}
            </div>

            {/* Phase progress bars */}
            <div className="card p-4 mb-4">
              <p className="font-display font-700 text-sm mb-4">Progreso por fase</p>
              {PHASES.map(p => {
                const exs = EXERCISES_BY_PHASE[p.id];
                const keys = exs.map((_, i) => `p${p.id}_ex${i}`);
                const count = keys.filter(k => completed[k]).length;
                const pct = Math.round((count / exs.length) * 100);
                return (
                  <div key={p.id} className="mb-4 last:mb-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="badge" style={{ background: p.bg, color: p.text }}>{p.label}</span>
                        <span className="text-xs" style={{ color: "var(--muted)" }}>{p.weeks}</span>
                      </div>
                      <span className="font-display font-700 text-sm" style={{ color: p.color }}>{pct}%</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: p.bg }}>
                      <div className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, background: p.color }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Weekly calendar */}
            <div className="card p-4 mb-4">
              <div className="flex items-center justify-between mb-4">
                <p className="font-display font-700 text-sm">Días de esta semana</p>
                <p className="text-xs" style={{ color: "var(--muted)" }}>Toca para marcar</p>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {WEEKLY_PLAN.map(d => {
                  const k = `${todayKey}_${d.day}`;
                  const done = !!weekDays[k];
                  const isRest = d.type === "Descanso";
                  return (
                    <button
                      key={d.day}
                      onClick={() => toggleDay(d.day)}
                      className="rounded-2xl p-2.5 flex flex-col items-center gap-1 transition-all"
                      style={{
                        background: done ? d.color : d.bg,
                        opacity: isRest && !done ? 0.6 : 1,
                      }}
                    >
                      <span className="font-display font-700 text-xs" style={{ color: done ? "#fff" : d.color }}>
                        {d.day.slice(0, 2)}
                      </span>
                      <span className="text-xs" style={{ color: done ? "rgba(255,255,255,0.8)" : d.color, fontSize: 10 }}>
                        {d.type === "Descanso" ? "💤" : done ? "✓" : "○"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reset */}
            <button
              onClick={() => { if (confirm("¿Resetear todo el progreso?")) { setCompleted({}); setWeekDays({}); } }}
              className="w-full card p-3 text-center text-sm font-display font-600 transition-all hover:bg-red-50"
              style={{ color: "#ef4444" }}
            >
              Resetear progreso
            </button>
          </div>
        )}
      </main>
    </div>
  );
}