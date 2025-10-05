'use client';

import React from 'react';
import { DollarSign, TrendingUp, Calendar, BarChart3 } from 'lucide-react';
import { ExpenseSummary } from '../types/expense';
import { formatCurrency } from '../utils/calculations';

interface ExpenseSummaryProps {
  summary: ExpenseSummary;
}

export default function ExpenseSummaryComponent({ summary }: ExpenseSummaryProps) {
  const stats = [
    {
      label: 'Total Spent',
      value: formatCurrency(summary.totalExpenses),
      icon: DollarSign,
      color: 'text-red-600 bg-red-100',
    },
    {
      label: 'This Month',
      value: formatCurrency(summary.monthlyTotal),
      icon: Calendar,
      color: 'text-blue-600 bg-blue-100',
    },
    {
      label: 'Total Expenses',
      value: summary.expenseCount.toString(),
      icon: BarChart3,
      color: 'text-green-600 bg-green-100',
    },
    {
      label: 'Average Expense',
      value: formatCurrency(summary.averageExpense),
      icon: TrendingUp,
      color: 'text-purple-600 bg-purple-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="card p-6">
            <div className="flex items-center">
              <div className={`p-2 rounded-lg ${stat.color} mr-4`}>
                <Icon size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}