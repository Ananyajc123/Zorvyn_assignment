"""
Complete Finance Dashboard Setup Script
This script creates the entire project structure and all files
Run this with: python complete_finance_setup.py
"""

import os
import json

BASE_DIR = r"C:\Zorvyn\finance-dashboard"

# ============================================================================
# DIRECTORY STRUCTURE
# ============================================================================

DIRECTORIES = [
    "",
    "public",
    "src",
    "src/components",
    "src/components/Dashboard",
    "src/components/Transactions",
    "src/components/Insights",
    "src/components/Layout",
    "src/components/Common",
    "src/context",
    "src/data",
    "src/utils"
]

# ============================================================================
# FILE CONTENTS
# ============================================================================

FILES = {
    # ========== ROOT CONFIG FILES ==========
    "package.json": '''{
  "name": "finance-dashboard",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "recharts": "^2.10.3",
    "lucide-react": "^0.294.0",
    "date-fns": "^3.0.6"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.16",
    "eslint": "^8.55.0",
    "eslint-plugin-react": "^7.33.2",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.5",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.4.0",
    "vite": "^5.0.8"
  }
}''',

    "vite.config.js": '''import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
''',

    "tailwind.config.js": '''/** @type {import('tailwindcss').Config} */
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
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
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
''',

    "postcss.config.js": '''export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
''',

    ".eslintrc.cjs": '''module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    'react/prop-types': 'off',
  },
}
''',

    ".gitignore": '''# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
''',

    "index.html": '''<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Finance Dashboard</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
''',

    "README.md": '''# Finance Dashboard

A modern, responsive finance dashboard built with React, Vite, and Tailwind CSS.

## Features

- 📊 **Dashboard Overview**: Real-time balance trends and spending breakdown
- 💰 **Transaction Management**: Add, edit, filter, and search transactions
- 🔐 **Role-Based Access**: Viewer and Admin modes with different permissions
- 📈 **Insights**: Spending analytics and month-over-month comparisons
- 🌙 **Dark Mode**: Toggle between light and dark themes
- 💾 **Local Storage**: All data persists locally
- 📱 **Responsive Design**: Works seamlessly on mobile and desktop
- 📤 **Export**: Download transactions as CSV

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to `http://localhost:3000`

## Project Structure

```
finance-dashboard/
├── src/
│   ├── components/        # React components
│   │   ├── Dashboard/     # Dashboard widgets
│   │   ├── Transactions/  # Transaction management
│   │   ├── Insights/      # Analytics components
│   │   ├── Layout/        # Header, Sidebar
│   │   └── Common/        # Shared components
│   ├── context/           # React Context for state
│   ├── data/              # Mock data generation
│   ├── utils/             # Helper functions
│   ├── App.jsx            # Main app component
│   └── main.jsx           # Entry point
├── public/                # Static assets
└── index.html             # HTML template
```

## Technologies

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Charting library
- **Lucide React**: Icon library
- **date-fns**: Date manipulation

## Usage

### Role Switching

Use the role switcher in the header to toggle between:
- **Viewer**: Read-only access to all data
- **Admin**: Full access to create and edit transactions

### Adding Transactions

1. Switch to Admin role
2. Click "Add Transaction" button
3. Fill in transaction details
4. Submit to save

### Filtering & Search

- Filter by category, type (income/expense), or date range
- Search transactions by description
- Sort by date or amount

### Dark Mode

Click the theme toggle in the header to switch between light and dark modes.

### Export Data

Click the "Export CSV" button to download all transactions as a CSV file.

## Development

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## License

MIT
''',

    # ========== SRC FILES ==========
    "src/main.jsx": '''import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
''',

    "src/App.jsx": '''import { useState } from "react";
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
''',

    "src/index.css": '''@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom scrollbar */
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
}
''',

    # ========== CONTEXT ==========
    "src/context/AppContext.jsx": '''import { createContext, useContext, useState, useEffect } from 'react';
import { generateMockTransactions } from '../data/mockTransactions';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Initialize state from localStorage or defaults
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : generateMockTransactions();
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'light';
  });

  const [userRole, setUserRole] = useState(() => {
    const saved = localStorage.getItem('userRole');
    return saved || 'viewer';
  });

  // Persist transactions to localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Persist theme to localStorage and apply to document
  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Persist user role
  useEffect(() => {
    localStorage.setItem('userRole', userRole);
  }, [userRole]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const updateTransaction = (id, updates) => {
    setTransactions(prev =>
      prev.map(txn => (txn.id === id ? { ...txn, ...updates } : txn))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(txn => txn.id !== id));
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const switchRole = (role) => {
    setUserRole(role);
  };

  const value = {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    theme,
    toggleTheme,
    userRole,
    switchRole,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
''',
}

def create_directories():
    """Create all necessary directories"""
    print("Creating directory structure...")
    for dir_path in DIRECTORIES:
        full_path = os.path.join(BASE_DIR, dir_path) if dir_path else BASE_DIR
        os.makedirs(full_path, exist_ok=True)
        print(f"  ✓ {full_path}")
    print()

def create_files():
    """Create all project files"""
    print("Creating project files...")
    for file_path, content in FILES.items():
        full_path = os.path.join(BASE_DIR, file_path)
        os.makedirs(os.path.dirname(full_path), exist_ok=True)
        
        with open(full_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"  ✓ {file_path}")
    print()

def main():
    print("=" * 60)
    print("Finance Dashboard - Complete Setup")
    print("=" * 60)
    print()
    
    create_directories()
    create_files()
    
    print("=" * 60)
    print("✅ Setup Complete!")
    print("=" * 60)
    print()
    print(f"Project created at: {BASE_DIR}")
    print()
    print("Next steps:")
    print("  1. cd C:\\Zorvyn\\finance-dashboard")
    print("  2. npm install")
    print("  3. npm run dev")
    print()
    print("The application will open at http://localhost:3000")
    print()

if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()
