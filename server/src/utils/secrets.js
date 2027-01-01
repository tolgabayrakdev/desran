import { createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import { env } from '../config/env.js';

export const generateCode = () => randomInt(1_000_000).toString().padStart(6, '0');

export const generateToken = () => randomBytes(32).toString('base64url');

// 6 haneli kod düz hash'ten kolayca bulunabileceği için anahtarlı özet kullanılır.
export const hashSecret = (value) =>
  createHmac('sha256', env.jwt.secret).update(value).digest('hex');

export const matchesHash = (value, hash) =>
  timingSafeEqual(Buffer.from(hashSecret(value), 'hex'), Buffer.from(hash, 'hex'));
