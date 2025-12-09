import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { questAPI } from '../utils/api';
import RouletteWheel from '../components/RouletteWheel';
import QuestCard from '../components/QuestCard';

export default function RoulettePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [quests, setQuests] = useState([]);
  const [selectedQuest, setSelectedQuest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchQuests();
  }, [user, navigate]);

  const fetchQuests = async () => {
    try {
      const response = await questAPI.getQuestTemplates();
      setQuests(response.data.quests);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching quests:', error);
      setLoading(false);
    }
  };

  const handleSelectQuest = (quest) => {
    setSelectedQuest(quest);
  };

  const handleCompleteQuest = async () => {
    if (!selectedQuest) return;

    setCompleting(true);

    try {
      const response = await questAPI.completeQuest({
        userId: user.id,
        questName: selectedQuest.name,
        questType: selectedQuest.type,
        questDifficulty: selectedQuest.difficulty,
        questXp: selectedQuest.xpReward,
      });

      alert('Quest completed! 🎉');
      setSelectedQuest(null);

      // Update user and redirect to dashboard
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    } catch (error) {
      console.error('Error completing quest:', error);
      alert('Failed to complete quest.');
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-bounce">🎰</div>
          <p className="text-lg text-gray-600">Loading the wheel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🎰 Workout Roulette</h1>
          <p className="text-gray-600">Spin the wheel and let fate decide your next quest!</p>
        </div>

        {/* Roulette Wheel */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <RouletteWheel quests={quests} onSelectQuest={handleSelectQuest} />
        </div>

        {/* Selected Quest Display */}
        {selectedQuest && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Ready to start?</h2>
            <QuestCard
              quest={selectedQuest}
              onComplete={handleCompleteQuest}
              isLoading={completing}
            />
          </div>
        )}

        {/* Back Link */}
        <div className="text-center">
          <a
            href="/dashboard"
            className="text-primary font-semibold hover:underline"
          >
            ← Back to Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
