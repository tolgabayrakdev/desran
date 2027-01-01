import { rateLimit } from 'express-rate-limit';

// Şifre ve kod denemelerini yavaşlatır: IP başına 15 dakikada 30 istek.
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Çok fazla deneme yaptın. 15 dakika sonra tekrar dene.' },
});
