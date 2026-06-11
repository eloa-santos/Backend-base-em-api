const { Client } = require('pg');
require('dotenv').config();

async function ensureDatabaseExists() {
  const connectionConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_MAINTENANCE_NAME || 'postgres',
  };
  const targetDb = process.env.DB_NAME || 'db_em';
  const client = new Client(connectionConfig);
  try {
    await client.connect();
    const result = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [targetDb]);
    if (result.rowCount === 0) {
      console.log(`[Database] Banco de dados "${targetDb}" nao encontrado. Criando...`);
      await client.query(`CREATE DATABASE "${targetDb}"`);
      console.log(`[Database] Banco "${targetDb}" criado com sucesso.`);
    } else {
      console.log(`[Database] Banco "${targetDb}" ja existe.`);
    }
  } catch (error) {
    console.error('[Database Error] Falha ao verificar/criar banco:', error.message);
    throw error;
  } finally {
    await client.end();
  }
}
module.exports = ensureDatabaseExists;