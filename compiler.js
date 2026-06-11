const fs = require('fs');
const path = require('path');

console.log('=== INICIANDO COMPILADOR DO PROJETO CORPORATIVO ===');

const raiz = process.cwd();

// 1. Definição da Estrutura de Pastas Obrigatórias
const pastas = [
  'data',
  'sql',
  'src',
  'src/config',
  'src/controllers',
  'src/dtos',
  'src/middlewares',
  'src/models',
  'src/repositories',
  'src/routes',
  'src/scripts',
  'src/services',
  'src/utils',
  'scripts',
  'scripts/linux',
  'scripts/windows'
];

console.log('[1/3] Criando árvore de diretórios...');
pastas.forEach(pasta => {
  const alvo = path.join(raiz, pasta);
  if (!fs.existsSync(alvo)) {
    fs.mkdirSync(alvo, { recursive: true });
  }
});

// 2. Mapeamento de 100% dos Arquivos e Seus Conteúdos Integrais
const arquivos = {};

arquivos['package.json'] = `{
  "name": "backend-base-em",
  "version": "1.0.0",
  "description": "API RESTful em n-camadas para monitoramento de leituras ambientais",
  "main": "src/server.js",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "import:csv": "node src/scripts/importCsv.js",
    "import:csv:clear": "node src/scripts/importCsv.js --clear",
    "reset:leituras": "node src/scripts/resetLeituras.js",
    "test:api": "node src/scripts/testApiAxios.js"
  },
  "keywords": ["express", "sequelize", "postgresql", "n-tier", "api", "csv"],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "cors": "^2.8.5",
    "csv-parser": "^3.0.0",
    "dotenv": "^16.4.5",
    "express": "^4.19.2",
    "pg": "^8.11.5",
    "sequelize": "^6.37.3"
  },
  "devDependencies": {
    "axios": "^1.6.8",
    "nodemon": "^3.1.0"
  }
}`;

arquivos['.env.example'] = `PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=db_em
DB_MAINTENANCE_NAME=postgres
DB_USER=postgres
DB_PASSWORD=postgres
NODE_ENV=development`;

arquivos['.gitignore'] = `node_modules/
.env
*.log`;

arquivos['sql/01_criar_banco.sql'] = `CREATE DATABASE db_em;`;

arquivos['sql/02_criar_tabela.sql'] = `CREATE TABLE public.leituras (
    id serial4 NOT NULL,
    station_id varchar(255) NOT NULL,
    "timestamp" timestamptz NOT NULL,
    temperature_c float8 NOT NULL,
    humidity_pct float8 NOT NULL,
    CONSTRAINT leituras_pkey PRIMARY KEY (id)
);`;

