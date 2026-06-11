const LeituraRepository = require('../repositories/LeituraRepository');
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
    if (!leitura) throw new ApiError(404, `Leitura com ID ${parsedId} não foi localizada no sistema.`);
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
    if (!leituraExistente) throw new ApiError(404, `Impossível atualizar. Leitura com ID ${parsedId} não existe.`);
    const updatedModel = await LeituraRepository.update(parsedId, requestDto.toModel());
    return LeituraResponseDTO.build(updatedModel);
  }

  async excluirLeitura(id) {
    const parsedId = parseInt(id, 10);
    if (isNaN(parsedId)) throw new ApiError(400, 'O ID deve ser numérico.');
    const excluido = await LeituraRepository.delete(parsedId);
    if (!excluido) throw new ApiError(404, `Impossível excluir. Leitura com ID ${parsedId} não existe.`);
    return true;
  }

  async resetarTabela() { return await LeituraRepository.deleteAll(); }
}
module.exports = new LeituraService();