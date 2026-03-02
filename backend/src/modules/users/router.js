import express from 'express';
import * as usersController from './controller.js';
import * as usersSchema from './schema.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { authenticate, requireRole } from '../../middlewares/auth.middleware.js';

const router = express.Router();

router.use(authenticate); // Protect all user routes

router.get('/', requireRole('ADMIN'), validate(usersSchema.getUsersSchema), usersController.getUsers);
router.get('/:userId', requireRole('ADMIN'), validate(usersSchema.getUserSchema), usersController.getUser);

export default router;
