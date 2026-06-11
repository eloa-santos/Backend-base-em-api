@echo off
cd /d "%~dp0..\.."
echo [Automation] Executando suite integrada de testes Axios...
call npm run test:api
pause