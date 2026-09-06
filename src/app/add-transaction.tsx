import {notify} from '@/lib/feedback';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categoryMeta, palette } from '@/constants/finance-theme';
import { useFinance } from '@/context/finance-context';
import type { TransactionType } from '@/types/finance';

const expenseCategories = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Other'];
const incomeCategories = ['Salary', 'Freelance', 'Other'];

export default function AddTransactionScreen() {
  const { accounts, budgets, addTransaction, currency } = useFinance();
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Food');
  const [account, setAccount] = useState(accounts[0]?.name || 'Cash wallet');
  const [note, setNote] = useState('');
  const categories = type === 'expense' ? [...new Set([...expenseCategories,...budgets.map(b=>b.category)])] : incomeCategories;

  function switchType(next: TransactionType) { setType(next); setCategory(next === 'expense' ? 'Food' : 'Salary'); }
  function save() {
    const value = Number(amount);
    if (!value || value <= 0 || !title.trim()) { notify('Enter a title and a valid amount.'); return; }
    try {addTransaction({ title: title.trim(), amount: value, category, account, note: note.trim(), type, date: new Date().toISOString() });
    router.back();}catch(e){notify((e as Error).message);}
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}><Pressable accessibilityRole="button" style={styles.close} onPress={() => router.back()}><Ionicons name="close" size={22} color={palette.ink} /></Pressable><Text style={styles.headerTitle}>New transaction</Text><Pressable accessibilityRole="button" onPress={save}><Text style={styles.saveTop}>Save</Text></Pressable></View>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.typeSwitch}>{(['expense', 'income'] as TransactionType[]).map((item) => <Pressable accessibilityRole="button" key={item} style={[styles.typeButton, type === item && styles.typeActive]} onPress={() => switchType(item)}><Text style={[styles.typeText, type === item && styles.typeTextActive]}>{item === 'expense' ? 'Expense' : 'Income'}</Text></Pressable>)}</View>
          <View style={styles.amountWrap}><Text style={styles.currency}>{currency}</Text><TextInput accessibilityLabel="Transaction amount" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder="0" placeholderTextColor="#C9CECB" style={styles.amount} autoFocus /></View>
          <Text style={styles.label}>DETAILS</Text>
          <View style={styles.field}><Ionicons name="pencil-outline" size={18} color={palette.muted} /><TextInput accessibilityLabel="Transaction title" value={title} onChangeText={setTitle} placeholder="What was it for?" placeholderTextColor={palette.muted} style={styles.input} /></View>
          <Text style={styles.label}>CATEGORY</Text>
          <View style={styles.categories}>{categories.map((item) => { const meta = categoryMeta[item] || categoryMeta.Other; return <Pressable accessibilityRole="button" key={item} style={[styles.category, category === item && { borderColor: meta.color, backgroundColor: `${meta.color}12` }]} onPress={() => setCategory(item)}><View style={[styles.categoryIcon, { backgroundColor: `${meta.color}24` }]}><Ionicons name={meta.icon as never} size={18} color={meta.color} /></View><Text style={styles.categoryText}>{item}</Text>{category === item && <Ionicons name="checkmark-circle" size={17} color={meta.color} />}</Pressable>; })}</View>
          <Text style={styles.label}>ACCOUNT</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.accounts}>{accounts.map((item) => <Pressable accessibilityRole="button" key={item.id} style={[styles.account, account === item.name && styles.accountActive]} onPress={() => setAccount(item.name)}><View style={[styles.accountDot, { backgroundColor: item.color }]} /><Text style={[styles.accountText, account === item.name && styles.accountTextActive]}>{item.name}</Text></Pressable>)}</ScrollView>
          <Text style={styles.label}>NOTE <Text style={styles.optional}>(OPTIONAL)</Text></Text>
          <View style={styles.noteField}><TextInput value={note} onChangeText={setNote} placeholder="Add a note…" placeholderTextColor={palette.muted} style={styles.noteInput} multiline /></View>
          <Pressable accessibilityRole="button" style={styles.saveButton} onPress={save}><Text style={styles.saveButtonText}>Save {type}</Text><Ionicons name="arrow-forward" size={18} color={palette.green} /></Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.background }, flex: { flex: 1 }, header: { height: 58, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, borderBottomWidth: 1, borderColor: palette.line }, close: { width: 38, height: 38, borderRadius: 13, backgroundColor: palette.surface, alignItems: 'center', justifyContent: 'center' }, headerTitle: { color: palette.ink, fontWeight: '800', fontSize: 16 }, saveTop: { color: palette.green, fontWeight: '800', fontSize: 16 }, content: { padding: 20, paddingBottom: 40 },
  typeSwitch: { flexDirection: 'row', backgroundColor: '#E8EAE6', borderRadius: 14, padding: 4 }, typeButton: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 11 }, typeActive: { backgroundColor: palette.surface }, typeText: { color: palette.muted, fontSize: 16, fontWeight: '700' }, typeTextActive: { color: palette.ink }, amountWrap: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 30 }, currency: { color: palette.muted, fontSize: 16, fontWeight: '800', marginRight: 8 }, amount: { minWidth: 120, color: palette.ink, fontSize: 50, fontWeight: '900', letterSpacing: -2, textAlign: 'center' },
  label: { color: palette.muted, fontSize: 14, fontWeight: '900', letterSpacing: 1.1, marginTop: 18, marginBottom: 9 }, optional: { fontWeight: '500' }, field: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.line, borderRadius: 15, paddingHorizontal: 14 }, input: { flex: 1, color: palette.ink, paddingVertical: 14, fontSize: 16 }, categories: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, category: { width: '48.5%', minHeight: 53, flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8, borderRadius: 14, backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.line }, categoryIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center' }, categoryText: { color: palette.ink, fontWeight: '700', fontSize: 14, flex: 1 }, accounts: { gap: 8 }, account: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 13, paddingVertical: 10, borderRadius: 30, backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.line }, accountActive: { backgroundColor: palette.green, borderColor: palette.green }, accountDot: { width: 8, height: 8, borderRadius: 4 }, accountText: { color: palette.muted, fontSize: 14, fontWeight: '700' }, accountTextActive: { color: '#FFFFFF' }, noteField: { backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.line, borderRadius: 15, paddingHorizontal: 14 }, noteInput: { color: palette.ink, minHeight: 75, textAlignVertical: 'top', paddingTop: 13, fontSize: 16 }, saveButton: { height: 55, borderRadius: 17, backgroundColor: palette.mint, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 25 }, saveButtonText: { color: palette.green, fontSize: 16, fontWeight: '900', textTransform: 'capitalize' },
});
