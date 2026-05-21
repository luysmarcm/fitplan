export const PHASES = [
  { id: 1, label: "Base",        weeks: "Sem 1–3",   color: "#16a34a", bg: "#dcfce7", text: "#14532d" },
  { id: 2, label: "Volumen",     weeks: "Sem 4–6",   color: "#7c3aed", bg: "#ede9fe", text: "#4c1d95" },
  { id: 3, label: "Intensidad",  weeks: "Sem 7–9",   color: "#2563eb", bg: "#dbeafe", text: "#1e3a8a" },
  { id: 4, label: "Rendimiento", weeks: "Sem 10–12", color: "#d97706", bg: "#fef3c7", text: "#78350f" },
];

export type Exercise = {
  name: string; sets: string; reps: string; rest: string; note?: string;
};

export const EXERCISES_BY_PHASE: Record<number, Exercise[]> = {
  1: [
    { name: "Sentadillas",       sets: "3", reps: "12 rep",     rest: "60 seg" },
    { name: "Zancadas",          sets: "3", reps: "10 c/u",     rest: "60 seg" },
    { name: "Puente de glúteos", sets: "3", reps: "15 rep",     rest: "45 seg" },
    { name: "Flexiones",         sets: "3", reps: "8 rep",      rest: "60 seg", note: "En rodillas si necesitas" },
    { name: "Remo con mochila",  sets: "3", reps: "12 rep",     rest: "60 seg" },
    { name: "Plancha",           sets: "3", reps: "20 seg",     rest: "45 seg" },
    { name: "Escaladores",       sets: "3", reps: "30 seg",     rest: "45 seg", note: "Ritmo lento" },
    { name: "Cardio (marcha)",   sets: "1", reps: "20–30 min",  rest: "—" },
  ],
  2: [
    { name: "Sentadillas",       sets: "4", reps: "12 rep",     rest: "60 seg" },
    { name: "Zancadas",          sets: "4", reps: "10 c/u",     rest: "60 seg" },
    { name: "Puente de glúteos", sets: "4", reps: "15 rep",     rest: "45 seg", note: "Pausa 1 seg arriba" },
    { name: "Flexiones",         sets: "4", reps: "8 rep",      rest: "60 seg", note: "Intenta versión completa" },
    { name: "Remo con mochila",  sets: "4", reps: "12 rep",     rest: "60 seg", note: "Añade libros" },
    { name: "Plancha",           sets: "4", reps: "25 seg",     rest: "45 seg" },
    { name: "Escaladores",       sets: "4", reps: "35 seg",     rest: "45 seg" },
    { name: "Cardio",            sets: "1", reps: "30 min",     rest: "—", note: "Ritmo sostenido" },
  ],
  3: [
    { name: "Sentadillas",       sets: "4", reps: "15 rep",     rest: "60 seg", note: "Pausa 2 seg en el fondo" },
    { name: "Zancadas",          sets: "4", reps: "12 c/u",     rest: "60 seg", note: "Con mochila" },
    { name: "Puente de glúteos", sets: "4", reps: "15 rep",     rest: "45 seg", note: "Versión unilateral" },
    { name: "Flexiones",         sets: "4", reps: "12 rep",     rest: "60 seg", note: "Versión completa" },
    { name: "Remo con mochila",  sets: "4", reps: "12 rep",     rest: "60 seg", note: "Más peso" },
    { name: "Plancha",           sets: "4", reps: "35 seg",     rest: "45 seg" },
    { name: "Escaladores",       sets: "4", reps: "40 seg",     rest: "45 seg", note: "Ritmo medio-rápido" },
    { name: "Cardio intervalos", sets: "6", reps: "40/20 seg",  rest: "Entre rondas" },
  ],
  4: [
    { name: "Sentadillas + salto",  sets: "4", reps: "15 + 5 saltos", rest: "75 seg", note: "Saltos al final" },
    { name: "Zancadas",             sets: "4", reps: "12 c/u",        rest: "60 seg", note: "Con peso añadido" },
    { name: "Puente unilateral",    sets: "4", reps: "12 c/u",        rest: "45 seg" },
    { name: "Flexiones lentas",     sets: "4", reps: "12 rep",        rest: "60 seg", note: "3 seg bajando" },
    { name: "Remo + rotación",      sets: "4", reps: "10 rep",        rest: "60 seg", note: "Giro de tronco" },
    { name: "Plancha toque hombro", sets: "4", reps: "45 seg",        rest: "45 seg" },
    { name: "Burpees completos",    sets: "4", reps: "12 rep",        rest: "75 seg", note: "Con salto" },
    { name: "Cardio intervalos",    sets: "8", reps: "40/20 seg",     rest: "2 min al final" },
  ],
};

