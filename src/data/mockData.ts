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
  favorited?: boolean;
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

// Mock Events - Realistic NYC locations across different boroughs
export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Brooklyn Indie Music Showcase',
    description: 'Discover emerging artists in an intimate venue. Three bands, one amazing night of indie rock and alternative music.',
    date: '2025-09-30',
    time: '20:30',
    location: {
      name: 'Brooklyn Steel, 319 Frost St, Brooklyn',
      lat: 40.7204,
      lng: -73.9350
    },
    attendees: ['1', '2', '3', '6'],
    maxAttendees: 150,
    category: 'music',
    host: '6',
    favorited: true
  },
  {
    id: '2',
    title: 'Tech Startup Networking @ Financial District',
    description: 'Connect with founders, investors, and tech professionals. Drinks and catering provided. Hear pitches from 3 promising startups.',
    date: '2025-09-30',
    time: '18:00',
    location: {
      name: 'WeWork Wall Street, 88 Pine St, Manhattan',
      lat: 40.7070,
      lng: -74.0070
    },
    attendees: ['1', '2', '3'],
    maxAttendees: 80,
    category: 'professional',
    host: '1',
    favorited: true
  },
  {
    id: '3',
    title: 'Williamsburg Food Market',
    description: 'Sample cuisines from around the world. 25+ food vendors, live music, and craft beer garden. Bring your appetite!',
    date: '2025-10-01',
    time: '12:00',
    location: {
      name: 'East River State Park, Brooklyn',
      lat: 40.7212,
      lng: -73.9581
    },
    attendees: ['1', '3', '5', '7'],
    maxAttendees: 300,
    category: 'food',
    host: '3',
    favorited: false
  },
  {
    id: '4',
    title: 'Central Park Pickup Soccer',
    description: 'Weekly friendly soccer match. All skill levels welcome. Bring water and wear cleats or sneakers.',
    date: '2025-09-30',
    time: '17:00',
    location: {
      name: 'Central Park Great Lawn, Manhattan',
      lat: 40.7794,
      lng: -73.9654
    },
    attendees: ['4', '5', '8'],
    maxAttendees: 30,
    category: 'sports',
    host: '4',
    favorited: true
  },
  {
    id: '5',
    title: 'Queens Night Market',
    description: 'Over 100 vendors offering authentic international food and cultural performances. A celebration of Queens diversity!',
    date: '2025-10-02',
    time: '18:00',
    location: {
      name: 'Flushing Meadows Corona Park, Queens',
      lat: 40.7401,
      lng: -73.8448
    },
    attendees: ['2', '7', '8'],
    maxAttendees: 500,
    category: 'food',
    host: '2',
    favorited: false
  },
  {
    id: '6',
    title: 'Lower East Side Art Gallery Opening',
    description: 'Contemporary art exhibition featuring local NYC artists. Wine reception and artist meet & greet.',
    date: '2025-09-30',
    time: '19:00',
    location: {
      name: 'New Museum, 235 Bowery, Manhattan',
      lat: 40.7223,
      lng: -73.9916
    },
    attendees: ['1', '3', '6', '7'],
    maxAttendees: 120,
    category: 'social',
    host: '7',
    favorited: true
  },
  {
    id: '7',
    title: 'DUMBO Sunrise Yoga & Coffee',
    description: 'Start your day with outdoor yoga overlooking the Manhattan skyline, followed by artisan coffee and pastries.',
    date: '2025-10-01',
    time: '07:00',
    location: {
      name: 'Brooklyn Bridge Park, DUMBO',
      lat: 40.7024,
      lng: -73.9875
    },
    attendees: ['3', '5', '6'],
    maxAttendees: 40,
    category: 'sports',
    host: '5',
    favorited: false
  },
  {
    id: '8',
    title: 'Jazz at Lincoln Center Late Night Session',
    description: 'World-class jazz musicians in an intimate setting. Special guest performers from the Lincoln Center Orchestra.',
    date: '2025-10-03',
    time: '22:00',
    location: {
      name: 'Dizzy\'s Club, 10 Columbus Circle, Manhattan',
      lat: 40.7681,
      lng: -73.9819
    },
    attendees: ['6', '7', '8'],
    maxAttendees: 140,
    category: 'music',
    host: '6',
    favorited: true
  },
  {
    id: '9',
    title: 'Prospect Park BBQ & Games',
    description: 'Casual Sunday hangout with BBQ, frisbee, volleyball, and good vibes. Vegetarian options available. BYOB!',
    date: '2025-10-05',
    time: '14:00',
    location: {
      name: 'Prospect Park Long Meadow, Brooklyn',
      lat: 40.6602,
      lng: -73.9690
    },
    attendees: ['1', '2', '4', '5', '8'],
    maxAttendees: 50,
    category: 'social',
    host: '4',
    favorited: false
  },
  {
    id: '10',
    title: 'East Village Bar Trivia Championship',
    description: 'Weekly trivia night with themed rounds. Prizes for top 3 teams. Form your squad and test your knowledge!',
    date: '2025-09-30',
    time: '20:00',
    location: {
      name: 'Professor Thom\'s, 219 2nd Ave, Manhattan',
      lat: 40.7305,
      lng: -73.9860
    },
    attendees: ['2', '3', '7'],
    maxAttendees: 80,
    category: 'social',
    host: '2',
    favorited: false
  },
  {
    id: '11',
    title: 'Rooftop Cinema: Classic Films Under Stars',
    description: 'Outdoor movie screening with Manhattan skyline views. Tonight: The Godfather. Snacks and drinks available.',
    date: '2025-10-04',
    time: '20:30',
    location: {
      name: 'Rooftop Films, Industry City Brooklyn',
      lat: 40.6550,
      lng: -74.0090
    },
    attendees: ['1', '5', '6', '7'],
    maxAttendees: 200,
    category: 'social',
    host: '7',
    favorited: true
  },
  {
    id: '12',
    title: 'Astoria Greek Food Festival',
    description: 'Traditional Greek music, dancing, and authentic cuisine. Gyros, souvlaki, baklava, and live bouzouki performances!',
    date: '2025-10-06',
    time: '13:00',
    location: {
      name: 'St. Demetrios Church, 30-11 30th Drive, Astoria, Queens',
      lat: 40.7720,
      lng: -73.9192
    },
    attendees: ['2', '3', '4', '8'],
    maxAttendees: 400,
    category: 'food',
    host: '3',
    favorited: false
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
