export type TransactionType = 'income' | 'expense';

export type Transaction = {
  id: string;
  title: string;
  category: string;
  amount: number;
  type: TransactionType;
  date: string;
  note?: string;
  account: string;
};

export type Budget = {
  id: string;
  category: string;
  limit: number;
  color: string;
  icon: string;
};

export type Goal = {
  id: string;
  name: string;
  target: number;
  saved: number;
  deadline: string;
  color: string;
  icon: string;
};

export type RecurringBill = {
  paidMonth?: string;
  id: string;
  name: string;
  amount: number;
  dueDay: number;
  category: string;
  icon: string;
};

export type Account = {
  id: string;
  name: string;
  type: string;
  balance: number;
  color: string;
};

export type CurrencyCode = 'BDT' | 'USD' | 'EUR' | 'GBP';

export type FinanceState = {
  transactions: Transaction[];
  budgets: Budget[];
  goals: Goal[];
  bills: RecurringBill[];
  accounts: Account[];
  currency: CurrencyCode;
};
