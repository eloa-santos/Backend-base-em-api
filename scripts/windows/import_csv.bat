@echo off
cd /d "%~dp0..\.."
echo [Automation] Executando importacao incremental de dados...
call npm run import:csv
pause