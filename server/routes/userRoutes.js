import express from 'express';
import { verifyToken } from '../middleware/authMiddleware.js';
import {
  getUserStats,
  updateUserProfile,
  getLeaderboard,
  getUserQuests,
} from '../controllers/userController.js';

const router = express.Router();

/**
 * GET /api/users/:id
 * Get user stats (public, but returns own data if authenticated)
 */
router.get('/:id', getUserStats);

/**
 * PUT /api/users/:id
 * Update user profile (requires authentication)
 */
router.put('/:id', verifyToken, updateUserProfile);

/**
 * GET /api/users/leaderboard
 * Get top 10 users by level and XP
 */
router.get('/leaderboard', getLeaderboard);

/**
 * GET /api/users/:id/quests
 * Get user's completed quests
 */
router.get('/:id/quests', getUserQuests);

export default router;