arquivos['data/em.csv'] = `station_id,timestamp,temperature_c,humidity_pct
EM-ARACATUBA-01,2026-01-01T09:00:00.000Z,27.9,60.1
EM-ARACATUBA-01,2026-01-01T10:00:00.000Z,28.4,58.3
EM-ARACATUBA-01,2026-01-01T11:00:00.000Z,29.1,55.0
EM-ARACATUBA-02,2026-01-01T09:15:00.000Z,26.5,64.2
EM-ARACATUBA-02,2026-01-01T10:15:00.000Z,27.0,61.8
EM-BIRIGUI-01,2026-01-01T08:00:00.000Z,24.2,75.4
EM-BIRIGUI-01,2026-01-01T09:00:00.000Z,25.8,70.1
EM-BIRIGUI-01,2026-01-01T10:00:00.000Z,27.3,66.9
EM-MIRANDOPOLIS-01,2026-01-02T07:00:00.000Z,22.1,82.0
EM-MIRANDOPOLIS-01,2026-01-02T08:00:00.000Z,23.5,78.5
EM-PENAPOLIS-01,2026-01-02T12:00:00.000Z,31.2,45.3
EM-PENAPOLIS-01,2026-01-02T13:00:00.000Z,32.0,42.1
EM-ARACATUBA-01,2026-01-02T09:00:00.000Z,26.8,62.4
EM-ARACATUBA-02,2026-01-02T09:30:00.000Z,27.1,60.5
EM-BIRIGUI-01,2026-01-02T11:00:00.000Z,29.5,53.8
EM-MIRANDOPOLIS-01,2026-01-03T08:00:00.000Z,24.0,76.0
EM-PENAPOLIS-01,2026-01-03T14:00:00.000Z,33.5,39.0
EM-ARACATUBA-01,2026-01-03T10:00:00.000Z,28.2,59.0
EM-ARACATUBA-02,2026-01-03T11:00:00.000Z,29.0,57.2
EM-BIRIGUI-01,2026-01-03T12:00:00.000Z,30.1,51.0
EM-MIRANDOPOLIS-01,2026-01-04T09:00:00.000Z,25.3,72.4
EM-PENAPOLIS-01,2026-01-04T15:00:00.000Z,34.1,37.5
EM-ARACATUBA-01,2026-01-04T11:00:00.000Z,29.4,55.1
EM-ARACATUBA-02,2026-01-04T12:00:00.000Z,30.2,52.4
EM-BIRIGUI-01,2026-01-04T13:00:00.000Z,31.0,48.9
EM-MIRANDOPOLIS-01,2026-01-05T10:00:00.000Z,26.7,69.1
EM-PENAPOLIS-01,2026-01-05T16:00:00.000Z,32.8,41.2
EM-ARACATUBA-01,2026-01-05T12:00:00.000Z,30.5,52.0
EM-ARACATUBA-02,2026-01-05T13:00:00.000Z,31.1,50.0
EM-BIRIGUI-01,2026-01-05T14:00:00.000Z,31.5,46.5`;

arquivos['src/utils/ApiError.js'] = `class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.success = false;
    Error.captureStackTrace(this, this.constructor);
  }
}
module.exports = ApiError;`;

arquivos['src/utils/parseNumber.js'] = `function parseNumber(value) {
  if (value === undefined || value === null) return null;
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const normalized = value.replace(',', '.').trim();
    const parsed = parseFloat(normalized);
    return isNaN(parsed) ? null : parsed;
  }
  return null;
}
module.exports = parseNumber;`;

arquivos['src/config/ensureDatabase.js'] = `const { Client } = require('pg');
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
      console.log(\`[Database] Banco de dados "\${targetDb}" nao encontrado. Criando...\`);
      await client.query(\`CREATE DATABASE "\${targetDb}"\`);
      console.log(\`[Database] Banco "\${targetDb}" criado com sucesso.\`);
    } else {
      console.log(\`[Database] Banco "\${targetDb}" ja existe.\`);
    }
  } catch (error) {
    console.error('[Database Error] Falha ao verificar/criar banco:', error.message);
    throw error;
  } finally {
    await client.end();
  }
}
module.exports = ensureDatabaseExists;`;

arquivos['src/config/database.js'] = `const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'db_em',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'postgres',
  {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    dialect: 'postgres',
    logging: false,
    define: {
      timestamps: false,
      freezeTableName: true
    },
    pool: { max: 10, min: 0, acquire: 30000, idle: 10000 }
  }
);
module.exports = sequelize;`;

arquivos['src/models/Leitura.js'] = `const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Leitura = sequelize.define('Leitura', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, field: 'id' },
  stationId: { type: DataTypes.STRING(255), allowNull: false, field: 'station_id' },
  timestamp: { type: DataTypes.DATE, allowNull: false, field: 'timestamp' },
  temperatureC: { type: DataTypes.DOUBLE, allowNull: false, field: 'temperature_c' },
  humidityPct: { type: DataTypes.DOUBLE, allowNull: false, field: 'humidity_pct' }
}, {
  tableName: 'leituras',
  schema: 'public'
});
module.exports = Leitura;`;

