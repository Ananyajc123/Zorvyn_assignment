#!/usr/bin/env node

/**
 * Finance Dashboard - Complete Setup Generator
 * 
 * This script creates a complete React + Vite finance dashboard project.
 * It handles all directory creation and file generation automatically.
 * 
 * Usage: node setup-complete.js
 */

const fs = require('fs');
const path = require('path');

class DashboardSetup {
  constructor() {
    this.baseDir = path.resolve('C:\\Zorvyn\\finance-dashboard');
    this.createdItems = [];
    this.errors = [];
  }

  run() {
    console.log('\n' + '='.repeat(70));
    console.log('  FINANCE DASHBOARD - COMPLETE PROJECT SETUP');
    console.log('='.repeat(70) + '\n');

    try {
      this.createDirectories();
      this.createFiles();
      this.printSummary();
    } catch (err) {
      this.printError(err);
      process.exit(1);
    }
  }

  createDirectories() {
    console.log('📁 STEP 1: Creating Directory Structure');
    console.log('-'.repeat(70));

    const dirs = [
      '',
      'src',
      'src/components',
      'src/components/Dashboard',
      'src/components/Charts',
      'src/components/Portfolio',
      'src/components/Watchlist',
      'src/components/Common',
      'src/context',
      'src/data',
      'src/utils',
      'src/hooks',
      'src/styles',
      'public'
    ];

    dirs.forEach(dir => {
      const fullPath = dir ? path.join(this.baseDir, dir) : this.baseDir;
      
      try {
        if (!fs.existsSync(fullPath)) {
          fs.mkdirSync(fullPath, { recursive: true });
          this.createdItems.push(`DIR: ${dir || 'root'}`);
          console.log(`  ✓ ${dir || 'root'}`);
        }
      } catch (err) {
        this.errors.push(`Failed to create ${fullPath}: ${err.message}`);
        console.log(`  ✗ ${dir || 'root'} - ${err.message}`);
      }
    });

    console.log('\n');
  }

  createFiles() {
    console.log('📄 STEP 2: Creating Configuration & Source Files');
    console.log('-'.repeat(70));

    const files = this.getFileContents();

    Object.entries(files).forEach(([filename, content]) => {
      const filePath = path.join(this.baseDir, filename);
      const dirPath = path.dirname(filePath);

      try {
        // Ensure directory exists
        if (!fs.existsSync(dirPath)) {
          fs.mkdirSync(dirPath, { recursive: true });
        }

        // Write file
        const fileContent = typeof content === 'string' 
          ? content 
          : JSON.stringify(content, null, 2);
        
        fs.writeFileSync(filePath, fileContent, 'utf-8');
        this.createdItems.push(`FILE: ${filename}`);
        console.log(`  ✓ ${filename}`);
      } catch (err) {
        this.errors.push(`Failed to create ${filename}: ${err.message}`);
        console.log(`  ✗ ${filename} - ${err.message}`);
      }
    });

    console.log('\n');
  }

