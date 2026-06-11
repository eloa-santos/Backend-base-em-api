class LeituraResponseDTO {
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
module.exports = LeituraResponseDTO;