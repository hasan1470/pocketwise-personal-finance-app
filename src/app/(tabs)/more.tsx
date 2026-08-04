import { Ionicons } from '@expo/vector-icons';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/components/screen';
import { palette } from '@/constants/finance-theme';
import { useFinance } from '@/context/finance-context';
import type { CurrencyCode } from '@/types/finance';

export default function MoreScreen() {
  const { accounts, bills, currency, setCurrency, resetDemoData, formatMoney } = useFinance();
  const total = accounts.reduce((sum, item) => sum + item.balance, 0);
  const currencies: CurrencyCode[] = ['BDT', 'USD', 'EUR', 'GBP'];
  const reset = () => Alert.alert('Reset all local data?', 'Your transactions and goal progress will return to the original demo state.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Reset', style: 'destructive', onPress: resetDemoData }]);

  return (
    <Screen>
      <Text style={styles.eyebrow}>YOUR FINANCE SPACE</Text><Text style={styles.title}>More</Text>
      <View style={styles.profile}><View style={styles.avatar}><Text style={styles.avatarText}>H</Text></View><View style={styles.profileInfo}><Text style={styles.name}>Hasan Abdullah</Text><Text style={styles.email}>Personal workspace</Text></View><Pressable style={styles.edit}><Ionicons name="pencil-outline" size={17} color={palette.ink} /></Pressable></View>
      <Text style={styles.sectionTitle}>Accounts</Text>
      <View style={styles.accountSummary}><Text style={styles.summaryLabel}>NET WORTH</Text><Text style={styles.summaryValue}>{formatMoney(total)}</Text><Text style={styles.summaryMeta}>{accounts.length} connected accounts</Text></View>
      <View style={styles.accountList}>{accounts.map((account) => <View style={styles.account} key={account.id}><View style={[styles.accountIcon, { backgroundColor: `${account.color}20` }]}><View style={[styles.accountDot, { backgroundColor: account.color }]} /></View><View style={styles.accountInfo}><Text style={styles.accountName}>{account.name}</Text><Text style={styles.accountType}>{account.type}</Text></View><Text style={[styles.accountBalance, account.balance < 0 && { color: palette.red }]}>{formatMoney(account.balance)}</Text></View>)}</View>
      <Text style={styles.sectionTitle}>Recurring bills</Text>
      <View style={styles.card}>{bills.map((bill, index) => <View key={bill.id}><View style={styles.bill}><View style={styles.billIcon}><Ionicons name={bill.icon as never} size={19} color={palette.green} /></View><View style={styles.billInfo}><Text style={styles.billName}>{bill.name}</Text><Text style={styles.billMeta}>{bill.category} · due day {bill.dueDay}</Text></View><Text style={styles.billAmount}>{formatMoney(bill.amount)}</Text></View>{index < bills.length - 1 && <View style={styles.divider} />}</View>)}</View>
      <Text style={styles.sectionTitle}>Currency</Text>
      <View style={styles.currencyRow}>{currencies.map((item) => <Pressable key={item} style={[styles.currency, currency === item && styles.currencyActive]} onPress={() => setCurrency(item)}><Text style={[styles.currencyText, currency === item && styles.currencyTextActive]}>{item}</Text></Pressable>)}</View>
      <Text style={styles.sectionTitle}>Settings</Text>
      <View style={styles.card}>{[
        { icon: 'notifications-outline', title: 'Notifications', subtitle: 'Bills and budget alerts' },
        { icon: 'shield-checkmark-outline', title: 'Privacy & security', subtitle: 'Local-first data controls' },
        { icon: 'download-outline', title: 'Export data', subtitle: 'CSV export coming next' },
        { icon: 'help-circle-outline', title: 'Help center', subtitle: 'Guides and support' },
      ].map((item, index) => <View key={item.title}><Pressable style={styles.setting}><View style={styles.settingIcon}><Ionicons name={item.icon as never} size={19} color={palette.ink} /></View><View style={styles.settingInfo}><Text style={styles.settingTitle}>{item.title}</Text><Text style={styles.settingSubtitle}>{item.subtitle}</Text></View><Ionicons name="chevron-forward" size={17} color={palette.muted} /></Pressable>{index < 3 && <View style={styles.divider} />}</View>)}</View>
      <Pressable style={styles.reset} onPress={reset}><Ionicons name="refresh-outline" size={17} color={palette.red} /><Text style={styles.resetText}>Reset demo data</Text></Pressable>
      <Text style={styles.version}>PocketWise · Version 1.0.0</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { color: palette.muted, fontSize: 9, fontWeight: '800', letterSpacing: 1.2 }, title: { color: palette.ink, fontSize: 30, fontWeight: '900', letterSpacing: -1, marginTop: 2, marginBottom: 18 }, profile: { flexDirection: 'row', alignItems: 'center', backgroundColor: palette.surface, borderRadius: 20, borderWidth: 1, borderColor: palette.line, padding: 14 }, avatar: { width: 50, height: 50, borderRadius: 17, backgroundColor: palette.mint, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: palette.green, fontSize: 19, fontWeight: '900' }, profileInfo: { flex: 1, marginLeft: 12 }, name: { color: palette.ink, fontWeight: '900', fontSize: 15 }, email: { color: palette.muted, fontSize: 10, marginTop: 3 }, edit: { width: 37, height: 37, borderRadius: 12, backgroundColor: palette.background, alignItems: 'center', justifyContent: 'center' }, sectionTitle: { color: palette.ink, fontSize: 17, fontWeight: '900', marginTop: 25, marginBottom: 11 },
  accountSummary: { backgroundColor: palette.green, borderRadius: 19, padding: 16 }, summaryLabel: { color: '#AFC0B7', fontSize: 8, fontWeight: '900', letterSpacing: 1 }, summaryValue: { color: '#FFFFFF', fontSize: 25, fontWeight: '900', marginTop: 4 }, summaryMeta: { color: '#AFC0B7', fontSize: 9, marginTop: 3 }, accountList: { gap: 8, marginTop: 9 }, account: { flexDirection: 'row', alignItems: 'center', backgroundColor: palette.surface, borderRadius: 15, borderWidth: 1, borderColor: palette.line, padding: 11 }, accountIcon: { width: 39, height: 39, borderRadius: 13, alignItems: 'center', justifyContent: 'center' }, accountDot: { width: 13, height: 13, borderRadius: 7 }, accountInfo: { flex: 1, marginLeft: 10 }, accountName: { color: palette.ink, fontSize: 12, fontWeight: '800' }, accountType: { color: palette.muted, fontSize: 9, marginTop: 2 }, accountBalance: { color: palette.ink, fontSize: 12, fontWeight: '900' },
  card: { backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.line, borderRadius: 18, paddingHorizontal: 13 }, bill: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }, billIcon: { width: 39, height: 39, borderRadius: 13, backgroundColor: '#E9F2DF', alignItems: 'center', justifyContent: 'center' }, billInfo: { flex: 1, marginLeft: 10 }, billName: { color: palette.ink, fontSize: 12, fontWeight: '800' }, billMeta: { color: palette.muted, fontSize: 9, marginTop: 2 }, billAmount: { color: palette.ink, fontSize: 12, fontWeight: '900' }, divider: { height: 1, backgroundColor: palette.line, marginLeft: 49 },
  currencyRow: { flexDirection: 'row', gap: 7 }, currency: { flex: 1, paddingVertical: 12, backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.line, borderRadius: 13, alignItems: 'center' }, currencyActive: { backgroundColor: palette.green, borderColor: palette.green }, currencyText: { color: palette.muted, fontWeight: '800', fontSize: 11 }, currencyTextActive: { color: '#FFFFFF' }, setting: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }, settingIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: palette.background, alignItems: 'center', justifyContent: 'center' }, settingInfo: { flex: 1, marginLeft: 10 }, settingTitle: { color: palette.ink, fontSize: 12, fontWeight: '800' }, settingSubtitle: { color: palette.muted, fontSize: 9, marginTop: 2 }, reset: { flexDirection: 'row', height: 50, borderRadius: 15, borderWidth: 1, borderColor: '#F4CACA', backgroundColor: '#FFF4F4', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 20 }, resetText: { color: palette.red, fontSize: 12, fontWeight: '800' }, version: { color: palette.muted, textAlign: 'center', fontSize: 9, marginTop: 17 },
});
