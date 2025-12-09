import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { userAPI } from '../utils/api';
import StatsPanel from '../components/StatsPanel';
import { formatRelativeTime, getTypeEmoji } from '../utils/helpers';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [userStats, setUserStats] = useState(null);
  const [questHistory, setQuestHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(user?.username || '');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchUserStats();
    fetchQuestHistory();
  }, [user, navigate]);

  const fetchUserStats = async () => {
    try {
      const response = await userAPI.getStats(user.id);
      setUserStats(response.data.user);
    } catch (error) {
      console.error('Error fetching user stats:', error);
    }
  };

  const fetchQuestHistory = async () => {
    try {
      const response = await userAPI.getUserQuests(user.id);
      setQuestHistory(response.data.quests);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching quest history:', error);
      setLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    try {
      const response = await userAPI.updateUserProfile(user.id, { username });
      updateUser(response.data.user);
      setIsEditing(false);
      alert('Profile updated! ✨');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-bounce">📊</div>
          <p className="text-lg text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <img
              src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
              alt="Avatar"
              className="w-32 h-32 rounded-lg"
            />

            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <div>
                  {isEditing ? (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="px-3 py-1 border border-gray-300 rounded-lg"
                      />
                      <button
                        onClick={handleUpdateProfile}
                        className="px-4 py-1 bg-primary text-white rounded-lg hover:bg-opacity-90"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setIsEditing(false);
                          setUsername(user?.username || '');
                        }}
                        className="px-4 py-1 bg-gray-300 text-gray-800 rounded-lg"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      <h1 className="text-3xl font-bold text-gray-800">{user?.username}</h1>
                      <button
                        onClick={() => setIsEditing(true)}
                        className="ml-4 px-4 py-1 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                      >
                        Edit
                      </button>
                    </>
                  )}
                </div>
              </div>

              <p className="text-gray-600 mb-4">
                {user?.email}
              </p>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">{userStats?.level || 1}</p>
                  <p className="text-sm text-gray-600">Level</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-secondary">{userStats?.xp || 0}</p>
                  <p className="text-sm text-gray-600">Total XP</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-success">{userStats?.streak || 0}</p>
                  <p className="text-sm text-gray-600">Streak</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Panel */}
        <h2 className="text-2xl font-bold text-gray-800 mb-4">📈 Your Stats</h2>
        <StatsPanel
          xp={userStats?.xp || 0}
          level={userStats?.level || 1}
          streak={userStats?.streak || 0}
          totalQuestsCompleted={userStats?.totalQuestsCompleted || 0}
        />

        {/* Quest History */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">🏆 Quest History</h2>

          {questHistory.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-600 text-lg mb-4">No quests completed yet!</p>
              <a
                href="/dashboard"
                className="inline-block px-6 py-2 bg-primary text-white rounded-lg hover:shadow-lg transition"
              >
                Start Your First Quest
              </a>
            </div>
          ) : (
            <div className="space-y-3">
              {questHistory.map((quest) => (
                <div
                  key={quest._id}
                  className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-2xl">{getTypeEmoji(quest.type)}</span>
                      <div>
                        <h3 className="font-semibold text-gray-800">{quest.name}</h3>
                        <p className="text-sm text-gray-600">
                          {quest.type} • {quest.difficulty}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">+{quest.xpReward} XP</p>
                      <p className="text-xs text-gray-500">
                        {formatRelativeTime(quest.completedAt)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Back Link */}
        <div className="mt-8 text-center">
          <a href="/dashboard" className="text-primary font-semibold hover:underline">
            ← Back to Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
