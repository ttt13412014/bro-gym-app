// Preguntas para cortar el piloto automático. Texto propio, en rioplatense,
// sobre entrenar, comer, dormir y la constancia. No son citas.

export const REFLEXION_KIND = 'reflexion';
export const NOTIFICATION_TITLE = 'Una pregunta';
export const GAP_MIN = 75;
export const COLLISION_MIN = 3;
export const DEFAULT_PER_DAY = 0;
export const MAX_PER_DAY = 5;
export const DEFAULT_START_MIN = 10 * 60;
export const DEFAULT_END_MIN = 21 * 60 + 30;
export const WINDOW_START_MIN = 6 * 60;
export const WINDOW_END_MIN = 23 * 60 + 30;
export const MIN_SPAN_MIN = 90;
// Bajo el tope de iOS (64 pendientes). Deja lugar al aviso de descanso.
export const PENDING_BUDGET = 56;
export const MAX_ROLLING_DAYS = 14;
export const LEAD_MS = 15_000;

export type ReflexionTag = 'entreno' | 'comida' | 'sueno' | 'constancia' | 'meta';

export type Question = { id: string; tag: ReflexionTag; text: string };

export const QUESTIONS: Question[] = [
  { id: 'q01', tag: 'entreno', text: '¿La serie que viene es la que te cuesta o la que ya tenés resuelta?' },
  { id: 'q02', tag: 'entreno', text: '¿Estás descansando entre series o mirando el teléfono para no volver?' },
  { id: 'q03', tag: 'entreno', text: '¿El peso de hoy lo elegiste vos o lo eligió el miedo?' },
  { id: 'q04', tag: 'entreno', text: '¿Qué ejercicio venís pateando desde hace semanas?' },
  { id: 'q05', tag: 'entreno', text: 'Si cortás la sesión ahora, ¿es porque terminaste o porque te aburriste?' },
  { id: 'q06', tag: 'entreno', text: '¿El RIR que vas a anotar es el de verdad?' },
  { id: 'q07', tag: 'entreno', text: '¿Estás calentando o estás demorando la primera serie pesada?' },
  { id: 'q08', tag: 'entreno', text: '¿Esta repetición suma o la estás regalando?' },
  { id: 'q09', tag: 'entreno', text: '¿Seguís la rutina o la estás negociando serie por serie?' },
  { id: 'q10', tag: 'entreno', text: '¿Qué harías en esta serie si no pudieras bajar el peso?' },
  { id: 'q11', tag: 'entreno', text: '¿Viniste a entrenar o a decir que viniste?' },
  { id: 'q12', tag: 'entreno', text: '¿El descanso que te pusiste alcanza o lo estás estirando?' },
  { id: 'q13', tag: 'comida', text: '¿Esto lo pide el hambre o lo pide la costumbre?' },
  { id: 'q14', tag: 'comida', text: '¿Tu plato de hoy se parece a tu objetivo?' },
  { id: 'q15', tag: 'comida', text: '¿Estás comiendo o estás comiendo mientras hacés otra cosa?' },
  { id: 'q16', tag: 'comida', text: 'Si nadie lo viera, ¿igual elegirías esto ahora?' },
  { id: 'q17', tag: 'comida', text: '¿La proteína de hoy ya está o la dejaste para después?' },
  { id: 'q18', tag: 'comida', text: '¿Tenés hambre, ansiedad o simplemente es la hora?' },
  { id: 'q19', tag: 'comida', text: '¿Este snack te deja entrenar mejor o solo te calla un rato?' },
  { id: 'q20', tag: 'comida', text: '¿Estás tomando agua o esperando a tener sed?' },
  { id: 'q21', tag: 'comida', text: '¿Lo que estás por comer lo elegirías igual mañana a la mañana?' },
  { id: 'q22', tag: 'sueno', text: '¿Este rato de pantalla se lo estás sacando al sueño?' },
  { id: 'q23', tag: 'sueno', text: '¿Estás cansado de entrenar o de haberte acostado tarde?' },
  { id: 'q24', tag: 'sueno', text: 'Si te acostás ahora, ¿qué estarías dejando de verdad?' },
  { id: 'q25', tag: 'sueno', text: '¿Mañana le vas a poder entrar a la sesión con lo que dormiste?' },
  { id: 'q26', tag: 'sueno', text: '¿El sueño lo estás cuidando o lo dejás para cuando se pueda?' },
  { id: 'q27', tag: 'constancia', text: '¿Qué promesa chiquita de hoy sigue sin cumplirse?' },
  { id: 'q28', tag: 'constancia', text: '¿Venís siendo constante o solo intenso cuando te pinta?' },
  { id: 'q29', tag: 'constancia', text: '¿Qué hábito de esta semana se está cayendo sin que lo digas?' },
  { id: 'q30', tag: 'constancia', text: 'Si seguís así treinta días, ¿llegás a donde dijiste?' },
  { id: 'q31', tag: 'constancia', text: '¿La excusa de hoy se la dirías también a un amigo?' },
  { id: 'q32', tag: 'constancia', text: '¿Estás avanzando o solo estás ocupado?' },
  { id: 'q33', tag: 'constancia', text: '¿Qué decisión de hace una hora ya no volverías a tomar?' },
  { id: 'q34', tag: 'constancia', text: '¿Esto que estás haciendo es elección o es inercia?' },
  { id: 'q35', tag: 'meta', text: '¿Esta hora construye el cuerpo que dijiste o solo pasa?' },
  { id: 'q36', tag: 'meta', text: '¿Tu meta de esta semana es concreta o es un después veo?' },
  { id: 'q37', tag: 'meta', text: '¿Estás cuidando el cuerpo o solo exigiéndolo?' },
  { id: 'q38', tag: 'meta', text: '¿Qué parte del plan te da fiaca nombrar?' },
  { id: 'q39', tag: 'meta', text: '¿Esto te acerca a sentirte mejor o solo te distrae?' },
  { id: 'q40', tag: 'meta', text: '¿Estás midiendo cómo vas o lo estás adivinando?' },
  { id: 'q41', tag: 'meta', text: '¿Tu yo de acá a un año agradecería esta hora o la daría por perdida?' },
  { id: 'q42', tag: 'meta', text: '¿En qué momento de hoy dejaste de elegir y seguiste solo?' },
  { id: 'q43', tag: 'entreno', text: '¿El cardio lo estás haciendo o lo estás esquivando otra vez?' },
  { id: 'q44', tag: 'comida', text: '¿Esta comida te recupera del entrenamiento o te lo deshace?' },
  { id: 'q45', tag: 'sueno', text: '¿Dormiste lo suficiente para el peso que pensás mover hoy?' },
  { id: 'q46', tag: 'meta', text: '¿Te estás comparando con el de al lado o con vos de la semana pasada?' },
  { id: 'q47', tag: 'constancia', text: '¿Qué te duele de verdad y qué estás usando de excusa?' },
  { id: 'q48', tag: 'entreno', text: 'Si hoy fuera tu única sesión de la semana, ¿la darías así?' },
];

