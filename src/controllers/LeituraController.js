const LeituraService = require('../services/LeituraService');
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
      return res.status(200).json({ success: true, message: `Leitura com ID ${id} removida com sucesso.` });
    } catch (error) { next(error); }
  }
  async excluirTodas(req, res, next) {
    try {
      await LeituraService.resetarTabela();
      return res.status(200).json({ success: true, message: 'Todas as leituras foram excluídas com sucesso e a sequência reiniciada.' });
    } catch (error) { next(error); }
  }
}
module.exports = new LeituraController();