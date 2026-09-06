import { Pressable, StyleSheet, Text, View } from 'react-native';
import { palette } from '@/constants/finance-theme';

export function SectionHeading({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return <View style={styles.row}><Text style={styles.title}>{title}</Text>{action && <Pressable onPress={onAction} hitSlop={10}><Text style={styles.action}>{action}</Text></Pressable>}</View>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 26, marginBottom: 13 },
  title: { color: palette.ink, fontSize: 18, fontWeight: '800', letterSpacing: -0.4 },
  action: { color: palette.green, fontSize: 16, fontWeight: '700' },
});
