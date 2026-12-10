import { Pressable, View } from 'react-native';
import {
  effectivePerDay, formatHm, NOTIFICATION_TITLE, WINDOW_END_MIN, WINDOW_START_MIN, MIN_SPAN_MIN, MAX_PER_DAY,
  type Prefs,
} from '@/lib/reflexion';
import { line, radius, space } from '@/theme';
import { CatMark } from './CatMark';
import { haptic } from './feedback';
import { dimWhenPressed } from './motion';
import { Section } from './layout';
import { Stepper } from './Stepper';
import { Text } from './Text';
import { Button } from './Button';
import { useTheme } from './ThemeProvider';

// Bloque de Ajustes. Apagado = 0 por día. La franja solo aparece si está prendido.
export function ReflexionSection({
  prefs, granted, previewText, onChange, onPreview, onOpenSettings,
}: {
  prefs: Prefs;
  granted: boolean | null;
  previewText: string;
  onChange: (next: Prefs) => void;
  onPreview: () => void;
  onOpenSettings: () => void;
}) {
  const { colors } = useTheme();
  const on = prefs.perDay > 0;
  const fit = effectivePerDay(prefs);
  return (
    <Section label="Preguntas">
      <Text variant="small" style={{ paddingTop: space.md }}>
        Una pregunta corta, a un horario distinto cada vez, para cortar el piloto automático. Entrenar, comer, dormir, la constancia. Solo en este teléfono.
      </Text>
      <Stepper
        label="Por día"
        value={prefs.perDay}
        min={0}
        max={MAX_PER_DAY}
        step={1}
        format={(v) => (v === 0 ? 'apagadas' : String(v))}
        onChange={(perDay) => onChange({ ...prefs, perDay })}
      />
      {!on ? (
        <Text variant="small" style={{ paddingTop: space.sm }}>
          En cero no llega ninguna. Arranca apagado.
        </Text>
      ) : null}
      {on ? (
        <>
          <Stepper
            label="Desde"
            value={prefs.startMin}
            min={WINDOW_START_MIN}
            max={prefs.endMin - MIN_SPAN_MIN}
            step={30}
            format={formatHm}
            onChange={(startMin) => onChange({ ...prefs, startMin })}
          />
          <Stepper
            label="Hasta"
            value={prefs.endMin}
            min={prefs.startMin + MIN_SPAN_MIN}
            max={WINDOW_END_MIN}
            step={30}
            format={formatHm}
            onChange={(endMin) => onChange({ ...prefs, endMin })}
          />
          <Text variant="small" style={{ paddingTop: space.sm }}>
            Entre esas horas, en momentos distintos. Si abrís la app de vez en cuando, se siguen programando.
          </Text>
          {prefs.perDay > fit ? (
            <Text variant="small" style={{ paddingTop: space.sm }}>
              En esa franja entran {fit} {fit === 1 ? 'pregunta' : 'preguntas'} por día, con aire entre una y otra.
            </Text>
          ) : null}
        </>
      ) : null}

      {on && granted === false ? (
        <View style={{ paddingTop: space.md }}>
          <Text variant="small">Falta el permiso de notificaciones para que lleguen.</Text>
          <Button label="Abrir ajustes del teléfono" onPress={onOpenSettings} style={{ marginTop: space.md }} />
        </View>
      ) : null}

      <Pressable
        onPress={() => { haptic.tap(); onPreview(); }}
        accessibilityRole="button"
        accessibilityLabel={`Ver la pregunta: ${previewText}`}
        style={({ pressed }) => [
          {
            marginTop: space.lg,
            borderWidth: line,
            borderColor: colors.line,
            borderRadius: radius.md,
            backgroundColor: colors.surface,
            padding: space.md,
          },
          dimWhenPressed(pressed),
        ]}
      >
        <Text variant="label">Así llega el aviso</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: space.sm }}>
          <CatMark size={22} />
          <Text variant="bodyStrong">Bro?</Text>
        </View>
        <Text variant="bodyStrong" style={{ marginTop: space.xs }}>{NOTIFICATION_TITLE}</Text>
        <Text variant="small" style={{ marginTop: space.xs }}>{previewText}</Text>
      </Pressable>
    </Section>
  );
}
