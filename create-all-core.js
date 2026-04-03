const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'finance-dashboard', 'src');

function writeFile(filepath, content) {
  const fullPath = path.join(baseDir, filepath);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(fullPath, content);
  console.log('   ✓ ' + filepath);
}

console.log('\n🚀 Creating ALL React components...\n');

// 1. App Context
console.log('📦 Creating Context...');
writeFile('context/AppContext.jsx', `import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockTransactions } from '../data/mockTransactions';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

export const AppProvider = ({ children }) => {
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
      id: 'txn-' + Date.now(),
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
`);

// 2. Utilities
console.log('\n📦 Creating Utilities...');
writeFile('utils/calculations.js', `import { format, subMonths, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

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
    if (filters.search && !txn.description.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }
    if (filters.category !== 'all' && txn.category !== filters.category) {
      return false;
    }
    if (filters.type !== 'all' && txn.type !== filters.type) {
      return false;
    }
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
`);

writeFile('utils/exportCSV.js', `export const exportToCSV = (transactions) => {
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
    ...rows.map(row => row.map(cell => '"' + cell + '"').join(','))
  ].join('\\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', 'transactions-' + Date.now() + '.csv');
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
`);

console.log('\n✅ Core files created!');
console.log('\n📋 Run "node create-all-ui.js" next to add all UI components');
