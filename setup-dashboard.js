const fs = require('fs');
const path = require('path');

console.log('\n' + '='.repeat(70));
console.log('🚀 CREATING COMPLETE FINANCE DASHBOARD');
console.log('='.repeat(70) + '\n');

const baseDir = path.join(__dirname, 'finance-dashboard');

// Create all directories
const dirs = [
  '', 'src', 'src/components', 'src/components/Dashboard',
  'src/components/Transactions', 'src/components/Insights',
  'src/components/Layout', 'src/components/Common',
  'src/context', 'src/data', 'src/utils', 'public'
];

console.log('📁 Creating directories...');
dirs.forEach(dir => {
  const fullPath = path.join(baseDir, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});
console.log('✅ Directories created\n');

// Write files function
function writeFile(filepath, content) {
  fs.writeFileSync(path.join(baseDir, filepath), content);
  console.log('   ✓ ' + filepath);
}

console.log('📝 Creating configuration files...');

// package.json
writeFile('package.json', JSON.stringify({
  name: "finance-dashboard",
  private: true,
  version: "1.0.0",
  type: "module",
  scripts: {
    dev: "vite",
    build: "vite build",
    preview: "vite preview"
  },
  dependencies: {
    react: "^18.2.0",
    "react-dom": "^18.2.0",
    recharts: "^2.10.3",
    "lucide-react": "^0.294.0",
    "date-fns": "^3.0.6"
  },
  devDependencies: {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.1",
    vite: "^5.0.8",
    tailwindcss: "^3.4.0",
    postcss: "^8.4.32",
    autoprefixer: "^10.4.16"
  }
}, null, 2));

// vite.config.js
writeFile('vite.config.js', `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
`);

// tailwind.config.js
writeFile('tailwind.config.js', `export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd',
          300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9',
          600: '#0284c7', 700: '#0369a1', 800: '#075985', 900: '#0c4a6e'
        }
      }
    }
  },
  plugins: []
}
`);

// postcss.config.js
writeFile('postcss.config.js', `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
}
`);

// index.html
writeFile('index.html', `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Finance Dashboard</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`);

// .gitignore
writeFile('.gitignore', `node_modules/
dist/
.env
.DS_Store
*.log
`);

console.log('\n📝 Creating React files...');

// src/main.jsx
writeFile('src/main.jsx', `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AppProvider } from './context/AppContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </React.StrictMode>,
)
`);

// src/index.css
writeFile('src/index.css', `@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  -webkit-font-smoothing: antialiased;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  @apply bg-gray-100 dark:bg-gray-800;
}

::-webkit-scrollbar-thumb {
  @apply bg-gray-300 dark:bg-gray-600 rounded-full;
}
`);

console.log('\n✅ Project structure created!\n');
console.log('='.repeat(70));
console.log('Next: Run "node add-components.js" to add all React components');
console.log('='.repeat(70) + '\n');
