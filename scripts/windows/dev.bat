@echo off
cd /d "%~dp0..\.."
echo [Automation] Iniciando API em modo de desenvolvimento (Nodemon)...
call npm run dev
pause