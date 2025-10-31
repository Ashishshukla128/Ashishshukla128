'use client';

import { useState } from 'react';
import SwipeCard from '@/app/components/SwipeCard';
import Navigation from '@/app/components/Navigation';
import { mockUsers } from '@/lib/mockData';

export default function SwipePage() {
  const [users, setUsers] = useState(mockUsers);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matches, setMatches] = useState(0);

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'right') {
      setMatches(matches + 1);
    }
    
    setTimeout(() => {
      setCurrentIndex(currentIndex + 1);
    }, 300);
  };

  const currentUser = users[currentIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 pb-20 md:pt-20">
      <Navigation />
      
      <div className="max-w-md mx-auto px-4 pt-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Discover</h1>
          <p className="text-gray-600">
            {matches > 0 && `${matches} ${matches === 1 ? 'match' : 'matches'} today!`}
          </p>
        </div>

        <div className="relative h-[600px]">
          {currentIndex >= users.length ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-10 h-10 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  No More Profiles
                </h2>
                <p className="text-gray-600 mb-6">
                  Check back later for more potential matches!
                </p>
                <button
                  onClick={() => {
                    setCurrentIndex(0);
                    setMatches(0);
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-semibold hover:shadow-lg transition"
                >
                  Start Over
                </button>
              </div>
            </div>
          ) : (
            currentUser && (
              <SwipeCard
                key={currentUser.id}
                user={currentUser}
                onSwipe={handleSwipe}
              />
            )
          )}
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            {currentIndex < users.length
              ? `${currentIndex + 1} of ${users.length} profiles`
              : 'All profiles viewed'}
          </p>
        </div>
      </div>
    </div>
  );
}
