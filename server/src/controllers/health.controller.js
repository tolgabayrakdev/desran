import * as healthService from '../services/health.service.js';

export const getServerHealth = (req, res) => {
  res.json({ success: true, data: healthService.getServerStatus() });
};

// Express 5, async fonksiyonlardaki hataları errorHandler'a kendisi iletir.
export const getDatabaseHealth = async (req, res) => {
  const data = await healthService.getDatabaseStatus();
  res.json({ success: true, data });
};
