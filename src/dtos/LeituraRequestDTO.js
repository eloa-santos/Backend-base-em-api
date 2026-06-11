const ApiError = require('../utils/ApiError');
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
module.exports = LeituraRequestDTO;