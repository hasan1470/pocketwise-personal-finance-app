import {router} from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ProgressBar } from '@/components/progress-bar';
import { Screen } from '@/components/screen';
import { palette } from '@/constants/finance-theme';
import { useFinance } from '@/context/finance-context';

export default function BudgetsScreen() {
  const { budgets, transactions, formatMoney } = useFinance();
  const now = new Date();
  const expenses = transactions.filter((item) => { const date = new Date(item.date); return item.type === 'expense' && date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear(); });
  const items = budgets.map((budget) => ({ ...budget, spent: expenses.filter((item) => item.category === budget.category).reduce((sum, item) => sum + item.amount, 0) }));
  const totalLimit = items.reduce((sum, item) => sum + item.limit, 0);
  const totalSpent = items.reduce((sum, item) => sum + item.spent, 0);

  return (
    <Screen>
      <Text style={styles.eyebrow}>MONTHLY PLAN</Text><Text style={styles.title}>Budgets</Text><Text style={styles.subtitle}>Set category limits and compare them with recorded expenses.</Text>
      <Pressable accessibilityRole="button" onPress={()=>router.push("/manage?kind=budgets")}><Text style={{color:palette.green,fontWeight:"800",marginBottom:16}}>Manage budgets →</Text></Pressable>
      <View style={styles.overview}>
        <View style={styles.overviewTop}><View><Text style={styles.overviewLabel}>AVAILABLE TO SPEND</Text><Text style={styles.available}>{formatMoney(Math.max(0, totalLimit - totalSpent))}</Text></View><View style={styles.percentCircle}><Text style={styles.percent}>{Math.round((totalLimit ? totalSpent / totalLimit : 0) * 100)}%</Text></View></View>
        <ProgressBar value={(totalLimit ? totalSpent / totalLimit : 0) * 100} color={palette.mint} height={10} />
        <View style={styles.overviewBottom}><Text style={styles.overviewSmall}>{formatMoney(totalSpent)} spent</Text><Text style={styles.overviewSmall}>{formatMoney(totalLimit)} planned</Text></View>
      </View>
      <View style={styles.insight}><View style={styles.insightIcon}><Ionicons name="sparkles" size={17} color={palette.green} /></View><View style={styles.insightText}><Text style={styles.insightTitle}>{totalSpent>totalLimit?"Over the planned budget":"Budget progress"}</Text><Text style={styles.insightBody}>{`${items.filter(i=>i.spent>i.limit).length} categories over budget. Limits apply to the current month.`}</Text></View></View>
      <Text style={styles.sectionTitle}>Category budgets</Text>
      <View style={styles.list}>{items.map((item) => { const percentage = (item.spent / item.limit) * 100; const warning = percentage >= 85; return <View style={styles.budgetCard} key={item.id}><View style={styles.budgetHeader}><View style={[styles.icon, { backgroundColor: `${item.color}22` }]}><Ionicons name={item.icon as never} size={20} color={item.color} /></View><View style={styles.budgetInfo}><Text style={styles.category}>{item.category}</Text><Text style={styles.remaining}>{warning ? 'Almost at your limit' : `${formatMoney(Math.max(0, item.limit - item.spent))} remaining`}</Text></View><View style={styles.money}><Text style={styles.spent}>{formatMoney(item.spent)}</Text><Text style={styles.limit}>of {formatMoney(item.limit)}</Text></View></View><ProgressBar value={percentage} color={warning ? palette.red : item.color} height={7} /><View style={styles.progressLabels}><Text style={styles.progressText}>{Math.round(percentage)}% used</Text>{warning && <View style={styles.warning}><Ionicons name="alert-circle" size={11} color={palette.red} /><Text style={styles.warningText}>Watch spending</Text></View>}</View></View>; })}</View>
      <View style={styles.tip}><Ionicons name="bulb-outline" size={19} color={palette.yellow} /><Text style={styles.tipText}><Text style={styles.tipStrong}>Tip: </Text>Review your limits at the start of each month so your plan matches your priorities.</Text></View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { color: palette.muted, fontSize: 14, fontWeight: '800', letterSpacing: 1.2 }, title: { color: palette.ink, fontSize: 30, fontWeight: '900', letterSpacing: -1, marginTop: 2 }, subtitle: { color: palette.muted, fontSize: 16, marginTop: 5, marginBottom: 20 },
  overview: { backgroundColor: palette.green, borderRadius: 23, padding: 20 }, overviewTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }, overviewLabel: { color: '#AFC0B7', fontSize: 14, fontWeight: '800', letterSpacing: 1 }, available: { color: '#FFFFFF', fontSize: 30, fontWeight: '900', letterSpacing: -1, marginTop: 5 }, percentCircle: { width: 53, height: 53, borderRadius: 27, borderWidth: 5, borderColor: palette.mint, alignItems: 'center', justifyContent: 'center' }, percent: { color: '#FFFFFF', fontWeight: '900', fontSize: 14 }, overviewBottom: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }, overviewSmall: { color: '#AFC0B7', fontSize: 14 },
  insight: { flexDirection: 'row', gap: 11, backgroundColor: '#E9F2DF', borderRadius: 16, padding: 13, marginTop: 14 }, insightIcon: { width: 34, height: 34, borderRadius: 11, backgroundColor: palette.mint, alignItems: 'center', justifyContent: 'center' }, insightText: { flex: 1 }, insightTitle: { color: palette.green, fontSize: 16, fontWeight: '800' }, insightBody: { color: '#5C7065', fontSize: 14, lineHeight: 22, marginTop: 3 }, sectionTitle: { color: palette.ink, fontSize: 18, fontWeight: '900', letterSpacing: -0.4, marginTop: 25, marginBottom: 12 }, list: { gap: 10 },
  budgetCard: { backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.line, borderRadius: 19, padding: 15 }, budgetHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 13 }, icon: { width: 43, height: 43, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 11 }, budgetInfo: { flex: 1 }, category: { color: palette.ink, fontSize: 16, fontWeight: '800' }, remaining: { color: palette.muted, fontSize: 14, marginTop: 3 }, money: { alignItems: 'flex-end' }, spent: { color: palette.ink, fontSize: 16, fontWeight: '900' }, limit: { color: palette.muted, fontSize: 14, marginTop: 3 }, progressLabels: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 7 }, progressText: { color: palette.muted, fontSize: 14 }, warning: { flexDirection: 'row', alignItems: 'center', gap: 3 }, warningText: { color: palette.red, fontSize: 14, fontWeight: '700' }, tip: { flexDirection: 'row', gap: 10, padding: 15, borderRadius: 16, borderWidth: 1, borderColor: '#F3E1A2', backgroundColor: '#FFF9E8', marginTop: 18 }, tipText: { color: '#806C35', flex: 1, fontSize: 14, lineHeight: 22 }, tipStrong: { fontWeight: '900' },
});
