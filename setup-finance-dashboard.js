const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const base = 'C:\\Zorvyn\\finance-dashboard';

// Create directories
const dirs = [
    '',
    'public',
    'src',
    'src/components',
    'src/components/Dashboard',
    'src/components/Transactions',
    'src/components/Insights',
    'src/components/Layout',
    'src/components/Common',
    'src/context',
    'src/data',
    'src/utils'
];

console.log('Creating Finance Dashboard directory structure...\n');

dirs.forEach(dir => {
    const fullPath = dir ? path.join(base, dir) : base;
    try {
        fs.mkdirSync(fullPath, { recursive: true });
        console.log(`✓ ${fullPath}`);
    } catch (err) {
        console.error(`✗ Error creating ${fullPath}:`, err.message);
    }
});

console.log('\n✓ Directory structure created successfully!');
console.log(`\nProject location: ${base}`);
