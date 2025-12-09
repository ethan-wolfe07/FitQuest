import React from 'react';
import { Check } from 'lucide-react';
import { getDifficultyColor, getDifficultyBgColor, getTypeEmoji } from '../utils/helpers';

export default function QuestCard({ quest, onComplete, isLoading = false }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-2 border-gray-100 hover:shadow-lg transition">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{getTypeEmoji(quest.type)}</span>
          <div>
            <h3 className="font-bold text-lg text-gray-800">{quest.name}</h3>
            <p className="text-sm text-gray-500">{quest.type}</p>
          </div>
        </div>
        <div
          className={`px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyBgColor(
            quest.difficulty
          )} ${getDifficultyColor(quest.difficulty)}`}
        >
          {quest.difficulty}
        </div>
      </div>

      {quest.description && (
        <p className="text-gray-700 text-sm mb-4">{quest.description}</p>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <span className="text-2xl">⭐</span>
          <span className="font-bold text-lg text-primary">{quest.xpReward} XP</span>
        </div>
        <button
          onClick={() => onComplete(quest)}
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Check size={18} />
          {isLoading ? 'Completing...' : 'Complete'}
        </button>
      </div>
    </div>
  );
}
