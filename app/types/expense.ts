export interface Expense {
  id: string;
  amount: number;
  description: string;
  category: ExpenseCategory;
  date: string; // ISO string
  createdAt: string; // ISO string
}

export type ExpenseCategory = 
  | 'Food & Dining'
  | 'Transportation'
  | 'Shopping'
  | 'Entertainment'
  | 'Bills & Utilities'
  | 'Healthcare'
  | 'Travel'
  | 'Education'
  | 'Other';

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Travel',
  'Education',
  'Other'
];

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  'Food & Dining': '#ef4444',
  'Transportation': '#3b82f6',
  'Shopping': '#8b5cf6',
  'Entertainment': '#f59e0b',
  'Bills & Utilities': '#10b981',
  'Healthcare': '#ec4899',
  'Travel': '#06b6d4',
  'Education': '#84cc16',
  'Other': '#6b7280'
};

export interface ExpenseSummary {
  totalExpenses: number;
  expenseCount: number;
  averageExpense: number;
  categoryBreakdown: Record<ExpenseCategory, number>;
  monthlyTotal: number;
}