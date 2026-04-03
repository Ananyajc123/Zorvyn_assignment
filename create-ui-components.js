const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Zorvyn\\finance-dashboard\\src\\components';

const uiComponents = {
  // Header Component
  'Layout/Header.jsx': `import React from 'react';
import { Menu, Moon, Sun, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import RoleSwitcher from '../Common/RoleSwitcher';
import { exportToCSV } from '../../utils/exportCSV';

const Header = ({ onMenuClick }) => {
  const { darkMode, toggleTheme, transactions } = useApp();

  const handleExport = () => {
    exportToCSV(transactions);
  };

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <Menu className="h-6 w-6" />
            </button>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
              Finance Dashboard
            </h1>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <RoleSwitcher />
            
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
  );
};

export default Header;
`,

  'Layout/Sidebar.jsx': `import React from 'react';
import { LayoutDashboard, ArrowLeftRight, TrendingUp, X } from 'lucide-react';

const Sidebar = ({ activeTab, onTabChange, isOpen, onClose }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
    { id: 'insights', label: 'Insights', icon: TrendingUp }
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={\`fixed lg:sticky top-0 left-0 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 w-64 z-50 transform transition-transform duration-300 lg:transform-none \${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }\`}
      >
        <div className="flex items-center justify-between p-4 lg:hidden">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Menu</h2>
          <button
            onClick={onClose}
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
                  onTabChange(item.id);
                  onClose();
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
    </>
  );
};

export default Sidebar;
`,

  'Common/RoleSwitcher.jsx': `import React from 'react';
import { User, Shield } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const RoleSwitcher = () => {
  const { userRole, changeRole } = useApp();

  return (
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
  );
};

export default RoleSwitcher;
`,

  'Common/EmptyState.jsx': `import React from 'react';
import { InboxIcon } from 'lucide-react';

const EmptyState = ({ message, icon: Icon = InboxIcon }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <Icon className="h-16 w-16 text-gray-400 dark:text-gray-600 mb-4" />
      <p className="text-gray-600 dark:text-gray-400 text-center">{message}</p>
    </div>
  );
};

export default EmptyState;
`,

  'Dashboard/SummaryCard.jsx': `import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const SummaryCard = ({ title, value, change, icon: Icon, trend }) => {
  const isPositive = trend === 'up';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2">
            {value}
          </h3>
          {change && (
            <div className={\`flex items-center gap-1 mt-2 text-sm \${
              isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }\`}>
              {isPositive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
              <span>{change}</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className="p-3 bg-primary-50 dark:bg-primary-900 rounded-lg">
            <Icon className="h-6 w-6 text-primary-500" />
          </div>
        )}
      </div>
    </div>
  );
};

export default SummaryCard;
`
};

console.log('Creating UI components (Part 1/2)...');
Object.entries(uiComponents).forEach(([filename, content]) => {
  const fullPath = path.join(baseDir, filename);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(fullPath, content);
  console.log(`✓ Created: ${filename}`);
});

console.log('\\n✅ UI components Part 1 created!');
console.log('Next: Run "node create-charts-transactions.js" for charts and transactions');
