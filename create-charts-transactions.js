const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Zorvyn\\finance-dashboard\\src\\components';

const components = {
  'Dashboard/BalanceTrend.jsx': `import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';
import { calculateMonthlyTrends } from '../../utils/calculations';

const BalanceTrend = () => {
  const { transactions, darkMode } = useApp();
  const trends = calculateMonthlyTrends(transactions);

  const colors = {
    income: '#10b981',
    expenses: '#ef4444',
    grid: darkMode ? '#374151' : '#e5e7eb',
    text: darkMode ? '#9ca3af' : '#6b7280'
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Balance Trend
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={trends}>
          <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
          <XAxis 
            dataKey="month" 
            stroke={colors.text}
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke={colors.text}
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => \`$\${value / 1000}k\`}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: darkMode ? '#1f2937' : '#ffffff',
              border: \`1px solid \${darkMode ? '#374151' : '#e5e7eb'}\`,
              borderRadius: '8px',
              color: darkMode ? '#fff' : '#000'
            }}
            formatter={(value) => \`$\${value.toLocaleString()}\`}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="income" 
            stroke={colors.income} 
            strokeWidth={2}
            dot={{ fill: colors.income, r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="expenses" 
            stroke={colors.expenses} 
            strokeWidth={2}
            dot={{ fill: colors.expenses, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BalanceTrend;
`,

  'Dashboard/SpendingChart.jsx': `import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useApp } from '../../context/AppContext';
import { calculateCategoryBreakdown } from '../../utils/calculations';

const COLORS = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#C9CBCF'];

const SpendingChart = () => {
  const { transactions, darkMode } = useApp();
  const breakdown = calculateCategoryBreakdown(transactions);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Spending Breakdown
      </h3>
      {breakdown.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={breakdown}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => \`\${name} \${(percent * 100).toFixed(0)}%\`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {breakdown.map((entry, index) => (
                <Cell key={\`cell-\${index}\`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                border: \`1px solid \${darkMode ? '#374151' : '#e5e7eb'}\`,
                borderRadius: '8px'
              }}
              formatter={(value) => \`$\${value.toLocaleString()}\`}
            />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex items-center justify-center h-64 text-gray-500">
          No expense data available
        </div>
      )}
    </div>
  );
};

export default SpendingChart;
`,

  'Transactions/TransactionFilters.jsx': `import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const TransactionFilters = () => {
  const { filters, setFilters, transactions } = useApp();

  const categories = [...new Set(transactions.map(t => t.category))];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 space-y-4">
      <div className="flex items-center gap-2 text-gray-900 dark:text-white">
        <SlidersHorizontal className="h-5 w-5" />
        <h3 className="font-semibold">Filters</h3>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search transactions..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      {/* Type Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Type
        </label>
        <select
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Category Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Category
        </label>
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Date Range */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Date Range
        </label>
        <select
          value={filters.dateRange}
          onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
          className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Time</option>
          <option value="week">Last Week</option>
          <option value="month">This Month</option>
          <option value="3months">Last 3 Months</option>
        </select>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => setFilters({ search: '', category: 'all', type: 'all', dateRange: 'all' })}
        className="w-full px-4 py-2 text-sm text-primary-600 dark:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition"
      >
        Clear All Filters
      </button>
    </div>
  );
};

export default TransactionFilters;
`
};

console.log('Creating charts and transaction components...');
Object.entries(components).forEach(([filename, content]) => {
  const fullPath = path.join(baseDir, filename);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(fullPath, content);
  console.log(`✓ Created: ${filename}`);
});

console.log('\\n✅ Charts and filters created!');
console.log('Next: Run "node create-transaction-modal.js" for modal and list components');
