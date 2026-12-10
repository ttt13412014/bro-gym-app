import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { questionById, sampleQuestion } from '@/lib/reflexion';
import { readAnswer, saveAnswer } from '@/lib/reflexionStore';
import { currentUserId } from '@/lib/userId';
import { Header, Screen } from '@/ui';
import { friendlyError, haptic } from '@/ui/feedback';
import { ReflexionQuestion } from '@/ui/ReflexionQuestion';

function one(v: string | string[] | undefined): string {
  const raw = Array.isArray(v) ? v[0] ?? '' : v ?? '';
  try { return decodeURIComponent(raw); } catch { return raw; }
}

export default function Reflexion() {
  const params = useLocalSearchParams<{ slot?: string; qid?: string; q?: string }>();
  const slotParam = one(params.slot);
  const qid = one(params.qid);
  const qParam = one(params.q);
  const [fallbackSlot] = useState(() => `muestra:${Date.now()}`);
  const slot = slotParam || fallbackSlot;
  const [userId, setUserId] = useState('local');
  const [answer, setAnswer] = useState('');
  const [baseline, setBaseline] = useState('');
  const [saving, setSaving] = useState(false);

  const bank = questionById(qid);
  const fallback = sampleQuestion(slot);
  const question = qParam || bank?.text || fallback.text;
  const questionId = qid || bank?.id || fallback.id;

  useEffect(() => {
    let alive = true;
    (async () => {
      const id = await currentUserId().catch(() => 'local');
      const saved = await readAnswer(id, slot).catch(() => null);
      if (!alive) return;
      setUserId(id);
      const body = saved?.body ?? '';
      setBaseline(body);
      setAnswer((cur) => (cur.trim() ? cur : body));
    })();
    return () => { alive = false; };
  }, [slot]);

  const canSave = answer.trim() !== baseline.trim() && (answer.trim().length > 0 || baseline.trim().length > 0);

  async function onSave() {
    setSaving(true);
    try {
      const body = answer.trim();
      await saveAnswer(userId, {
        slotId: slot,
        questionId,
        text: question,
        body,
        savedAt: new Date().toISOString(),
      });
      setBaseline(body);
      setAnswer(body);
      haptic.success();
    } catch (e) {
      Alert.alert('No se guardó', friendlyError(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen>
      <Header label="Bro?" title="Una pregunta" />
      <ReflexionQuestion
        question={question}
        answer={answer}
        onChangeAnswer={setAnswer}
        onSave={() => { onSave().catch(() => undefined); }}
        saving={saving}
        canSave={canSave}
        saved={baseline.trim().length > 0}
      />
    </Screen>
  );
}
