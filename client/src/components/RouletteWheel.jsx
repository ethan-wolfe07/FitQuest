import React, { useEffect, useState } from 'react';
import { getTypeEmoji } from '../utils/helpers';

export default function RouletteWheel({ quests, onSelectQuest }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  const displayQuests = quests && quests.length > 0 ? quests : getDefaultQuests();
  const segmentAngle = 360 / displayQuests.length;

  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);

    // Generate random rotations (multiple full spins + final position)
    const spins = Math.floor(Math.random() * 5) + 5; // 5-10 full rotations
    const randomAngle = Math.random() * segmentAngle;
    const totalRotation = 360 * spins + randomAngle;

    // Add to existing rotation
    const newRotation = rotation + totalRotation;
    setRotation(newRotation);

    // Calculate which quest is selected
    const normalizedAngle = totalRotation % 360;
    const selectedIdx = Math.floor((360 - normalizedAngle) / segmentAngle) % displayQuests.length;

    // Spin animation duration
    setTimeout(() => {
      setSelectedIndex(selectedIdx);
      setIsSpinning(false);
    }, 2000);
  };

  const getDefaultQuests = () => [
    { name: '10 Push-ups', type: 'Strength', xpReward: 15 },
    { name: '5 Min Jog', type: 'Cardio', xpReward: 20 },
    { name: '15 Squats', type: 'Strength', xpReward: 15 },
    { name: 'Stretch 5 Min', type: 'Flexibility', xpReward: 10 },
    { name: 'Jump Ropes', type: 'Cardio', xpReward: 15 },
    { name: 'Plank 1 Min', type: 'Strength', xpReward: 20 },
  ];

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Wheel Container */}
      <div className="relative w-80 h-80">
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-10">
          <div className="w-0 h-0 border-l-8 border-r-8 border-t-16 border-l-transparent border-r-transparent border-t-primary"></div>
        </div>

        {/* Wheel SVG */}
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning ? 'transform 2s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none',
          }}
        >
          {displayQuests.map((quest, index) => {
            const startAngle = (index * segmentAngle * Math.PI) / 180;
            const endAngle = ((index + 1) * segmentAngle * Math.PI) / 180;
            const colors = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
            const color = colors[index % colors.length];

            const x1 = 200 + 150 * Math.cos(startAngle);
            const y1 = 200 + 150 * Math.sin(startAngle);
            const x2 = 200 + 150 * Math.cos(endAngle);
            const y2 = 200 + 150 * Math.sin(endAngle);

            const largeArc = segmentAngle > 180 ? 1 : 0;

            const path = `M 200 200 L ${x1} ${y1} A 150 150 0 ${largeArc} 1 ${x2} ${y2} Z`;

            return (
              <g key={index}>
                <path
                  d={path}
                  fill={color}
                  stroke="white"
                  strokeWidth="2"
                  opacity="0.8"
                />
                <text
                  x={200 + 100 * Math.cos(startAngle + (endAngle - startAngle) / 2)}
                  y={200 + 100 * Math.sin(startAngle + (endAngle - startAngle) / 2)}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="12"
                  fontWeight="bold"
                  className="pointer-events-none"
                >
                  <tspan>{getTypeEmoji(quest.type)}</tspan>
                </text>
              </g>
            );
          })}

          {/* Center circle */}
          <circle cx="200" cy="200" r="50" fill="white" stroke="#6366f1" strokeWidth="3" />
          <circle cx="200" cy="200" r="40" fill="#6366f1" />
          <text
            x="200"
            y="200"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="white"
            fontSize="20"
            fontWeight="bold"
            className="pointer-events-none"
          >
            🎰
          </text>
        </svg>
      </div>

      {/* Selected Quest Display */}
      <div className="text-center">
        <p className="text-sm text-gray-600 mb-2">Selected Quest:</p>
        <div className="bg-gray-50 rounded-lg p-4 min-w-64">
          <div className="text-3xl mb-2">{getTypeEmoji(displayQuests[selectedIndex].type)}</div>
          <h3 className="font-bold text-lg">{displayQuests[selectedIndex].name}</h3>
          <p className="text-primary font-semibold">
            {displayQuests[selectedIndex].xpReward} XP
          </p>
        </div>
      </div>

      {/* Spin Button */}
      <button
        onClick={handleSpin}
        disabled={isSpinning}
        className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-bold text-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSpinning ? 'SPINNING...' : 'SPIN THE WHEEL'}
      </button>

      {/* Select Button */}
      {!isSpinning && (
        <button
          onClick={() => onSelectQuest(displayQuests[selectedIndex])}
          className="px-6 py-2 bg-success text-white rounded-lg hover:bg-opacity-90 transition"
        >
          Select This Quest
        </button>
      )}
    </div>
  );
}
