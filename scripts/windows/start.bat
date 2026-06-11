@echo off
cd /d "%~dp0..\.."
echo [Automation] Iniciando API em modo de producao...
call npm start
pause