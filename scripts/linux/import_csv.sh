#!/bin/bash
cd "$(dirname "$0")/../.."
echo "[Automation] Executando importacao incremental de dados..."
npm run import:csv