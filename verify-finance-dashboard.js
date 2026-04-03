#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'finance-dashboard', 'src');

const requiredFiles = [
  'App.jsx',
  'App.css',
  'main.jsx',
  'index.css',
  'context/AppContext.jsx',
  'components/Dashboard/Dashboard.jsx',
  'components/Transactions/Transactions.jsx',
  'components/Insights/Insights.jsx',
  'components/Common/BalanceCard.jsx',
  'components/Common/TrendChart.jsx',
  'components/Common/CategoryChart.jsx',
  'components/Common/TransactionForm.jsx',
  'components/Common/TransactionList.jsx',
  'components/Layout/Header.jsx',
  'components/Layout/Navigation.jsx',
  'utils/calculations.js',
  'utils/exportCSV.js',
  'data/mockTransactions.js'
];

console.log('\n🔍 Finance Dashboard - File Verification\n');
console.log('================================\n');

let allFilesExist = true;
const results = [];

requiredFiles.forEach(file => {
  const fullPath = path.join(baseDir, file);
  const exists = fs.existsSync(fullPath);
  const status = exists ? '✅' : '❌';
  results.push({
    file,
    status,
    exists
  });
  if (!exists) allFilesExist = false;
});

results.forEach(result => {
  console.log(`${result.status} ${result.file}`);
});

console.log('\n================================\n');

const existingCount = results.filter(r => r.exists).length;
const totalCount = results.length;

console.log(`📊 Summary: ${existingCount}/${totalCount} files found\n`);

if (allFilesExist) {
  console.log('✅ ALL FILES CREATED SUCCESSFULLY!\n');
  console.log('Ready to run: npm install && npm run dev\n');
  process.exit(0);
} else {
  console.log('❌ Some files are missing. Please check the list above.\n');
  process.exit(1);
}
