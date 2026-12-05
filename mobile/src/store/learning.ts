import { create } from 'zustand';
import { api } from '../api/client';
import type { AnswerResult, PathItem, Progress, Question } from '../types';

interface LearningState {
  path: PathItem[];
  progress: Progress | null;
  loading: boolean;

  diagnostic: Question[];
  diagnosticAnswers: Record<string, number>;

  question: Question | null;
  feedback: AnswerResult | null;

  refresh: () => Promise<void>;
  loadDiagnostic: () => Promise<void>;
  answerDiagnostic: (questionId: string, selectedIndex: number) => void;
  submitDiagnostic: () => Promise<{ topicId: string; title: string; correct: boolean }[]>;
  loadQuestion: (topicId: string) => Promise<void>;
  submitAnswer: (selectedIndex: number) => Promise<void>;
  reset: () => void;
}

const empty = {
  path: [],
  progress: null,
  loading: false,
  diagnostic: [],
  diagnosticAnswers: {},
  question: null,
  feedback: null,
};

export const useLearning = create<LearningState>((set, get) => ({
  ...empty,

  async refresh() {
    set({ loading: true });
    try {
      const [path, progress] = await Promise.all([api<PathItem[]>('/path'), api<Progress>('/progress')]);
      set({ path, progress });
    } finally {
      set({ loading: false });
    }
  },

  async loadDiagnostic() {
    const diagnostic = await api<Question[]>('/diagnostic');
    set({ diagnostic, diagnosticAnswers: {} });
  },

  answerDiagnostic(questionId, selectedIndex) {
    set((s) => ({ diagnosticAnswers: { ...s.diagnosticAnswers, [questionId]: selectedIndex } }));
  },

  async submitDiagnostic() {
    const answers = Object.entries(get().diagnosticAnswers).map(([questionId, selectedIndex]) => ({
      questionId,
      selectedIndex,
    }));
    const res = await api<{ results: { topicId: string; title: string; correct: boolean }[]; path: PathItem[] }>(
      '/diagnostic/submit',
      { method: 'POST', body: { answers } },
    );
    set({ path: res.path });
    return res.results;
  },

  async loadQuestion(topicId) {
    set({ question: null, feedback: null });
    const question = await api<Question>(`/practice/${topicId}/next`);
    set({ question });
  },

  async submitAnswer(selectedIndex) {
    const q = get().question;
    if (!q) return;
    const feedback = await api<AnswerResult>('/practice/answer', {
      method: 'POST',
      body: { questionId: q.id, selectedIndex },
    });
    set({ feedback });
  },

  reset: () => set(empty),
}));