arquivos['src/dtos/LeituraRequestDTO.js'] = `const ApiError = require('../utils/ApiError');
const parseNumber = require('../utils/parseNumber');

class LeituraRequestDTO {
  constructor(raw) {
    this.station_id = raw.station_id !== undefined && raw.station_id !== null ? String(raw.station_id).trim() : null;
    this.timestamp = raw.timestamp ? new Date(raw.timestamp) : null;
    this.temperature_c = parseNumber(raw.temperature_c);
    this.humidity_pct = parseNumber(raw.humidity_pct);
  }
  validate() {
    if (!this.station_id) throw new ApiError(400, 'station_id é obrigatório.');
    if (!this.timestamp || isNaN(this.timestamp.getTime())) throw new ApiError(400, 'timestamp é obrigatório e deve ser uma data válida.');
    if (this.temperature_c === null || isNaN(this.temperature_c)) throw new ApiError(400, 'temperature_c é obrigatório e deve ser numérico.');
    if (this.humidity_pct === null || isNaN(this.humidity_pct)) throw new ApiError(400, 'humidity_pct é obrigatório e deve ser numérico.');
    if (this.humidity_pct < 0 || this.humidity_pct > 100) throw new ApiError(400, 'humidity_pct deve estar entre 0 e 100.');
  }
  toModel() {
    return {
      stationId: this.station_id,
      timestamp: this.timestamp,
      temperatureC: this.temperature_c,
      humidityPct: this.humidity_pct
    };
  }
}
module.exports = LeituraRequestDTO;`;

arquivos['src/dtos/LeituraResponseDTO.js'] = `class LeituraResponseDTO {
  static build(model) {
    if (!model) return null;
    return {
      id: model.id,
      station_id: model.stationId,
      timestamp: model.timestamp instanceof Date ? model.timestamp.toISOString() : model.timestamp,
      temperature_c: Number(model.temperatureC),
      humidity_pct: Number(model.humidityPct)
    };
  }
  static buildCollection(models) {
    if (!Array.isArray(models)) return [];
    return models.map(model => LeituraResponseDTO.build(model));
  }
}
module.exports = LeituraResponseDTO;`;

arquivos['src/repositories/LeituraRepository.js'] = `const Leitura = require('../models/Leitura');

class LeituraRepository {
  async findAndCountAll(options) { return await Leitura.findAndCountAll(options); }
  async findById(id) { return await Leitura.findByPk(id); }
  async create(data) { return await Leitura.create(data); }
  async bulkCreate(dataArray) { return await Leitura.bulkCreate(dataArray); }
  async update(id, data) {
    const record = await Leitura.findByPk(id);
    if (!record) return null;
    return await record.update(data);
  }
  async delete(id) {
    const record = await Leitura.findByPk(id);
    if (!record) return false;
    await record.destroy();
    return true;
  }
  async deleteAll() {
    await Leitura.destroy({ where: {}, truncate: true, restartIdentity: true });
    return true;
  }
}
module.exports = new LeituraRepository();`;

