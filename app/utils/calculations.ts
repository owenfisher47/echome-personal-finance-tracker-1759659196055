import { Expense, ExpenseCategory, ExpenseSummary, EXPENSE_CATEGORIES } from '../types/expense';
import { startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

export const calculateExpenseSummary = (expenses: Expense[]): ExpenseSummary => {
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const expenseCount = expenses.length;
  const averageExpense = expenseCount > 0 ? totalExpenses / expenseCount : 0;

  // Calculate category breakdown
  const categoryBreakdown: Record<ExpenseCategory, number> = EXPENSE_CATEGORIES.reduce(
    (acc, category) => ({ ...acc, [category]: 0 }),
    {} as Record<ExpenseCategory, number>
  );

  expenses.forEach(expense => {
    categoryBreakdown[expense.category] += expense.amount;
  });

  // Calculate current month total
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);
  
  const monthlyExpenses = expenses.filter(expense => 
    isWithinInterval(new Date(expense.date), { start: monthStart, end: monthEnd })
  );
  
  const monthlyTotal = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  return {
    totalExpenses,
    expenseCount,
    averageExpense,
    categoryBreakdown,
    monthlyTotal
  };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

export const formatDate = (date: string): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(new Date(date));
};