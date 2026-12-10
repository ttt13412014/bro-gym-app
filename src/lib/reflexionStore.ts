// Preferencias, plan y notas de las preguntas. Todo en el teléfono, por usuario.
// Las notificaciones son del aparato: no se sincronizan (dos teléfonos no tendrían que sonar los dos).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { clampPrefs, DEFAULT_PREFS, type Prefs } from './reflexion';

const prefsKey = (userId: string) => `bro.reflexion.prefs.${userId}`;
const planKey = (userId: string) => `bro.reflexion.plan.${userId}`;
const answersKey = (userId: string) => `bro.reflexion.answers.${userId}`;
export const SEEN_NOTIFICATION_KEY = 'bro.reflexion.seen';

export type StoredPlan = {
  slots: { slotId: string; questionId: string }[];
  recentIds: string[];
};

export type StoredAnswer = {
  slotId: string;
  questionId: string;
  text: string;
  body: string;
  savedAt: string;
};

const EMPTY_PLAN: StoredPlan = { slots: [], recentIds: [] };

async function readJson<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function readPrefs(userId: string): Promise<Prefs> {
  const raw = await readJson<Partial<Prefs>>(prefsKey(userId));
  return clampPrefs(raw ?? DEFAULT_PREFS);
}

export async function writePrefs(userId: string, prefs: Prefs): Promise<void> {
  await AsyncStorage.setItem(prefsKey(userId), JSON.stringify(clampPrefs(prefs)));
}

export async function readPlan(userId: string): Promise<StoredPlan> {
  const raw = await readJson<StoredPlan>(planKey(userId));
  if (!raw || !Array.isArray(raw.slots) || !Array.isArray(raw.recentIds)) return EMPTY_PLAN;
  return {
    slots: raw.slots.filter((s) => s && typeof s.slotId === 'string' && typeof s.questionId === 'string'),
    recentIds: raw.recentIds.filter((id) => typeof id === 'string'),
  };
}

export async function writePlan(userId: string, plan: StoredPlan): Promise<void> {
  await AsyncStorage.setItem(planKey(userId), JSON.stringify(plan));
}

export async function readAnswer(userId: string, slotId: string): Promise<StoredAnswer | null> {
  const all = await readAnswers(userId);
  return all.find((a) => a.slotId === slotId) ?? null;
}

async function readAnswers(userId: string): Promise<StoredAnswer[]> {
  const raw = await readJson<StoredAnswer[]>(answersKey(userId));
  if (!Array.isArray(raw)) return [];
  return raw.filter((a) => a && typeof a.slotId === 'string' && typeof a.body === 'string');
}

export async function saveAnswer(userId: string, entry: StoredAnswer): Promise<void> {
  const body = entry.body.trim().slice(0, 500);
  const all = await readAnswers(userId);
  const rest = all.filter((a) => a.slotId !== entry.slotId);
  if (!body) {
    await AsyncStorage.setItem(answersKey(userId), JSON.stringify(rest.slice(-100)));
    return;
  }
  rest.push({ ...entry, body, text: entry.text.slice(0, 200), savedAt: entry.savedAt });
  await AsyncStorage.setItem(answersKey(userId), JSON.stringify(rest.slice(-100)));
}
