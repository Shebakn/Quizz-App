import { Quiz } from "@/types/quiz";

export const quizzesData: Quiz[] = [
  // كويزات تابعة للوحدة الأولى (unitId: "u1")
  {
    id: "q1",
    unitId: "u1",
    time: 10, // 10 دقائق
    correctOptionId: "opt1",
    ar: {
      title: "اختبار المعادلات الخطية 1",
      question: "ما هي قيمة x في المعادلة التالية: 2x + 5 = 15؟",
      options: [
        { id: "opt1", text: "x = 5" },
        { id: "opt2", text: "x = 10" },
        { id: "opt3", text: "x = 7" },
        { id: "opt4", text: "x = 4" },
      ],
    },
    en: {
      title: "Linear Equations Quiz 1",
      question: "What is the value of x in the equation: 2x + 5 = 15?",
      options: [
        { id: "opt1", text: "x = 5" },
        { id: "opt2", text: "x = 10" },
        { id: "opt3", text: "x = 7" },
        { id: "opt4", text: "x = 4" },
      ],
    },
  },
  {
    id: "q2",
    unitId: "u1",
    time: 15,
    correctOptionId: "opt3",
    ar: {
      title: "اختبار الميل والتقاطع",
      question: "ما هو ميل الخط المستقيم الممثَّل بالمعادلة y = 3x - 2؟",
      options: [
        { id: "opt1", text: "3-" },
        { id: "opt2", text: "-2" },
        { id: "opt3", text: "3" },
        { id: "opt4", text: "2" },
      ],
    },
    en: {
      title: "Slope & Intercept Quiz",
      question:
        "What is the slope of the line represented by the equation y = 3x - 2?",
      options: [
        { id: "opt1", text: "-3" },
        { id: "opt2", text: "-2" },
        { id: "opt3", text: "3" },
        { id: "opt4", text: "2" },
      ],
    },
  },
];
