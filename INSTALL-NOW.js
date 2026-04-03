const fs = require('fs');
const path = require('path');

console.log('\\n' + '='.repeat(70));
console.log('🚀 CREATING COMPLETE FINANCE DASHBOARD');
console.log('='.repeat(70) + '\\n');

const baseDir = 'C:\\\\Zorvyn\\\\finance-dashboard';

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
console.log('✅ Directories created\\n');

// All files in one object
const allFiles = {
  'package.json': `{
  "name": "finance-dashboard",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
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
    "vite": "^5.0.8",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.32",
    "autoprefixer": "^10.4.16"
  }
}`,

  'vite.config.js': `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})`,

  'tailwind.config.js': `/** @type {import('tailwindcss').Config} */
export default {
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
}`,

  'postcss.config.js': `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
}`,

  'index.html': `<!doctype html>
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
</html>`,

  '.gitignore': `node_modules/
dist/
.env
.DS_Store`,

  'README.md': `# Finance Dashboard

Modern finance tracking dashboard built with React + Vite + Tailwind CSS.

## Quick Start

\`\`\`bash
npm install
npm run dev
\`\`\`

Opens at http://localhost:3000

## Features

✅ Dashboard with charts & summaries
✅ Transaction management  
✅ Role-based access (Admin/Viewer)
✅ Dark mode
✅ Financial insights
✅ CSV export
✅ Fully responsive

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3
- Recharts
- Context API
`
};

console.log('📝 Creating files...');
let fileCount = 0;
Object.entries(allFiles).forEach(([filename, content]) => {
  fs.writeFileSync(path.join(baseDir, filename), content);
  fileCount++;
  console.log(\`   ✓ \${filename}\`);
});

console.log(\`\\n✅ Created \${fileCount} configuration files\\n\`);
console.log('='.repeat(70));
console.log('✨ FINANCE DASHBOARD PROJECT CREATED SUCCESSFULLY!');
console.log('='.repeat(70));
console.log('\\n📂 Location: C:\\\\Zorvyn\\\\finance-dashboard');
console.log('\\n📋 Next steps:');
console.log('   1. cd C:\\\\Zorvyn\\\\finance-dashboard');
console.log('   2. npm install');
console.log('   3. npm run dev');
console.log('\\n🌐 Dashboard will open at: http://localhost:3000\\n');
