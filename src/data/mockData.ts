export interface User {
  id: string;
  name: string;
  avatar?: string;
  email: string;
  isOnline: boolean;
  mutualFriends?: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: {
    name: string;
    lat: number;
    lng: number;
  };
  attendees: string[];
  maxAttendees: number;
  category: 'social' | 'professional' | 'sports' | 'music' | 'food';
  host: string;
  image?: string;
}

export interface Chat {
  id: string;
  name: string;
  type: 'individual' | 'group';
  participants: string[];
  lastMessage: {
    text: string;
    sender: string;
    timestamp: string;
  };
  unreadCount: number;
  avatar?: string;
}

export interface Message {
  id: string;
  chatId: string;
  sender: string;
  text: string;
  timestamp: string;
  type: 'text' | 'image' | 'file';
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    isOnline: true,
    mutualFriends: 12
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    isOnline: false,
    mutualFriends: 8
  },
  {
    id: '3',
    name: 'Carol Davis',
    email: 'carol@example.com',
    isOnline: true,
    mutualFriends: 15
  },
  {
    id: '4',
    name: 'David Wilson',
    email: 'david@example.com',
    isOnline: true,
    mutualFriends: 6
  },
  {
    id: '5',
    name: 'Emma Brown',
    email: 'emma@example.com',
    isOnline: false,
    mutualFriends: 20
  },
  {
    id: '6',
    name: 'Frank Miller',
    email: 'frank@example.com',
    isOnline: true,
    mutualFriends: 3
  },
  {
    id: '7',
    name: 'Grace Lee',
    email: 'grace@example.com',
    isOnline: false,
    mutualFriends: 9
  },
  {
    id: '8',
    name: 'Henry Taylor',
    email: 'henry@example.com',
    isOnline: true,
    mutualFriends: 11
  }
];

// Mock Events
export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Tech Meetup',
    description: 'Join us for an evening of networking and tech discussions with industry leaders.',
    date: '2024-01-15',
    time: '18:00',
    location: {
      name: 'Tech Hub Downtown',
      lat: 40.7128,
      lng: -74.0060
    },
    attendees: ['1', '2', '3'],
    maxAttendees: 50,
    category: 'professional',
    host: '1'
  },
  {
    id: '2',
    title: 'Weekend Hiking',
    description: 'Explore beautiful trails in the mountains. All skill levels welcome!',
    date: '2024-01-20',
    time: '09:00',
    location: {
      name: 'Mountain Trail Park',
      lat: 40.7589,
      lng: -73.9851
    },
    attendees: ['4', '5'],
    maxAttendees: 20,
    category: 'sports',
    host: '4'
  },
  {
    id: '3',
    title: 'Jazz Night',
    description: 'Live jazz performance at the local venue. Food and drinks available.',
    date: '2024-01-18',
    time: '20:00',
    location: {
      name: 'Blue Note Jazz Club',
      lat: 40.7505,
      lng: -73.9934
    },
    attendees: ['6', '7', '8'],
    maxAttendees: 100,
    category: 'music',
    host: '6'
  },
  {
    id: '4',
    title: 'Food Festival',
    description: 'Taste amazing dishes from local restaurants and food trucks.',
    date: '2024-01-25',
    time: '12:00',
    location: {
      name: 'Central Park',
      lat: 40.7829,
      lng: -73.9654
    },
    attendees: ['1', '3', '5'],
    maxAttendees: 200,
    category: 'food',
    host: '3'
  },
  {
    id: '5',
    title: 'Book Club Meeting',
    description: 'Discussion of this month\'s book: "The Future of Work"',
    date: '2024-01-22',
    time: '19:00',
    location: {
      name: 'Community Library',
      lat: 40.7614,
      lng: -73.9776
    },
    attendees: ['2', '7'],
    maxAttendees: 15,
    category: 'social',
    host: '2'
  }
];

// Mock Chats
export const mockChats: Chat[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    type: 'individual',
    participants: ['1'],
    lastMessage: {
      text: 'Hey! How are you doing?',
      sender: '1',
      timestamp: '2024-01-10T14:30:00Z'
    },
    unreadCount: 2
  },
  {
    id: '2',
    name: 'Tech Team',
    type: 'group',
    participants: ['1', '2', '3'],
    lastMessage: {
      text: 'The meeting is scheduled for tomorrow at 2 PM',
      sender: '2',
      timestamp: '2024-01-10T16:45:00Z'
    },
    unreadCount: 0
  },
  {
    id: '3',
    name: 'Bob Smith',
    type: 'individual',
    participants: ['2'],
    lastMessage: {
      text: 'Thanks for the recommendation!',
      sender: '2',
      timestamp: '2024-01-09T20:15:00Z'
    },
    unreadCount: 1
  },
  {
    id: '4',
    name: 'Weekend Adventures',
    type: 'group',
    participants: ['4', '5', '6'],
    lastMessage: {
      text: 'The weather looks perfect for hiking!',
      sender: '4',
      timestamp: '2024-01-10T08:20:00Z'
    },
    unreadCount: 3
  },
  {
    id: '5',
    name: 'Carol Davis',
    type: 'individual',
    participants: ['3'],
    lastMessage: {
      text: 'See you at the event!',
      sender: '3',
      timestamp: '2024-01-08T18:30:00Z'
    },
    unreadCount: 0
  }
];

