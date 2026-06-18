export interface Subject {
  id: string;
  unitsCount: number;
  iconName: string;
  iconPack:
    | "FontAwesome5"
    | "MaterialCommunityIcons"
    | "Feather"
    | "MaterialIcons";
  accentColor: string;
  bgColor: string;
  ar: {
    title: string;
  };
  en: {
    title: string;
  };
}
