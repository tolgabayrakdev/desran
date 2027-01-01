import * as userRepository from '../repositories/user.repository.js';
import { ApiError } from '../utils/ApiError.js';
import { verifyToken } from '../utils/jwt.js';

// İstemci bu kodu görünce oturumu kapatıp giriş ekranına döner.
const code = 'SESSION_INVALID';

// Kullanım: router.get('/me', requireAuth, controller.me)
export const requireAuth = async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw new ApiError(401, 'Token bulunamadı', { code });
  }

  let payload;
  try {
    payload = verifyToken(token);
  } catch (err) {
    throw new ApiError(401, 'Geçersiz veya süresi dolmuş token', { code, cause: err });
  }

  // Silinen hesapların ve şifre değişiminden önceki oturumların token'ı reddedilir.
  const user = await userRepository.findById(payload.sub);
  if (!user || user.token_version !== payload.tv) {
    throw new ApiError(401, 'Oturum geçersiz. Tekrar giriş yap.', { code });
  }
  req.user = user;

  next();
};
