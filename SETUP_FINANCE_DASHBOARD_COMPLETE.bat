@echo off
SETLOCAL ENABLEDELAYEDEXPANSION

echo.
echo ============================================================
echo   Finance Dashboard - Complete Project Setup
echo ============================================================
echo.

cd /d C:\Zorvyn

REM Run the Node.js setup script
echo [1/2] Creating project structure with Node.js...
node create_with_node.js

IF %ERRORLEVEL% NEQ 0 (
    echo.
    echo Node.js failed. Trying Python...
    python create_finance_dashboard_complete.py
    
    IF !ERRORLEVEL! NEQ 0 (
        echo.
        echo Python also failed. Trying py command...
        py create_finance_dashboard_complete.py
    )
)

echo.
echo ============================================================
echo [2/2] Verifying project structure...
echo ============================================================
echo.

IF EXIST "C:\Zorvyn\finance-dashboard\" (
    echo ✓ Project directory created
    cd finance-dashboard
    dir /b
    echo.
    echo ============================================================
    echo   SUCCESS! Finance Dashboard Created
    echo ============================================================
    echo.
    echo Location: C:\Zorvyn\finance-dashboard
    echo.
    echo Next Steps:
    echo   1. cd C:\Zorvyn\finance-dashboard
    echo   2. npm install
    echo   3. npm run dev
    echo.
    echo The dashboard will open at http://localhost:3000
    echo.
) ELSE (
    echo.
    echo ============================================================
    echo   ERROR: Project creation failed
    echo ============================================================
    echo.
    echo Please try manually:
    echo   1. cd C:\Zorvyn
    echo   2. node create_with_node.js
    echo      OR
    echo   2. python create_finance_dashboard_complete.py
    echo.
)

pause
