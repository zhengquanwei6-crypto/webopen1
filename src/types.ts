/** 
 * PersonaAI Domain Models
 */

export enum MessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
  SYSTEM = 'system'
}

export enum MessageStatus {
  SENDING = 'sending',
  STREAMING = 'streaming',
  SUCCESS = 'success',
  FAILED = 'failed'
}

export interface User {
  id: string;
  nickname: string;
  avatar: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface UserPersona {
  id: string;
  userId: string;
  nickname: string;
  preferredName: string;
  gender: string;
  ageRange: string;
  interests: string[];
  chatPreference: string;
  tabooTopics: string[];
}

export interface CharacterCard {
  id: string;
  name: string;
  avatar: string;
  cover: string;
  shortBio: string;
  profile: string;
  personality: string;
  speakingStyle: string;
  relationship: string;
  worldSetting: string;
  scenario: string;
  firstMessage: string;
  exampleDialogs: string[];
  tags: string[];
  visibility: 'public' | 'private';
  isRecommended: boolean;
  isFavorite: boolean;
  interactionCount: number;
  safetyLevel: 'safe' | 'racy' | 'blocked';
}

export interface Conversation {
  id: string;
  userId: string;
  characterId: string;
  title: string;
  summary?: string;
  lastMessage?: string;
  updatedAt: string;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  role: MessageRole;
  content: string;
  status: MessageStatus;
  createdAt: string;
}

export interface MemoryItem {
  id: string;
  userId: string;
  characterId?: string;
  type: 'fact' | 'preference' | 'relationship' | 'event';
  content: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ModelConfig {
  baseUrl: string;
  apiKeyMasked: string;
  modelName: string;
  streamEnabled: boolean;
  timeoutSeconds: number;
  maxContextTokens: number;
}

export interface WorkflowNode {
  id: string;
  workflowId: string;
  nodeId: string;
  nodeType: string;
  label: string;
  inputs: any;
  outputs: any;
  params: any;
  links: any[];
  isKeyNode: boolean;
  debugNote?: string;
}
