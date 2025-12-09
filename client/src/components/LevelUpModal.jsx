import React, { useEffect } from 'react';

export default function LevelUpModal({ level, isVisible, onClose }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
      <div className="animate-level-up">
        <div className="text-center space-y-4">
          {/* Confetti animation */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="fixed pointer-events-none"
              style={{
                left: Math.random() * 100 + '%',
                top: '-10px',
                animation: `fall ${2 + Math.random() * 1}s linear forwards`,
              }}
            >
              {['🎉', '✨', '⭐', '🎊'][Math.floor(Math.random() * 4)]}
            </div>
          ))}

          {/* Level Up Box */}
          <div className="bg-gradient-to-b from-primary to-secondary rounded-3xl p-8 text-white shadow-2xl pointer-events-auto">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-5xl font-bold mb-2">LEVEL UP!</h2>
            <p className="text-2xl font-semibold">You're now Level {level}</p>
            <div className="mt-4 text-lg opacity-90">Keep up the great work! 🚀</div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
