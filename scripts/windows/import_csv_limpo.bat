@echo off
cd /d "%~dp0..\.."
echo [Automation] Limpando tabela e executando nova carga do CSV...
call npm run import:csv:clear
pause