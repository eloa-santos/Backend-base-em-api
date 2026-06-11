const { DataTypes } = require('sequelize');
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
module.exports = Leitura;