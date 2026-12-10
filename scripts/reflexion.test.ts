// Agenda de preguntas: horarios, huecos, tope de pendientes y el banco de texto.
// Correr: npx esbuild scripts/reflexion.test.ts --bundle --platform=node --log-level=error | node
import {
  QUESTIONS, buildSchedule, clampPrefs, effectivePerDay, formatHm, maxInWindow, pickMinutes, rollingDays,
  DEFAULT_END_MIN, DEFAULT_START_MIN, GAP_MIN, MAX_PER_DAY, PENDING_BUDGET,
} from '../src/lib/reflexion';

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean, extra = '') {
  ok ? pass++ : fail++;
  console.log(`${ok ? 'OK  ' : 'FALLA'} ${name}${extra ? ` · ${extra}` : ''}`);
}

const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
const banned = ['qué estoy evitando ahora', 'what am i avoiding', 'monster', 'coca-cola', 'cocacola'];

check('hay entre 30 y 50 preguntas', QUESTIONS.length >= 30 && QUESTIONS.length <= 50, String(QUESTIONS.length));
check('ids únicos', new Set(QUESTIONS.map((q) => q.id)).size === QUESTIONS.length);
check('textos únicos', new Set(QUESTIONS.map((q) => q.text)).size === QUESTIONS.length);
{
  const bad = QUESTIONS.filter((q) => q.text.length > 140 || emoji.test(q.text) || banned.some((b) => q.text.toLowerCase().includes(b)));
  check('textos cortos, sin emoji ni marca', bad.length === 0, bad.map((q) => q.id).join(','));
}
{
  const rio = QUESTIONS.filter((q) => /tenés|estás|vos|seguís|darías|fiaca|pinta|chiquita|cortás|hacés|venís|elegirías|pensás|llegás|elegiste|dejás|acostás/.test(q.text));
  check('suena a rioplatense', rio.length >= 12, String(rio.length));
}
{
  const tags = new Set(QUESTIONS.map((q) => q.tag));
  check('cinco temas', tags.size === 5 && ['entreno', 'comida', 'sueno', 'constancia', 'meta'].every((t) => tags.has(t as never)));
}

check('apagado por defecto', clampPrefs(null).perDay === 0);
check('franja por defecto', formatHm(clampPrefs(null).startMin) === '10:00' && formatHm(clampPrefs(null).endMin) === '21:30');
check('por día se capa en 5', clampPrefs({ perDay: 9 }).perDay === MAX_PER_DAY);
check('por día negativo queda en cero', clampPrefs({ perDay: -2 }).perDay === 0);
{
  const p = clampPrefs({ perDay: 3, startMin: 100, endMin: 40 });
  check('franja inválida se acomoda', p.endMin - p.startMin >= 90 && p.startMin >= 6 * 60 && p.endMin <= 23 * 60 + 30, `${formatHm(p.startMin)}-${formatHm(p.endMin)}`);
}
check('formatHm', formatHm(DEFAULT_START_MIN) === '10:00' && formatHm(DEFAULT_END_MIN) === '21:30');
check('ventana corta cabe menos', maxInWindow(10 * 60, 11 * 60 + 30) === 2);
check('días con presupuesto', rollingDays(5, 0) === 11 && rollingDays(1, 0) === 14 && rollingDays(5, 52) === 0 && rollingDays(0, 0) === 0);
check('presupuesto bajo 64', rollingDays(5, 0) * 5 <= PENDING_BUDGET);

const now = new Date(2026, 11, 10, 8, 0, 0).getTime();
const prefs = { perDay: 3, startMin: 10 * 60, endMin: 21 * 60 + 30 };
const base = { now, prefs, seed: 'usuario', occupied: [] as number[], days: 4, previous: [] as { slotId: string; questionId: string }[], recentIds: [] as string[], leadMs: 0 };

