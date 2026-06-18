import {
  Feather,
  FontAwesome5,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";

// استيراد دالة جلب بيانات المستخدم لمعرفة اللغة الحالية
import { getUser } from "@/utils/user-storage";

const { width } = Dimensions.get("window");
const BADGE_WIDTH = (width - 48) / 3;

// كامبوننت البادج الفردي
function BadgeItem({ badge, currentLang }) {
  // استخراج العناوين بناءً على اللغة الممررة ديناميكياً
  const localizedTitle = badge[currentLang]?.title || badge.title;
  const isLocked = badge.isLocked;

  const renderBadgeIcon = () => {
    const props = {
      name: badge.iconName,
      size: 42,
      color: isLocked ? "#A2A5BD" : badge.color,
    };
    if (badge.iconPack === "FontAwesome5") return <FontAwesome5 {...props} />;
    return <MaterialCommunityIcons {...props} />;
  };

  return (
    <View style={[styles.badgeContainer, isLocked && styles.lockedBadge]}>
      <View style={styles.iconContainer}>
        {renderBadgeIcon()}
        {isLocked && (
          <View style={styles.lockIconOverlay}>
            <Feather name="lock" size={14} color="#7D8199" />
          </View>
        )}
      </View>
      <Text
        style={[
          styles.badgeTitle,
          isLocked && styles.badgeTitleLocked,
          { textAlign: "center" },
        ]}
        numberOfLines={1}
      >
        {localizedTitle}
      </Text>
    </View>
  );
}

// الكامبوننت الرئيسي للتبويب
export default function BadgesTab({ badgesData = [] }) {
  const [currentLang, setCurrentLang] = useState<"ar" | "en">("ar");

  // جلب اللغة فور التركيز على التاب
  useFocusEffect(
    useCallback(() => {
      async function fetchUserLang() {
        try {
          const userData = await getUser();
          if (userData?.language === "en") {
            setCurrentLang("en");
          } else {
            setCurrentLang("ar"); // الافتراضي عربي
          }
        } catch (error) {
          console.log("Error fetching language in BadgesTab:", error);
        }
      }
      fetchUserLang();
    }, []),
  );

  const isAr = currentLang === "ar";

  return (
    <View
      style={[
        styles.badgeGrid,
        {
          flexDirection: isAr ? "row-reverse" : "row",
          justifyContent: "flex-start",
        },
      ]}
    >
      {badgesData.map((badge) => (
        <BadgeItem key={badge.id} badge={badge} currentLang={currentLang} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  badgeGrid: {
    flexWrap: "wrap",
    rowGap: 24,
  },
  badgeContainer: {
    width: BADGE_WIDTH,
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    position: "relative",
    marginBottom: 10,
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  lockIconOverlay: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: "#EFF1F7",
    borderRadius: 10,
    padding: 3,
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
  },
  lockedBadge: {
    opacity: 0.4,
  },
  badgeTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0F1035",
    width: "90%",
  },
  badgeTitleLocked: {
    color: "#7D8199",
  },
});
