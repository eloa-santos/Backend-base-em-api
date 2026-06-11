const ApiError = require('../utils/ApiError');
function notFoundHandler(req, res, next) {
  next(new ApiError(404, `A rota requisitada [${req.method}] ${req.originalUrl} não foi encontrada na plataforma.`));
}
module.exports = notFoundHandler;