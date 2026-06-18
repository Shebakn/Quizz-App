export interface Subject {
  id: string;
  title: string;
  unitsCount: number; // التعديل هنا فقط
  iconName: string;
  iconPack: "FontAwesome5" | "MaterialCommunityIcons" | "Feather";
  accentColor: string;
  bgColor: string;
}
