'use client';

import React from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { ExpenseSummary, CATEGORY_COLORS } from '../types/expense';
import { formatCurrency } from '../utils/calculations';

// Register ChartJS components
ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface ExpenseChartProps {
  summary: ExpenseSummary;
}

export default function ExpenseChart({ summary }: ExpenseChartProps) {
  // Filter out categories with zero spending
  const nonZeroCategories = Object.entries(summary.categoryBreakdown)
    .filter(([, amount]) => amount > 0);

  if (nonZeroCategories.length === 0) {
    return (
      <div className="card p-8 text-center">
        <h3 className="text-lg font-medium text-gray-900 mb-2">No data to display</h3>
        <p className="text-gray-600">Add some expenses to see spending breakdown charts.</p>
      </div>
    );
  }

  // Prepare data for charts
  const labels = nonZeroCategories.map(([category]) => category);
  const data = nonZeroCategories.map(([, amount]) => amount);
  const backgroundColors = nonZeroCategories.map(([category]) => CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS]);

  const doughnutData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: backgroundColors,
        borderColor: backgroundColors.map(color => color),
        borderWidth: 2,
      },
    ],
  };

  const barData = {
    labels,
    datasets: [
      {
        label: 'Amount Spent',
        data,
        backgroundColor: backgroundColors.map(color => color + '80'), // Add transparency
        borderColor: backgroundColors,
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const value = formatCurrency(context.parsed);
            const total = summary.totalExpenses;
            const percentage = ((context.parsed / total) * 100).toFixed(1);
            return `${context.label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
  };

  const barOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: any) => formatCurrency(value),
        },
      },
    },
  };

  return (
    <div className="space-y-6">
      {/* Category Breakdown - Doughnut Chart */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">Spending by Category</h3>
        <div className="h-80">
          <Doughnut data={doughnutData} options={chartOptions} />
        </div>
      </div>

      {/* Category Breakdown - Bar Chart */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">Category Comparison</h3>
        <div className="h-80">
          <Bar data={barData} options={barOptions} />
        </div>
      </div>
    </div>
  );
}