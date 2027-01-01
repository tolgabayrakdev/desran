import * as authService from '../services/auth.service.js';

export const register = async (req, res) => {
  await authService.register(req.body);
  res.status(201).json({ success: true });
};

export const login = async (req, res) => {
  const data = await authService.login(req.body);
  res.json({ success: true, data });
};

export const verifyEmail = async (req, res) => {
  const data = await authService.verifyEmail(req.body);
  res.json({ success: true, data });
};

export const resendCode = async (req, res) => {
  await authService.resendCode(req.body);
  res.json({ success: true });
};

export const forgotPassword = async (req, res) => {
  await authService.forgotPassword(req.body);
  res.json({ success: true });
};

export const resetPassword = async (req, res) => {
  await authService.resetPassword(req.body);
  res.json({ success: true });
};

export const me = (req, res) => {
  res.json({ success: true, data: { user: authService.toPublicUser(req.user) } });
};
