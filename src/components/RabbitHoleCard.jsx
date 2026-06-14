import React from 'react';

export default function RabbitHoleCard({ hole, onVisit }) {
  const handleClick = () => {
    onVisit();
    window.open(hole.url, '_blank', 'noopener,noreferrer');
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Space': 'bg-blue-900 text-blue-200',
      'Nature': 'bg-green-900 text-green-200',
      'Science': 'bg-purple-900 text-purple-200',
      'Art': 'bg-rose-900 text-rose-200',
      'Music': 'bg-amber-900 text-amber-200',
      'History': 'bg-orange-900 text-orange-200',
      'Brain Teasers': 'bg-indigo-900 text-indigo-200',
      'Weird & Wonderful': 'bg-fuchsia-900 text-fuchsia-200',
    };
    return colors[category] || 'bg-forest-700 text-forest-200';
  };

  const getMoodBadges = () => {
    const moodColors = {
      'Curious': 'text-blue-300',
      'Calm': 'text-green-300',
      'Playful': 'text-amber-300',
      'Inspired': 'text-rose-300',
    };

    const moodIcons = {
      'Curious': '🔍',
      'Calm': '🌿',
      'Playful': '🎨',
      'Inspired': '✨',
    };

    return hole.moods.map((mood) => (
      <span
        key={mood}
        className={`text-xs ${moodColors[mood] || 'text-forest-400'}`}
      >
        {moodIcons[mood]} {mood}
      </span>
    ));
  };

  return (
    <div className="bg-forest-800 rounded-lg border border-forest-700 hover:border-amber-warm-400 transition-all hover:shadow-lg hover:-translate-y-1 overflow-hidden flex flex-col">
      {/* Card Header with Category */}
      <div className={`${getCategoryColor(hole.category)} px-4 py-2`}>
        <span className="text-xs font-semibold uppercase tracking-wider">
          {hole.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="px-4 py-4 flex-1 flex flex-col">
        {/* Title */}
        <h3 className="font-serif text-lg font-bold text-amber-warm-200 mb-2 leading-snug">
          {hole.title}
        </h3>

        {/* Description */}
        <p className="text-forest-300 text-sm mb-4 flex-1 leading-relaxed">
          {hole.description}
        </p>

        {/* Mood Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {getMoodBadges()}
        </div>

        {/* Visitor Count */}
        <div className="flex items-center text-xs text-forest-400 mb-4">
          <span>👥 {hole.visitors.toLocaleString()} explorers</span>
        </div>
      </div>

      {/* Footer with Button */}
      <div className="bg-forest-700 px-4 py-3 border-t border-forest-600 flex items-center justify-between">
        <div className="text-xs font-semibold text-amber-warm-300">
          +5 XP
        </div>
        <button
          onClick={handleClick}
          className="bg-amber-warm-500 hover:bg-amber-warm-600 text-forest-900 px-3 py-1.5 rounded text-sm font-semibold transition-colors"
        >
          Go down the hole →
        </button>
      </div>
    </div>
  );
}
