const app = require('./app');
const ensureDatabaseExists = require('./config/ensureDatabase');
const sequelize = require('./config/database');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

async function bootstrap() {
  try {
    await ensureDatabaseExists();
    await sequelize.authenticate();
    console.log('[Sequelize] Conexao estabelecida com sucesso.');
    await sequelize.sync({ force: false });
    console.log('[Sequelize] Modelos sincronizados com o banco.');
    app.listen(PORT, () => {
      console.log(`=======================================================`);
      console.log(`  API RESTful Rodando com Sucesso na Porta: ${PORT}`);
      console.log(`=======================================================`);
    });
  } catch (error) {
    console.error('[Server Error] Falha críitica no Bootstrap:', error.message);
    process.exit(1);
  }
}
bootstrap();