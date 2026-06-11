@echo off
cd /d "%~dp0..\.."
echo [Automation] Instalando dependencias do projeto Node.js...
call npm install
echo [Automation] Concluido.
pause