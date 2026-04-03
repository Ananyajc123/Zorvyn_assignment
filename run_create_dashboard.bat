@echo off
echo Creating Finance Dashboard Project...
python create_finance_dashboard_complete.py
if %ERRORLEVEL% NEQ 0 (
    echo Python failed, trying py command...
    py create_finance_dashboard_complete.py
)
echo.
echo Done!
pause
