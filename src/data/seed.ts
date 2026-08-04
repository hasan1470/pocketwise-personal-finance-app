import type { FinanceState } from '@/types/finance';

const today = new Date();
const date = (daysAgo: number) => {
  const value = new Date(today);
  value.setDate(value.getDate() - daysAgo);
  return value.toISOString();
};

export const seedState: FinanceState = {
  currency: 'BDT',
  accounts: [
    { id: 'cash', name: 'Cash wallet', type: 'Cash', balance: 12450, color: '#173F32' },
    { id: 'bank', name: 'City Bank', type: 'Bank', balance: 87650, color: '#62A8F5' },
    { id: 'card', name: 'Credit card', type: 'Credit', balance: -8200, color: '#A78BFA' },
  ],
  transactions: [
    { id: 't1', title: 'Monthly salary', category: 'Salary', amount: 78000, type: 'income', date: date(4), account: 'City Bank' },
    { id: 't2', title: 'Apartment rent', category: 'Bills', amount: 22000, type: 'expense', date: date(3), account: 'City Bank' },
    { id: 't3', title: 'Agora groceries', category: 'Food', amount: 4280, type: 'expense', date: date(2), account: 'Credit card' },
    { id: 't4', title: 'Pathao rides', category: 'Transport', amount: 760, type: 'expense', date: date(1), account: 'Cash wallet' },
    { id: 't5', title: 'Landing page project', category: 'Freelance', amount: 18500, type: 'income', date: date(7), account: 'City Bank' },
    { id: 't6', title: 'Dinner with friends', category: 'Food', amount: 2350, type: 'expense', date: date(5), account: 'Credit card' },
    { id: 't7', title: 'Internet bill', category: 'Bills', amount: 1200, type: 'expense', date: date(8), account: 'City Bank' },
    { id: 't8', title: 'Pharmacy', category: 'Health', amount: 980, type: 'expense', date: date(11), account: 'Cash wallet' },
    { id: 't9', title: 'New headphones', category: 'Shopping', amount: 6500, type: 'expense', date: date(13), account: 'Credit card' },
  ],
  budgets: [
    { id: 'b1', category: 'Food', limit: 12000, color: '#FF8A55', icon: 'restaurant-outline' },
    { id: 'b2', category: 'Transport', limit: 6000, color: '#62A8F5', icon: 'car-outline' },
    { id: 'b3', category: 'Shopping', limit: 10000, color: '#A78BFA', icon: 'bag-handle-outline' },
    { id: 'b4', category: 'Bills', limit: 28000, color: '#F7C85B', icon: 'receipt-outline' },
    { id: 'b5', category: 'Entertainment', limit: 5000, color: '#56C5B8', icon: 'game-controller-outline' },
  ],
  goals: [
    { id: 'g1', name: 'Emergency fund', target: 250000, saved: 128000, deadline: 'December 2026', color: '#173F32', icon: 'shield-checkmark-outline' },
    { id: 'g2', name: 'Thailand trip', target: 120000, saved: 76500, deadline: 'March 2027', color: '#62A8F5', icon: 'airplane-outline' },
    { id: 'g3', name: 'New MacBook', target: 220000, saved: 42000, deadline: 'August 2027', color: '#A78BFA', icon: 'laptop-outline' },
  ],
  bills: [
    { id: 'r1', name: 'Apartment rent', amount: 22000, dueDay: 5, category: 'Housing', icon: 'home-outline' },
    { id: 'r2', name: 'Internet', amount: 1200, dueDay: 8, category: 'Utilities', icon: 'wifi-outline' },
    { id: 'r3', name: 'Netflix', amount: 850, dueDay: 14, category: 'Entertainment', icon: 'tv-outline' },
  ],
};
