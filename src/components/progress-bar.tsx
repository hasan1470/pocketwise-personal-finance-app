import { StyleSheet, View } from 'react-native';
import { palette } from '@/constants/finance-theme';

export function ProgressBar({ value, color, height = 7 }: { value: number; color: string; height?: number }) {
  return <View style={[styles.track, { height }]}><View style={[styles.fill, { width: `${Math.min(Math.max(Number.isFinite(value)?value:0, 0), 100)}%`, backgroundColor: color }]} /></View>;
}

const styles = StyleSheet.create({ track: { width: '100%', overflow: 'hidden', borderRadius: 99, backgroundColor: palette.line }, fill: { height: '100%', borderRadius: 99 } });
