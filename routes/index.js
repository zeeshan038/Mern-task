import express from 'express';
import userRoutes from './user.js';

const router = express.Router();

// Mount user routes
router.use('/user', userRoutes);

export default router;
