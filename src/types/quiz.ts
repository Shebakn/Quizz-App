export interface Translation {
  title: string;
  question: string;
  options: {
    id: string;
    text: string;
  }[];
}

export interface Quiz {
  id: string;
  unitId: string; // للربط مع الوحدة التابعة لها
  time: number; // الوقت المخصص للكويز بالدقائق أو الثواني (مثلاً 10 دقائق)
  correctOptionId: string; // الـ ID الخاص بالإجابة الصحيحة
  ar: Translation; // الترجمة العربية
  en: Translation; // الترجمة الإنجليزية
}
