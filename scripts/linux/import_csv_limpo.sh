#!/bin/bash
cd "$(dirname "$0")/../.."
echo "[Automation] Limpando tabela e executando nova carga do CSV..."
npm run import:csv:clear