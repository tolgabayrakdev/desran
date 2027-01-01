import { verifyConnection } from '../services/mail.service.js';

try {
  await verifyConnection();
  console.log('SMTP bağlantısı ve giriş başarılı.');
} catch (err) {
  console.error('SMTP başarısız:', err.message || err.code);
  process.exitCode = 1;
}
