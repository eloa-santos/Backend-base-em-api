@echo off
cd /d "%~dp0..\.."
echo [Automation] Resetando tabela fisica de dados no banco...
call npm run reset:leituras
pause