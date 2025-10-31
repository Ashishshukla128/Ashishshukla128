'use client';

import { User } from '@/types';
import { useState } from 'react';
import Image from 'next/image';

interface SwipeCardProps {
  user: User;
  onSwipe: (direction: 'left' | 'right') => void;
}

export default function SwipeCard({ user, onSwipe }: SwipeCardProps) {
  const [exitX, setExitX] = useState(0);
  const [exitOpacity, setExitOpacity] = useState(1);

  const handleSwipe = (direction: 'left' | 'right') => {
    setExitX(direction === 'left' ? -1000 : 1000);
    setExitOpacity(0);
    setTimeout(() => onSwipe(direction), 300);
  };

  return (
    <div
      className="absolute inset-0 transition-all duration-300 ease-out"
      style={{
        transform: `translateX(${exitX}px) rotate(${exitX / 20}deg)`,
        opacity: exitOpacity,
      }}
    >
      <div className="relative w-full h-full bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="relative w-full h-2/3">
          <Image
            src={user.photos[0]}
            alt={user.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
            <h2 className="text-white text-3xl font-bold">
              {user.name}, {user.age}
            </h2>
            {user.distance && (
              <p className="text-white/90 text-sm mt-1">
                {user.distance} miles away
              </p>
            )}
          </div>
        </div>

        <div className="p-6 h-1/3 overflow-y-auto">
          <p className="text-gray-700 mb-4">{user.bio}</p>
          <div className="flex flex-wrap gap-2">
            {user.interests.map((interest, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-pink-50 text-pink-600 rounded-full text-sm font-medium"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-6 px-6">
          <button
            onClick={() => handleSwipe('left')}
            className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Pass"
          >
            <svg
              className="w-8 h-8 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <button
            onClick={() => handleSwipe('right')}
            className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Like"
          >
            <svg
              className="w-8 h-8 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
