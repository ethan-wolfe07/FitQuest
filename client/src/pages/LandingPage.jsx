import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-purple-400 to-secondary">
      {/* Hero Section */}
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="text-6xl sm:text-7xl font-bold mb-6 animate-bounce">🎮</div>
          <h1 className="text-5xl sm:text-7xl font-bold mb-6">
            Turn Your Workouts Into Quests
          </h1>
          <p className="text-xl sm:text-2xl mb-8 opacity-90">
            Level up your fitness with gamified challenges, earn XP, build streaks, and unlock achievements
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <Link
                to="/dashboard"
                className="px-8 py-4 bg-white text-primary font-bold rounded-lg hover:shadow-2xl transition transform hover:scale-105 text-lg"
              >
                Go to Dashboard 🚀
              </Link>
            ) : (
              <>
                <Link
                  to="/signup"
                  className="px-8 py-4 bg-white text-primary font-bold rounded-lg hover:shadow-2xl transition transform hover:scale-105 text-lg"
                >
                  Start Your Quest 🚀
                </Link>
                <Link
                  to="/login"
                  className="px-8 py-4 bg-white bg-opacity-20 text-white font-bold rounded-lg border-2 border-white hover:bg-opacity-30 transition text-lg"
                >
                  Already a Warrior? Login
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            Why FitQuest? 💪
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-primary to-purple-500 rounded-lg p-8 text-white text-center">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold mb-3">Earn XP & Level Up</h3>
              <p>Every workout earns you experience points. Level up and become a fitness legend!</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gradient-to-br from-secondary to-pink-500 rounded-lg p-8 text-white text-center">
              <div className="text-5xl mb-4">🎰</div>
              <h3 className="text-2xl font-bold mb-3">Workout Roulette</h3>
              <p>Can't decide what to do? Spin the wheel and let fate choose your next quest!</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gradient-to-br from-success to-green-500 rounded-lg p-8 text-white text-center">
              <div className="text-5xl mb-4">🔥</div>
              <h3 className="text-2xl font-bold mb-3">Build Your Streak</h3>
              <p>Stay consistent and build daily streaks. Don't break the chain!</p>
            </div>
          </div>

          {/* How It Works */}
          <div className="mt-20 bg-gray-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-8 text-gray-800">How It Works</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <p className="text-gray-700">
                  <strong>Sign up</strong> and create your warrior profile
                </p>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <p className="text-gray-700">
                  <strong>Pick a quest</strong> or spin the roulette for a random workout
                </p>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <p className="text-gray-700">
                  <strong>Complete the quest</strong> and earn XP rewards
                </p>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <p className="text-gray-700">
                  <strong>Level up</strong> and climb the leaderboard!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary to-secondary py-16 px-4 text-center text-white">
        <h2 className="text-4xl font-bold mb-4">Ready to Begin?</h2>
        <p className="text-lg mb-8 opacity-90">Join thousands of warriors on their fitness quest!</p>
        <Link
          to="/signup"
          className="inline-block px-8 py-4 bg-white text-primary font-bold rounded-lg hover:shadow-2xl transition transform hover:scale-105"
        >
          Start Now 🚀
        </Link>
      </div>
    </div>
  );
}
