const Leitura = require('../models/Leitura');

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
module.exports = new LeituraRepository();