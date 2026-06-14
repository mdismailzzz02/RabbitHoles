import React, { useState } from 'react';
import { categories } from '../data/rabbitHoles';

export default function SubmitForm({ onSuccess, onCancel }) {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url && title && description && category) {
      setSubmitted(true);
      setTimeout(() => {
        onSuccess();
        setUrl('');
        setTitle('');
        setDescription('');
        setCategory('');
        setSubmitted(false);
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-forest-800 rounded-lg border border-forest-700 max-w-md w-full p-6 shadow-2xl">
        <h2 className="text-2xl font-serif font-bold text-amber-warm-200 mb-4">
          Submit a Rabbit Hole
        </h2>

        {submitted ? (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🎉</div>
            <p className="text-forest-200 mb-2 font-semibold">Submitted!</p>
            <p className="text-forest-400 text-sm">
              Thanks for sharing. Our team will review it.
            </p>
            <div className="mt-4 text-amber-warm-300 font-semibold">
              +15 XP
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* URL */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-forest-400 font-semibold mb-2">
                Website URL
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full bg-forest-900 border border-forest-600 rounded px-3 py-2 text-forest-50 placeholder-forest-500 focus:outline-none focus:border-amber-warm-400"
                required
              />
            </div>

            {/* Title */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-forest-400 font-semibold mb-2">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Name of the website"
                className="w-full bg-forest-900 border border-forest-600 rounded px-3 py-2 text-forest-50 placeholder-forest-500 focus:outline-none focus:border-amber-warm-400"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-forest-400 font-semibold mb-2">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What makes this interesting?"
                rows="3"
                className="w-full bg-forest-900 border border-forest-600 rounded px-3 py-2 text-forest-50 placeholder-forest-500 focus:outline-none focus:border-amber-warm-400 resize-none"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-forest-400 font-semibold mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-forest-900 border border-forest-600 rounded px-3 py-2 text-forest-50 focus:outline-none focus:border-amber-warm-400"
                required
              >
                <option value="">Select a category...</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 bg-forest-700 hover:bg-forest-600 text-forest-100 px-4 py-2 rounded font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-amber-warm-500 hover:bg-amber-warm-600 text-forest-900 px-4 py-2 rounded font-semibold transition-colors"
              >
                Submit
              </button>
            </div>

            <p className="text-xs text-forest-400 text-center">
              ✨ Earn +15 XP if approved
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
