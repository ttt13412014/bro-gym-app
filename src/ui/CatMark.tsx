import Svg, { Circle, Path } from 'react-native-svg';
import { useTheme } from './ThemeProvider';

// Mascota de Bro?: gato con auriculares, solo línea. Sin botella ni marca.
// El gato de la foto del ícono queda en el launcher; en pantalla va este dibujo.
export function CatMark({
  size = 28, color, decorative = true,
}: { size?: number; color?: string; decorative?: boolean }) {
  const { colors } = useTheme();
  const stroke = color ?? colors.textSecondary;
  // trazo ~1,7 px en chico; un poco más presente cuando es grande
  const strokeWidth = size >= 72 ? 1.35 : (1.75 * 32) / size;
  const common = {
    stroke, strokeWidth, fill: 'none' as const,
    strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
  };
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      accessibilityElementsHidden={decorative}
      importantForAccessibility={decorative ? 'no-hide-descendants' : 'yes'}
      accessibilityRole={decorative ? undefined : 'image'}
      accessibilityLabel={decorative ? undefined : 'Bro?'}
    >
      <Path {...common} d="M7.2 16.4C7.2 5.6 24.8 5.6 24.8 16.4" />
      <Path {...common} d="M10.2 15.2 L12.2 6.6 L15.2 14" />
      <Path {...common} d="M16.8 14 L19.8 6.6 L21.8 15.2" />
      <Circle {...common} cx="16" cy="18.2" r="6.3" />
      <Circle {...common} cx="7.2" cy="17.6" r="2.35" />
      <Circle {...common} cx="24.8" cy="17.6" r="2.35" />
      <Circle cx="13.6" cy="17.6" r="1.35" fill={stroke} stroke="none" />
      <Circle cx="18.4" cy="17.6" r="1.35" fill={stroke} stroke="none" />
      <Path {...common} d="M16 19.4v1.35" />
      <Path {...common} d="M14.4 22c1 .7 2.2.7 3.2 0" />
    </Svg>
  );
}
