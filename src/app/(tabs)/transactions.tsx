import {confirmAction} from '@/lib/feedback';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { EmptyState } from '@/components/empty-state';
import { Screen } from '@/components/screen';
import { TransactionRow } from '@/components/transaction-row';
import { palette } from '@/constants/finance-theme';
import { useFinance } from '@/context/finance-context';
import type { TransactionType } from '@/types/finance';

type Filter = 'all' | TransactionType;

export default function TransactionsScreen() {
  const { transactions, formatMoney, deleteTransaction } = useFinance();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const list = useMemo(() => [...transactions].filter((item) => (filter === 'all' || item.type === filter) && `${item.title} ${item.category} ${item.account}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => +new Date(b.date) - +new Date(a.date)), [transactions, filter, query]);
  const income = transactions.filter((item) => item.type === 'income').reduce((sum, item) => sum + item.amount, 0);
  const expenses = transactions.filter((item) => item.type === 'expense').reduce((sum, item) => sum + item.amount, 0);

  function confirmDelete(id:string,title:string){confirmAction(`Delete ${title}? The account balance will be restored.`,()=>deleteTransaction(id));}

  return (
    <Screen>
      <View style={styles.titleRow}><View><Text style={styles.eyebrow}>MONEY MOVEMENT</Text><Text style={styles.title}>Activity</Text></View><Pressable accessibilityRole="button" style={styles.addButton} onPress={() => router.push('/add-transaction')}><Ionicons name="add" size={24} color={palette.green} /></Pressable></View>
      <View style={styles.summary}>
        <View><Text style={styles.summaryLabel}>INCOME</Text><Text style={[styles.summaryValue, styles.income]}>+{formatMoney(income)}</Text></View><View style={styles.summaryDivider} /><View><Text style={styles.summaryLabel}>EXPENSES</Text><Text style={styles.summaryValue}>−{formatMoney(expenses)}</Text></View>
      </View>
      <View style={styles.search}><Ionicons name="search-outline" size={18} color={palette.muted} /><TextInput value={query} onChangeText={setQuery} placeholder="Search transactions" placeholderTextColor={palette.muted} style={styles.searchInput} /><Ionicons name="options-outline" size={18} color={palette.ink} /></View>
      <View style={styles.filters}>{(['all', 'expense', 'income'] as Filter[]).map((item) => <Pressable accessibilityRole="button" key={item} style={[styles.filter, filter === item && styles.filterActive]} onPress={() => setFilter(item)}><Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item[0].toUpperCase() + item.slice(1)}</Text></Pressable>)}</View>
      <Text style={styles.count}>{list.length} TRANSACTIONS</Text>
      <View style={styles.list}>{list.map((item, index) => <View key={item.id}><TransactionRow transaction={item} formatMoney={formatMoney} onLongPress={() => confirmDelete(item.id, item.title)} /><Pressable accessibilityRole="button" accessibilityLabel={`Delete ${item.title}`} onPress={()=>confirmDelete(item.id,item.title)}><Text style={{color:palette.red,fontSize:14,paddingBottom:10,textAlign:"right"}}>Delete</Text></Pressable>{index < list.length - 1 && <View style={styles.divider} />}</View>)}{!list.length && <EmptyState title="No transactions found" description="Try a different filter or add your first transaction." />}</View>
      {!!list.length && <Text style={styles.hint}>Deleting an entry reverses its account balance change.</Text>}
    </Screen>
  );
}

const styles = StyleSheet.create({
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }, eyebrow: { color: palette.muted, fontSize: 14, fontWeight: '800', letterSpacing: 1.2 }, title: { color: palette.ink, fontSize: 30, fontWeight: '900', letterSpacing: -1, marginTop: 2 }, addButton: { width: 46, height: 46, borderRadius: 16, backgroundColor: palette.mint, alignItems: 'center', justifyContent: 'center' },
  summary: { flexDirection: 'row', backgroundColor: palette.green, borderRadius: 19, padding: 17, marginBottom: 16 }, summaryDivider: { width: 1, backgroundColor: 'rgba(255,255,255,.15)', marginHorizontal: 24 }, summaryLabel: { color: '#AFC0B7', fontSize: 14, fontWeight: '800', letterSpacing: 1 }, summaryValue: { color: '#FFFFFF', fontSize: 16, fontWeight: '900', marginTop: 5 }, income: { color: palette.mint },
  search: { flexDirection: 'row', alignItems: 'center', gap: 9, backgroundColor: palette.surface, borderRadius: 15, borderWidth: 1, borderColor: palette.line, paddingHorizontal: 13 }, searchInput: { flex: 1, color: palette.ink, fontSize: 16, paddingVertical: 13 }, filters: { flexDirection: 'row', gap: 7, marginVertical: 14 }, filter: { paddingVertical: 8, paddingHorizontal: 15, borderRadius: 30, borderWidth: 1, borderColor: palette.line, backgroundColor: palette.surface }, filterActive: { backgroundColor: palette.green, borderColor: palette.green }, filterText: { color: palette.muted, fontWeight: '700', fontSize: 14 }, filterTextActive: { color: '#FFFFFF' }, count: { color: palette.muted, fontSize: 14, fontWeight: '800', letterSpacing: 1, marginBottom: 8 }, list: { backgroundColor: palette.surface, borderRadius: 20, borderWidth: 1, borderColor: palette.line, paddingHorizontal: 14 }, divider: { height: 1, backgroundColor: palette.line, marginLeft: 53 }, hint: { textAlign: 'center', color: palette.muted, fontSize: 14, marginTop: 13 },
});