arquivos['src/services/LeituraService.js'] = `const LeituraRepository = require('../repositories/LeituraRepository');
const LeituraResponseDTO = require('../dtos/LeituraResponseDTO');
const ApiError = require('../utils/ApiError');
const { Op } = require('sequelize');

class LeituraService {
  async listarLeituras(filters) {
    const page = Math.max(1, parseInt(filters.page || '1', 10));
    const limit = Math.max(1, parseInt(filters.limit || '20', 10));
    const offset = (page - 1) * limit;
    const whereClause = {};

    if (filters.station_id) whereClause.stationId = filters.station_id;
    if (filters.data_inicio || filters.data_fim) {
      if (filters.data_inicio && filters.data_fim) {
        whereClause.timestamp = { [Op.between]: [new Date(filters.data_inicio), new Date(filters.data_fim)] };
      } else if (filters.data_inicio) {
        whereClause.timestamp = { [Op.gte]: new Date(filters.data_inicio) };
      } else if (filters.data_fim) {
        whereClause.timestamp = { [Op.lte]: new Date(filters.data_fim) };
      }
    }

    const { count, rows } = await LeituraRepository.findAndCountAll({
      where: whereClause, limit, offset, order: [['timestamp', 'DESC']]
    });
    return {
      data: LeituraResponseDTO.buildCollection(rows),
      meta: { total: count, page, limit, totalPages: Math.ceil(count / limit) }
    };
  }

  async buscarPorId(id) {
    const parsedId = parseInt(id, 10);
    if (isNaN(parsedId)) throw new ApiError(400, 'O ID fornecido deve ser um valor numérico válido.');
    const leitura = await LeituraRepository.findById(parsedId);
    if (!leitura) throw new ApiError(404, \`Leitura com ID \${parsedId} não foi localizada no sistema.\`);
    return LeituraResponseDTO.build(leitura);
  }

  async criarLeitura(requestDto) {
    requestDto.validate();
    const createdModel = await LeituraRepository.create(requestDto.toModel());
    return LeituraResponseDTO.build(createdModel);
  }

  async criarLeiturasEmLote(requestDtos) {
    if (!Array.isArray(requestDtos) || requestDtos.length === 0) throw new ApiError(400, 'Nenhum dado válido.');
    const modelsData = requestDtos.map(dto => { dto.validate(); return dto.toModel(); });
    const createdModels = await LeituraRepository.bulkCreate(modelsData);
    return LeituraResponseDTO.buildCollection(createdModels);
  }

  async atualizarLeitura(id, requestDto) {
    const parsedId = parseInt(id, 10);
    if (isNaN(parsedId)) throw new ApiError(400, 'O ID deve ser numérico.');
    requestDto.validate();
    const leituraExistente = await LeituraRepository.findById(parsedId);
    if (!leituraExistente) throw new ApiError(404, \`Impossível atualizar. Leitura com ID \${parsedId} não existe.\`);
    const updatedModel = await LeituraRepository.update(parsedId, requestDto.toModel());
    return LeituraResponseDTO.build(updatedModel);
  }

  async excluirLeitura(id) {
    const parsedId = parseInt(id, 10);
    if (isNaN(parsedId)) throw new ApiError(400, 'O ID deve ser numérico.');
    const excluido = await LeituraRepository.delete(parsedId);
    if (!excluido) throw new ApiError(404, \`Impossível excluir. Leitura com ID \${parsedId} não existe.\`);
    return true;
  }

  async resetarTabela() { return await LeituraRepository.deleteAll(); }
}
module.exports = new LeituraService();`;

arquivos['src/controllers/LeituraController.js'] = `const LeituraService = require('../services/LeituraService');
const LeituraRequestDTO = require('../dtos/LeituraRequestDTO');

class LeituraController {
  async listar(req, res, next) {
    try {
      const resultado = await LeituraService.listarLeituras(req.query);
      return res.status(200).json(resultado);
    } catch (error) { next(error); }
  }
  async buscarPorId(req, res, next) {
    try {
      const { id } = req.params;
      const data = await LeituraService.buscarPorId(id);
      return res.status(200).json({ success: true, data });
    } catch (error) { next(error); }
  }
  async criar(req, res, next) {
    try {
      const dto = new LeituraRequestDTO(req.body);
      const data = await LeituraService.criarLeitura(dto);
      return res.status(201).json({ success: true, message: 'Leitura criada com sucesso.', data });
    } catch (error) { next(error); }
  }
  async atualizar(req, res, next) {
    try {
      const { id } = req.params;
      const dto = new LeituraRequestDTO(req.body);
      const data = await LeituraService.atualizarLeitura(id, dto);
      return res.status(200).json({ success: true, message: 'Leitura atualizada com sucesso.', data });
    } catch (error) { next(error); }
  }
  async excluir(req, res, next) {
    try {
      const { id } = req.params;
      await LeituraService.excluirLeitura(id);
      return res.status(200).json({ success: true, message: \`Leitura com ID \${id} removida com sucesso.\` });
    } catch (error) { next(error); }
  }
  async excluirTodas(req, res, next) {
    try {
      await LeituraService.resetarTabela();
      return res.status(200).json({ success: true, message: 'Todas as leituras foram excluídas com sucesso e a sequência reiniciada.' });
    } catch (error) { next(error); }
  }
}
module.exports = new LeituraController();`;

arquivos['src/middlewares/errorHandler.js'] = `function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Ocorreu um erro interno imprevisto no servidor principal.';
  if (process.env.NODE_ENV !== 'production' && statusCode === 500) {
    console.error('[Fatal System Exception Error Stack]:', err);
  }
  return res.status(statusCode).json({ success: false, message: message });
}
module.exports = errorHandler;`;

