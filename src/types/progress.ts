export interface QuizResult {
  quizId: string;
  title: string;
  score: number;
  correct: number;
  wrong: number;
  date: number; // timestamp
}

export interface UserProgress {
  points: number;
  totalQuizzesSolved: number;
  totalCorrect: number;
  totalWrong: number;
  lastQuizzes: QuizResult[]; // آخر 3 كويزات
}
