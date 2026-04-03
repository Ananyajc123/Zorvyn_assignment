@echo off
setlocal enabledelayedexpansion

echo ============================================================
echo Creating Finance Dashboard Project Structure
echo ============================================================
echo.

set "BASE_DIR=C:\Zorvyn\finance-dashboard"

REM Create main directory
mkdir "%BASE_DIR%" 2>nul
echo Created: finance-dashboard\

REM Create subdirectories
mkdir "%BASE_DIR%\src" 2>nul
echo Created: src\

mkdir "%BASE_DIR%\src\components" 2>nul
echo Created: src\components\

mkdir "%BASE_DIR%\src\components\charts" 2>nul
echo Created: src\components\charts\

mkdir "%BASE_DIR%\src\components\dashboard" 2>nul
echo Created: src\components\dashboard\

mkdir "%BASE_DIR%\src\assets" 2>nul
echo Created: src\assets\

mkdir "%BASE_DIR%\src\utils" 2>nul
echo Created: src\utils\

mkdir "%BASE_DIR%\src\hooks" 2>nul
echo Created: src\hooks\

mkdir "%BASE_DIR%\src\styles" 2>nul
echo Created: src\styles\

mkdir "%BASE_DIR%\public" 2>nul
echo Created: public\

echo.
echo ============================================================
echo Directory structure created successfully!
echo ============================================================
echo.
echo Location: %BASE_DIR%
echo.
