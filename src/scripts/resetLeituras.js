const ensureDatabaseExists = require('../config/ensureDatabase');
const sequelize = require('../config/database');
const LeituraService = require('../services/LeituraService');

async function executarReset() {
  console.log('[Reset Task] Iniciando limpeza total...');
  try {
    await ensureDatabaseExists();
    await sequelize.authenticate();
    await sequelize.sync({ force: false });
    await LeituraService.resetarTabela();
    console.log('[Reset Task Sucesso] Tabela "leituras" limpa e sequencia reiniciada.');
  } catch (error) {
    console.error('[Reset Task Error] Falha:', error.message);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}
executarReset();