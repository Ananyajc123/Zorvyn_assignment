const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Zorvyn\\finance-dashboard\\src';

const components = {
  'components/Insights/InsightsPanel.jsx': `import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, PieChart } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { calculateCategoryBreakdown, calculateMonthlyTrends, formatCurrency } from '../../utils/calculations';

const InsightsPanel = () => {
  const { transactions } = useApp();
  
  const categoryBreakdown = calculateCategoryBreakdown(transactions);
  const monthlyTrends = calculateMonthlyTrends(transactions, 6);

  // Calculate insights
  const topCategory = categoryBreakdown[0];
  const currentMonth = monthlyTrends[monthlyTrends.length - 1];
  const previousMonth = monthlyTrends[monthlyTrends.length - 2];

  const monthlyChange = previousMonth
    ? ((currentMonth.expenses - previousMonth.expenses) / previousMonth.expenses) * 100
    : 0;

  const incomeVsExpense = currentMonth
    ? ((currentMonth.income - currentMonth.expenses) / currentMonth.income) * 100
    : 0;

  const topExpenses = transactions
    .filter(t => t.type === 'expense')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Financial Insights</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Key observations from your financial data
        </p>
      </div>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Highest Spending Category */}
        <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-xl p-6 border border-red-200 dark:border-red-800">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 mb-2">
                <PieChart className="h-5 w-5" />
                <span className="text-sm font-medium">Top Spending Category</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {topCategory?.name || 'N/A'}
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-300">
                {topCategory ? formatCurrency(topCategory.value) : '$0'}
              </p>
            </div>
          </div>
        </div>

        {/* Monthly Comparison */}
        <div className={\`bg-gradient-to-br rounded-xl p-6 border \${
          monthlyChange > 0
            ? 'from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800'
            : 'from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800'
        }\`}>
          <div className="flex items-start justify-between">
            <div>
              <div className={\`flex items-center gap-2 mb-2 \${
                monthlyChange > 0
                  ? 'text-orange-600 dark:text-orange-400'
                  : 'text-green-600 dark:text-green-400'
              }\`}>
                {monthlyChange > 0 ? (
                  <TrendingUp className="h-5 w-5" />
                ) : (
                  <TrendingDown className="h-5 w-5" />
                )}
                <span className="text-sm font-medium">Month-over-Month</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {Math.abs(monthlyChange).toFixed(1)}%
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {monthlyChange > 0 ? 'Increase' : 'Decrease'} in spending
              </p>
            </div>
          </div>
        </div>

        {/* Income vs Expense Ratio */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
                <DollarSign className="h-5 w-5" />
                <span className="text-sm font-medium">Savings Rate</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {incomeVsExpense.toFixed(1)}%
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Of income saved this month
              </p>
            </div>
          </div>
        </div>

        {/* Average Transaction */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 mb-2">
                <TrendingUp className="h-5 w-5" />
                <span className="text-sm font-medium">Average Expense</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {formatCurrency(
                  transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0) /
                  transactions.filter(t => t.type === 'expense').length || 0
                )}
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Per transaction
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Top 5 Expenses */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Top 5 Largest Expenses
        </h3>
        <div className="space-y-3">
          {topExpenses.map((expense, index) => (
            <div key={expense.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 rounded-full text-sm font-semibold">
                  {index + 1}
                </span>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {expense.description}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {expense.category}
                  </p>
                </div>
              </div>
              <span className="text-lg font-semibold text-red-600 dark:text-red-400">
                {formatCurrency(expense.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Trend Summary */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          6-Month Trend Summary
        </h3>
        <div className="space-y-2">
          {monthlyTrends.map((trend, index) => (
            <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {trend.month}
              </span>
              <div className="flex items-center gap-4">
                <span className="text-sm text-green-600 dark:text-green-400">
                  +{formatCurrency(trend.income)}
                </span>
                <span className="text-sm text-red-600 dark:text-red-400">
                  -{formatCurrency(trend.expenses)}
                </span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white min-w-[80px] text-right">
                  {formatCurrency(trend.balance)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;
`,

  'App.jsx': `import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { calculateSummary, formatCurrency } from './utils/calculations';
import { Wallet, TrendingDown, TrendingUp, PiggyBank } from 'lucide-react';

// Components
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import SummaryCard from './components/Dashboard/SummaryCard';
import BalanceTrend from './components/Dashboard/BalanceTrend';
import SpendingChart from './components/Dashboard/SpendingChart';
import TransactionList from './components/Transactions/TransactionList';
import TransactionFilters from './components/Transactions/TransactionFilters';
import InsightsPanel from './components/Insights/InsightsPanel';

function App() {
  const { transactions } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const summary = calculateSummary(transactions);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Your financial overview at a glance
                </p>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <SummaryCard
                  title="Total Balance"
                  value={formatCurrency(summary.balance)}
                  trend={summary.balance > 0 ? 'up' : 'down'}
                  icon={Wallet}
                />
                <SummaryCard
                  title="Total Income"
                  value={formatCurrency(summary.income)}
                  change="+12.5% from last month"
                  trend="up"
                  icon={TrendingUp}
                />
                <SummaryCard
                  title="Total Expenses"
                  value={formatCurrency(summary.expenses)}
                  change="+8.2% from last month"
                  trend="down"
                  icon={TrendingDown}
                />
                <SummaryCard
                  title="Savings Rate"
                  value={\`\${summary.savingsRate.toFixed(1)}%\`}
                  change="+2.3% from last month"
                  trend="up"
                  icon={PiggyBank}
                />
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <BalanceTrend />
                <SpendingChart />
              </div>
            </div>
          )}

          {/* Transactions Tab */}
          {activeTab === 'transactions' && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-1">
                <TransactionFilters />
              </div>
              <div className="lg:col-span-3">
                <TransactionList />
              </div>
            </div>
          )}

          {/* Insights Tab */}
          {activeTab === 'insights' && <InsightsPanel />}
        </main>
      </div>
    </div>
  );
}

export default App;
`
};

console.log('Creating insights and main App...');
Object.entries(components).forEach(([filename, content]) => {
  const fullPath = path.join(baseDir, filename);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(fullPath, content);
  console.log(`✓ Created: ${filename}`);
});

console.log('\\n✅ All components created!');
console.log('Next: Run "node create-readme.js" to create README and complete the project');
