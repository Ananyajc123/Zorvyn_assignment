import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { calculateSummary, calculateCategoryBreakdown, calculateMonthlyTrends, formatCurrency } from '../../utils/calculations';

export default function Insights() {
  const { transactions, darkMode } = useApp();
  const summary = calculateSummary(transactions);
  const categories = calculateCategoryBreakdown(transactions);
  const trends = calculateMonthlyTrends(transactions);

  const insights = useMemo(() => {
    const allInsights = [];

    // Insight 1: Top spending category
    if (categories.length > 0) {
      allInsights.push({
        icon: '🏆',
        title: 'Top Spending Category',
        description: `${categories[0].name}: ${formatCurrency(categories[0].value)}`,
        color: 'bg-red-100 text-red-800'
      });
    }

    // Insight 2: Savings rate
    const savingsHealth = summary.savingsRate > 20 ? '✅ Excellent' : summary.savingsRate > 10 ? '⚠️ Good' : '❌ Low';
    allInsights.push({
      icon: '💡',
      title: 'Savings Rate',
      description: `${summary.savingsRate.toFixed(1)}% - ${savingsHealth}`,
      color: 'bg-blue-100 text-blue-800'
    });

    // Insight 3: Average monthly spending
    const avgMonthlySpending = summary.expenses / 6;
    allInsights.push({
      icon: '📊',
      title: 'Average Monthly Spending',
      description: formatCurrency(avgMonthlySpending),
      color: 'bg-yellow-100 text-yellow-800'
    });

    // Insight 4: Monthly balance trend
    const recentMonths = trends.slice(-3);
    const avgBalance = recentMonths.reduce((sum, m) => sum + m.balance, 0) / recentMonths.length;
    const trend = avgBalance > 0 ? '📈 Improving' : '📉 Declining';
    allInsights.push({
      icon: '💰',
      title: 'Recent Balance Trend',
      description: `${trend} - Avg: ${formatCurrency(avgBalance)}/month`,
      color: 'bg-green-100 text-green-800'
    });

    // Insight 5: Expense ratio
    const expenseRatio = (summary.expenses / (summary.income || 1)) * 100;
    const ratioStatus = expenseRatio < 80 ? '✅ Good' : expenseRatio < 90 ? '⚠️ Fair' : '❌ High';
    allInsights.push({
      icon: '📈',
      title: 'Expense Ratio',
      description: `${expenseRatio.toFixed(1)}% of income - ${ratioStatus}`,
      color: 'bg-purple-100 text-purple-800'
    });

    // Insight 6: Income vs Expenses
    const difference = summary.income - summary.expenses;
    allInsights.push({
      icon: '💵',
      title: 'Net Position',
      description: `${difference > 0 ? '✅' : '❌'} ${formatCurrency(difference)}`,
      color: difference > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
    });

    return allInsights;
  }, [categories, summary, trends]);

  return (
    <div className={`space-y-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Financial Insights</h1>
        <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
          AI-powered analysis of your spending patterns and financial health
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {insights.map((insight, index) => (
          <div key={index} className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
            <div className="flex items-start space-x-4">
              <div className="text-3xl">{insight.icon}</div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">{insight.title}</h3>
                <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                  {insight.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
        <h2 className="text-2xl font-bold mb-4">Spending Breakdown</h2>
        <div className="space-y-3">
          {categories.map((cat, index) => (
            <div key={index}>
              <div className="flex justify-between items-center mb-1">
                <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{cat.name}</span>
                <span className="font-semibold">{formatCurrency(cat.value)}</span>
              </div>
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2 overflow-hidden`}>
                <div
                  className="bg-blue-500 h-full"
                  style={{
                    width: `${(cat.value / (categories[0]?.value || 1)) * 100}%`
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
        <h2 className="text-2xl font-bold mb-4">Monthly Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className="text-left py-2 px-3">Month</th>
                <th className="text-right py-2 px-3">Income</th>
                <th className="text-right py-2 px-3">Expenses</th>
                <th className="text-right py-2 px-3">Balance</th>
              </tr>
            </thead>
            <tbody>
              {trends.map((month, index) => (
                <tr key={index} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className="py-3 px-3">{month.month}</td>
                  <td className="text-right py-3 px-3">
                    <span className="text-green-500 font-semibold">{formatCurrency(month.income)}</span>
                  </td>
                  <td className="text-right py-3 px-3">
                    <span className="text-red-500 font-semibold">{formatCurrency(month.expenses)}</span>
                  </td>
                  <td className="text-right py-3 px-3">
                    <span className={month.balance > 0 ? 'text-green-500 font-semibold' : 'text-red-500 font-semibold'}>
                      {formatCurrency(month.balance)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