// Mock Messages
export const mockMessages: Message[] = [
  {
    id: '1',
    chatId: '1',
    sender: '1',
    text: 'Hey! How are you doing?',
    timestamp: '2024-01-10T14:30:00Z',
    type: 'text'
  },
  {
    id: '2',
    chatId: '1',
    sender: 'current-user',
    text: 'I\'m doing great! Thanks for asking.',
    timestamp: '2024-01-10T14:32:00Z',
    type: 'text'
  },
  {
    id: '3',
    chatId: '1',
    sender: '1',
    text: 'Want to grab coffee sometime this week?',
    timestamp: '2024-01-10T14:35:00Z',
    type: 'text'
  },
  {
    id: '4',
    chatId: '2',
    sender: '2',
    text: 'The meeting is scheduled for tomorrow at 2 PM',
    timestamp: '2024-01-10T16:45:00Z',
    type: 'text'
  },
  {
    id: '5',
    chatId: '3',
    sender: '2',
    text: 'Thanks for the recommendation!',
    timestamp: '2024-01-09T20:15:00Z',
    type: 'text'
  }
];

// Social Network Data (connections between users)
export const socialConnections = {
  'current-user': ['1', '2', '3', '4'],
  '1': ['current-user', '2', '3', '5', '6'],
  '2': ['current-user', '1', '3', '7'],
  '3': ['current-user', '1', '2', '4', '5'],
  '4': ['current-user', '3', '5', '6'],
  '5': ['1', '3', '4', '7', '8'],
  '6': ['1', '4', '8'],
  '7': ['2', '5', '8'],
  '8': ['5', '6', '7']
};

// Friends of friends (satellite connections)
export const friendsOfFriends = {
  '1': ['9', '10', '11'], // Alice's friends of friends
  '2': ['12', '13'], // Bob's friends of friends
  '3': ['14', '15', '16'], // Carol's friends of friends
  '4': ['17', '18'], // David's friends of friends
  '5': ['19', '20'], // Emma's friends of friends
  '6': ['21'], // Frank's friends of friends
  '7': ['22', '23'], // Grace's friends of friends
  '8': ['24', '25'] // Henry's friends of friends
};

// Additional users for friends of friends
export const additionalUsers: User[] = [
  { id: '9', name: 'Sarah Chen', email: 'sarah@example.com', isOnline: true, mutualFriends: 2 },
  { id: '10', name: 'Mike Johnson', email: 'mike@example.com', isOnline: false, mutualFriends: 1 },
  { id: '11', name: 'Lisa Wang', email: 'lisa@example.com', isOnline: true, mutualFriends: 3 },
  { id: '12', name: 'Tom Brown', email: 'tom@example.com', isOnline: true, mutualFriends: 1 },
  { id: '13', name: 'Anna Davis', email: 'anna@example.com', isOnline: false, mutualFriends: 2 },
  { id: '14', name: 'Chris Lee', email: 'chris@example.com', isOnline: true, mutualFriends: 2 },
  { id: '15', name: 'Maria Garcia', email: 'maria@example.com', isOnline: true, mutualFriends: 1 },
  { id: '16', name: 'James Wilson', email: 'james@example.com', isOnline: false, mutualFriends: 2 },
  { id: '17', name: 'Emma Taylor', email: 'emma.t@example.com', isOnline: true, mutualFriends: 1 },
  { id: '18', name: 'Alex Martinez', email: 'alex@example.com', isOnline: false, mutualFriends: 2 },
  { id: '19', name: 'Sophie Anderson', email: 'sophie@example.com', isOnline: true, mutualFriends: 1 },
  { id: '20', name: 'Ryan Thompson', email: 'ryan@example.com', isOnline: true, mutualFriends: 2 },
  { id: '21', name: 'Zoe White', email: 'zoe@example.com', isOnline: false, mutualFriends: 1 },
  { id: '22', name: 'Noah Clark', email: 'noah@example.com', isOnline: true, mutualFriends: 1 },
  { id: '23', name: 'Maya Rodriguez', email: 'maya@example.com', isOnline: false, mutualFriends: 2 },
  { id: '24', name: 'Ethan Lewis', email: 'ethan@example.com', isOnline: true, mutualFriends: 1 },
  { id: '25', name: 'Isabella Walker', email: 'isabella@example.com', isOnline: true, mutualFriends: 2 }
];
