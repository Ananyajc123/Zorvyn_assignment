@echo off
setlocal enabledelayedexpansion

echo ======================================================================
echo   FINANCE DASHBOARD - AUTOMATED SETUP
echo ======================================================================
echo.

cd /d C:\Zorvyn

echo Creating directory structure...
mkdir finance-dashboard 2>nul
cd finance-dashboard

mkdir public 2>nul
mkdir src 2>nul
mkdir src\components 2>nul
mkdir src\components\Dashboard 2>nul
mkdir src\components\Transactions 2>nul
mkdir src\components\Insights 2>nul
mkdir src\components\Layout 2>nul
mkdir src\components\Common 2>nul
mkdir src\context 2>nul
mkdir src\data 2>nul
mkdir src\utils 2>nul

echo ✓ Directories created
echo.
echo Creating project files...
echo.

REM Create package.json
(
echo {
echo   "name": "finance-dashboard",
echo   "private": true,
echo   "version": "1.0.0",
echo   "type": "module",
echo   "scripts": {
echo     "dev": "vite",
echo     "build": "vite build",
echo     "preview": "vite preview"
echo   },
echo   "dependencies": {
echo     "react": "^18.2.0",
echo     "react-dom": "^18.2.0",
echo     "recharts": "^2.10.3",
echo     "lucide-react": "^0.294.0",
echo     "date-fns": "^3.0.6"
echo   },
echo   "devDependencies": {
echo     "@vitejs/plugin-react": "^4.2.1",
echo     "autoprefixer": "^10.4.16",
echo     "postcss": "^8.4.32",
echo     "tailwindcss": "^3.4.0",
echo     "vite": "^5.0.8"
echo   }
echo }
) > package.json

echo ✓ package.json created

REM Create index.html
(
echo ^<!doctype html^>
echo ^<html lang="en"^>
echo   ^<head^>
echo     ^<meta charset="UTF-8" /^>
echo     ^<meta name="viewport" content="width=device-width, initial-scale=1.0" /^>
echo     ^<title^>Finance Dashboard^</title^>
echo   ^</head^>
echo   ^<body^>
echo     ^<div id="root"^>^</div^>
echo     ^<script type="module" src="/src/main.jsx"^>^</script^>
echo   ^</body^>
echo ^</html^>
) > index.html

echo ✓ index.html created

REM Create README
(
echo # Finance Dashboard
echo.
echo Complete finance management application with React.
echo.
echo ## Quick Start
echo.
echo ```
echo npm install
echo npm run dev
echo ```
) > README.md

echo ✓ README.md created

echo.
echo ======================================================================
echo   SETUP PHASE 1 COMPLETE
echo ======================================================================
echo.
echo Project structure created at: C:\Zorvyn\finance-dashboard
echo.
echo To complete setup, you need to:
echo   1. Run the Node.js setup script to create all source files
echo   2. Install dependencies with: npm install
echo   3. Start the dev server: npm run dev
echo.
echo Press any key to continue with automated Node.js setup...
pause >nul

echo.
echo Running Node.js setup script...
node "%~dp0SETUP_ALL_FILES.js"

if errorlevel 1 (
    echo.
    echo ❌ Error running Node.js setup script
    echo Please ensure Node.js is installed and try again.
    pause
    exit /b 1
)

echo.
echo ======================================================================
echo   SETUP COMPLETE!
echo ======================================================================
echo.
echo Your Finance Dashboard is ready!
echo.
echo To start the application:
echo   1. cd C:\Zorvyn\finance-dashboard
echo   2. npm install
echo   3. npm run dev
echo.
echo The app will open at http://localhost:3000
echo.
pause
