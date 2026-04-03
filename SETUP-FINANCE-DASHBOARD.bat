@echo off
echo.
echo ============================================================
echo  FINANCE DASHBOARD - AUTOMATED SETUP
echo ============================================================
echo.
echo This will create your complete finance dashboard project
echo.

cd C:\Zorvyn

echo Running setup scripts...
echo.

node run-all-setup.js

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================================
    echo  SUCCESS! Project created successfully
    echo ============================================================
    echo.
    echo Next steps:
    echo   1. cd C:\Zorvyn\finance-dashboard
    echo   2. npm install
    echo   3. npm run dev
    echo.
    echo The dashboard will open at http://localhost:3000
    echo.
) else (
    echo.
    echo ============================================================
    echo  ERROR: Something went wrong
    echo ============================================================
    echo.
    echo Please check the error messages above
    echo.
)

pause
