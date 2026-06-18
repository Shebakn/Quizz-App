import { AntDesign, Feather, Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect, usePathname } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

// استيراد دالة جلب بيانات المستخدم لمعرفة اللغة الحالية
import { getUser } from "@/utils/user-storage";

export default function CustomBottomTabBar() {
  const pathname = usePathname();
  const [currentLang, setCurrentLang] = useState<"ar" | "en">("ar");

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
          console.log("Error fetching language in CustomBottomTabBar:", error);
        }
      }
      fetchUserLang();
    }, []),
  );

  const isAr = currentLang === "ar";

  return (
    <View style={styles.container}>
      {/* التجويف العلوي للزر الأوسط */}
      <View style={styles.notchContainer}>
        <View style={styles.notchCircle} />
      </View>

      {/* محتوى التاب بار يدعم الاتجاهين */}
      <View
        style={[
          styles.tabBarBody,
          { flexDirection: isAr ? "row-reverse" : "row" },
        ]}
      >
        {/* Home */}
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.tabItem}
          onPress={() => router.push("/home")}
        >
          <Ionicons
            name="home"
            size={24}
            color={pathname === "/home" ? "#635BFF" : "#C5C5D3"}
          />
        </TouchableOpacity>

        {/* Subjects */}
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.tabItem}
          onPress={() => router.push("/subjects")}
        >
          <Ionicons
            name="book-outline"
            size={24}
            color={pathname === "/subjects" ? "#635BFF" : "#C5C5D3"}
          />
        </TouchableOpacity>

        {/* مساحة الزر الأوسط الفاصلة */}
        <View style={styles.tabItemPlaceholder} />

        {/* Leaderboard */}
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.tabItem}
          onPress={() => router.push("/units")} // عدله إلى مسار الليدربورد الخاص بك إذا لزم الأمر مثل /leaderboard
        >
          <Ionicons
            name="bar-chart-outline"
            size={24}
            color={
              pathname === "/units" || pathname === "/leaderboard"
                ? "#635BFF"
                : "#C5C5D3"
            }
          />
        </TouchableOpacity>

        {/* Profile */}
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.tabItem}
          onPress={() => router.push("/profile")}
        >
          <Feather
            name="user"
            size={24}
            color={pathname === "/profile" ? "#635BFF" : "#C5C5D3"}
          />
        </TouchableOpacity>
      </View>

      {/* زر الإضافة الأوسط الثابت دائماً في المنتصف */}
      <View style={styles.centerButtonWrapper}>
        <View style={styles.centerButtonShadow} />

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.centerButton}
          onPress={() => router.push("/quiz/create")}
        >
          <AntDesign name="plus" size={26} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    backgroundColor: "transparent",
  },

  tabBarBody: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 16,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 10,
  },

  tabItem: {
    flex: 1,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },

  tabItemPlaceholder: {
    flex: 1,
  },

  notchContainer: {
    position: "absolute",
    top: -5,
    left: "50%",
    marginLeft: -55,
    width: 110,
    height: 60,
    overflow: "hidden",
    alignItems: "center",
  },

  notchCircle: {
    width: 95,
    height: 95,
    borderRadius: 47.5,
    backgroundColor: "#FFFFFF",
    marginTop: 10,
  },

  centerButtonWrapper: {
    position: "absolute",
    top: -22,
    left: "50%",
    marginLeft: -30,
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
  },

  centerButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#635BFF",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },

  centerButtonShadow: {
    position: "absolute",
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#E8E7FF",
    opacity: 0.8,
  },
});
