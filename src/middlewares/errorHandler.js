function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Ocorreu um erro interno imprevisto no servidor principal.';
  if (process.env.NODE_ENV !== 'production' && statusCode === 500) {
    console.error('[Fatal System Exception Error Stack]:', err);
  }
  return res.status(statusCode).json({ success: false, message: message });
}
module.exports = errorHandler;