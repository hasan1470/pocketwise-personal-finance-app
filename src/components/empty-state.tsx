import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { palette } from '@/constants/finance-theme';

export function EmptyState({ title, description }: { title: string; description: string }) {
  return <View style={styles.wrap}><View style={styles.icon}><Ionicons name="search-outline" size={24} color={palette.muted} /></View><Text style={styles.title}>{title}</Text><Text style={styles.description}>{description}</Text></View>;
}

const styles = StyleSheet.create({ wrap: { alignItems: 'center', paddingVertical: 60, paddingHorizontal: 30 }, icon: { width: 52, height: 52, borderRadius: 18, backgroundColor: palette.line, alignItems: 'center', justifyContent: 'center', marginBottom: 12 }, title: { color: palette.ink, fontWeight: '800', fontSize: 16 }, description: { color: palette.muted, textAlign: 'center', fontSize: 16, lineHeight: 22, marginTop: 5 } });
