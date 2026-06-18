export interface BadgeLocalization {
  title: string;
}

export interface Badge {
  id: string;
  title: string; // الحقل القديم للاحتياط أو كافتراضي
  iconName: string;
  iconPack: "MaterialCommunityIcons" | "FontAwesome5" | "Feather";
  color: string;
  isLocked: boolean;
  // حقول الترجمة الجديدة
  ar: BadgeLocalization;
  en: BadgeLocalization;
}

export const badgesData: Badge[] = [
  {
    id: "1",
    title: "Quiz Master",
    iconName: "trophy-award",
    iconPack: "MaterialCommunityIcons",
    color: "#FF9900",
    isLocked: false,
    ar: { title: "بطل الاختبارات" },
    en: { title: "Quiz Master" },
  },
  {
    id: "2",
    title: "Brainiac",
    iconName: "brain",
    iconPack: "FontAwesome5",
    color: "#BF5AF2",
    isLocked: false,
    ar: { title: "العبقري" },
    en: { title: "Brainiac" },
  },
  {
    id: "3",
    title: "Flash Speed",
    iconName: "lightning-bolt",
    iconPack: "MaterialCommunityIcons",
    color: "#3B91F4",
    isLocked: false,
    ar: { title: "سرعة البرق" },
    en: { title: "Flash Speed" },
  },
  {
    id: "4",
    title: "Rising Star",
    iconName: "star-shooting",
    iconPack: "MaterialCommunityIcons",
    color: "#FF5376",
    isLocked: false,
    ar: { title: "النجم الصاعد" },
    en: { title: "Rising Star" },
  },
  {
    id: "5",
    title: "Detective",
    iconName: "incognito",
    iconPack: "MaterialCommunityIcons",
    color: "#3CD070",
    isLocked: true,
    ar: { title: "المحقق المحترف" },
    en: { title: "Detective" },
  },
  {
    id: "6",
    title: "Grandmaster",
    iconName: "crown",
    iconPack: "FontAwesome5",
    color: "#FFD700",
    isLocked: true,
    ar: { title: "الأستاذ الكبير" },
    en: { title: "Grandmaster" },
  },
];