export type Prefs = { perDay: number; startMin: number; endMin: number };

export const DEFAULT_PREFS: Prefs = {
  perDay: DEFAULT_PER_DAY,
  startMin: DEFAULT_START_MIN,
  endMin: DEFAULT_END_MIN,
};

export function clampPrefs(input: Partial<Prefs> | null | undefined): Prefs {
  const rawDay = input?.perDay;
  let perDay = typeof rawDay === 'number' && Number.isFinite(rawDay) ? Math.round(rawDay) : DEFAULT_PER_DAY;
  perDay = Math.min(MAX_PER_DAY, Math.max(0, perDay));
  const snap = (m: number | undefined, fallback: number) => {
    if (typeof m !== 'number' || !Number.isFinite(m)) return fallback;
    return Math.round(m / 30) * 30;
  };
  let start = snap(input?.startMin, DEFAULT_START_MIN);
  let end = snap(input?.endMin, DEFAULT_END_MIN);
  start = Math.min(20 * 60, Math.max(WINDOW_START_MIN, start));
  end = Math.min(WINDOW_END_MIN, Math.max(8 * 60, end));
  if (end < start + MIN_SPAN_MIN) end = Math.min(WINDOW_END_MIN, start + MIN_SPAN_MIN);
  if (end < start + MIN_SPAN_MIN) start = Math.max(WINDOW_START_MIN, end - MIN_SPAN_MIN);
  return { perDay, startMin: start, endMin: end };
}

