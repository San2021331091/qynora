export type Role = 'learner' | 'teacher';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  diagnosticDone: boolean;
}

export interface Question {
  id: string;
  topicId: string;
  prompt: string;
  options: string[];
  hint: string;
  difficulty: number;
}

export type PathStatus = 'next' | 'upcoming' | 'mastered';

export interface PathItem {
  topicId: string;
  title: string;
  subject: string;
  description: string;
  score: number;
  attempts: number;
  mastered: boolean;
  status: PathStatus;
}

export interface Progress {
  diagnosticDone: boolean;
  overall: number;
  mastered: number;
  totalTopics: number;
  answered: number;
  accuracy: number;
}

export interface AnswerResult {
  correct: boolean;
  correctIndex: number;
  explanation: string;
  mastery: number;
  mastered: boolean;
}
