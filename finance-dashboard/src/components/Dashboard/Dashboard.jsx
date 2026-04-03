import React from 'react';
import { useApp } from '../../context/AppContext';
import { calculateSummary, calculateMonthlyTrends, calculateCategoryBreakdown, formatCurrency } from '../../utils/calculations';
import BalanceCard from '../Common/BalanceCard';
import TrendChart from '../Common/TrendChart';
import CategoryChart from '../Common/CategoryChart';

export default function Dashboard() {
  const { transactions, darkMode } = useApp();
  const summary = calculateSummary(transactions);
  const trends = calculateMonthlyTrends(transactions);
  const categories = calculateCategoryBreakdown(transactions);

  return (
    <div className={`space-y-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <BalanceCard 
          title="Total Balance" 
          amount={summary.balance} 
          color="bg-blue-500"
          icon="💰"
        />
        <BalanceCard 
          title="Total Income" 
          amount={summary.income} 
          color="bg-green-500"
          icon="📈"
        />
        <BalanceCard 
          title="Total Expenses" 
          amount={summary.expenses} 
          color="bg-red-500"
          icon="📉"
        />
        <BalanceCard 
          title="Savings Rate" 
          amount={`${summary.savingsRate.toFixed(1)}%`} 
          color="bg-purple-500"
          icon="🎯"
          isPercentage={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TrendChart data={trends} />
        <CategoryChart data={categories} />
      </div>

      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
        <h2 className="text-2xl font-bold mb-4">Financial Summary</h2>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Average Monthly Income:</span>
            <span className="font-semibold text-green-500">{formatCurrency(summary.income / 6)}</span>
          </div>
          <div className="flex justify-between">
            <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Average Monthly Expenses:</span>
            <span className="font-semibold text-red-500">{formatCurrency(summary.expenses / 6)}</span>
          </div>
          <div className="border-t pt-3 flex justify-between">
            <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Total Transactions:</span>
            <span className="font-semibold">{transactions.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