arquivos['src/middlewares/notFoundHandler.js'] = `const ApiError = require('../utils/ApiError');
function notFoundHandler(req, res, next) {
  next(new ApiError(404, \`A rota requisitada [\${req.method}] \${req.originalUrl} não foi encontrada na plataforma.\`));
}
module.exports = notFoundHandler;`;

arquivos['src/routes/leituraRoutes.js'] = `const express = require('express');
const router = express.Router();
const LeituraController = require('../controllers/LeituraController');

router.get('/', LeituraController.listar);
router.get('/:id', LeituraController.buscarPorId);
router.post('/', LeituraController.criar);
router.put('/:id', LeituraController.atualizar);
router.delete('/:id', LeituraController.excluir);
router.delete('/', LeituraController.excluirTodas);
module.exports = router;`;

arquivos['src/routes/index.js'] = `const express = require('express');
const router = express.Router();
const leituraRoutes = require('./leituraRoutes');

router.get('/', (req, res) => {
  res.status(200).json({
    status: 'Running',
    projeto: 'backend-base-em - API de Leituras Ambientais',
    banco_dados: process.env.DB_NAME || 'db_em',
    endpoints_principais: [
      { path: '/api', method: 'GET', desc: 'Resumo operacional de rotas' },
      { path: '/api/health', method: 'GET', desc: 'Status de saude da aplicacao' },
      { path: '/api/leituras', method: 'GET', desc: 'Listagem e filtros de leituras' }
    ]
  });
});

router.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Rotas disponíveis na aplicação de telemetria ambiental.',
    rotas: {
      raiz_informativa: 'GET /',
      resumo_rotas: 'GET /api',
      saude_sistema: 'GET /api/health',
      leituras: {
        listar_com_filtros: 'GET /api/leituras?page=1&limit=20&station_id=EM-ARACATUBA-01',
        buscar_por_id: 'GET /api/leituras/:id',
        criar_registro: 'POST /api/leituras',
        atualizar_registro: 'PUT /api/leituras/:id',
        excluir_especifico: 'DELETE /api/leituras/:id',
        limpar_laboratorio: 'DELETE /api/leituras'
      }
    }
  });
});

router.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', datetime: new Date().toISOString() });
});

router.use('/api/leituras', leituraRoutes);
module.exports = router;`;

arquivos['src/app.js'] = `const express = require('express');
const cors = require('cors');
const routes = require('./routes/index');
const notFoundHandler = require('./middlewares/notFoundHandler');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/', routes);
app.use(notFoundHandler);
app.use(errorHandler);
module.exports = app;`;

arquivos['src/server.js'] = `const app = require('./app');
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
      console.log(\`=======================================================\`);
      console.log(\`  API RESTful Rodando com Sucesso na Porta: \${PORT}\`);
      console.log(\`=======================================================\`);
    });
  } catch (error) {
    console.error('[Server Error] Falha críitica no Bootstrap:', error.message);
    process.exit(1);
  }
}
bootstrap();`;

arquivos['src/scripts/importCsv.js'] = `const fs = require('fs');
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
    console.error(\`[Import Error] Arquivo nao encontrado em: \${csvPath}\`);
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
            console.log(\`[Import Sucesso] Carga concluida! Total: \${dtosParaInsercao.length} registros.\`);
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
executarImportacao();`;

arquivos['src/scripts/resetLeituras.js'] = `const ensureDatabaseExists = require('../config/ensureDatabase');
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
executarReset();`;