export function formatHm(min: number): string {
  const h = Math.floor(min / 60);
  const mm = min % 60;
  return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export function maxInWindow(startMin: number, endMin: number, gapMin = GAP_MIN): number {
  const span = endMin - startMin;
  if (span < 1 || gapMin < 1) return 0;
  return Math.floor(span / gapMin) + 1;
}

export function effectivePerDay(prefs: Prefs): number {
  if (prefs.perDay <= 0) return 0;
  return Math.min(prefs.perDay, maxInWindow(prefs.startMin, prefs.endMin));
}

export function rollingDays(perDay: number, otherPending: number): number {
  if (perDay <= 0) return 0;
  const room = PENDING_BUDGET - Math.max(0, Math.floor(otherPending));
  if (room < 1) return 0;
  return Math.min(MAX_ROLLING_DAYS, Math.floor(room / perDay));
}

export function questionById(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id);
}

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function dateKeyFromDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function sampleQuestion(seed: string, now = Date.now()): Question {
  const key = dateKeyFromDate(new Date(now));
  const rng = mulberry32(hashString(`${seed}|sample|${key}`));
  const q = QUESTIONS[Math.floor(rng() * QUESTIONS.length)];
  return q ?? QUESTIONS[0]!;
}

export function pickMinutes(
  seed: string, dateKey: string, count: number, startMin: number, endMin: number, gapMin = GAP_MIN,
): number[] {
  if (count <= 0 || endMin <= startMin) return [];
  const span = endMin - startMin;
  const n = Math.min(count, maxInWindow(startMin, endMin, gapMin));
  if (n <= 0) return [];
  const rng = mulberry32(hashString(`${seed}|${dateKey}|min`));
  const points: number[] = [];
  for (let i = 0; i < n; i++) {
    const segStart = startMin + Math.floor((i * span) / n);
    const segEnd = startMin + Math.floor(((i + 1) * span) / n);
    const lo = segStart;
    const hi = Math.max(lo, segEnd - 1);
    points.push(lo + Math.floor(rng() * (hi - lo + 1)));
  }
  points.sort((a, b) => a - b);
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1] ?? startMin;
    if ((points[i] ?? 0) < prev + gapMin) points[i] = prev + gapMin;
  }
  const last = points[points.length - 1] ?? endMin;
  if (last > endMin) {
    const shift = last - endMin;
    for (let i = 0; i < points.length; i++) points[i] = (points[i] ?? endMin) - shift;
  }
  const first = points[0] ?? startMin;
  const tail = points[points.length - 1] ?? endMin;
  if (first < startMin || tail > endMin) {
    if (n === 1) return [startMin + Math.floor(span / 2)];
    const step = Math.floor(span / (n - 1));
    return Array.from({ length: n }, (_, i) => startMin + i * step);
  }
  return points;
}

export type ScheduleSlot = {
  slotId: string;
  at: number;
  questionId: string;
  text: string;
};

