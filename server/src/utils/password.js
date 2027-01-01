import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scrypt = promisify(scryptCallback);
const KEY_LENGTH = 32;
const OPTIONS = { N: 2 ** 16, r: 8, p: 2, maxmem: 128 * 1024 * 1024 };

const derive = (password, salt) =>
  scrypt(password.normalize('NFKC'), salt, KEY_LENGTH, OPTIONS);

export const hashPassword = async (password) => {
  const salt = randomBytes(16);
  const key = await derive(password, salt);
  return `${salt.toString('hex')}:${key.toString('hex')}`;
};

export const verifyPassword = async (password, stored) => {
  const [salt, key] = stored.split(':').map((part) => Buffer.from(part, 'hex'));
  return timingSafeEqual(await derive(password, salt), key);
};
