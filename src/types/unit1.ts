export interface Unit {
  id: string;
  subjectId: string;
  quizzesCount: number;
  iconName: string;
  isLocked: boolean;
  ar: {
    title: string;
    category: string;
  };
  en: {
    title: string;
    category: string;
  };
}
