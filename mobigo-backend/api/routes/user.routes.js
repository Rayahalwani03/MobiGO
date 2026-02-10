import express from 'express';
import { getUsers, updateUser } from '../controllers/user.controller.js';
import { protect, admin } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', protect, admin, getUsers);
router.put('/me', protect, updateUser);

export default router;
