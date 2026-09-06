import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/components/screen';
import { SectionHeading } from '@/components/section-heading';
import { TransactionRow } from '@/components/transaction-row';
import { ProgressBar } from '@/components/progress-bar';
import { palette } from '@/constants/finance-theme';
import { useFinance } from '@/context/finance-context';

export default function DashboardScreen() {
  const { accounts, transactions, budgets, bills, formatMoney } = useFinance();
  const [hidden, setHidden] = useState(false);
  const balance = accounts.reduce((sum, account) => sum + account.balance, 0);
  const now = new Date();
  const thisMonth = transactions.filter((item) => { const date = new Date(item.date); return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear(); });
  const income = thisMonth.filter((item) => item.type === 'income').reduce((sum, item) => sum + item.amount, 0);
  const spent = thisMonth.filter((item) => item.type === 'expense').reduce((sum, item) => sum + item.amount, 0);
  const savingsRate = income ? Math.max(0, Math.round(((income - spent) / income) * 100)) : 0;
  const recent = [...transactions].sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, 4);
  const budgetSpent = budgets.reduce((sum, budget) => sum + thisMonth.filter((item) => item.type === 'expense' && item.category === budget.category).reduce((total, item) => total + item.amount, 0), 0);
  const budgetLimit = budgets.reduce((sum, budget) => sum + budget.limit, 0);
  const categorySpending = budgets.map((budget) => ({ ...budget, spent: thisMonth.filter((item) => item.type === 'expense' && item.category === budget.category).reduce((sum, item) => sum + item.amount, 0) })).sort((a, b) => b.spent - a.spent).slice(0, 3);

  return (
    <Screen>
      <View style={styles.header}>
        <View><Text style={styles.greeting}>Your overview</Text><Text style={styles.name}>PocketWise</Text></View>
        <View style={styles.headerActions}><Pressable accessibilityRole="button" accessibilityLabel="View bills and accounts" onPress={()=>router.push("/more")} style={styles.circleButton}><Ionicons name="notifications-outline" size={20} color={palette.ink} /></Pressable><View style={styles.avatar}><Text style={styles.avatarText}>H</Text></View></View>
      </View>

      <LinearGradient colors={['#173F32', '#205844']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.balanceCard}>
        <View style={styles.balanceLabel}><Text style={styles.balanceLabelText}>Total balance</Text><Pressable accessibilityRole="button" onPress={() => setHidden(!hidden)} hitSlop={10}><Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} size={19} color="#B8C9C0" /></Pressable></View>
        <Text style={styles.balance}>{hidden ? '••••••' : formatMoney(balance)}</Text>
        <View style={styles.balanceMeta}>
          <View><View style={styles.metaLabel}><Ionicons name="arrow-down" size={12} color={palette.mint} /><Text style={styles.metaLabelText}>Income</Text></View><Text style={styles.metaValue}>{hidden ? '••••' : formatMoney(income, true)}</Text></View>
          <View style={styles.divider} />
          <View><View style={styles.metaLabel}><Ionicons name="arrow-up" size={12} color={palette.orange} /><Text style={styles.metaLabelText}>Spent</Text></View><Text style={styles.metaValue}>{hidden ? '••••' : formatMoney(spent, true)}</Text></View>
          <View style={styles.divider} />
          <View><Text style={styles.metaLabelText}>Saved</Text><Text style={[styles.metaValue, { color: palette.mint }]}>{savingsRate}%</Text></View>
        </View>
        <View style={styles.cardGlow} />
      </LinearGradient>

      <View style={styles.quickActions}>
        {[
          { label: 'Add', icon: 'add', action: () => router.push('/add-transaction') },
          { label: 'Budget', icon: 'pie-chart-outline', action: () => router.push('/budgets') },
          { label: 'Goals', icon: 'flag-outline', action: () => router.push('/goals') },
          { label: 'Activity', icon: 'swap-horizontal-outline', action: () => router.push('/transactions') },
        ].map((item) => <Pressable accessibilityRole="button" key={item.label} style={({ pressed }) => [styles.quickItem, pressed && { opacity: 0.6 }]} onPress={item.action}><View style={[styles.quickIcon, item.label === 'Add' && styles.quickIconPrimary]}><Ionicons name={item.icon as never} size={21} color={item.label === 'Add' ? palette.green : palette.ink} /></View><Text style={styles.quickLabel}>{item.label}</Text></Pressable>)}
      </View>

      <SectionHeading title="Monthly budget" action="View details" onAction={() => router.push('/budgets')} />
      <View style={styles.budgetCard}>
        <View style={styles.budgetTop}><View><Text style={styles.cardEyebrow}>TOTAL SPENDING</Text><Text style={styles.budgetAmount}>{formatMoney(budgetSpent)} <Text style={styles.budgetLimit}>of {formatMoney(budgetLimit)}</Text></Text></View><View style={styles.budgetBadge}><Text style={styles.budgetBadgeText}>{Math.max(0, Math.round((1 - (budgetLimit ? budgetSpent / budgetLimit : 0)) * 100))}% left</Text></View></View>
        <ProgressBar value={((budgetLimit ? budgetSpent / budgetLimit : 0)) * 100} color={palette.green} height={9} />
        <View style={styles.categories}>{categorySpending.map((item) => <View key={item.id} style={styles.category}><View style={[styles.categoryDot, { backgroundColor: item.color }]} /><Text style={styles.categoryName}>{item.category}</Text><Text style={styles.categoryValue}>{formatMoney(item.spent, true)}</Text></View>)}</View>
      </View>

      <SectionHeading title="Recent activity" action="See all" onAction={() => router.push('/transactions')} />
      <View style={styles.listCard}>{recent.map((item, index) => <View key={item.id}><TransactionRow transaction={item} formatMoney={formatMoney} />{index < recent.length - 1 && <View style={styles.rowDivider} />}</View>)}</View>

      <SectionHeading title="Upcoming bills" />
      <View style={styles.billsRow}>{bills.slice(0, 3).map((bill) => <View key={bill.id} style={styles.billCard}><View style={styles.billIcon}><Ionicons name={bill.icon as never} size={19} color={palette.green} /></View><Text style={styles.billName} numberOfLines={1}>{bill.name}</Text><Text style={styles.billAmount}>{formatMoney(bill.amount)}</Text><Text style={styles.billDue}>Due {bill.dueDay}th</Text></View>)}</View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }, greeting: { color: palette.muted, fontSize: 16 }, name: { color: palette.ink, fontSize: 22, fontWeight: '900', letterSpacing: -0.7, marginTop: 3 }, headerActions: { flexDirection: 'row', gap: 9, alignItems: 'center' }, circleButton: { width: 42, height: 42, backgroundColor: palette.surface, borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: palette.line }, notificationDot: { width: 6, height: 6, backgroundColor: palette.orange, borderRadius: 3, position: 'absolute', right: 10, top: 9 }, avatar: { width: 42, height: 42, borderRadius: 15, backgroundColor: palette.mint, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: palette.green, fontWeight: '900', fontSize: 16 },
  balanceCard: { padding: 22, borderRadius: 25, overflow: 'hidden' }, balanceLabel: { flexDirection: 'row', alignItems: 'center', gap: 8 }, balanceLabelText: { color: '#B8C9C0', fontSize: 16 }, balance: { color: '#FFFFFF', fontSize: 36, fontWeight: '900', letterSpacing: -1.6, marginTop: 9 }, balanceMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 25 }, metaLabel: { flexDirection: 'row', alignItems: 'center', gap: 3 }, metaLabelText: { color: '#AFC0B7', fontSize: 14, textTransform: 'uppercase', letterSpacing: 0.8 }, metaValue: { color: '#FFFFFF', fontWeight: '800', fontSize: 16, marginTop: 4 }, divider: { height: 30, width: 1, backgroundColor: 'rgba(255,255,255,.16)' }, cardGlow: { position: 'absolute', width: 170, height: 170, borderRadius: 85, backgroundColor: 'rgba(200,241,105,.08)', right: -40, top: -75 },
  quickActions: { flexDirection: 'row', justifyContent: 'space-around', paddingTop: 22 }, quickItem: { alignItems: 'center', gap: 7 }, quickIcon: { width: 48, height: 48, borderRadius: 17, backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.line, alignItems: 'center', justifyContent: 'center' }, quickIconPrimary: { backgroundColor: palette.mint, borderColor: palette.mint }, quickLabel: { color: palette.muted, fontSize: 14, fontWeight: '700' },
  budgetCard: { backgroundColor: palette.surface, padding: 17, borderRadius: 20, borderWidth: 1, borderColor: palette.line }, budgetTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }, cardEyebrow: { color: palette.muted, fontSize: 14, fontWeight: '800', letterSpacing: 1 }, budgetAmount: { color: palette.ink, fontSize: 21, fontWeight: '900', marginTop: 5 }, budgetLimit: { color: palette.muted, fontSize: 14, fontWeight: '500' }, budgetBadge: { backgroundColor: '#E9F2DF', paddingHorizontal: 9, paddingVertical: 6, borderRadius: 20 }, budgetBadgeText: { color: palette.green, fontSize: 14, fontWeight: '800' }, categories: { flexDirection: 'row', gap: 13, marginTop: 15, flexWrap: 'wrap' }, category: { flexDirection: 'row', alignItems: 'center', gap: 5 }, categoryDot: { width: 7, height: 7, borderRadius: 3.5 }, categoryName: { color: palette.muted, fontSize: 14 }, categoryValue: { color: palette.ink, fontSize: 14, fontWeight: '800' },
  listCard: { backgroundColor: palette.surface, borderRadius: 20, borderWidth: 1, borderColor: palette.line, paddingHorizontal: 14, paddingVertical: 3 }, rowDivider: { height: 1, backgroundColor: palette.line, marginLeft: 53 }, billsRow: { flexDirection: 'row', gap: 9 }, billCard: { flex: 1, minWidth: 0, backgroundColor: palette.surface, padding: 13, borderRadius: 17, borderWidth: 1, borderColor: palette.line }, billIcon: { width: 34, height: 34, borderRadius: 11, backgroundColor: '#E9F2DF', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }, billName: { color: palette.ink, fontSize: 14, fontWeight: '700' }, billAmount: { color: palette.ink, fontSize: 16, fontWeight: '900', marginTop: 5 }, billDue: { color: palette.muted, fontSize: 14, marginTop: 3 },
});
