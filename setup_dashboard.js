#!/usr/bin/env node

/**
 * Finance Dashboard Project Setup Script
 * Creates the complete directory structure for React + Vite finance dashboard
 */

const fs = require('fs');
const path = require('path');

const BASE_PATH = path.join('C:\\', 'Zorvyn', 'finance-dashboard');

const DIRECTORIES = [
  '',
  'src',
  'src\\components',
  'src\\components\\Dashboard',
  'src\\components\\Charts',
  'src\\components\\Portfolio',
  'src\\components\\Watchlist',
  'src\\components\\Common',
  'src\\context',
  'src\\data',
  'src\\utils',
  'src\\hooks',
  'src\\styles',
  'public'
];

function createDirectories() {
  console.log('='.repeat(70));
  console.log(' FINANCE DASHBOARD - PROJECT STRUCTURE SETUP');
  console.log('='.repeat(70));
  console.log();
  
  console.log('STEP 1: Creating Directory Structure...');
  console.log('-'.repeat(70));
  
  try {
    for (const dir of DIRECTORIES) {
      const fullPath = path.join(BASE_PATH, dir);
      
      if (!fs.existsSync(fullPath)) {
        fs.mkdirSync(fullPath, { recursive: true });
      }
      
      if (dir) {
        console.log(`  ✓ ${dir}`);
      } else {
        console.log(`  ✓ Root directory created`);
      }
    }
    
    console.log();
    console.log('✓ All directories created successfully!');
    console.log();
    
    // Display structure
    console.log('STEP 2: Directory Structure');
    console.log('-'.repeat(70));
    console.log();
    printTree(BASE_PATH, '', true);
    
    console.log();
    console.log('='.repeat(70));
    console.log('✓ PROJECT STRUCTURE SETUP COMPLETE!');
    console.log('='.repeat(70));
    console.log();
    console.log('Next Steps:');
    console.log(`  1. Navigate to: ${BASE_PATH}`);
    console.log('  2. Run: npm install');
    console.log('  3. Create configuration files');
    console.log('  4. Start development: npm run dev');
    console.log();
    
    return true;
  } catch (error) {
    console.error('✗ Error creating directories:', error.message);
    return false;
  }
}

function printTree(dir, prefix = '', isLast = true) {
  try {
    const files = fs.readdirSync(dir)
      .filter(f => f !== '.' && f !== '..' && f !== 'node_modules')
      .sort();
    
    files.forEach((file, index) => {
      const isLastFile = index === files.length - 1;
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      const connector = isLastFile ? '└── ' : '├── ';
      console.log(`${prefix}${connector}${file}${stat.isDirectory() ? '/' : ''}`);
      
      if (stat.isDirectory()) {
        const extension = isLastFile ? '    ' : '│   ';
        printTree(filePath, prefix + extension, isLastFile);
      }
    });
  } catch (error) {
    console.error(`Error reading directory: ${error.message}`);
  }
}

// Run the setup
if (!createDirectories()) {
  process.exit(1);
}
