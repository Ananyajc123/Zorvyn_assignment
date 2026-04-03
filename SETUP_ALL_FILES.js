/**
 * COMPLETE FINANCE DASHBOARD FILE GENERATOR
 * ==========================================
 * This script creates ALL source code files for the Finance Dashboard
 * Run: node SETUP_ALL_FILES.js
 */

const fs = require('fs');
const path = require('path');

const BASE = 'C:\\Zorvyn\\finance-dashboard';

console.log('\n' + '='.repeat(70));
console.log('  CREATING ALL SOURCE FILES');
console.log('='.repeat(70) + '\n');

const FILES = {
  // ==================== CONFIGURATION FILES ====================
  
  'vite.config.js': `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
`,

  'tailwind.config.js': `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          500: '#0ea5e9',
          700: '#0369a1',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
`,

  'postcss.config.js': `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
`,

  '.gitignore': `node_modules
dist
dist-ssr
*.local
.DS_Store
`,

  // ==================== MAIN ENTRY POINTS ====================
  
  'src/main.jsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
`,

  'src/App.jsx': `import { useState } from "react";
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

export default App;
`,

  'src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer utilities {
  .scrollbar-thin::-webkit-scrollbar {
    width: 6px;
  }
  
  .scrollbar-thin::-webkit-scrollbar-track {
    @apply bg-gray-100 dark:bg-gray-800;
  }
  
  .scrollbar-thin::-webkit-scrollbar-thumb {
    @apply bg-gray-300 dark:bg-gray-600 rounded-full;
  }
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
`,
};

// Write all files
let count = 0;
for (const [filePath, content] of Object.entries(FILES)) {
  const fullPath = path.join(BASE, filePath);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(fullPath, content, 'utf8');
  count++;
  console.log(`✓ ${filePath}`);
}

console.log(`\n✅ Created ${count} files successfully!\n`);
console.log('='.repeat(70));
console.log('  FILES CREATED - READY FOR COMPONENT CREATION');
console.log('='.repeat(70));
console.log('\nNext: Run the component generator scripts\n');