{
  const a = buildSchedule(base);
  const b = buildSchedule(base);
  check('mismo seed, mismo plan', JSON.stringify(a) === JSON.stringify(b));
  check('3 por día × 4 días', a.slots.length === 12, String(a.slots.length));
  const inWindow = a.slots.every((s) => {
    const d = new Date(s.at);
    const min = d.getHours() * 60 + d.getMinutes();
    return min >= prefs.startMin && min <= prefs.endMin && s.at >= now;
  });
  check('horarios dentro de la franja y en el futuro', inWindow);
  const byDay = new Map<string, typeof a.slots>();
  for (const s of a.slots) {
    const key = s.slotId.split(':')[1] ?? '';
    const list = byDay.get(key) ?? [];
    list.push(s);
    byDay.set(key, list);
  }
  let gapsOk = true;
  let tagsOk = true;
  let uniqueOk = true;
  for (const list of byDay.values()) {
    const sorted = [...list].sort((x, y) => x.at - y.at);
    for (let i = 1; i < sorted.length; i++) if ((sorted[i]!.at - sorted[i - 1]!.at) < GAP_MIN * 60_000) gapsOk = false;
    const ids = list.map((s) => s.questionId);
    if (new Set(ids).size !== ids.length) uniqueOk = false;
    const tags = ids.map((id) => QUESTIONS.find((q) => q.id === id)?.tag);
    if (new Set(tags).size !== tags.length) tagsOk = false;
  }
  check('aire entre preguntas del mismo día', gapsOk);
  check('no repite pregunta en el día', uniqueOk);
  check('mezcla temas en el día', tagsOk);
  check('ids de slot únicos', new Set(a.slots.map((s) => s.slotId)).size === a.slots.length);

  const again = buildSchedule({
    ...base,
    previous: a.slots.map((s) => ({ slotId: s.slotId, questionId: s.questionId })),
    recentIds: a.recentIds,
  });
  check('reprogramar no cambia la pregunta del slot', again.slots.every((s, i) => s.questionId === a.slots[i]?.questionId && s.at === a.slots[i]?.at));
}

{
  const first = buildSchedule(base);
  const hit = first.slots[0]?.at ?? 0;
  const second = buildSchedule({ ...base, occupied: [hit] });
  const clear = second.slots.every((s) => Math.abs(s.at - hit) >= 3 * 60_000);
  check('esquiva un aviso que ya estaba', clear && second.slots.length === first.slots.length, `antes ${first.slots.length} después ${second.slots.length}`);
}

{
  const late = buildSchedule({ ...base, now: new Date(2026, 11, 10, 20, 0, 0).getTime(), days: 1 });
  const future = late.slots.every((s) => s.at >= new Date(2026, 11, 10, 20, 0, 0).getTime());
  check('a la tarde no agenda lo que ya pasó', future && late.slots.length < 3, String(late.slots.length));
}

{
  const narrow = buildSchedule({ ...base, prefs: { perDay: 5, startMin: 10 * 60, endMin: 11 * 60 + 30 }, days: 2 });
  const perDay = new Map<string, number>();
  for (const s of narrow.slots) {
    const key = s.slotId.split(':')[1] ?? '';
    perDay.set(key, (perDay.get(key) ?? 0) + 1);
  }
  check('franja corta baja la cantidad', [...perDay.values()].every((n) => n <= 2) && effectivePerDay({ perDay: 5, startMin: 10 * 60, endMin: 11 * 60 + 30 }) === 2);
}

check('cero por día no agenda', buildSchedule({ ...base, prefs: { ...prefs, perDay: 0 } }).slots.length === 0);

{
  const many = buildSchedule({ ...base, prefs: { perDay: 5, startMin: 10 * 60, endMin: 21 * 60 + 30 }, days: rollingDays(5, 0) });
  check('la ventana rodante entra en el presupuesto', many.slots.length <= PENDING_BUDGET && many.slots.length > 0, String(many.slots.length));
}

{
  const day = '2026-12-10';
  const mins = pickMinutes('usuario', day, 5, 10 * 60, 21 * 60 + 30);
  let ok = mins.length === 5 && mins.every((m, i) => m >= 10 * 60 && m <= 21 * 60 + 30 && (i === 0 || m - mins[i - 1]! >= GAP_MIN));
  const again = pickMinutes('usuario', day, 5, 10 * 60, 21 * 60 + 30);
  ok = ok && mins.join() === again.join();
  check('minutos estables y separados', ok, mins.map((m) => formatHm(m)).join(' '));
}

console.log(`\n${pass} OK, ${fail} fallas`);
if (fail) (globalThis as { process?: { exitCode?: number } }).process!.exitCode = 1;
