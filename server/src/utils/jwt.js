import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const signToken = (payload) =>
  jwt.sign(payload, env.jwt.secret, { algorithm: 'HS256', expiresIn: env.jwt.expiresIn });

export const verifyToken = (token) =>
  jwt.verify(token, env.jwt.secret, { algorithms: ['HS256'] });
