import express from 'express';
import * as coreController from './controller.js';

const router = express.Router();

router.get('/health', coreController.checkHealth);

export default router;