export function buildSchedule(input: {
  now: number;
  prefs: Partial<Prefs> | null | undefined;
  seed: string;
  occupied?: number[];
  days: number;
  previous?: { slotId: string; questionId: string }[];
  recentIds?: string[];
  leadMs?: number;
}): { slots: ScheduleSlot[]; recentIds: string[] } {
  const prefs = clampPrefs(input.prefs);
  const known = new Set(QUESTIONS.map((q) => q.id));
  let recentIds = (input.recentIds ?? []).filter((id) => known.has(id));
  const days = Math.max(0, Math.min(MAX_ROLLING_DAYS, Math.floor(input.days)));
  if (prefs.perDay <= 0 || days <= 0) return { slots: [], recentIds };

  const lead = input.leadMs ?? LEAD_MS;
  const occupied = (input.occupied ?? []).filter((n) => Number.isFinite(n));
  const prev = new Map((input.previous ?? []).map((p) => [p.slotId, p.questionId]));
  const gapMs = GAP_MIN * 60_000;
  const collisionMs = COLLISION_MIN * 60_000;

  const clashes = (at: number, peers: number[], windowStart: number, windowEnd: number) => {
    if (at < windowStart || at > windowEnd) return true;
    for (const o of occupied) if (Math.abs(o - at) < collisionMs) return true;
    for (const p of peers) if (Math.abs(p - at) < gapMs) return true;
    return false;
  };
  const placeAt = (at: number, peers: number[], windowStart: number, windowEnd: number): number | null => {
    if (!clashes(at, peers, windowStart, windowEnd)) return at;
    const step = 5 * 60_000;
    for (let d = step; d <= 3 * 60 * 60_000; d += step) {
      const earlier = at - d;
      const later = at + d;
      if (!clashes(earlier, peers, windowStart, windowEnd)) return earlier;
      if (!clashes(later, peers, windowStart, windowEnd)) return later;
    }
    return null;
  };

  const base = new Date(input.now);
  type Timed = { slotId: string; at: number; dayKey: string };
  const timed: Timed[] = [];
  for (let d = 0; d < days; d++) {
    const day = new Date(base.getFullYear(), base.getMonth(), base.getDate() + d);
    const key = dateKeyFromDate(day);
    const minutes = pickMinutes(input.seed, key, prefs.perDay, prefs.startMin, prefs.endMin);
    const windowStart = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, prefs.startMin, 0, 0).getTime();
    const windowEnd = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, prefs.endMin, 0, 0).getTime();
    const peers: number[] = [];
    for (let i = 0; i < minutes.length; i++) {
      const minute = minutes[i];
      if (minute == null) continue;
      const raw = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, minute, 0, 0).getTime();
      if (raw < input.now + lead) continue;
      const at = placeAt(raw, peers, windowStart, windowEnd);
      if (at == null || at < input.now + lead) continue;
      peers.push(at);
      timed.push({ slotId: `reflexion:${key}:${i}`, at, dayKey: key });
    }
  }

  const kept = new Set(timed.map((t) => t.slotId));
  for (const p of input.previous ?? []) {
    if (!kept.has(p.slotId) && known.has(p.questionId)) recentIds = remember(recentIds, p.questionId);
  }

  const blocked = new Set(recentIds);
  const slots: ScheduleSlot[] = [];
  let dayKey = '';
  let dayTags = new Set<string>();
  let usedToday = new Set<string>();
  for (const t of timed) {
    if (t.dayKey !== dayKey) {
      dayKey = t.dayKey;
      dayTags = new Set();
      usedToday = new Set();
    }
    const prevId = prev.get(t.slotId);
    let q = prevId ? questionById(prevId) : undefined;
    if (!q) {
      q = pickQuestion(input.seed, t.slotId, blocked, dayTags, usedToday);
      recentIds = remember(recentIds, q.id);
    }
    blocked.add(q.id);
    dayTags.add(q.tag);
    usedToday.add(q.id);
    slots.push({ slotId: t.slotId, at: t.at, questionId: q.id, text: q.text });
  }
  return { slots, recentIds };
}

function remember(recent: string[], id: string): string[] {
  const cap = Math.max(MAX_PER_DAY, QUESTIONS.length - MAX_PER_DAY);
  const next = recent.filter((x) => x !== id);
  next.push(id);
  return next.slice(-cap);
}

function pickQuestion(
  seed: string, slotId: string, blocked: Set<string>, dayTags: Set<string>, usedToday: Set<string>,
): Question {
  const rng = mulberry32(hashString(`${seed}|q|${slotId}`));
  const notToday = QUESTIONS.filter((q) => !usedToday.has(q.id));
  const base = notToday.length ? notToday : QUESTIONS;
  const free = base.filter((q) => !blocked.has(q.id));
  const pool = free.length ? free : base;
  const varied = pool.filter((q) => !dayTags.has(q.tag));
  const use = varied.length ? varied : pool;
  return use[Math.floor(rng() * use.length)] ?? QUESTIONS[0]!;
}
