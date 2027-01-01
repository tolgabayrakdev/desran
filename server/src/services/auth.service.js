import { env } from '../config/env.js';
import * as tokenRepository from '../repositories/authToken.repository.js';
import * as userRepository from '../repositories/user.repository.js';
import { ApiError } from '../utils/ApiError.js';
import { signToken } from '../utils/jwt.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { generateCode, generateToken, hashSecret, matchesHash } from '../utils/secrets.js';
import * as mailService from './mail.service.js';

const CODE_TTL_MINUTES = 15;
const RESET_TTL_MINUTES = 60;
const COOLDOWN_SECONDS = 60;
const MAX_CODE_ATTEMPTS = 5;

// Kayıtlı olmayan e-postada da aynı süre harcansın diye karşılaştırılan sahte özet.
const dummyHash = await hashPassword(generateToken());

export const toPublicUser = ({ id, name, email }) => ({ id, name, email });

const createSession = (user) => ({
  token: signToken({ sub: user.id, tv: user.token_version }),
  user: toPublicUser(user),
});

// Kod kullanıcıya bağlı özetlenir; başka hesabın koduyla eşleşmez.
const codeSecret = (userId, code) => `${userId}:${code}`;

const sendCode = async (user) => {
  const code = generateCode();
  const issued = await tokenRepository.issue({
    userId: user.id,
    purpose: 'verify_email',
    secretHash: hashSecret(codeSecret(user.id, code)),
    ttlMinutes: CODE_TTL_MINUTES,
    cooldownSeconds: COOLDOWN_SECONDS,
  });
  if (issued) {
    await mailService.sendVerificationCode({
      to: user.email,
      code,
      ttlMinutes: CODE_TTL_MINUTES,
    });
  }
};

const sendResetLink = async (user) => {
  const token = generateToken();
  const issued = await tokenRepository.issue({
    userId: user.id,
    purpose: 'reset_password',
    secretHash: hashSecret(token),
    ttlMinutes: RESET_TTL_MINUTES,
    cooldownSeconds: COOLDOWN_SECONDS,
  });
  if (issued) {
    await mailService.sendPasswordReset({
      to: user.email,
      // # sonrası sunuculara gönderilmez, token loglara düşmez.
      url: `${env.appUrl}/reset-password#token=${token}`,
      ttlMinutes: RESET_TTL_MINUTES,
    });
  }
};

// Yanıt beklemez: süre veya hata, e-postanın kayıtlı olup olmadığını belli etmemeli.
const inBackground = (promise) => {
  promise.catch((err) => console.error('E-posta gönderilemedi:', err.message));
};

export const register = async ({ name, email, password }) => {
  const user = await userRepository.create({
    name,
    email,
    passwordHash: await hashPassword(password),
  });
  if (!user) {
    throw new ApiError(
      409,
      'Bu e-posta ile bir hesap zaten var. Giriş yap veya şifreni sıfırla.',
      { code: 'EMAIL_TAKEN' },
    );
  }

  try {
    await sendCode(user);
  } catch (err) {
    // Kod gitmediyse kaydı geri al ki kullanıcı aynı e-postayla tekrar deneyebilsin.
    console.error('Onay kodu gönderilemedi:', err.message);
    await userRepository.deleteUnverified(user.id);
    throw new ApiError(502, 'Onay kodu gönderilemedi. Biraz sonra tekrar dene.', { cause: err });
  }
};

export const login = async ({ email, password }) => {
  const user = await userRepository.findByEmail(email);
  const valid = await verifyPassword(password, user?.password_hash ?? dummyHash);
  if (!user || !valid) throw new ApiError(401, 'E-posta veya şifre hatalı.');

  if (!user.email_verified_at) {
    inBackground(sendCode(user));
    throw new ApiError(403, 'Önce e-posta adresini onayla.', { code: 'EMAIL_NOT_VERIFIED' });
  }
  return createSession(user);
};

export const verifyEmail = async ({ email, code }) => {
  const invalid = () =>
    new ApiError(400, 'Kod hatalı veya süresi dolmuş. Yeni kod isteyebilirsin.');

  const user = await userRepository.findByEmail(email);
  if (!user || user.email_verified_at) throw invalid();

  const hash = await tokenRepository.claimAttempt({
    userId: user.id,
    purpose: 'verify_email',
    maxAttempts: MAX_CODE_ATTEMPTS,
  });
  if (!hash || !matchesHash(codeSecret(user.id, code), hash)) throw invalid();

  const verified = await userRepository.markVerified(user.id);
  if (!verified) throw invalid();
  return createSession(verified);
};

export const resendCode = async ({ email }) => {
  const user = await userRepository.findByEmail(email);
  if (user && !user.email_verified_at) inBackground(sendCode(user));
};

export const forgotPassword = async ({ email }) => {
  const user = await userRepository.findByEmail(email);
  if (user) inBackground(sendResetLink(user));
};

export const resetPassword = async ({ token, password }) => {
  const user = await userRepository.resetPassword({
    secretHash: hashSecret(token),
    passwordHash: await hashPassword(password),
  });
  if (!user) {
    throw new ApiError(400, 'Bağlantı geçersiz veya süresi dolmuş. Yeni bağlantı iste.');
  }
};
