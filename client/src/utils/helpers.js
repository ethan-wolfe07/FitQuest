/**
 * Calculate XP progress for the current level
 */
export const calculateXPProgress = (xp, level) => {
  const xpPerLevel = 100;
  const xpForCurrentLevel = (level - 1) * xpPerLevel;
  const xpForNextLevel = level * xpPerLevel;
  
  const currentXP = xp - xpForCurrentLevel;
  const requiredXP = xpForNextLevel - xpForCurrentLevel;
  
  return {
    currentXP,
    requiredXP,
    percentage: (currentXP / requiredXP) * 100,
  };
};

/**
 * Get difficulty color
 */
export const getDifficultyColor = (difficulty) => {
  switch (difficulty) {
    case 'Easy':
      return 'text-green-500';
    case 'Medium':
      return 'text-yellow-500';
    case 'Hard':
      return 'text-red-500';
    default:
      return 'text-gray-500';
  }
};

/**
 * Get difficulty background color
 */
export const getDifficultyBgColor = (difficulty) => {
  switch (difficulty) {
    case 'Easy':
      return 'bg-green-100';
    case 'Medium':
      return 'bg-yellow-100';
    case 'Hard':
      return 'bg-red-100';
    default:
      return 'bg-gray-100';
  }
};

/**
 * Get type icon emoji
 */
export const getTypeEmoji = (type) => {
  const typeEmojis = {
    Strength: '💪',
    Cardio: '🏃',
    Flexibility: '🧘',
    Endurance: '🚴',
    Sports: '⚽',
  };
  return typeEmojis[type] || '🎯';
};

/**
 * Format timestamp to readable date
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Format timestamp to relative time (e.g., "2 hours ago")
 */
export const formatRelativeTime = (date) => {
  const now = new Date();
  const past = new Date(date);
  const seconds = Math.floor((now - past) / 1000);

  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

/**
 * Save auth data to localStorage
 */
export const saveAuthData = (token, user) => {
  localStorage.setItem('authToken', token);
  localStorage.setItem('user', JSON.stringify(user));
};

/**
 * Get auth data from localStorage
 */
export const getAuthData = () => {
  const token = localStorage.getItem('authToken');
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  return { token, user };
};

/**
 * Clear auth data from localStorage
 */
export const clearAuthData = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  const { token } = getAuthData();
  return !!token;
};
