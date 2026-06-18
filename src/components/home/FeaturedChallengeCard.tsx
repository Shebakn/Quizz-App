import { getUser } from "@/utils/user-storage";
// استيراد مكتبة الأيقونات من إكسبو
import { Feather } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";
// استيراد مكتبة التوست
import Toast from "react-native-toast-message";

export default function FeaturedChallengeCard() {
  const [currentLang, setCurrentLang] = useState<"ar" | "en">("ar");
  // معرفة ثيم النظام الحالي (dark أو light)
  const colorScheme = useColorScheme();

  // جلب لغة المستخدم ديناميكياً فور التركيز على الشاشة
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
          console.log(
            "Error fetching language in FeaturedChallengeCard:",
            error,
          );
        }
      }
      fetchUserLang();
    }, []),
  );

  const isAr = currentLang === "ar";
  const isDarkMode = colorScheme === "dark";

  // دالة الضغط على زر "بحث عن أصدقاء"
  const handleFindFriends = () => {
    Toast.show({
      type: "info",
      text1: isAr ? "قريباً جداً! 🚀" : "Coming Soon! 🚀",
      text2: isAr
        ? "هذه الميزة ستتوفر في التحديثات المستقبلية."
        : "This feature will be available in future updates.",
      position: "top",
      visibilityTime: 4000,
      autoHide: true,
      // نمرر حقول الثيم والاتجاه هنا ليقرأها الـ Custom Config في الـ Layout الرئيسي
      props: {
        isAr: isAr,
        isDarkMode: isDarkMode,
      },
    });
  };

  return (
    <View style={styles.screenContainer}>
      {/* الحاوية الرئيسية للكارد */}
      <View style={styles.cardContainer}>
        {/* الزخارف الدائرية في الخلفية (أعلى يمين وأسفل يسار) */}
        <View style={styles.topRightCircle} />
        <View style={styles.bottomLeftCircle} />

        {/* الصورة الشخصية (الأولاد) - ينعكس موقعها حسب الاتجاه */}
        <Image
          source={require("@/assets/images/avatar-boy.png")}
          style={[
            styles.topAvatar,
            isAr
              ? { right: 16, left: undefined }
              : { left: 16, right: undefined },
          ]}
          resizeMode="contain"
        />

        {/* الصورة الشخصية (البنات) - ينعكس موقعها حسب الاتجاه */}
        <Image
          source={require("@/assets/images/avatar-girl.png")}
          style={[
            styles.bottomAvatar,
            isAr
              ? { left: 16, right: undefined }
              : { right: 16, left: undefined },
          ]}
          resizeMode="contain"
        />

        {/* محتوى النص والزر */}
        <View style={styles.contentContainer}>
          <Text style={styles.featuredTag}>{isAr ? "مميز" : "FEATURED"}</Text>

          <Text style={styles.mainDescription}>
            {isAr
              ? "شارك في التحديات مع الأصدقاء أو اللاعبين الآخرين"
              : "Take part in challenges with friends or other players"}
          </Text>

          {/* زر البحث عن أصدقاء يدعم الاتجاهين */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.button,
              { flexDirection: isAr ? "row-reverse" : "row" },
            ]}
            onPress={handleFindFriends}
          >
            <Feather
              name="users"
              size={18}
              color="#635BFF"
              style={isAr ? { marginLeft: 8 } : { marginRight: 8 }}
            />
            <Text style={styles.buttonText}>
              {isAr ? "ابحث عن أصدقاء" : "Find Friends"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    alignItems: "center",
    marginTop: 16,
    width: "100%",
  },
  cardContainer: {
    width: "100%",
    aspectRatio: 1.35,
    backgroundColor: "#8A85FF",
    borderRadius: 24,
    position: "relative",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  contentContainer: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    paddingHorizontal: 20,
  },
  featuredTag: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 12,
  },
  mainDescription: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 26,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: "#635BFF",
    fontSize: 15,
    fontWeight: "700",
  },
  topAvatar: {
    position: "absolute",
    top: 16,
    width: 55,
    height: 55,
    zIndex: 5,
  },
  bottomAvatar: {
    position: "absolute",
    bottom: 16,
    width: 60,
    height: 60,
    zIndex: 5,
  },
  topRightCircle: {
    position: "absolute",
    top: -50,
    right: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
  bottomLeftCircle: {
    position: "absolute",
    bottom: -60,
    left: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
});
