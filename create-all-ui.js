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

console.log('\n🎨 Creating ALL UI Components...\n');

// Main App.jsx
console.log('📦 Creating Main App...');
writeFile('App.jsx', `import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { calculateSummary, formatCurrency } from './utils/calculations';
import { Wallet, TrendingDown, TrendingUp, PiggyBank, Menu, Moon, Sun, Download, User, Shield, LayoutDashboard, ArrowLeftRight, TrendingUp as TrendingUpIcon, X } from 'lucide-react';
import { exportToCSV } from './utils/exportCSV';
import Dashboard from './components/Dashboard/Dashboard';
import Transactions from './components/Transactions/Transactions';
import Insights from './components/Insights/Insights';

function App() {
  const { darkMode, toggleTheme, userRole, changeRole, transactions } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleExport = () => {
    exportToCSV(transactions);
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
    { id: 'insights', label: 'Insights', icon: TrendingUpIcon }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <Menu className="h-6 w-6" />
              </button>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                Finance Dashboard
              </h1>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Role Switcher */}
              <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <button
                  onClick={() => changeRole('viewer')}
                  className={\`flex items-center gap-1 px-3 py-1.5 rounded-md text-sm transition \${
                    userRole === 'viewer'
                      ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400'
                  }\`}
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">Viewer</span>
                </button>
                <button
                  onClick={() => changeRole('admin')}
                  className={\`flex items-center gap-1 px-3 py-1.5 rounded-md text-sm transition \${
                    userRole === 'admin'
                      ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400'
                  }\`}
                >
                  <Shield className="h-4 w-4" />
                  <span className="hidden sm:inline">Admin</span>
                </button>
              </div>
              
              <button
                onClick={handleExport}
                className="hidden sm:flex items-center gap-2 px-3 py-2 text-sm bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition"
              >
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Export</span>
              </button>

              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <div className="flex">
        {/* Sidebar */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside
          className={\`fixed lg:sticky top-0 left-0 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 w-64 z-50 transform transition-transform duration-300 lg:transform-none \${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }\`}
        >
          <div className="flex items-center justify-between p-4 lg:hidden">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Menu</h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="p-4 space-y-2">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={\`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition \${
                    isActive
                      ? 'bg-primary-500 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }\`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'transactions' && <Transactions />}
          {activeTab === 'insights' && <Insights />}
        </main>
      </div>
    </div>
  );
}

export default App;
`);

console.log('\n✅ App.jsx created!');
console.log('\n📋 Run "node create-final-components.js" to finish the last components');
