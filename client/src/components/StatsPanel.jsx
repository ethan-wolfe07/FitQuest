import React from 'react';
import { Flame, Target, Trophy } from 'lucide-react';

export default function StatsPanel({ xp, level, streak, totalQuestsCompleted }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Level */}
      <div className="bg-gradient-to-br from-primary to-secondary rounded-lg p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-200 text-sm mb-1">Level</p>
            <h3 className="text-4xl font-bold">{level}</h3>
          </div>
          <Trophy size={32} />
        </div>
      </div>

      {/* XP */}
      <div className="bg-gradient-to-br from-warning to-orange-500 rounded-lg p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-200 text-sm mb-1">Total XP</p>
            <h3 className="text-4xl font-bold">{xp}</h3>
          </div>
          <span className="text-4xl">⭐</span>
        </div>
      </div>

      {/* Streak */}
      <div className="bg-gradient-to-br from-danger to-red-600 rounded-lg p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-200 text-sm mb-1">Streak</p>
            <h3 className="text-4xl font-bold">{streak}</h3>
          </div>
          <Flame size={32} />
        </div>
      </div>

      {/* Quests Completed */}
      <div className="bg-gradient-to-br from-success to-green-600 rounded-lg p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-200 text-sm mb-1">Quests</p>
            <h3 className="text-4xl font-bold">{totalQuestsCompleted}</h3>
          </div>
          <Target size={32} />
        </div>
      </div>
    </div>
  );
}
