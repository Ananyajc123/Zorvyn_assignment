# Finance Dashboard Project - Setup Instructions

## Overview

This setup guide will help you create the complete React + Vite finance dashboard project structure in `C:\Zorvyn\finance-dashboard`.

## Files Included in Setup

Located in `C:\Zorvyn\`:

1. **SETUP_FINANCE_DASHBOARD.bat** - Batch script (Windows)
2. **setup_dashboard.py** - Python script (cross-platform)
3. **setup_dashboard.js** - Node.js script (requires Node.js)
4. **setup_project.py** - Alternative Python setup
5. **This guide**

## Project Structure

The setup will create this complete structure:

```
C:\Zorvyn\finance-dashboard/
│
├── src/
│   ├── components/
│   │   ├── Dashboard/              Main dashboard layout & views
│   │   ├── Charts/                 Chart components (line, pie, bar)
│   │   ├── Portfolio/              Portfolio management UI
│   │   ├── Watchlist/              Stock watchlist UI
│   │   └── Common/                 Shared/reusable components
│   │
│   ├── context/                    React Context for state management
│   ├── data/                       Mock data & constants
│   ├── utils/                      Helper & utility functions
│   ├── hooks/                      Custom React hooks
│   ├── styles/                     Global styles & CSS modules
│   │
│   ├── App.jsx                     Root React component
│   └── main.jsx                    Application entry point
│
├── public/                         Static assets & resources
│
├── package.json                    NPM dependencies & scripts
├── vite.config.js                  Vite bundler configuration
├── .eslintrc.json                  ESLint configuration
├── .prettierrc.json                Prettier formatting config
└── README.md                       Project documentation
```

## Setup Instructions

### Method 1: Batch Script (Recommended for Windows)

Open Command Prompt or PowerShell and run:

```batch
cd C:\Zorvyn
SETUP_FINANCE_DASHBOARD.bat
```

Or simply double-click `SETUP_FINANCE_DASHBOARD.bat` in File Explorer.

**Note:** For best results, run as Administrator.

### Method 2: Python Script (All Platforms)

```bash
cd C:\Zorvyn
python setup_dashboard.py
```

Prerequisites:
- Python 3.6+ installed
- Python added to system PATH

### Method 3: Node.js Script

```bash
cd C:\Zorvyn
node setup_dashboard.js
```

Prerequisites:
- Node.js installed and in PATH

### Method 4: Original Setup Script

```bash
cd C:\Zorvyn
python setup_project.py
```

## Manual Setup (If Scripts Fail)

If none of the scripts work, create the directories manually:

1. Open File Explorer
2. Navigate to `C:\Zorvyn`
3. Create folder: `finance-dashboard`
4. Inside `finance-dashboard`, create:
   - `src` folder
   - `public` folder

5. Inside `src`, create:
   - `components` folder
   - `context` folder
   - `data` folder
   - `utils` folder
   - `hooks` folder
   - `styles` folder

6. Inside `src\components`, create:
   - `Dashboard` folder
   - `Charts` folder
   - `Portfolio` folder
   - `Watchlist` folder
   - `Common` folder

## Post-Setup Steps

### 1. Verify the Structure

Navigate to `C:\Zorvyn\finance-dashboard` and confirm you see:
```
finance-dashboard/
├── src/
├── public/
└── (other project files to be created)
```

### 2. Create package.json

In `C:\Zorvyn\finance-dashboard\`, create `package.json`:

```json
{
  "name": "finance-dashboard",
  "version": "1.0.0",
  "type": "module",
  "description": "React + Vite Finance Dashboard",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext js,jsx",
    "format": "prettier --write \"src/**/*.{js,jsx,css,md}\""
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.4.0",
    "chart.js": "^3.9.1",
    "react-chartjs-2": "^4.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.3.0",
    "eslint": "^8.40.0",
    "eslint-plugin-react": "^7.32.0",
    "prettier": "^2.8.0"
  }
}
```

### 3. Install Dependencies

```bash
cd C:\Zorvyn\finance-dashboard
npm install
```

This will install:
- React 18.2
- Vite 4.3
- Chart.js and React Chart.js wrapper
- Axios for HTTP requests
- ESLint and Prettier for code quality

### 4. Create Configuration Files

Create `vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})
```

Create `.eslintrc.json`:
```json
{
  "env": {
    "browser": true,
    "es2021": true,
    "node": true
  },
  "extends": ["eslint:recommended", "plugin:react/recommended"],
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module",
    "ecmaFeatures": {
      "jsx": true
    }
  },
  "settings": {
    "react": {
      "version": "detect"
    }
  }
}
```

### 5. Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Troubleshooting

### "Script execution is disabled" Error
**Solution:** Run this in PowerShell as Administrator:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### "python: command not found"
**Solution:** 
- Install Python from python.org
- Or use the batch script instead

### "node: command not found"
**Solution:**
- Install Node.js from nodejs.org
- Or use the Python script instead

### Permission Denied Errors
**Solution:**
- Run Command Prompt/PowerShell as Administrator
- Check if C:\Zorvyn\ is write-accessible

### Batch file doesn't execute on double-click
**Solution:**
- Open Command Prompt in the Zorvyn directory
- Run: `SETUP_FINANCE_DASHBOARD.bat`

## What Gets Installed

### Dependencies
- **react**: UI library
- **react-dom**: React DOM rendering
- **axios**: HTTP client for API calls
- **chart.js**: Charting library
- **react-chartjs-2**: React wrapper for Chart.js

### Dev Dependencies
- **vite**: Fast build tool and dev server
- **@vitejs/plugin-react**: React support for Vite
- **eslint**: Code linting
- **eslint-plugin-react**: React-specific linting rules
- **prettier**: Code formatting

## NPM Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Check code with ESLint |
| `npm run format` | Format code with Prettier |

## Next Steps After Setup

1. ✅ Create directory structure (this guide)
2. ⬜ Create configuration files (vite.config.js, etc.)
3. ⬜ Install dependencies (`npm install`)
4. ⬜ Create root components (App.jsx, main.jsx)
5. ⬜ Build dashboard components
6. ⬜ Set up API integration
7. ⬜ Add styling and themes
8. ⬜ Deploy application

## Project Documentation

For detailed component documentation and usage examples, see:
- `C:\Zorvyn\finance-dashboard\README.md` (once created)
- Individual component READMEs in each component folder

## Support

If you encounter issues:
1. Check this troubleshooting section
2. Verify all directories were created correctly
3. Ensure you have appropriate permissions
4. Try running as Administrator
5. Check Node.js/Python/npm versions

---

**Created:** $(date)  
**Project:** Finance Dashboard  
**Version:** 1.0.0
