import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import { seedState } from '@/data/seed';
import type { CurrencyCode, FinanceState, Transaction } from '@/types/finance';

const STORAGE_KEY = '@pocketwise:finance-state:v1';

type FinanceContextValue = FinanceState & {
  hydrated: boolean;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  contributeToGoal: (id: string, amount: number) => void;
  setCurrency: (currency: CurrencyCode) => void;
  resetDemoData: () => void;
  formatMoney: (value: number, compact?: boolean) => string;
};

const FinanceContext = createContext<FinanceContextValue | null>(null);

export function FinanceProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<FinanceState>(seedState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => stored && setState(JSON.parse(stored) as FinanceState))
      .catch(() => AsyncStorage.removeItem(STORAGE_KEY))
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (hydrated) void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => undefined);
  }, [state, hydrated]);

  const value = useMemo<FinanceContextValue>(() => ({
    ...state,
    hydrated,
    addTransaction: (transaction) => setState((current) => ({
      ...current,
      transactions: [{ ...transaction, id: `${Date.now()}-${Math.random().toString(16).slice(2)}` }, ...current.transactions],
      accounts: current.accounts.map((account) => account.name === transaction.account
        ? { ...account, balance: account.balance + (transaction.type === 'income' ? transaction.amount : -transaction.amount) }
        : account),
    })),
    deleteTransaction: (id) => setState((current) => {
      const transaction = current.transactions.find((item) => item.id === id);
      return {
        ...current,
        transactions: current.transactions.filter((item) => item.id !== id),
        accounts: transaction ? current.accounts.map((account) => account.name === transaction.account
          ? { ...account, balance: account.balance - (transaction.type === 'income' ? transaction.amount : -transaction.amount) }
          : account) : current.accounts,
      };
    }),
    contributeToGoal: (id, amount) => setState((current) => ({
      ...current,
      goals: current.goals.map((goal) => goal.id === id ? { ...goal, saved: Math.min(goal.target, goal.saved + amount) } : goal),
    })),
    setCurrency: (currency) => setState((current) => ({ ...current, currency })),
    resetDemoData: () => setState(seedState),
    formatMoney: (value, compact = false) => {
      const locales: Record<CurrencyCode, string> = { BDT: 'en-BD', USD: 'en-US', EUR: 'de-DE', GBP: 'en-GB' };
      return new Intl.NumberFormat(locales[state.currency], { style: 'currency', currency: state.currency, notation: compact ? 'compact' : 'standard', maximumFractionDigits: 0 }).format(value);
    },
  }), [state, hydrated]);

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const value = useContext(FinanceContext);
  if (!value) throw new Error('useFinance must be used inside FinanceProvider');
  return value;
}
