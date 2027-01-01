import { Router } from 'express';
import * as healthController from '../controllers/health.controller.js';

const router = Router();

router.get('/', healthController.getServerHealth);
router.get('/db', healthController.getDatabaseHealth);

export default router;
