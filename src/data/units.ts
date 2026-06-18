import { Unit } from "@/types/unit";

export const unitsData: Unit[] = [
  // وحدات تابعة لمادة الرياضيات (subjectId: "4")
  {
    id: "u1",
    subjectId: "4",
    title: "Unit 1: Linear Equations",
    category: "Algebra",
    quizzesCount: 5,
    iconName: "function",
    isLocked: false,
  },
  {
    id: "u2",
    subjectId: "4",
    title: "Unit 2: Matrices & Vectors",
    category: "Algebra",
    quizzesCount: 4,
    iconName: "matrix",
    isLocked: false,
  },
  {
    id: "u3",
    subjectId: "4",
    title: "Unit 3: Triangles & Trigonometry",
    category: "Geometry",
    quizzesCount: 6,
    iconName: "triangle-outline",
    isLocked: true, // مغلقة
  },
  {
    id: "u4",
    subjectId: "4",
    title: "Unit 4: Circles & Spheres",
    category: "Geometry",
    quizzesCount: 5,
    iconName: "circle-double",
    isLocked: true, // مغلقة
  },
  // وحدات تابعة لمادة العلوم (subjectId: "1")
  {
    id: "u5",
    subjectId: "1",
    title: "Unit 1: Human Anatomy",
    category: "Biology",
    quizzesCount: 8,
    iconName: "human",
    isLocked: false,
  },
];
