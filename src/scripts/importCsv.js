const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const ensureDatabaseExists = require('../config/ensureDatabase');
const sequelize = require('../config/database');
const LeituraService = require('../services/LeituraService');
const LeituraRequestDTO = require('../dtos/LeituraRequestDTO');

async function executarImportacao() {
  const argLimpar = process.argv.includes('--clear');
  const csvPath = path.resolve(__dirname, '../../data/em.csv');
  console.log('[Import] Iniciando rotina de importacao...');
  if (!fs.existsSync(csvPath)) {
    console.error(`[Import Error] Arquivo nao encontrado em: ${csvPath}`);
    process.exit(1);
  }
  try {
    await ensureDatabaseExists();
    await sequelize.authenticate();
    await sequelize.sync({ force: false });

    if (argLimpar) {
      console.log('[Import] Argumento --clear detectado. Limpando tabela...');
      await LeituraService.resetarTabela();
    }

    const dtosParaInsercao = [];
    fs.createReadStream(csvPath)
      .pipe(csv())
      .on('data', (linha) => {
        const dto = new LeituraRequestDTO({
          station_id: linha.station_id,
          timestamp: linha.timestamp,
          temperature_c: linha.temperature_c,
          humidity_pct: linha.humidity_pct
        });
        dtosParaInsercao.push(dto);
      })
      .on('end', async () => {
        try {
          if (dtosParaInsercao.length > 0) {
            await LeituraService.criarLeiturasEmLote(dtosParaInsercao);
            console.log(`[Import Sucesso] Carga concluida! Total: ${dtosParaInsercao.length} registros.`);
          }
        } catch (error) {
          console.error('[Import Error] Erro ao salvar dados:', error.message);
        } finally {
          await sequelize.close();
          process.exit(0);
        }
      });
  } catch (error) {
    console.error('[Import Error] Erro infraestrutura:', error.message);
    process.exit(1);
  }
}
executarImportacao();