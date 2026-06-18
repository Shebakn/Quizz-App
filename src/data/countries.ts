export interface Country {
  id: string;
  nameEn: string; // الاسم بالإنجليزي
  nameAr: string; // الاسم بالعربي
  flagSource: any;
}

export const countries: Country[] = [
  {
    id: "SA",
    nameEn: "Saudi Arabia",
    nameAr: "المملكة العربية السعودية",
    flagSource: require("@/assets/images/sa.svg"),
  },
  {
    id: "YE",
    nameEn: "Yemen",
    nameAr: "اليمن",
    flagSource: require("@/assets/images/ye.svg"),
  },
  {
    id: "AE",
    nameEn: "United Arab Emirates",
    nameAr: "الإمارات العربية المتحدة",
    flagSource: require("@/assets/images/ae.svg"),
  },
  {
    id: "KW",
    nameEn: "Kuwait",
    nameAr: "الكويت",
    flagSource: require("@/assets/images/kw.svg"),
  },
];
