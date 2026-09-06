import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { categoryMeta, palette } from '@/constants/finance-theme';
import type { Transaction } from '@/types/finance';

export function TransactionRow({ transaction, formatMoney, onPress, onLongPress }: { transaction: Transaction; formatMoney: (value: number) => string; onPress?: () => void; onLongPress?: () => void }) {
  const meta = categoryMeta[transaction.category] || categoryMeta.Other;
  const date = new Date(transaction.date);
  return (
    <Pressable style={({ pressed }) => [styles.row, pressed && styles.pressed]} onPress={onPress} onLongPress={onLongPress}>
      <View style={[styles.icon, { backgroundColor: `${meta.color}22` }]}><Ionicons name={meta.icon as never} size={20} color={meta.color} /></View>
      <View style={styles.info}><Text style={styles.title} numberOfLines={1}>{transaction.title}</Text><Text style={styles.meta}>{transaction.category} · {date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</Text></View>
      <View style={styles.amountWrap}><Text style={[styles.amount, transaction.type === 'income' && styles.income]}>{transaction.type === 'income' ? '+' : '−'}{formatMoney(transaction.amount)}</Text><Text style={styles.account}>{transaction.account}</Text></View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 11 }, pressed: { opacity: 0.65 },
  icon: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1 }, title: { color: palette.ink, fontWeight: '700', fontSize: 16 }, meta: { color: palette.muted, fontSize: 14, marginTop: 3 },
  amountWrap: { alignItems: 'flex-end', maxWidth: '38%' }, amount: { color: palette.ink, fontWeight: '800', fontSize: 16 }, income: { color: '#329268' }, account: { color: palette.muted, fontSize: 14, marginTop: 4 },
});
