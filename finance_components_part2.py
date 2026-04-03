"""
Part 2: Component Files for Finance Dashboard
This contains all the React component code
"""

# Continue from part 1...
MORE_FILES = {
    # ========== MOCK DATA ==========
    "src/data/mockTransactions.js": '''import { subMonths, subDays, startOfMonth, endOfMonth, format } from 'date-fns';

const CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Bills & Utilities',
  'Entertainment',
  'Healthcare',
  'Salary',
  'Freelance',
  'Investment',
  'Other'
];

const EXPENSE_CATEGORIES = CATEGORIES.slice(0, 6);
const INCOME_CATEGORIES = CATEGORIES.slice(6);

// Realistic transaction descriptions
const DESCRIPTIONS = {
  'Food & Dining': [
    'Starbucks Coffee', 'Whole Foods Market', 'Pizza Hut', 'McDonalds',
    'Chipotle', 'Local Diner', 'Sushi Restaurant', 'Thai Food',
    'Grocery Store', 'Farmers Market'
  ],
  'Transportation': [
    'Uber Ride', 'Gas Station', 'Metro Card', 'Parking Fee',
    'Car Maintenance', 'Auto Insurance', 'Lyft Ride', 'Bus Pass'
  ],
  'Shopping': [
    'Amazon Purchase', 'Target', 'Best Buy', 'Walmart',
    'Clothing Store', 'Online Shop', 'Mall Purchase', 'Book Store'
  ],
  'Bills & Utilities': [
    'Electric Bill', 'Internet Service', 'Water Bill', 'Phone Bill',
    'Rent Payment', 'Netflix Subscription', 'Spotify Premium', 'Gym Membership'
  ],
  'Entertainment': [
    'Movie Tickets', 'Concert', 'Streaming Service', 'Game Purchase',
    'Sports Event', 'Museum Entry', 'Theme Park', 'Weekend Trip'
  ],
  'Healthcare': [
    'Pharmacy', 'Doctor Visit', 'Dental Checkup', 'Health Insurance',
    'Prescription', 'Medical Supplies'
  ],
  'Salary': [
    'Monthly Salary', 'Bi-weekly Paycheck', 'Salary Deposit'
  ],
  'Freelance': [
    'Freelance Project', 'Consulting Fee', 'Side Gig Payment',
    'Contract Work'
  ],
  'Investment': [
    'Stock Dividend', 'Interest Income', 'Rental Income',
    'Investment Return'
  ],
  'Other': [
    'Cash Withdrawal', 'Bank Fee', 'Miscellaneous', 'Gift',
    'Refund', 'Bonus'
  ]
};

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomAmount(min, max) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(2));
}

function generateTransaction(date, index) {
  const isIncome = Math.random() > 0.75; // 25% chance of income
  const category = isIncome
    ? getRandomItem(INCOME_CATEGORIES)
    : getRandomItem(EXPENSE_CATEGORIES);
  
  const description = getRandomItem(DESCRIPTIONS[category]);
  
  let amount;
  if (category === 'Salary') {
    amount = getRandomAmount(4000, 6000);
  } else if (category === 'Freelance') {
    amount = getRandomAmount(500, 2000);
  } else if (category === 'Investment') {
    amount = getRandomAmount(100, 1000);
  } else if (category === 'Bills & Utilities') {
    amount = getRandomAmount(50, 300);
  } else if (category === 'Food & Dining') {
    amount = getRandomAmount(5, 80);
  } else if (category === 'Transportation') {
    amount = getRandomAmount(10, 150);
  } else if (category === 'Shopping') {
    amount = getRandomAmount(20, 400);
  } else if (category === 'Entertainment') {
    amount = getRandomAmount(15, 200);
  } else if (category === 'Healthcare') {
    amount = getRandomAmount(30, 250);
  } else {
    amount = getRandomAmount(10, 100);
  }

  return {
    id: `txn_${Date.now()}_${index}_${Math.random().toString(36).substr(2, 9)}`,
    date: date.toISOString().split('T')[0],
    amount: isIncome ? amount : -amount,
    category,
    description,
    type: isIncome ? 'income' : 'expense',
    createdAt: new Date().toISOString(),
  };
}

export function generateMockTransactions(count = 75) {
  const transactions = [];
  const endDate = new Date();
  const startDate = subMonths(endDate, 6);

  // Generate salary transactions (1-2 per month)
  for (let i = 0; i < 6; i++) {
    const monthStart = subMonths(endDate, i);
    const salaryDate = new Date(monthStart.getFullYear(), monthStart.getMonth(), 28);
    
    transactions.push({
      id: `salary_${i}`,
      date: format(salaryDate, 'yyyy-MM-dd'),
      amount: getRandomAmount(4500, 5500),
      category: 'Salary',
      description: 'Monthly Salary',
      type: 'income',
      createdAt: new Date().toISOString(),
    });
  }

  // Generate other transactions
  const remainingCount = count - 6;
  for (let i = 0; i < remainingCount; i++) {
    // Random date within last 6 months
    const daysAgo = Math.floor(Math.random() * 180);
    const txnDate = subDays(endDate, daysAgo);
    
    transactions.push(generateTransaction(txnDate, i));
  }

  // Sort by date (newest first)
  transactions.sort((a, b) => new Date(b.date) - new Date(a.date));

  return transactions;
}
''',

    # ========== UTILS ==========
    "src/utils/calculations.js": '''import { startOfMonth, endOfMonth, subMonths, format, parse } from 'date-fns';

export function calculateTotalBalance(transactions) {
  return transactions.reduce((sum, txn) => sum + txn.amount, 0);
}

export function calculateMonthlyIncome(transactions, month = new Date()) {
  const start = startOfMonth(month);
  const end = endOfMonth(month);
  
  return transactions
    .filter(txn => {
      const txnDate = new Date(txn.date);
      return txnDate >= start && txnDate <= end && txn.type === 'income';
    })
    .reduce((sum, txn) => sum + txn.amount, 0);
}

export function calculateMonthlyExpenses(transactions, month = new Date()) {
  const start = startOfMonth(month);
  const end = endOfMonth(month);
  
  return Math.abs(
    transactions
      .filter(txn => {
        const txnDate = new Date(txn.date);
        return txnDate >= start && txnDate <= end && txn.type === 'expense';
      })
      .reduce((sum, txn) => sum + txn.amount, 0)
  );
}

export function calculateSavingsRate(transactions) {
  const income = calculateMonthlyIncome(transactions);
  const expenses = calculateMonthlyExpenses(transactions);
  
  if (income === 0) return 0;
  
  return ((income - expenses) / income) * 100;
}

export function getBalanceTrendData(transactions, months = 6) {
  const data = [];
  const now = new Date();
  
  for (let i = months - 1; i >= 0; i--) {
    const month = subMonths(now, i);
    const monthStart = startOfMonth(month);
    const monthEnd = endOfMonth(month);
    
    const balance = transactions
      .filter(txn => {
        const txnDate = new Date(txn.date);
        return txnDate <= monthEnd;
      })
      .reduce((sum, txn) => sum + txn.amount, 0);
    
    data.push({
      month: format(month, 'MMM'),
      balance: parseFloat(balance.toFixed(2)),
    });
  }
  
  return data;
}

export function getSpendingByCategory(transactions, month = new Date()) {
  const start = startOfMonth(month);
  const end = endOfMonth(month);
  
  const categoryTotals = {};
  
  transactions
    .filter(txn => {
      const txnDate = new Date(txn.date);
      return txnDate >= start && txnDate <= end && txn.type === 'expense';
    })
    .forEach(txn => {
      const category = txn.category;
      categoryTotals[category] = (categoryTotals[category] || 0) + Math.abs(txn.amount);
    });
  
  return Object.entries(categoryTotals)
    .map(([name, value]) => ({
      name,
      value: parseFloat(value.toFixed(2)),
    }))
    .sort((a, b) => b.value - a.value);
}

export function getTopExpenses(transactions, count = 5, month = new Date()) {
  const start = startOfMonth(month);
  const end = endOfMonth(month);
  
  return transactions
    .filter(txn => {
      const txnDate = new Date(txn.date);
      return txnDate >= start && txnDate <= end && txn.type === 'expense';
    })
    .sort((a, b) => a.amount - b.amount)
    .slice(0, count);
}

export function getMonthOverMonthChange(transactions) {
  const currentMonth = new Date();
  const lastMonth = subMonths(currentMonth, 1);
  
  const currentExpenses = calculateMonthlyExpenses(transactions, currentMonth);
  const lastExpenses = calculateMonthlyExpenses(transactions, lastMonth);
  
  if (lastExpenses === 0) return 0;
  
  return ((currentExpenses - lastExpenses) / lastExpenses) * 100;
}

export function formatCurrency(amount) {
  const absAmount = Math.abs(amount);
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(absAmount);
  
  return amount < 0 ? `-${formatted}` : formatted;
}

export function formatPercentage(value) {
  return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
}
''',

    "src/utils/exportCSV.js": '''export function exportToCSV(transactions, filename = 'transactions.csv') {
  // Define CSV headers
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  
  // Convert transactions to CSV rows
  const rows = transactions.map(txn => [
    txn.date,
    `"${txn.description.replace(/"/g, '""')}"`, // Escape quotes in description
    txn.category,
    txn.type,
    txn.amount.toFixed(2)
  ]);
  
  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\\n');
  
  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
''',
}

if __name__ == "__main__":
    print("This file contains component definitions.")
    print("Run complete_finance_setup.py to create the full project.")
