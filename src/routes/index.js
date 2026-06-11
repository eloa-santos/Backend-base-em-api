const express = require('express');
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
module.exports = router;