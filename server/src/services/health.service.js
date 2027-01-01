import * as healthRepository from '../repositories/health.repository.js';
import { ApiError } from '../utils/ApiError.js';

export const getServerStatus = () => ({
  status: 'up',
  uptime: Math.round(process.uptime()),
  timestamp: new Date().toISOString(),
});

export const getDatabaseStatus = async () => {
  try {
    const info = await healthRepository.getDatabaseInfo();
    return { status: 'up', database: info.database, serverTime: info.server_time };
  } catch (err) {
    throw new ApiError(503, 'Veritabanına bağlanılamadı', { cause: err });
  }
};
