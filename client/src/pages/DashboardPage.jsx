import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { userAPI, questAPI } from '../utils/api';
import StatsPanel from '../components/StatsPanel';
import XPBar from '../components/XPBar';
import QuestCard from '../components/QuestCard';
import LevelUpModal from '../components/LevelUpModal';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [userStats, setUserStats] = useState(null);
  const [currentQuest, setCurrentQuest] = useState(null);
  const [levelUpVisible, setLevelUpVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchUserStats();
    fetchRandomQuest();
  }, [user, navigate]);

  const fetchUserStats = async () => {
    try {
      const response = await userAPI.getStats(user.id);
      setUserStats(response.data.user);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching user stats:', error);
      setLoading(false);
    }
  };

  const fetchRandomQuest = async () => {
    try {
      const response = await questAPI.getRandomQuest();
      setCurrentQuest(response.data.quest);
    } catch (error) {
      console.error('Error fetching quest:', error);
    }
  };

  const handleCompleteQuest = async (quest) => {
    setCompleting(true);

    try {
      const response = await questAPI.completeQuest({
        userId: user.id,
        questName: quest.name,
        questType: quest.type,
        questDifficulty: quest.difficulty,
        questXp: quest.xpReward,
      });

      const { leveledUp, newLevel } = response.data;

      // Update user stats
      setUserStats(response.data.user);
      updateUser(response.data.user);

      // Show level up modal
      if (leveledUp) {
        setLevelUpVisible(true);
      }

      // Fetch new quest
      fetchRandomQuest();
    } catch (error) {
      console.error('Error completing quest:', error);
      alert('Failed to complete quest. Please try again.');
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-bounce">🎮</div>
          <p className="text-lg text-gray-600">Loading your quest...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <LevelUpModal
        level={userStats?.level}
        isVisible={levelUpVisible}
        onClose={() => setLevelUpVisible(false)}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome back, {user.username}! 👋
          </h1>
          <p className="text-gray-600">Continue your fitness quest and climb the leaderboard</p>
        </div>

        {/* Stats Panel */}
        <StatsPanel
          xp={userStats?.xp || 0}
          level={userStats?.level || 1}
          streak={userStats?.streak || 0}
          totalQuestsCompleted={userStats?.totalQuestsCompleted || 0}
        />

        {/* XP Bar */}
        <div className="bg-white rounded-lg shadow p-6 mt-8">
          <XPBar xp={userStats?.xp || 0} level={userStats?.level || 1} />
        </div>

        {/* Current Quest */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">🎯 Current Quest</h2>
          {currentQuest && (
            <QuestCard
              quest={currentQuest}
              onComplete={handleCompleteQuest}
              isLoading={completing}
            />
          )}
        </div>

        {/* Quick Links */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6 border-2 border-primary">
            <h3 className="text-xl font-bold text-primary mb-3">🎰 Workout Roulette</h3>
            <p className="text-gray-600 mb-4">
              Can't decide what to do? Let the roulette wheel choose your next quest!
            </p>
            <a
              href="/roulette"
              className="inline-block px-4 py-2 bg-primary text-white rounded-lg hover:shadow-lg transition"
            >
              Spin the Wheel
            </a>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-2 border-secondary">
            <h3 className="text-xl font-bold text-secondary mb-3">📊 View Profile</h3>
            <p className="text-gray-600 mb-4">
              Check out your stats, achievements, and quest history!
            </p>
            <a
              href="/profile"
              className="inline-block px-4 py-2 bg-secondary text-white rounded-lg hover:shadow-lg transition"
            >
              Go to Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
