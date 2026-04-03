@echo off
REM Finance Dashboard Project Setup Script
REM This script creates the complete directory structure for the React + Vite finance dashboard

setlocal enabledelayedexpansion

echo Creating Finance Dashboard Project Structure...
echo.

REM Create root directory
if not exist "C:\Zorvyn\finance-dashboard" (
    mkdir "C:\Zorvyn\finance-dashboard"
    echo [✓] Created C:\Zorvyn\finance-dashboard
)

REM Create src directory structure
mkdir "C:\Zorvyn\finance-dashboard\src" 2>nul
echo [✓] src/

mkdir "C:\Zorvyn\finance-dashboard\src\components" 2>nul
mkdir "C:\Zorvyn\finance-dashboard\src\components\Dashboard" 2>nul
mkdir "C:\Zorvyn\finance-dashboard\src\components\Charts" 2>nul
mkdir "C:\Zorvyn\finance-dashboard\src\components\Portfolio" 2>nul
mkdir "C:\Zorvyn\finance-dashboard\src\components\Watchlist" 2>nul
mkdir "C:\Zorvyn\finance-dashboard\src\components\Common" 2>nul
echo [✓] src/components/
echo [✓]   - Dashboard
echo [✓]   - Charts
echo [✓]   - Portfolio
echo [✓]   - Watchlist
echo [✓]   - Common

mkdir "C:\Zorvyn\finance-dashboard\src\context" 2>nul
echo [✓] src/context/

mkdir "C:\Zorvyn\finance-dashboard\src\data" 2>nul
echo [✓] src/data/

mkdir "C:\Zorvyn\finance-dashboard\src\utils" 2>nul
echo [✓] src/utils/

mkdir "C:\Zorvyn\finance-dashboard\src\hooks" 2>nul
echo [✓] src/hooks/

mkdir "C:\Zorvyn\finance-dashboard\src\styles" 2>nul
echo [✓] src/styles/

mkdir "C:\Zorvyn\finance-dashboard\public" 2>nul
echo [✓] public/

echo.
echo ===============================================
echo Directory structure created successfully!
echo ===============================================
echo.
echo Project root: C:\Zorvyn\finance-dashboard
echo.
echo Next steps:
echo 1. Navigate to the project directory
echo 2. Run: npm install
echo 3. Create configuration files (vite.config.js, .eslintrc, etc.)
echo 4. Create source files in src/ directory
echo.
