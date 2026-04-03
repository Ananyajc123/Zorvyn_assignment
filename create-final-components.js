const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'finance-dashboard', 'src', 'components');

function writeFile(filepath, content) {
  const fullPath = path.join(baseDir, filepath);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(fullPath, content);
  console.log('   ✓ ' + filepath);
}

console.log('\n🎨 Creating Final Dashboard Components...\n');

// Dashboard Component
writeFile('Dashboard/Dashboard.jsx', `import React from 'react';
import { useApp } from '../../context/AppContext';
import { calculateSummary, formatCurrency, calculateMonthlyTrends, calculateCategoryBreakdown } from '../../utils/calculations';
import { Wallet, TrendingDown, TrendingUp, PiggyBank, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#C9CBCF'];

const SummaryCard = ({ title, value, change, icon: Icon, trend }) => {
  const isPositive = trend === 'up';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2">{value}</h3>
          {change && (
            <div className={\`flex items-center gap-1 mt-2 text-sm \${isPositive ? 'text-green-600' : 'text-red-600'}\`}>
              {isPositive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
              <span>{change}</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className="p-3 bg-primary-50 dark:bg-primary-900 rounded-lg">
            <Icon className="h-6 w-6 text-primary-500" />
          </div>
        )}
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { transactions, darkMode } = useApp();
  const summary = calculateSummary(transactions);
  const trends = calculateMonthlyTrends(transactions);
  const breakdown = calculateCategoryBreakdown(transactions);

  const colors = {
    income: '#10b981',
    expenses: '#ef4444',
    grid: darkMode ? '#374151' : '#e5e7eb',
    text: darkMode ? '#9ca3af' : '#6b7280'
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Your financial overview at a glance</p>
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
          value={summary.savingsRate.toFixed(1) + '%'}
          change="+2.3% from last month"
          trend="up"
          icon={PiggyBank}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Balance Trend */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Balance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trends}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis dataKey="month" stroke={colors.text} style={{ fontSize: '12px' }} />
              <YAxis stroke={colors.text} style={{ fontSize: '12px' }} tickFormatter={(value) => '$' + value / 1000 + 'k'} />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                  border: '1px solid ' + (darkMode ? '#374151' : '#e5e7eb'),
                  borderRadius: '8px'
                }}
                formatter={(value) => '$' + value.toLocaleString()}
              />
              <Legend />
              <Line type="monotone" dataKey="income" stroke={colors.income} strokeWidth={2} dot={{ fill: colors.income, r: 4 }} />
              <Line type="monotone" dataKey="expenses" stroke={colors.expenses} strokeWidth={2} dot={{ fill: colors.expenses, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Spending Breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Spending Breakdown</h3>
          {breakdown.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={breakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => name + ' ' + (percent * 100).toFixed(0) + '%'}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {breakdown.map((entry, index) => (
                    <Cell key={'cell-' + index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                    border: '1px solid ' + (darkMode ? '#374151' : '#e5e7eb'),
                    borderRadius: '8px'
                  }}
                  formatter={(value) => '$' + value.toLocaleString()}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-500">No expense data available</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
`);

console.log('\n✅ All components created successfully!');
console.log('\n='.repeat(70));
console.log('🎉 FINANCE DASHBOARD IS COMPLETE!');
console.log('='.repeat(70));
console.log('\n📂 Project: C:\\Zorvyn\\finance-dashboard');
console.log('\n📋 Final steps:');
console.log('   cd finance-dashboard');
console.log('   npm run dev');
console.log('\n🌐 Opens at: http://localhost:3000\n');