arquivos['src/scripts/testApiAxios.js'] = `const axios = require('axios');
require('dotenv').config();

const PORT = process.env.PORT || 3000;
const BASE_URL = \`http://localhost:\${PORT}\`;

async function executarTestes() {
  console.log('=== INICIANDO BATERIA DE TESTES AXIOS ===');
  try {
    console.log('\\n[Teste 1] GET /api/health');
    const resHealth = await axios.get(\`\${BASE_URL}/api/health\`);
    console.log('Resposta Status:', resHealth.status, resHealth.data);

    console.log('\\n[Teste 2] GET /api/leituras?page=1&limit=5');
    const resListagem = await axios.get(\`\${BASE_URL}/api/leituras\`, { params: { page: 1, limit: 5 } });
    console.log('Total no banco:', resListagem.data.meta.total);

    console.log('\\n[Teste 3] POST /api/leituras');
    const payload = { station_id: "EM-AXIOS", timestamp: new Date().toISOString(), temperature_c: 25.4, humidity_pct: 60.2 };
    const resPost = await axios.post(\`\${BASE_URL}/api/leituras\`, payload);
    console.log('Criado:', resPost.data.data);
    
    const id = resPost.data.data.id;
    console.log(\`\\n[Teste 4] GET /api/leituras/\${id}\`);
    const resId = await axios.get(\`\${BASE_URL}/api/leituras/\${id}\`);
    console.log('Buscado:', resId.data.data);

    console.log('\\n=== TESTES CONCLUIDOS COM SUCESSO ===');
  } catch (error) {
    console.error('Falha nos testes:', error.response ? error.response.data : error.message);
    process.exit(1);
  }
}
executarTestes();`;

arquivos['requests.http'] = `### Variables
@baseUrl = http://localhost:3000

### Root Informativa
GET {{baseUrl}}/
Accept: application/json

### Resumo das Rotas
GET {{baseUrl}}/api
Accept: application/json

### Health Check
GET {{baseUrl}}/api/health
Accept: application/json

### Listagem Geral Paginada
GET {{baseUrl}}/api/leituras?page=1&limit=5
Accept: application/json

### Listagem Filtrada por Estacao
GET {{baseUrl}}/api/leituras?station_id=EM-ARACATUBA-01&page=1&limit=10
Accept: application/json

### Listagem por Intervalo de Datas
GET {{baseUrl}}/api/leituras?data_inicio=2026-01-01T00:00:00.000Z&data_fim=2026-01-03T23:59:59.000Z&page=1&limit=20
Accept: application/json

### Busca por ID
GET {{baseUrl}}/api/leituras/1
Accept: application/json

### Criar Leitura (Sucesso)
POST {{baseUrl}}/api/leituras
Content-Type: application/json

{
  "station_id": "EM-CAMPINAS-01",
  "timestamp": "2026-06-01T08:30:00-03:00",
  "temperature_c": 26.7,
  "humidity_pct": 72.4
}

### Criar com Virgula
POST {{baseUrl}}/api/leituras
Content-Type: application/json

{
  "station_id": "EM-VIRTUAL-02",
  "timestamp": "2026-06-02T14:15:00.000Z",
  "temperature_c": "28,3",
  "humidity_pct": "55,7"
}

### Criar Falha (Erro 400 - Umidade acima de 100)
POST {{baseUrl}}/api/leituras
Content-Type: application/json

{
  "station_id": "EM-ERRO-01",
  "timestamp": "2026-06-01T09:00:00Z",
  "temperature_c": 22.5,
  "humidity_pct": 140.5
}

### Atualizar Leitura
PUT {{baseUrl}}/api/leituras/1
Content-Type: application/json

{
  "station_id": "EM-ARACATUBA-MODIFICADA",
  "timestamp": "2026-01-01T09:00:00.000Z",
  "temperature_c": 30.5,
  "humidity_pct": 45.0
}

### Deletar por ID
DELETE {{baseUrl}}/api/leituras/1
Accept: application/json

### Deletar Todas (Reset Laboratorio)
DELETE {{baseUrl}}/api/leituras
Accept: application/json`;

arquivos['scripts/linux/install.sh'] = `#!/bin/bash
cd "\$(dirname "\$0")/../.."
echo "[Automation] Instalando dependencias do projeto Node.js..."
npm install
chmod +x scripts/linux/*.sh
echo "[Automation] Concluido."`;

arquivos['scripts/linux/start.sh'] = `#!/bin/bash
cd "\$(dirname "\$0")/../.."
echo "[Automation] Iniciando API em modo de producao..."
npm start`;

arquivos['scripts/linux/dev.sh'] = `#!/bin/bash
cd "\$(dirname "\$0")/../.."
echo "[Automation] Iniciando API em ambiente de desenvolvimento (Nodemon)..."
npm run dev`;

arquivos['scripts/linux/import_csv.sh'] = `#!/bin/bash
cd "\$(dirname "\$0")/../.."
echo "[Automation] Executando importacao incremental de dados..."
npm run import:csv`;

