import Joi from 'joi';

const email = Joi.string()
  .trim()
  .lowercase()
  .max(254)
  // Yeni alan adı uzantıları reddedilmesin diye uzantı listesi kontrol edilmez.
  .email({ tlds: { allow: false } })
  .required()
  .messages({ '*': 'Geçerli bir e-posta gir.' });

const newPassword = Joi.string()
  .min(8)
  .max(128)
  .required()
  .messages({ '*': 'Şifre 8 ile 128 karakter arasında olmalı.' });

export const registerSchema = Joi.object({
  name: Joi.string()
    .trim()
    .max(100)
    .required()
    .messages({ '*': 'Adını ve soyadını gir (en fazla 100 karakter).' }),
  email,
  password: newPassword,
});

export const loginSchema = Joi.object({
  email,
  password: Joi.string().max(128).required().messages({
    'string.max': 'Şifre en fazla 128 karakter olabilir.',
    '*': 'Şifreni gir.',
  }),
});

export const verifyEmailSchema = Joi.object({
  email,
  code: Joi.string()
    .replace(/\s/g, '')
    .pattern(/^\d{6}$/)
    .required()
    .messages({ '*': '6 haneli kodu gir.' }),
});

/** Yalnızca e-posta alan istekler: yeni kod ve şifre sıfırlama. */
export const emailSchema = Joi.object({ email });

export const resetPasswordSchema = Joi.object({
  token: Joi.string()
    .max(128)
    .required()
    .messages({ '*': 'Bağlantı geçersiz. Yeni bağlantı iste.' }),
  password: newPassword,
});
