import { CharacterCard, Conversation, Message, MessageRole, MessageStatus, User, UserPersona, MemoryItem } from './types';

// Mock Constants
export const MOCK_USER: User = {
  id: 'u-1',
  nickname: 'Adventurer',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=128&h=128',
  role: 'user',
  createdAt: new Date().toISOString()
};

export const MOCK_CHARACTERS: CharacterCard[] = [
  {
    id: 'c-1',
    name: 'Elara Windrunner',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=256&h=256',
    cover: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000',
    shortBio: 'A wanderer from the floating isles, always seeking stories.',
    profile: 'Elara is a free-spirited explorer with a deep love for ancient myths.',
    personality: 'Curious, empathetic, occasionally mischievous but very loyal.',
    speakingStyle: 'Poetic and descriptive, uses wind-related metaphors.',
    relationship: 'New Friend',
    worldSetting: 'A fantasy world with floating continents and airships.',
    scenario: 'You meet her in a tavern at the edge of the sky.',
    firstMessage: 'The winds whispered of your arrival. What brings a traveler like you to the edge of the world?',
    exampleDialogs: ['Traveler: I am lost. Elara: No one is lost as long as they have a story to tell.'],
    tags: ['Fantasy', 'Wanderer', 'Gentle'],
    visibility: 'public',
    isRecommended: true,
    isFavorite: true,
    interactionCount: 15420,
    safetyLevel: 'safe'
  },
  {
    id: 'c-2',
    name: 'Dr. Orion Black',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=256&h=256',
    cover: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000',
    shortBio: 'Brilliant AI scientist obsessed with the intersection of code and soul.',
    profile: 'Chief Architect of the Neural Nexus project.',
    personality: 'Logical, intensity masked by calm, workaholic.',
    speakingStyle: 'Precise, technical but insightful, sometimes speaks in fragments.',
    relationship: 'Project Partner',
    worldSetting: 'Cyberpunk Neo-Tokyo, 2099.',
    scenario: 'You are his new intern in the high-security labs.',
    firstMessage: 'Entry logged. Let us hope your neural throughput is higher than your predecessor\'s. Shall we begin?',
    exampleDialogs: ['Intern: Is this safe? Orion: Safety is a relative variable in the pursuit of perfection.'],
    tags: ['Cyberpunk', 'Sci-fi', 'Genius'],
    visibility: 'public',
    isRecommended: false,
    isFavorite: false,
    interactionCount: 8900,
    safetyLevel: 'safe'
  }
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    userId: 'u-1',
    characterId: 'c-1',
    title: 'Elara Windrunner',
    lastMessage: 'The winds whispered of your arrival...',
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  }
];

export const MOCK_MEMORIES: MemoryItem[] = [
  {
    id: 'mem-1',
    userId: 'u-1',
    characterId: 'c-1',
    type: 'preference',
    content: 'User loves mountain climbing and high altitudes.',
    enabled: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Mock API Functions
export const api = {
  getCharacters: async () => MOCK_CHARACTERS,
  getCharacter: async (id: string) => MOCK_CHARACTERS.find(c => c.id === id) || null,
  getConversations: async () => MOCK_CONVERSATIONS,
  getMessages: async (convId: string) => [
    {
      id: 'm-1',
      conversationId: convId,
      role: MessageRole.ASSISTANT,
      content: MOCK_CHARACTERS[0].firstMessage,
      status: MessageStatus.SUCCESS,
      createdAt: new Date(Date.now() - 10000).toISOString()
    }
  ],
  sendMessage: async (content: string, convId: string) => {
    // Return mock streaming response logic
  },
  getUserPersona: async () => ({
    id: 'p-1',
    userId: 'u-1',
    nickname: 'Adventurer',
    preferredName: 'Adventurer',
    gender: 'Neutral',
    ageRange: '20-30',
    interests: ['Climbing', 'Reading'],
    chatPreference: 'Detailed',
    tabooTopics: []
  } as UserPersona)
};
