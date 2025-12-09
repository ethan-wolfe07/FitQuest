import User from '../models/User.js';
import Quest from '../models/Quest.js';

/**
 * Get user by ID with stats
 * @route GET /api/users/:id
 */
export const getUserStats = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id).populate('completedQuests');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Calculate XP needed for next level
    const xpForNextLevel = user.level * 100;
    const xpProgress = user.xp % xpForNextLevel;

    res.status(200).json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        xp: user.xp,
        level: user.level,
        streak: user.streak,
        totalQuestsCompleted: user.totalQuestsCompleted,
        avatar: user.avatar,
        xpProgress,
        xpForNextLevel,
        completedQuestsCount: user.completedQuests.length,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user stats', error: error.message });
  }
};

/**
 * Update user profile
 * @route PUT /api/users/:id
 */
export const updateUserProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, avatar } = req.body;

    const user = await User.findByIdAndUpdate(
      id,
      { username, avatar },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      message: 'Profile updated',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating profile', error: error.message });
  }
};

/**
 * Get leaderboard (top 10 users by level and XP)
 * @route GET /api/users/leaderboard
 */
export const getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await User.find()
      .sort({ level: -1, xp: -1 })
      .limit(10)
      .select('username level xp avatar streak totalQuestsCompleted');

    res.status(200).json({ leaderboard });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching leaderboard', error: error.message });
  }
};

/**
 * Get user's quest history
 * @route GET /api/users/:id/quests
 */
export const getUserQuests = async (req, res) => {
  try {
    const { id } = req.params;
    const quests = await Quest.find({ userId: id, status: 'completed' }).sort({ completedAt: -1 });

    res.status(200).json({ quests });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user quests', error: error.message });
  }
};
