import { ApiError } from '../utils/ApiError.js';
import { verifyToken } from '../utils/jwt.js';

// Kullanım: router.get('/me', requireAuth, controller.me)
export const requireAuth = (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw new ApiError(401, 'Token bulunamadı');
  }

  try {
    req.user = verifyToken(token);
  } catch (err) {
    throw new ApiError(401, 'Geçersiz veya süresi dolmuş token', { cause: err });
  }

  next();
};
