@echo off
REM Create directory structure for finance-dashboard
cd C:\Zorvyn

if not exist finance-dashboard mkdir finance-dashboard
cd finance-dashboard

mkdir src
mkdir src\components
mkdir src\components\Dashboard
mkdir src\components\Charts
mkdir src\components\Portfolio
mkdir src\components\Watchlist
mkdir src\components\Common
mkdir src\context
mkdir src\data
mkdir src\utils
mkdir src\hooks
mkdir src\styles
mkdir public

echo Directory structure created successfully!
tree /F
