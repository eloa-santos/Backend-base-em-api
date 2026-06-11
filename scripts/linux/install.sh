#!/bin/bash
cd "$(dirname "$0")/../.."
echo "[Automation] Instalando dependencias do projeto Node.js..."
npm install
chmod +x scripts/linux/*.sh
echo "[Automation] Concluido."