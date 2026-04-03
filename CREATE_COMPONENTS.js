#!/usr/bin/env node

/**
 * ═══════════════════════════════════════════════════════════════════
 *   FINANCE DASHBOARD - COMPONENT CREATOR (Phase 2)
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Run this AFTER running CREATE_COMPLETE_FINANCE_DASHBOARD.js
 * 
 * Usage: node CREATE_COMPONENTS.js
 * ═══════════════════════════════════════════════════════════════════
 */

const fs = require('fs');
const path = require('path');

const BASE_DIR = path.join('C:', 'Zorvyn', 'finance-dashboard');

console.log('\n' + '═'.repeat(75));
console.log('   CREATING ALL REACT COMPONENTS');
console.log('═'.repeat(75) + '\n');

function writeFile(relativePath, content) {
  const fullPath = path.join(BASE_DIR, relativePath);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log(`   ✓ ${relativePath}`);
}

// ═══════════════════════════════════════════════════════════════════
// MAIN APPLICATION FILES
// ═══════════════════════════════════════════════════════════════════

writeFile('src/main.jsx', `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`);

writeFile('src/App.jsx', `import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Header from "./components/Layout/Header";
import Sidebar from "./components/Layout/Sidebar";
import SummaryCard from "./components/Dashboard/SummaryCard";
import BalanceTrend from "./components/Dashboard/BalanceTrend";
import SpendingChart from "./components/Dashboard/SpendingChart";
import TransactionList from "./components/Transactions/TransactionList";
import InsightsPanel from "./components/Insights/InsightsPanel";

function App() {
  const [activeView, setActiveView] = useState("dashboard");

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <Header />
        
        <div className="flex">
          <Sidebar activeView={activeView} setActiveView={setActiveView} />
          
          <main className="flex-1 p-4 md:p-6 lg:p-8 ml-0 md:ml-64">
            <div className="max-w-7xl mx-auto">
              {activeView === "dashboard" && (
                <div className="space-y-6 animate-fade-in">
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    Dashboard Overview
                  </h1>
                  
                  <SummaryCard />
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <BalanceTrend />
                    <SpendingChart />
                  </div>
                </div>
              )}
              
              {activeView === "transactions" && (
                <div className="animate-fade-in">
                  <TransactionList />
                </div>
              )}
              
              {activeView === "insights" && (
                <div className="animate-fade-in">
                  <InsightsPanel />
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </AppProvider>
  );
}

export default App;`);

writeFile('src/index.css', `@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom scrollbar styles */
@layer utilities {
  .scrollbar-thin::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  .scrollbar-thin::-webkit-scrollbar-track {
    @apply bg-gray-100 dark:bg-gray-800;
  }

  .scrollbar-thin::-webkit-scrollbar-thumb {
    @apply bg-gray-300 dark:bg-gray-600 rounded-full;
  }

  .scrollbar-thin::-webkit-scrollbar-thumb:hover {
    @apply bg-gray-400 dark:bg-gray-500;
  }
}

/* Animation utilities */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    transform: translateY(10px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-in;
}

.animate-slide-up {
  animation: slideUp 0.3s ease-out;
}`);

console.log('\n✅ Main application files created!\n');
console.log('═'.repeat(75));
console.log('   Continue to CREATE_CONTEXT_AND_DATA.js for Phase 3');
console.log('═'.repeat(75) + '\n');
