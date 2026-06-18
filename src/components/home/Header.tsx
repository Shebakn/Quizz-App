import { theme } from "@/theme";
import { User } from "@/types/user";
import { getUser } from "@/utils/user-storage";
import { Feather } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Image, Text, View } from "react-native";

export default function Header() {
  const [user, setUser] = useState<User | null>(null);
  const [currentLang, setCurrentLang] = useState<"ar" | "en">("ar");

  const currentHour = new Date().getHours();
  // فحص الفترة الزمنية (من 5 صباحاً حتى 5 مساءً يعتبر صباحاً)
  const isMorning = currentHour >= 5 && currentHour < 17;

  // جلب بيانات المستخدم واللغة فور التركيز على الشاشة
  useFocusEffect(
    useCallback(() => {
      const loadUser = async () => {
        try {
          const savedUser = await getUser();
          setUser(savedUser);

          // تحديث اللغة بناءً على تفضيلات المستخدم المخرنة
          if (savedUser?.language === "en") {
            setCurrentLang("en");
          } else {
            setCurrentLang("ar"); // افتراضي عربي
          }
        } catch (error) {
          console.error("Failed to load user in Header:", error);
        }
      };

      loadUser();
    }, []),
  );

  const isAr = currentLang === "ar";

  // نصوص الترحيب الفترية مترجمة
  const greetingText = isMorning
    ? isAr
      ? "صباح الخير"
      : "Good Morning"
    : isAr
      ? "مساء الخير"
      : "Good Evening";

  return (
    <View
      style={{
        flexDirection: isAr ? "row-reverse" : "row", // دعم الاتجاهات بالكامل
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: 16,
      }}
    >
      {/* Left Text Side / Right Text Side in AR */}
      <View style={{ flex: 1, justifyContent: "center" }}>
        <View
          style={{
            flexDirection: isAr ? "row-reverse" : "row",
            alignItems: "center",
            marginBottom: 6,
          }}
        >
          <Feather
            name={isMorning ? "sun" : "moon"}
            size={14}
            color={theme.lightPink}
            style={isAr ? { marginLeft: 6 } : { marginRight: 6 }}
          />

          <Text
            style={{
              color: theme.lightPink,
              fontSize: 12,
              fontWeight: "500",
            }}
          >
            {greetingText}
          </Text>
        </View>

        <Text
          style={{
            fontSize: 22,
            fontWeight: "700",
            color: "#fff",
            textAlign: isAr ? "right" : "left",
          }}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {user?.name ?? (isAr ? "زائر" : "Guest")}
        </Text>

        {user?.country && (
          <Text
            style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: 13,
              marginTop: 2,
              textAlign: isAr ? "right" : "left",
            }}
          >
            {user.country.name}
          </Text>
        )}
      </View>

      {/* Avatar Section */}
      <View
        style={{
          width: 50,
          height: 50,
          backgroundColor: theme.lightPrimary,
          borderRadius: 25,
          overflow: "hidden",
          borderWidth: 2,
          borderColor: "rgba(255, 255, 255, 0.2)",
          marginLeft: isAr ? 0 : 16,
          marginRight: isAr ? 16 : 0,
        }}
      >
        <Image
          source={{ uri: "https://i.pravatar.cc/150" }}
          style={{ width: "100%", height: "100%" }}
          resizeMode="cover"
        />
      </View>
    </View>
  );
}