arquivos['scripts/linux/import_csv_limpo.sh'] = `#!/bin/bash
cd "\$(dirname "\$0")/../.."
echo "[Automation] Limpando tabela e executando nova carga do CSV..."
npm run import:csv:clear`;

arquivos['scripts/linux/reset_leituras.sh'] = `#!/bin/bash
cd "\$(dirname "\$0")/../.."
echo "[Automation] Resetando tabela fisica de dados no banco..."
npm run reset:leituras`;

arquivos['scripts/linux/test_api_axios.sh'] = `#!/bin/bash
cd "\$(dirname "\$0")/../.."
echo "[Automation] Executando suite integrada de testes Axios..."
npm run test:api`;

arquivos['scripts/windows/install.bat'] = `@echo off
cd /d "%~dp0..\\.."
echo [Automation] Instalando dependencias do projeto Node.js...
call npm install
echo [Automation] Concluido.
pause`;

arquivos['scripts/windows/start.bat'] = `@echo off
cd /d "%~dp0..\\.."
echo [Automation] Iniciando API em modo de producao...
call npm start
pause`;

arquivos['scripts/windows/dev.bat'] = `@echo off
cd /d "%~dp0..\\.."
echo [Automation] Iniciando API em modo de desenvolvimento (Nodemon)...
call npm run dev
pause`;

arquivos['scripts/windows/import_csv.bat'] = `@echo off
cd /d "%~dp0..\\.."
echo [Automation] Executando importacao incremental de dados...
call npm run import:csv
pause`;

arquivos['scripts/windows/import_csv_limpo.bat'] = `@echo off
cd /d "%~dp0..\\.."
echo [Automation] Limpando tabela e executando nova carga do CSV...
call npm run import:csv:clear
pause`;

arquivos['scripts/windows/reset_leituras.bat'] = `@echo off
cd /d "%~dp0..\\.."
echo [Automation] Resetando tabela fisica de dados no banco...
call npm run reset:leituras
pause`;

arquivos['scripts/windows/test_api_axios.bat'] = `@echo off
cd /d "%~dp0..\\.."
echo [Automation] Executando suite integrada de testes Axios...
call npm run test:api
pause`;

arquivos['README.md'] = `# API de Telemetria Ambiental - Base EM

Este projeto consiste em uma API RESTful de nível corporativo desenvolvida seguindo estritamente a arquitetura em n-camadas para o armazenamento e tratamento de logs de variáveis de estações meteorológicas.

## Fluxo de Execucao
\`Cliente HTTP\` ➔ \`Routes\` ➔ \`Controller\` ➔ \`Service\` ➔ \`DTO\` ➔ \`Repository\` ➔ \`Model\` ➔ \`PostgreSQL\`

## Instalação Rápida
1. Configure as credenciais no arquivo \`.env\` após gerar o projeto.
2. Rode \`npm install\` para configurar os pacotes.
3. Inicie o servidor em modo de desenvolvimento usando \`npm run dev\`.
4. Importe os dados de teste do arquivo CSV executando \`npm run import:csv:clear\`.`;

console.log('[2/3] Escrevendo arquivos do sistema...');
Object.keys(arquivos).forEach(relPath => {
  const alvo = path.join(raiz, relPath);
  fs.writeFileSync(alvo, arquivos[relPath], 'utf8');
});

console.log('[3/3] Aplicando correcoes de permissao...');
// Se estiver em ambiente Unix (Linux/macOS), garante permissão de execução nos scripts .sh
if (process.platform !== 'win32') {
  pastas.forEach(p => {
    if (p.includes('linux')) {
      const dirLinux = path.join(raiz, p);
      fs.readdirSync(dirLinux).forEach(file => {
        if (file.endsWith('.sh')) {
          try { fs.chmodSync(path.join(dirLinux, file), '755'); } catch(e){}
        }
      });
    }
  });
}

console.log('\\n=======================================================');
console.log(' PROJETO "backend-base-em" COMPILADO COM 100% DE SUCESSO!');
console.log(' Você já pode excluir o arquivo "compiler.js".');
console.log('=======================================================');