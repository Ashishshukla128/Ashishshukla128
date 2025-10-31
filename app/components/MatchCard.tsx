'use client';

import { Match } from '@/types';
import Image from 'next/image';
import Link from 'next/link';

interface MatchCardProps {
  match: Match;
}

export default function MatchCard({ match }: MatchCardProps) {
  const timeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <Link href={`/chat/${match.id}`}>
      <div className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
        <div className="relative w-16 h-16 flex-shrink-0">
          <Image
            src={match.user.photos[0]}
            alt={match.user.name}
            fill
            className="object-cover rounded-full"
          />
          {match.unread && (
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-pink-500 rounded-full border-2 border-white" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-gray-900 truncate">
              {match.user.name}
            </h3>
            <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
              {timeAgo(match.matchedAt)}
            </span>
          </div>
          {match.lastMessage && (
            <p className={`text-sm truncate ${match.unread ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
              {match.lastMessage}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
