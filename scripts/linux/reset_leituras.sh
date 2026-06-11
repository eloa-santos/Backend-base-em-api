#!/bin/bash
cd "$(dirname "$0")/../.."
echo "[Automation] Resetando tabela fisica de dados no banco..."
npm run reset:leituras