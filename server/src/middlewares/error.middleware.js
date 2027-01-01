import { ApiError } from '../utils/ApiError.js';

export const notFound = (req, res) => {
  throw new ApiError(404, `Endpoint bulunamadı: ${req.method} ${req.path}`);
};

// Express'in hata middleware'i olarak tanıması için 4 parametre şart.
export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const statusCode = err.statusCode || 500;
  if (statusCode >= 500) console.error(err);

  // Beklenmeyen hataların detayı istemciye sızdırılmaz.
  const isExpected = err instanceof ApiError || statusCode < 500;
  res.status(statusCode).json({
    success: false,
    message: isExpected ? err.message : 'Sunucu hatası',
    ...(err instanceof ApiError && err.code ? { code: err.code } : {}),
  });
};