  getFileContents() {
    return {
      'package.json': {
        name: 'finance-dashboard',
        private: true,
        version: '1.0.0',
        type: 'module',
        scripts: {
          dev: 'vite',
          build: 'vite build',
          preview: 'vite preview',
          lint: 'eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0'
        },
        dependencies: {
          react: '^18.2.0',
          'react-dom': '^18.2.0',
          recharts: '^2.10.3',
          'lucide-react': '^0.294.0',
          'date-fns': '^3.0.6'
        },
        devDependencies: {
          '@types/react': '^18.2.43',
          '@types/react-dom': '^18.2.17',
          '@vitejs/plugin-react': '^4.2.1',
          vite: '^5.0.8',
          eslint: '^8.55.0',
          'eslint-plugin-react': '^7.33.2',
          'eslint-plugin-react-hooks': '^4.6.0',
          'eslint-plugin-react-refresh': '^0.4.5',
          autoprefixer: '^10.4.16',
          postcss: '^8.4.32',
          tailwindcss: '^3.4.0',
          prettier: '^3.1.1'
        }
      },

      'vite.config.js': `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
})
`,

      'tailwind.config.js': `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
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
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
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

      'index.html': `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Modern Finance Dashboard for tracking investments, expenses, and financial metrics" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <title>Finance Dashboard</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`,

      'src/main.jsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
`,

      'src/App.jsx': `import React, { useState, useEffect } from 'react'
import { format } from 'date-fns'
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart,
  Activity,
  CreditCard,
  Wallet,
} from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart as RechartsPie,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

// Mock data for demonstrations
const monthlyData = [
  { month: 'Jan', revenue: 45000, expenses: 32000, profit: 13000 },
  { month: 'Feb', revenue: 52000, expenses: 35000, profit: 17000 },
  { month: 'Mar', revenue: 48000, expenses: 33000, profit: 15000 },
  { month: 'Apr', revenue: 61000, expenses: 38000, profit: 23000 },
  { month: 'May', revenue: 55000, expenses: 36000, profit: 19000 },
  { month: 'Jun', revenue: 67000, expenses: 40000, profit: 27000 },
]

const categoryData = [
  { name: 'Marketing', value: 15000, color: '#0ea5e9' },
  { name: 'Operations', value: 22000, color: '#8b5cf6' },
  { name: 'Salaries', value: 35000, color: '#ec4899' },
  { name: 'Technology', value: 12000, color: '#f59e0b' },
  { name: 'Other', value: 8000, color: '#10b981' },
]

const StatCard = ({ title, value, change, icon: Icon, trend }) => {
  const isPositive = trend === 'up'
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
        <div className="p-3 bg-primary-50 rounded-lg">
          <Icon className="w-6 h-6 text-primary-600" />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          <div className="flex items-center mt-2">
            {isPositive ? (
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
            )}
            <span className={\`text-sm font-medium \${isPositive ? 'text-green-500' : 'text-red-500'}\`}>
              {change}
            </span>
            <span className="text-gray-500 text-sm ml-1">vs last month</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [currentDate, setCurrentDate] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary-600 rounded-lg">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Finance Dashboard</h1>
                <p className="text-sm text-gray-500">Real-time financial analytics</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Current Time</p>
              <p className="text-lg font-semibold text-gray-900">
                {format(currentDate, 'PPpp')}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Revenue"
            value="$328K"
            change="+12.5%"
            icon={DollarSign}
            trend="up"
          />
          <StatCard
            title="Total Expenses"
            value="$214K"
            change="+8.2%"
            icon={CreditCard}
            trend="up"
          />
          <StatCard
            title="Net Profit"
            value="$114K"
            change="+18.7%"
            icon={Wallet}
            trend="up"
          />
          <StatCard
            title="Profit Margin"
            value="34.8%"
            change="+2.3%"
            icon={PieChart}
            trend="up"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Trend */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Revenue & Expenses Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => \`\$\${value.toLocaleString()}\`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="#ec4899"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Expense Categories */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Expense Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPie>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => \`\${name} \${(percent * 100).toFixed(0)}%\`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={\`cell-\${index}\`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => \`\$\${value.toLocaleString()}\`} />
              </RechartsPie>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Profit Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Monthly Profit Analysis</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => \`\$\${value.toLocaleString()}\`} />
              <Legend />
              <Bar dataKey="profit" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            © 2024 Finance Dashboard. Built with React + Vite + Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
`,

      'src/styles/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * {
    @apply border-gray-200;
  }
  
  body {
    @apply font-sans antialiased;
  }
}

@layer components {
  .btn-primary {
    @apply bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors;
  }
  
  .card {
    @apply bg-white rounded-lg shadow-md p-6;
  }
}
`,

      '.prettierrc.json': {
        semi: true,
        singleQuote: true,
        tabWidth: 2,
        trailingComma: 'es5',
        printWidth: 100,
        arrowParens: 'always',
        endOfLine: 'auto'
      },

      '.eslintrc.json': {
        env: {
          browser: true,
          es2021: true
        },
        extends: [
          'eslint:recommended',
          'plugin:react/recommended',
          'plugin:react-hooks/recommended'
        ],
        parserOptions: {
          ecmaVersion: 'latest',
          sourceType: 'module',
          ecmaFeatures: {
            jsx: true
          }
        },
        plugins: ['react', 'react-hooks', 'react-refresh'],
        rules: {
          'react/react-in-jsx-scope': 'off',
          'react/prop-types': 'off',
          'react-refresh/only-export-components': 'warn'
        },
        settings: {
          react: {
            version: 'detect'
          }
        }
      },

      '.gitignore': `# Logs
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

# Environment variables
.env
.env.local
.env.production

# Testing
coverage
*.test.js.snap

# Build
build
.cache
`,

      'README.md': `# Finance Dashboard

A modern, responsive finance dashboard built with React, Vite, and Tailwind CSS.

## Features

- 📊 Real-time financial analytics
- 📈 Interactive charts with Recharts
- 💰 Revenue and expense tracking
- 🎨 Beautiful UI with Tailwind CSS
- ⚡ Lightning-fast with Vite
- 📱 Fully responsive design

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Composable charting library
- **Lucide React** - Beautiful icons
- **date-fns** - Modern date utility library

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

3. Open your browser to \`http://localhost:3000\`

## Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run preview\` - Preview production build
- \`npm run lint\` - Run ESLint

## Project Structure

\`\`\`
finance-dashboard/
├── public/             # Static assets
├── src/
│   ├── components/     # React components
│   │   ├── Dashboard/  # Dashboard components
│   │   ├── Charts/     # Chart components
│   │   ├── Portfolio/  # Portfolio components
│   │   ├── Watchlist/  # Watchlist components
│   │   └── Common/     # Common components
│   ├── context/        # React Context
│   ├── data/           # Mock data
│   ├── utils/          # Utility functions
│   ├── hooks/          # Custom hooks
│   ├── styles/         # Global styles
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind configuration
├── postcss.config.js   # PostCSS configuration
└── package.json        # Dependencies
\`\`\`

## Development

### Code Style

This project uses ESLint and Prettier for code quality. The configurations are:
- ESLint: \`.eslintrc.json\`
- Prettier: \`.prettierrc.json\`

To format code:
\`\`\`bash
npm run lint
\`\`\`

## License

MIT
`
    };
  }

  printSummary() {
    console.log('✅ PROJECT SETUP COMPLETE!\n');
    console.log('='.repeat(70));
    console.log('SUMMARY');
    console.log('='.repeat(70));
    console.log(\`\nProject Location: \${this.baseDir}\`);
    console.log(\`Total Directories Created: \${this.createdItems.filter(i => i.startsWith('DIR')).length}\`);
    console.log(\`Total Files Created: \${this.createdItems.filter(i => i.startsWith('FILE')).length}\`);

    if (this.errors.length > 0) {
      console.log(\`\n⚠️  Errors Encountered: \${this.errors.length}\`);
      this.errors.forEach(err => console.log(\`  - \${err}\`));
    }

    console.log('\n' + '='.repeat(70));
    console.log('NEXT STEPS');
    console.log('='.repeat(70) + '\n');
    console.log('1. Navigate to the project directory:');
    console.log('   cd C:\\\\Zorvyn\\\\finance-dashboard\n');
    console.log('2. Install dependencies:');
    console.log('   npm install\n');
    console.log('3. Start the development server:');
    console.log('   npm run dev\n');
    console.log('4. Open your browser to http://localhost:3000\n');
    console.log('='.repeat(70) + '\n');
  }

  printError(err) {
    console.log('\n❌ ERROR DURING SETUP\n');
    console.log(\`Error: \${err.message}\`);
    if (err.stack) console.log(\`Stack: \${err.stack}\`);
  }
}

// Run setup
const setup = new DashboardSetup();
setup.run();
