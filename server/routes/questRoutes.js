import express from 'express';
import { verifyToken } from '../middleware/authMiddleware.js';
import {
  getRandomQuest,
  completeQuest,
  getQuestTemplates,
} from '../controllers/questController.js';

const router = express.Router();

/**
 * GET /api/quests/random
 * Get a random quest for the Workout Roulette
 */
router.get('/random', getRandomQuest);

/**
 * GET /api/quests
 * Get all quest templates (with optional filtering)
 * Query params: ?type=Strength&difficulty=Medium
 */
router.get('/', getQuestTemplates);

/**
 * POST /api/quests/complete
 * Complete a quest and add XP to user (requires authentication)
 */
router.post('/complete', verifyToken, completeQuest);

export default router;
