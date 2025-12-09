import Quest from '../models/Quest.js';
import User from '../models/User.js';

/**
 * Predefined workout templates for the roulette wheel
 */
const WORKOUT_TEMPLATES = [
  // Strength
  { name: '10 Push-ups', type: 'Strength', difficulty: 'Easy', xpReward: 15 },
  { name: '20 Push-ups', type: 'Strength', difficulty: 'Medium', xpReward: 25 },
  { name: '50 Push-ups', type: 'Strength', difficulty: 'Hard', xpReward: 40 },
  { name: '15 Squats', type: 'Strength', difficulty: 'Easy', xpReward: 15 },
  { name: '30 Squats', type: 'Strength', difficulty: 'Medium', xpReward: 25 },
  { name: '50 Squats', type: 'Strength', difficulty: 'Hard', xpReward: 40 },
  { name: '10 Pull-ups', type: 'Strength', difficulty: 'Hard', xpReward: 45 },
  { name: 'Plank 1 Min', type: 'Strength', difficulty: 'Medium', xpReward: 20 },
  { name: 'Plank 3 Min', type: 'Strength', difficulty: 'Hard', xpReward: 35 },

  // Cardio
  { name: '5 Min Jog', type: 'Cardio', difficulty: 'Easy', xpReward: 20 },
  { name: '10 Min Jog', type: 'Cardio', difficulty: 'Medium', xpReward: 30 },
  { name: '20 Min Run', type: 'Cardio', difficulty: 'Hard', xpReward: 50 },
  { name: '50 Jump Ropes', type: 'Cardio', difficulty: 'Easy', xpReward: 15 },
  { name: '100 Jump Ropes', type: 'Cardio', difficulty: 'Medium', xpReward: 25 },
  { name: '200 Jump Ropes', type: 'Cardio', difficulty: 'Hard', xpReward: 40 },

  // Flexibility
  { name: '5 Min Stretch', type: 'Flexibility', difficulty: 'Easy', xpReward: 10 },
  { name: '15 Min Yoga', type: 'Flexibility', difficulty: 'Medium', xpReward: 25 },
  { name: '30 Min Yoga Session', type: 'Flexibility', difficulty: 'Hard', xpReward: 35 },

  // Endurance
  { name: '1 Mile Walk', type: 'Endurance', difficulty: 'Easy', xpReward: 15 },
  { name: '3 Mile Hike', type: 'Endurance', difficulty: 'Medium', xpReward: 30 },
  { name: '5K Run', type: 'Endurance', difficulty: 'Hard', xpReward: 50 },

  // Sports
  { name: '30 Min Basketball', type: 'Sports', difficulty: 'Medium', xpReward: 30 },
  { name: 'Soccer Match', type: 'Sports', difficulty: 'Hard', xpReward: 45 },
  { name: 'Tennis Session', type: 'Sports', difficulty: 'Medium', xpReward: 25 },
];

/**
 * Get a random quest (for the Workout Roulette)
 * @route GET /api/quests/random
 */
export const getRandomQuest = async (req, res) => {
  try {
    const randomTemplate = WORKOUT_TEMPLATES[Math.floor(Math.random() * WORKOUT_TEMPLATES.length)];

    const quest = {
      ...randomTemplate,
      description: `Complete this ${randomTemplate.difficulty.toLowerCase()} ${randomTemplate.type.toLowerCase()} workout to earn ${randomTemplate.xpReward} XP!`,
      isTemplate: true,
    };

    res.status(200).json({ quest });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching random quest', error: error.message });
  }
};

/**
 * Complete a quest and add XP to user
 * @route POST /api/quests/complete
 * @param {string} userId - User ID
 * @param {object} questData - Quest data (name, type, difficulty, xpReward)
 */
export const completeQuest = async (req, res) => {
  try {
    const { userId, questName, questType, questDifficulty, questXp } = req.body;

    if (!userId || !questName || !questXp) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Fetch user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Create quest record
    const quest = new Quest({
      name: questName,
      type: questType,
      difficulty: questDifficulty,
      xpReward: questXp,
      userId,
      completedAt: new Date(),
      status: 'completed',
    });
    await quest.save();

    // Update user XP
    user.xp += questXp;
    user.totalQuestsCompleted += 1;
    user.completedQuests.push(quest._id);
    user.lastActive = new Date();

    // Check for level up
    const xpPerLevel = 100;
    const newLevel = Math.floor(user.xp / xpPerLevel) + 1;
    const leveledUp = newLevel > user.level;

    user.level = newLevel;

    // Update streak (simplified: +1 per quest, reset would need date tracking)
    user.streak += 1;

    await user.save();

    res.status(200).json({
      message: 'Quest completed!',
      leveledUp,
      newLevel: user.level,
      user: {
        id: user._id,
        xp: user.xp,
        level: user.level,
        streak: user.streak,
        totalQuestsCompleted: user.totalQuestsCompleted,
      },
      quest: {
        id: quest._id,
        name: quest.name,
        xpReward: quest.xpReward,
        completedAt: quest.completedAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error completing quest', error: error.message });
  }
};

/**
 * Get all quest templates (for filtering/browsing)
 * @route GET /api/quests
 */
export const getQuestTemplates = async (req, res) => {
  try {
    const { type, difficulty } = req.query;

    let filtered = WORKOUT_TEMPLATES;

    if (type) {
      filtered = filtered.filter((q) => q.type === type);
    }

    if (difficulty) {
      filtered = filtered.filter((q) => q.difficulty === difficulty);
    }

    res.status(200).json({ quests: filtered, total: filtered.length });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quests', error: error.message });
  }
};
