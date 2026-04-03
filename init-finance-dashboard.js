const fs = require('fs');
const path = require('path');

const base = 'C:\\Zorvyn\\finance-dashboard';

// All directories needed
const dirs = [
    'public',
    'src',
    'src\\components',
    'src\\components\\Dashboard',
    'src\\components\\Transactions',
    'src\\components\\Insights',
    'src\\components\\Layout',
    'src\\components\\Common',
    'src\\context',
    'src\\data',
    'src\\utils'
];

console.log('🚀 Creating Finance Dashboard Project Structure\n');

// Create base directory
try {
    fs.mkdirSync(base, { recursive: true });
    console.log(`✓ Created: ${base}`);
} catch (err) {
    if (err.code !== 'EEXIST') {
        console.error(`Error creating base directory: ${err.message}`);
        process.exit(1);
    }
}

// Create all subdirectories
dirs.forEach(dir => {
    const fullPath = path.join(base, dir);
    try {
        fs.mkdirSync(fullPath, { recursive: true });
        console.log(`✓ ${dir}`);
    } catch (err) {
        if (err.code !== 'EEXIST') {
            console.error(`Error creating ${dir}: ${err.message}`);
        }
    }
});

console.log('\n✅ Directory structure created successfully!');
console.log(`\n📁 Project location: ${base}`);
console.log('\nNext steps:');
console.log('1. cd C:\\Zorvyn\\finance-dashboard');
console.log('2. npm install');
console.log('3. npm run dev\n');
