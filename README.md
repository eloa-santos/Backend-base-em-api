# API de Telemetria Ambiental - Base EM

Este projeto consiste em uma API RESTful de nível corporativo desenvolvida seguindo estritamente a arquitetura em n-camadas para o armazenamento e tratamento de logs de variáveis de estações meteorológicas.

## Fluxo de Execucao
`Cliente HTTP` ➔ `Routes` ➔ `Controller` ➔ `Service` ➔ `DTO` ➔ `Repository` ➔ `Model` ➔ `PostgreSQL`

## Instalação Rápida
1. Configure as credenciais no arquivo `.env` após gerar o projeto.
2. Rode `npm install` para configurar os pacotes.
3. Inicie o servidor em modo de desenvolvimento usando `npm run dev`.
4. Importe os dados de teste do arquivo CSV executando `npm run import:csv:clear`.