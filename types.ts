
export enum InteractionMode {
  VOICE = 'VOICE',
  TEXT = 'TEXT',
  VISION = 'VISION'
}

export interface ChatMessage {
  role: 'user' | 'fairy';
  content: string;
  type: 'text' | 'image' | 'audio';
  timestamp: number;
}

export interface PlantStatus {
  health: string;
  moisture: string;
  light: string;
  suggestion: string;
}