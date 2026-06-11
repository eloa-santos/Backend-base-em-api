const axios = require('axios');
require('dotenv').config();

const PORT = process.env.PORT || 3000;
const BASE_URL = `http://localhost:${PORT}`;

async function executarTestes() {
  console.log('=== INICIANDO BATERIA DE TESTES AXIOS ===');
  try {
    console.log('\n[Teste 1] GET /api/health');
    const resHealth = await axios.get(`${BASE_URL}/api/health`);
    console.log('Resposta Status:', resHealth.status, resHealth.data);

    console.log('\n[Teste 2] GET /api/leituras?page=1&limit=5');
    const resListagem = await axios.get(`${BASE_URL}/api/leituras`, { params: { page: 1, limit: 5 } });
    console.log('Total no banco:', resListagem.data.meta.total);

    console.log('\n[Teste 3] POST /api/leituras');
    const payload = { station_id: "EM-AXIOS", timestamp: new Date().toISOString(), temperature_c: 25.4, humidity_pct: 60.2 };
    const resPost = await axios.post(`${BASE_URL}/api/leituras`, payload);
    console.log('Criado:', resPost.data.data);
    
    const id = resPost.data.data.id;
    console.log(`\n[Teste 4] GET /api/leituras/${id}`);
    const resId = await axios.get(`${BASE_URL}/api/leituras/${id}`);
    console.log('Buscado:', resId.data.data);

    console.log('\n=== TESTES CONCLUIDOS COM SUCESSO ===');
  } catch (error) {
    console.error('Falha nos testes:', error.response ? error.response.data : error.message);
    process.exit(1);
  }
}
executarTestes();