export interface QuizTranslation {
  title: string;
  question: string;
  options: {
    id: string;
    text: string;
  }[];
}

export interface Quiz {
  id: string;
  unitId: string;
  time: number; // بالثواني
  points: number; // النقاط (مثل: 10)
  difficulty: "easy" | "medium" | "hard";
  correctOptionId: string;
  ar: QuizTranslation;
  en: QuizTranslation;
}
