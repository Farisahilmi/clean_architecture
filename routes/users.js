import express from 'express';
import { userController } from '../controllers/userController.js';

const router = express.Router();

// Get all users
router.get('/', userController.index);

// Show create form
router.get('/create', userController.createForm);

// Create new user
router.post('/create', userController.create);

export default router;