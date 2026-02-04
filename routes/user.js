import express from 'express';
import {
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser,
    getUserProfile
} from '../controllers/user.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/refresh-token", refreshAccessToken);

// Protected routes
router.post("/logout", protect, logoutUser);
router.get("/profile", protect, getUserProfile);

export default router;