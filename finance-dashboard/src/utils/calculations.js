import { format, subMonths, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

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
