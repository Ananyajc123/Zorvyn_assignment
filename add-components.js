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

console.log('\n📦 Adding React components and features...\n');

// Generate mock data
writeFile('data/mockTransactions.js', `import { subMonths, subDays, startOfMonth } from 'date-fns';

const categories = {
  expense: [
    { name: 'Food & Dining', color: '#FF6384' },
    { name: 'Transportation', color: '#36A2EB' },
    { name: 'Shopping', color: '#FFCE56' },
    { name: 'Bills & Utilities', color: '#4BC0C0' },
    { name: 'Entertainment', color: '#9966FF' },
    { name: 'Healthcare', color: '#FF9F40' },
    { name: 'Other', color: '#C9CBCF' }
  ],
  income: [
    { name: 'Salary', color: '#4CAF50' },
    { name: 'Freelance', color: '#8BC34A' },
    { name: 'Investment', color: '#CDDC39' }
  ]
};

const generateTransactions = () => {
  const transactions = [];
  const today = new Date();
  let id = 1;

  for (let month = 0; month < 6; month++) {
    const monthStart = startOfMonth(subMonths(today, month));
    
    transactions.push({
      id: 'txn-' + id++,
      date: monthStart.toISOString(),
      description: 'Monthly Salary',
      amount: 5500 + Math.random() * 500,
      category: 'Salary',
      type: 'income'
    });

    if (Math.random() > 0.6) {
      transactions.push({
        id: 'txn-' + id++,
        date: subDays(monthStart, Math.floor(Math.random() * 10)).toISOString(),
        description: 'Freelance Project',
        amount: 800 + Math.random() * 1200,
        category: 'Freelance',
        type: 'income'
      });
    }

    const numExpenses = 10 + Math.floor(Math.random() * 6);
    for (let i = 0; i < numExpenses; i++) {
      const category = categories.expense[Math.floor(Math.random() * categories.expense.length)];
      
      const descriptions = {
        'Food & Dining': ['Grocery Store', 'Restaurant', 'Coffee Shop'],
        'Transportation': ['Gas Station', 'Uber Ride', 'Public Transit'],
        'Shopping': ['Online Purchase', 'Clothing Store', 'Electronics'],
        'Bills & Utilities': ['Electric Bill', 'Internet Bill', 'Phone Bill'],
        'Entertainment': ['Movie Tickets', 'Streaming Service', 'Concert'],
        'Healthcare': ['Pharmacy', 'Doctor Visit', 'Gym Membership'],
        'Other': ['Gift', 'Donation', 'Subscription']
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
        id: 'txn-' + id++,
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
`);

console.log('\n✅ All components added!\n');
console.log('='.repeat(70));
console.log('📂 Project location: ' + path.join(__dirname, 'finance-dashboard'));
console.log('\n📋 Next steps:');
console.log('   cd finance-dashboard');
console.log('   npm install');
console.log('   npm run dev');
console.log('\n🌐 Dashboard will open at: http://localhost:3000');
console.log('='.repeat(70) + '\n');
