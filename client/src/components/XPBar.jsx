import React from 'react';
import { calculateXPProgress } from '../utils/helpers';

export default function XPBar({ xp, level }) {
  const { currentXP, requiredXP, percentage } = calculateXPProgress(xp, level);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-gray-800">Experience</h3>
        <span className="text-sm text-gray-600">
          {currentXP} / {requiredXP}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="text-xs text-gray-500 mt-1">
        Level {level} • {Math.round(percentage)}% to next level
      </div>
    </div>
  );
}
