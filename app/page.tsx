'use client';

import React, { useState, useEffect } from 'react';
import { Expense } from './types/expense';
import { calculateExpenseSummary } from './utils/calculations';
import { saveExpenses, loadExpenses } from './utils/storage';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseChart from './components/ExpenseChart';
import ExpenseSummaryComponent from './components/ExpenseSummary';

export default function HomePage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load expenses from localStorage on component mount
  useEffect(() => {
    const savedExpenses = loadExpenses();
    setExpenses(savedExpenses);
    setIsLoading(false);
  }, []);

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    if (!isLoading) {
      saveExpenses(expenses);
    }
  }, [expenses, isLoading]);

  const handleAddExpense = (expense: Expense) => {
    setExpenses(prev => [expense, ...prev]);
  };

  const handleDeleteExpense = (id: string) => {
    if (confirm('Are you sure you want to delete this expense?')) {
      setExpenses(prev => prev.filter(expense => expense.id !== id));
    }
  };

  const summary = calculateExpenseSummary(expenses);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your expenses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Personal Finance Tracker</h1>
          <p className="text-gray-600 mt-2">Track your expenses and visualize your spending patterns</p>
        </div>

        {/* Summary Stats */}
        <div className="mb-8">
          <ExpenseSummaryComponent summary={summary} />
        </div>

        {/* Add Expense Form */}
        <div className="mb-8">
          <ExpenseForm onAddExpense={handleAddExpense} />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Expense List */}
          <div>
            <ExpenseList 
              expenses={expenses} 
              onDeleteExpense={handleDeleteExpense} 
            />
          </div>

          {/* Charts */}
          <div>
            <ExpenseChart summary={summary} />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p>Personal Finance Tracker - Built with Next.js and TypeScript</p>
        </footer>
      </div>
    </div>
  );
}