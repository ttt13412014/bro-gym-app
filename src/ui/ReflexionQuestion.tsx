import { View } from 'react-native';
import { space } from '@/theme';
import { Button } from './Button';
import { CatMark } from './CatMark';
import { Field } from './Field';
import { Text } from './Text';

export function ReflexionQuestion({
  question, answer, onChangeAnswer, onSave, saving, canSave, saved,
}: {
  question: string;
  answer: string;
  onChangeAnswer: (v: string) => void;
  onSave: () => void;
  saving?: boolean;
  canSave: boolean;
  saved: boolean;
}) {
  return (
    <View>
      <View style={{ alignItems: 'flex-start', marginTop: space.sm }}>
        <CatMark size={84} decorative={false} />
      </View>
      <Text variant="heading" style={{ marginTop: space.lg, fontSize: 22, lineHeight: 30 }}>{question}</Text>
      <View style={{ marginTop: space.xl }}>
        <Field
          label="Si querés, anotalo"
          value={answer}
          onChangeText={onChangeAnswer}
          multiline
          placeholder="Una línea alcanza. Queda en este teléfono."
          maxLength={500}
          style={{ minHeight: 120, textAlignVertical: 'top' }}
        />
      </View>
      <Button variant="primary" label="Guardar" onPress={onSave} loading={saving} disabled={!canSave || saving} />
      <Text variant="small" style={{ marginTop: space.md }}>
        {saved && !canSave ? 'Listo. Queda en este teléfono.' : 'Queda en este teléfono.'}
      </Text>
    </View>
  );
}
