import React, { createContext, useContext, useState, useEffect } from 'react';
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
