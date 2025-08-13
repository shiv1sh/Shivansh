import { Message } from '../types/types';

export const initialMessages: Message[] = [
  {
    id: 1,
    text: "Hello! I'm Shivansh's portfolio assistant. How can I help you today?",
    sender: 'bot',
    timestamp: new Date(Date.now() - 60000),
  },
  {
    id: 2,
    text: "Feel free to ask me about Shivansh's experience, skills, or current projects!",
    sender: 'bot',
    timestamp: new Date(Date.now() - 30000),
  }
];