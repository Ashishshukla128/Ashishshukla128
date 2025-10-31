import { User, Match, Message } from '@/types';

export const currentUser: User = {
  id: 'current-user',
  name: 'Alex Johnson',
  age: 28,
  bio: 'Adventure seeker | Coffee enthusiast | Love hiking and trying new restaurants',
  location: 'San Francisco, CA',
  interests: ['Travel', 'Photography', 'Cooking', 'Hiking', 'Music'],
  photos: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop',
  ],
};

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Emma Wilson',
    age: 26,
    bio: 'Artist and dreamer. Love painting, yoga, and exploring hidden coffee shops around the city.',
    location: 'San Francisco, CA',
    interests: ['Art', 'Yoga', 'Coffee', 'Reading', 'Travel'],
    photos: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=1000&fit=crop',
    ],
    distance: 2,
  },
  {
    id: '2',
    name: 'Michael Chen',
    age: 29,
    bio: 'Tech entrepreneur by day, foodie by night. Always looking for the next great adventure or meal!',
    location: 'San Francisco, CA',
    interests: ['Technology', 'Food', 'Travel', 'Fitness', 'Music'],
    photos: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=1000&fit=crop',
    ],
    distance: 5,
  },
  {
    id: '3',
    name: 'Sophie Martinez',
    age: 27,
    bio: 'Dance instructor with a passion for life. Love salsa, bachata, and making people smile.',
    location: 'San Francisco, CA',
    interests: ['Dancing', 'Music', 'Fitness', 'Travel', 'Photography'],
    photos: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1000&fit=crop',
    ],
    distance: 3,
  },
  {
    id: '4',
    name: 'James Anderson',
    age: 30,
    bio: 'Outdoor enthusiast and photographer. Weekends are for hiking trails and capturing sunsets.',
    location: 'San Francisco, CA',
    interests: ['Photography', 'Hiking', 'Nature', 'Travel', 'Camping'],
    photos: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=1000&fit=crop',
    ],
    distance: 7,
  },
  {
    id: '5',
    name: 'Olivia Brown',
    age: 25,
    bio: 'Book lover and aspiring writer. Give me a good novel and a cozy café, and I\'m happy.',
    location: 'San Francisco, CA',
    interests: ['Reading', 'Writing', 'Coffee', 'Movies', 'Art'],
    photos: [
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=1000&fit=crop',
    ],
    distance: 4,
  },
  {
    id: '6',
    name: 'Daniel Kim',
    age: 31,
    bio: 'Fitness coach and nutrition enthusiast. Helping people achieve their health goals is my passion.',
    location: 'San Francisco, CA',
    interests: ['Fitness', 'Health', 'Cooking', 'Sports', 'Motivation'],
    photos: [
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&h=1000&fit=crop',
    ],
    distance: 6,
  },
];

export const mockMatches: Match[] = [
  {
    id: 'm1',
    user: mockUsers[0],
    matchedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    lastMessage: 'That sounds amazing! I\'d love to join you.',
    unread: true,
  },
  {
    id: 'm2',
    user: mockUsers[2],
    matchedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    lastMessage: 'See you there! 😊',
    unread: false,
  },
  {
    id: 'm3',
    user: mockUsers[4],
    matchedAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
    lastMessage: 'Have you read any good books lately?',
    unread: false,
  },
];

export const mockMessages: Record<string, Message[]> = {
  'm1': [
    {
      id: 'msg1',
      senderId: '1',
      text: 'Hey! Thanks for matching with me!',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: 'msg2',
      senderId: 'current-user',
      text: 'Hi Emma! I loved your profile. Your art looks amazing!',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 5 * 60 * 1000),
    },
    {
      id: 'msg3',
      senderId: '1',
      text: 'Thank you so much! I saw you love hiking. Have you been to Mount Tam?',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 10 * 60 * 1000),
    },
    {
      id: 'msg4',
      senderId: 'current-user',
      text: 'Yes! The views are incredible. We should go sometime!',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 15 * 60 * 1000),
    },
    {
      id: 'msg5',
      senderId: '1',
      text: 'That sounds amazing! I\'d love to join you.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 20 * 60 * 1000),
    },
  ],
  'm2': [
    {
      id: 'msg6',
      senderId: '3',
      text: 'Hi! I noticed we both love dancing!',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    },
    {
      id: 'msg7',
      senderId: 'current-user',
      text: 'Yes! I\'ve been wanting to learn salsa. Any recommendations?',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000 + 30 * 60 * 1000),
    },
    {
      id: 'msg8',
      senderId: '3',
      text: 'There\'s a great class on Thursday nights at Dance Mission. Want to come?',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000 + 60 * 60 * 1000),
    },
    {
      id: 'msg9',
      senderId: 'current-user',
      text: 'That would be perfect! What time?',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000 + 90 * 60 * 1000),
    },
    {
      id: 'msg10',
      senderId: '3',
      text: 'See you there! 😊',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000 + 120 * 60 * 1000),
    },
  ],
  'm3': [
    {
      id: 'msg11',
      senderId: 'current-user',
      text: 'Hey Olivia! Fellow book lover here 📚',
      timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000),
    },
    {
      id: 'msg12',
      senderId: '5',
      text: 'Have you read any good books lately?',
      timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000 + 30 * 60 * 1000),
    },
  ],
};
