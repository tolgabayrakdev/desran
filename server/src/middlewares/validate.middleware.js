import { ApiError } from '../utils/ApiError.js';

// Kullanım: router.post('/login', validate(loginSchema), controller.login)
// Controller, req.body içinde şemanın temizlediği değerleri görür.
export const validate = (schema) => (req, res, next) => {
  const { value, error } = schema.validate(req.body ?? {}, { stripUnknown: true });
  if (error) throw new ApiError(400, error.details[0].message);

  req.body = value;
  next();
};
