export interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface ExperienceItem {
  position: string;
  company: string;
  period: string;
  description: string;
  skills?: string[];
}

export interface Resource {
  name: string;
  url?: string;
}

export interface LearningItem {
  title: string;
  description: string;
  goals?: string[];
  resources?: Resource[];
}