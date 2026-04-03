const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Zorvyn\\finance-dashboard\\src';

const components = {
  // Mock Data
  'data/mockTransactions.js': `import { subMonths, subDays, startOfMonth } from 'date-fns';

// Generate realistic transaction data
const categories = {
  expense: [
    { name: 'Food & Dining', color: '#FF6384', icon: 'utensils' },
    { name: 'Transportation', color: '#36A2EB', icon: 'car' },
    { name: 'Shopping', color: '#FFCE56', icon: 'shopping-bag' },
    { name: 'Bills & Utilities', color: '#4BC0C0', icon: 'receipt' },
    { name: 'Entertainment', color: '#9966FF', icon: 'film' },
    { name: 'Healthcare', color: '#FF9F40', icon: 'heart-pulse' },
    { name: 'Other', color: '#C9CBCF', icon: 'more-horizontal' }
  ],
  income: [
    { name: 'Salary', color: '#4CAF50', icon: 'briefcase' },
    { name: 'Freelance', color: '#8BC34A', icon: 'laptop' },
    { name: 'Investment', color: '#CDDC39', icon: 'trending-up' },
    { name: 'Other Income', color: '#FFEB3B', icon: 'dollar-sign' }
  ]
};

const generateTransactions = () => {
  const transactions = [];
  const today = new Date();
  let id = 1;

  // Generate transactions for last 6 months
  for (let month = 0; month < 6; month++) {
    const monthStart = startOfMonth(subMonths(today, month));
    
    // Add monthly salary
    transactions.push({
      id: \`txn-\${id++}\`,
      date: monthStart.toISOString(),
      description: 'Monthly Salary',
      amount: 5500 + Math.random() * 500,
      category: 'Salary',
      type: 'income'
    });

    // Random freelance income (40% chance)
    if (Math.random() > 0.6) {
      transactions.push({
        id: \`txn-\${id++}\`,
        date: subDays(monthStart, Math.floor(Math.random() * 10)).toISOString(),
        description: 'Freelance Project',
        amount: 800 + Math.random() * 1200,
        category: 'Freelance',
        type: 'income'
      });
    }

    // Generate 10-15 expense transactions per month
    const numExpenses = 10 + Math.floor(Math.random() * 6);
    for (let i = 0; i < numExpenses; i++) {
      const expenseCategories = categories.expense;
      const category = expenseCategories[Math.floor(Math.random() * expenseCategories.length)];
      
      const descriptions = {
        'Food & Dining': ['Grocery Store', 'Restaurant', 'Coffee Shop', 'Fast Food', 'Lunch'],
        'Transportation': ['Gas Station', 'Uber Ride', 'Public Transit', 'Parking Fee', 'Car Service'],
        'Shopping': ['Online Purchase', 'Clothing Store', 'Electronics', 'Home Goods', 'Amazon Order'],
        'Bills & Utilities': ['Electric Bill', 'Internet Bill', 'Phone Bill', 'Water Bill', 'Rent'],
        'Entertainment': ['Movie Tickets', 'Streaming Service', 'Concert', 'Gaming', 'Books'],
        'Healthcare': ['Pharmacy', 'Doctor Visit', 'Gym Membership', 'Health Insurance', 'Dental'],
        'Other': ['Gift', 'Donation', 'Subscription', 'Misc Purchase', 'Service Fee']
      };

      const amounts = {
        'Food & Dining': [15, 120],
        'Transportation': [10, 80],
        'Shopping': [30, 300],
        'Bills & Utilities': [50, 200],
        'Entertainment': [15, 100],
        'Healthcare': [20, 150],
        'Other': [10, 100]
      };

      const desc = descriptions[category.name];
      const [min, max] = amounts[category.name];
      
      transactions.push({
        id: \`txn-\${id++}\`,
        date: subDays(monthStart, Math.floor(Math.random() * 28)).toISOString(),
        description: desc[Math.floor(Math.random() * desc.length)],
        amount: min + Math.random() * (max - min),
        category: category.name,
        type: 'expense'
      });
    }
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const mockTransactions = generateTransactions();
export const transactionCategories = categories;
`,

  // Context
  'context/AppContext.jsx': `import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockTransactions } from '../data/mockTransactions';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Load from localStorage or use defaults
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance-transactions');
    return saved ? JSON.parse(saved) : mockTransactions;
  });

  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('finance-role') || 'admin';
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('finance-theme');
    return saved === 'dark';
  });

  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    type: 'all',
    dateRange: 'all'
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('finance-transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finance-role', userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem('finance-theme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: \`txn-\${Date.now()}\`,
      date: new Date().toISOString()
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const updateTransaction = (id, updates) => {
    setTransactions(transactions.map(txn => 
      txn.id === id ? { ...txn, ...updates } : txn
    ));
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(txn => txn.id !== id));
  };

  const toggleTheme = () => setDarkMode(!darkMode);
  
  const changeRole = (role) => setUserRole(role);

  const value = {
    transactions,
    userRole,
    darkMode,
    filters,
    setFilters,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    toggleTheme,
    changeRole
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
`,

  // Utilities
  'utils/calculations.js': `import { format, subMonths, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

export const calculateSummary = (transactions) => {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const balance = income - expenses;
  const savingsRate = income > 0 ? ((balance / income) * 100) : 0;

  return { balance, income, expenses, savingsRate };
};

export const calculateMonthlyTrends = (transactions, months = 6) => {
  const trends = [];
  const today = new Date();

  for (let i = months - 1; i >= 0; i--) {
    const monthDate = subMonths(today, i);
    const monthStart = startOfMonth(monthDate);
    const monthEnd = endOfMonth(monthDate);

    const monthTransactions = transactions.filter(t => {
      const txnDate = new Date(t.date);
      return isWithinInterval(txnDate, { start: monthStart, end: monthEnd });
    });

    const income = monthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = monthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    trends.push({
      month: format(monthDate, 'MMM yy'),
      income: Math.round(income),
      expenses: Math.round(expenses),
      balance: Math.round(income - expenses)
    });
  }

  return trends;
};

export const calculateCategoryBreakdown = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const breakdown = {};

  expenses.forEach(txn => {
    if (!breakdown[txn.category]) {
      breakdown[txn.category] = 0;
    }
    breakdown[txn.category] += txn.amount;
  });

  return Object.entries(breakdown)
    .map(([name, value]) => ({
      name,
      value: Math.round(value)
    }))
    .sort((a, b) => b.value - a.value);
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export const filterTransactions = (transactions, filters) => {
  return transactions.filter(txn => {
    // Search filter
    if (filters.search && !txn.description.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }

    // Category filter
    if (filters.category !== 'all' && txn.category !== filters.category) {
      return false;
    }

    // Type filter
    if (filters.type !== 'all' && txn.type !== filters.type) {
      return false;
    }

    // Date range filter
    if (filters.dateRange !== 'all') {
      const txnDate = new Date(txn.date);
      const today = new Date();
      
      switch (filters.dateRange) {
        case 'week':
          return txnDate >= subMonths(today, 0) && txnDate.getDate() >= today.getDate() - 7;
        case 'month':
          return txnDate >= startOfMonth(today);
        case '3months':
          return txnDate >= subMonths(today, 3);
        default:
          return true;
      }
    }

    return true;
  });
};
`,

  'utils/exportCSV.js': `export const exportToCSV = (transactions) => {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  
  const rows = transactions.map(txn => [
    new Date(txn.date).toLocaleDateString(),
    txn.description,
    txn.category,
    txn.type,
    txn.amount.toFixed(2)
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => \`"\${cell}"\`).join(','))
  ].join('\\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', \`transactions-\${Date.now()}.csv\`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
`
};

console.log('Creating React components...');
Object.entries(components).forEach(([filename, content]) => {
  const fullPath = path.join(baseDir, filename);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(fullPath, content);
  console.log(`✓ Created: ${filename}`);
});

console.log('\\n✅ Core files created!');
console.log('Next: Run "node create-ui-components.js" to add all UI components');
