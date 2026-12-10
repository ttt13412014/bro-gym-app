// Agenda las preguntas en el teléfono (expo-notifications). Ventana rodante
// para no pasar el tope de 64 pendientes de iOS. Se vuelve a armar al abrir la app.
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ensureNotifications } from './notify';
import {
  NOTIFICATION_TITLE, REFLEXION_KIND, buildSchedule, rollingDays, type ScheduleSlot,
} from './reflexion';
import { readPlan, readPrefs, SEEN_NOTIFICATION_KEY, writePlan } from './reflexionStore';
import { currentUserId } from './userId';

let tail: Promise<unknown> = Promise.resolve();
function serial<T>(fn: () => Promise<T>): Promise<T> {
  const run = tail.then(fn, fn);
  tail = run.then(() => undefined, () => undefined);
  return run;
}

async function userId(): Promise<string> {
  try { return await currentUserId(); }
  catch { return 'local'; }
}

function dataKind(data: unknown): unknown {
  if (!data || typeof data !== 'object') return undefined;
  return (data as Record<string, unknown>).kind;
}

function isOurs(n: Notifications.NotificationRequest): boolean {
  if (n.identifier.startsWith('reflexion:')) return true;
  return dataKind(n.content.data) === REFLEXION_KIND;
}

function triggerMs(trigger: Notifications.NotificationTrigger): number | null {
  if (!trigger || typeof trigger !== 'object') return null;
  const raw = 'date' in trigger ? trigger.date : undefined;
  if (typeof raw === 'number') return raw > 1e11 ? raw : raw * 1000;
  if (typeof raw === 'string') {
    const n = Date.parse(raw);
    return Number.isNaN(n) ? null : n;
  }
  return null;
}

async function cancelOurs(): Promise<void> {
  const all = await Notifications.getAllScheduledNotificationsAsync();
  await Promise.all(all.filter(isOurs).map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier).catch(() => undefined)));
}

async function syncScheduled(slots: ScheduleSlot[]): Promise<number> {
  const all = await Notifications.getAllScheduledNotificationsAsync();
  const want = new Map(slots.map((s) => [s.slotId, s]));
  await Promise.all(all.filter(isOurs).map(async (n) => {
    const w = want.get(n.identifier);
    const at = triggerMs(n.trigger);
    if (w && at != null && Math.abs(at - w.at) < 1000 && (n.content.body ?? '') === w.text) {
      want.delete(n.identifier);
      return;
    }
    await Notifications.cancelScheduledNotificationAsync(n.identifier).catch(() => undefined);
  }));
  let placed = slots.length - want.size;
  for (const slot of want.values()) {
    try {
      await Notifications.scheduleNotificationAsync({
        identifier: slot.slotId,
        content: {
          title: NOTIFICATION_TITLE,
          body: slot.text,
          sound: true,
          data: { kind: REFLEXION_KIND, slot: slot.slotId, qid: slot.questionId, q: slot.text },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: new Date(slot.at),
          channelId: 'reflexion',
        },
      });
      placed++;
    } catch (e) {
      console.warn('[reflexion] no se agendó', slot.slotId, e);
    }
  }
  return placed;
}

export function cancelReflexionNotifications() {
  return serial(cancelOurs);
}

export function rescheduleReflexion(opts?: { ask?: boolean }): Promise<{ granted: boolean; scheduled: number }> {
  return serial(() => rescheduleInner(opts?.ask ?? false));
}

async function rescheduleInner(ask: boolean): Promise<{ granted: boolean; scheduled: number }> {
  const id = await userId();
  const prefs = await readPrefs(id);
  if (prefs.perDay <= 0) {
    await cancelOurs();
    const plan = await readPlan(id);
    await writePlan(id, { slots: [], recentIds: plan.recentIds });
    return { granted: true, scheduled: 0 };
  }
  const granted = await ensureNotifications(ask);
  if (!granted) {
    await cancelOurs();
    return { granted: false, scheduled: 0 };
  }
  const all = await Notifications.getAllScheduledNotificationsAsync();
  const occupied = all.filter((n) => !isOurs(n)).map((n) => triggerMs(n.trigger)).filter((n): n is number => n != null);
  const days = rollingDays(prefs.perDay, occupied.length);
  const plan = await readPlan(id);
  const built = buildSchedule({
    now: Date.now(),
    prefs,
    seed: id,
    occupied,
    days,
    previous: plan.slots,
    recentIds: plan.recentIds,
  });
  await writePlan(id, {
    slots: built.slots.map((s) => ({ slotId: s.slotId, questionId: s.questionId })),
    recentIds: built.recentIds,
  });
  const scheduled = await syncScheduled(built.slots);
  if (built.slots.length > 0 && scheduled === 0) throw new Error('No se pudieron programar las preguntas.');
  return { granted: true, scheduled };
}

let lastNavId = '';
let lastNavAt = 0;

export async function openReflexionFromNotification(
  notification: Notifications.Notification,
  navigate: (params: { slot: string; qid: string; q: string }) => void,
  source: 'tap' | 'cold',
): Promise<void> {
  const data = notification.request.content.data;
  if (dataKind(data) !== REFLEXION_KIND) return;
  const rec = (data && typeof data === 'object' ? data : {}) as Record<string, unknown>;
  const id = notification.request.identifier;
  if (source === 'cold') {
    const seen = await AsyncStorage.getItem(SEEN_NOTIFICATION_KEY).catch(() => null);
    if (seen === id) return;
  }
  if (lastNavId === id && Date.now() - lastNavAt < 1500) return;
  lastNavId = id;
  lastNavAt = Date.now();
  await AsyncStorage.setItem(SEEN_NOTIFICATION_KEY, id).catch(() => undefined);
  navigate({
    slot: typeof rec.slot === 'string' ? rec.slot : '',
    qid: typeof rec.qid === 'string' ? rec.qid : '',
    q: typeof rec.q === 'string' ? rec.q : '',
  });
}