export const WEEKLY_PLAN = [
  { day: "Lunes",     type: "Cardio",   focus: "Cardio suave + movilidad",    color: "#2563eb", bg: "#dbeafe" },
  { day: "Martes",    type: "Fuerza",   focus: "Tren inferior",               color: "#7c3aed", bg: "#ede9fe" },
  { day: "Miércoles", type: "Fuerza",   focus: "Tren superior",               color: "#7c3aed", bg: "#ede9fe" },
  { day: "Jueves",    type: "Descanso", focus: "Descanso activo",             color: "#78716c", bg: "#f5f5f4" },
  { day: "Viernes",   type: "Full body",focus: "Full body + cardio",           color: "#d97706", bg: "#fef3c7" },
  { day: "Sábado",    type: "Cardio",   focus: "Cardio largo + movilidad",    color: "#2563eb", bg: "#dbeafe" },
  { day: "Domingo",   type: "Descanso", focus: "Descanso total",              color: "#78716c", bg: "#f5f5f4" },
];

export type Recipe = {
  id: string; name: string; time: string; kcal: string; meal: string;
  tag: string; tagColor: string;
  ingredients: { name: string; qty: string }[];
  steps: string[];
  tip: string;
};

export const RECIPES: Recipe[] = [
  {
    id: "r1", name: "Chuleta a la sartén con papa",
    time: "25 min", kcal: "~500 kcal", meal: "Almuerzo o cena",
    tag: "Proteína + carbos", tagColor: "#16a34a",
    ingredients: [
      { name: "Chuleta de cerdo", qty: "1 pieza (200 g)" },
      { name: "Papa", qty: "1 mediana" },
      { name: "Ajo en polvo", qty: "al gusto" },
      { name: "Sal y pimienta", qty: "al gusto" },
      { name: "Aceite", qty: "1 cda" },
    ],
    steps: [
      "Corta la papa en cubos, salpimienta y hornea a 200 °C por 20 min o cocina en sartén tapada.",
      "Seca la chuleta con papel. Sazona con sal, pimienta y ajo en polvo.",
      "Calienta la sartén a fuego alto. Cocina la chuleta 3–4 min por lado sin moverla.",
      "Baja el fuego, tapa y deja 2 min más para terminar la cocción.",
      "Sirve con las papas. Opcionalmente añade un huevo frito encima.",
    ],
    tip: "La costra se forma sola — si la chuleta se pega, aún no está lista. Espera a que se suelte.",
  },
  {
    id: "r2", name: "Arroz con huevo y chuleta",
    time: "20 min", kcal: "~480 kcal", meal: "Almuerzo",
    tag: "Carbos + proteína", tagColor: "#7c3aed",
    ingredients: [
      { name: "Arroz cocido", qty: "1 taza" },
      { name: "Chuleta de cerdo", qty: "1 pieza" },
      { name: "Huevos", qty: "2" },
      { name: "Condimentos", qty: "ajo, sal, comino" },
      { name: "Aceite", qty: "1 cda" },
    ],
    steps: [
      "Cocina y desmenuza la chuleta con tenedor. Reserva.",
      "Saltea el arroz cocido en sartén con aceite 2 min a fuego alto.",
      "Empuja el arroz a un lado, bate los huevos y cocínalos en el espacio libre.",
      "Mezcla todo: arroz + huevo + chuleta desmenuzada.",
      "Condimenta con ajo, sal y comino. Sirve caliente.",
    ],
    tip: "El arroz del día anterior funciona mejor — queda suelto y no se apelotona.",
  },
  {
    id: "r3", name: "Pasta con huevo y ajo",
    time: "15 min", kcal: "~420 kcal", meal: "Romper el ayuno",
    tag: "Carbos rápidos", tagColor: "#2563eb",
    ingredients: [
      { name: "Pasta", qty: "80 g (seca)" },
      { name: "Huevos", qty: "2" },
      { name: "Ajo", qty: "2 dientes" },
      { name: "Sal y pimienta", qty: "al gusto" },
      { name: "Aceite de oliva", qty: "1 cda" },
    ],
    steps: [
      "Cocina la pasta en agua con sal. Reserva ½ taza del agua de cocción.",
      "Dora el ajo en aceite a fuego medio-bajo.",
      "Apaga el fuego, añade la pasta escurrida y mezcla con el ajo.",
      "Bate los huevos con sal, vierte sobre la pasta fuera del fuego y mezcla rápido.",
      "Añade agua de cocción si queda seco. Sirve de inmediato.",
    ],
    tip: "Fuego apagado al añadir el huevo — el calor residual lo cocina sin que quede seco.",
  },
  {
    id: "r4", name: "Huevos revueltos con papa",
    time: "15 min", kcal: "~350 kcal", meal: "Primera comida",
    tag: "Proteína", tagColor: "#d97706",
    ingredients: [
      { name: "Huevos", qty: "3" },
      { name: "Papa", qty: "1 pequeña" },
      { name: "Sal y pimienta", qty: "al gusto" },
      { name: "Aceite", qty: "1 cda" },
    ],
    steps: [
      "Pela y corta la papa en cubos pequeños. Cocina en sartén tapada con aceite 8–10 min.",
      "Bate los huevos con sal y pimienta.",
      "Vierte los huevos sobre las papas a fuego medio-alto.",
      "Revuelve suavemente. Retira del fuego cuando aún se ven ligeramente húmedos.",
      "El calor residual termina de cocinarlos. Sirve inmediatamente.",
    ],
    tip: "Retira del fuego cuando parecen un poco crudos — se terminan solos en el plato.",
  },
  {
    id: "r5", name: "Chuleta con pasta al ajo",
    time: "25 min", kcal: "~550 kcal", meal: "Cena post-entreno",
    tag: "Post-entreno", tagColor: "#16a34a",
    ingredients: [
      { name: "Chuleta de cerdo", qty: "1 pieza (200 g)" },
      { name: "Pasta", qty: "80 g" },
      { name: "Ajo", qty: "2 dientes" },
      { name: "Sal y pimienta", qty: "al gusto" },
      { name: "Aceite", qty: "1 cda" },
    ],
    steps: [
      "Cocina la pasta en agua con sal. Reserva.",
      "Sazona y cocina la chuleta en sartén caliente 3–4 min por lado.",
      "En la misma sartén, dora el ajo picado 1 min con los jugos de la carne.",
      "Añade la pasta y mezcla para que absorba los sabores.",
      "Sirve la pasta como base y la chuleta encima.",
    ],
    tip: "La cena ideal post-entreno: proteína para recuperar músculo + carbos para reponer energía.",
  },
  {
    id: "r6", name: "Tortilla de papa y huevo",
    time: "20 min", kcal: "~400 kcal", meal: "Almuerzo o cena",
    tag: "Proteína", tagColor: "#d97706",
    ingredients: [
      { name: "Huevos", qty: "3" },
      { name: "Papa", qty: "1 mediana" },
      { name: "Sal", qty: "al gusto" },
      { name: "Aceite", qty: "1.5 cda" },
    ],
    steps: [
      "Pela y corta la papa en rodajas finas. Fríe en aceite a fuego medio 8 min.",
      "Bate los huevos con sal. Añade las papas y mezcla.",
      "Vierte la mezcla en sartén con aceite a fuego medio. Cocina 3–4 min.",
      "Con un plato plano, voltea la tortilla y cocina el otro lado 2–3 min.",
      "Sirve caliente o fría — está buena de las dos formas.",
    ],
    tip: "Dura 2 días en nevera. Perfecta para preparar con anticipación.",
  },
];

export const FASTING_SCHEDULE = [
  { time: "12:00 pm", label: "Romper el ayuno",  detail: "Primera comida — carbos + proteína",   isFast: false },
  { time: "3:30 pm",  label: "Snack opcional",   detail: "Huevo duro o nueces",                  isFast: false },
  { time: "5:00 pm",  label: "Entreno",          detail: "Tu sesión de 45–60 min",               isFast: false },
  { time: "7:30 pm",  label: "Cena post-entreno",detail: "Chuleta + arroz o pasta",              isFast: false },
  { time: "8:00 pm",  label: "Cierre",           detail: "Solo agua, café o té hasta las 12 pm", isFast: true  },
];