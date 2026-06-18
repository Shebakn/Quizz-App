import { badgesData } from "@/data/badges";
import { theme } from "@/theme";
import { getUser } from "@/utils/user-storage";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
// استيراد التبويبات الجديدة بعد فصلها
import BadgesTab from "@/components/BadgesTab";
import DetailsTab from "@/components/DetailsTab";
import StatsTab from "@/components/StatsTab";
import { router, useFocusEffect } from "expo-router";

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState("Badge");
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentLang, setCurrentLang] = useState<"ar" | "en">("en");

  useFocusEffect(
    useCallback(() => {
      async function fetchUserData() {
        try {
          const userData = await getUser();

          setUser(userData);

          setCurrentLang(userData?.language === "ar" ? "ar" : "en");
        } catch (error) {
          console.log("Error fetching user data:", error);
        } finally {
          setLoading(false);
        }
      }

      fetchUserData();
    }, []),
  );

  // واجهة انتظار لحين تحميل بيانات اللوكال ستورج
  if (loading) {
    return (
      <View
        style={[
          styles.screenContainer,
          {
            backgroundColor: theme.bgColor,
            justifyContent: "center",
            alignItems: "center",
          },
        ]}
      >
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  // مصفوفة التبويبات المترجمة ديناميكياً
  const tabs = [
    { id: "Badge", label: currentLang === "en" ? "Badge" : "الشارات" },
    { id: "Stats", label: currentLang === "en" ? "Stats" : "الإحصائيات" },
    { id: "Details", label: currentLang === "en" ? "Details" : "التفاصيل" },
  ];

  return (
    <View style={[styles.screenContainer, { backgroundColor: theme.bgColor }]}>
      <View style={styles.decorativeCircleTop} />
      <View style={styles.decorativeCircleBottom} />

      {/* الهيدر العلوي */}
      <View
        style={[
          styles.header,
          { flexDirection: currentLang === "ar" ? "row-reverse" : "row" },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.navButton}
          onPress={() => router.back()}
        >
          <Feather
            name={currentLang === "ar" ? "arrow-right" : "arrow-left"}
            size={24}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.navButton}
          onPress={() => router.push("/settings")}
        >
          <Feather name="settings" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.topSpaceFiller} />

      {/* الشيت المنحني السفلي */}
      <View style={styles.whiteSheet}>
        {/* كارت التقييم/الإحصائيات العام */}
        <View
          style={[
            styles.statsCardContainer,
            { flexDirection: currentLang === "ar" ? "row-reverse" : "row" },
          ]}
        >
          <View style={styles.statBox}>
            <Feather name="star" size={18} color="#FFFFFF" opacity={0.8} />
            <Text style={styles.statLabel}>
              {currentLang === "en" ? "POINTS" : "النقاط"}
            </Text>
            <Text style={styles.statValue}>590</Text>
          </View>

          <View style={[styles.statBox, styles.statBoxDivider]}>
            <Feather name="globe" size={18} color="#FFFFFF" opacity={0.8} />
            <Text style={styles.statLabel}>
              {currentLang === "en" ? "WORLD RANK" : "الترتيب العالمي"}
            </Text>
            <Text style={styles.statValue}>#1,438</Text>
          </View>

          <View style={styles.statBox}>
            <MaterialCommunityIcons
              name="tournament"
              size={18}
              color="#FFFFFF"
              opacity={0.8}
            />
            <Text style={styles.statLabel}>
              {currentLang === "en" ? "LOCAL RANK" : "الترتيب المحلي"}
            </Text>
            <Text style={styles.statValue}>#56</Text>
          </View>
        </View>

        {/* التبويبات الداخلية */}
        <View
          style={[
            styles.tabsContainer,
            { flexDirection: currentLang === "ar" ? "row-reverse" : "row" },
          ]}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              activeOpacity={0.7}
              onPress={() => setActiveTab(tab.id)}
              style={styles.tabButton}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab.id && styles.tabTextActive,
                ]}
              >
                {tab.label}
              </Text>
              {activeTab === tab.id && (
                <View style={styles.activeTabIndicator} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* جسم الشاشة المرن لاستعراض التبويبات المفصولة */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollGridContent}
        >
          {activeTab === "Badge" && <BadgesTab badgesData={badgesData} />}
          {activeTab === "Stats" && <StatsTab />}
          {activeTab === "Details" && <DetailsTab />}
        </ScrollView>
      </View>

      {/* منطقة الأفاتار العائمة المستقرة بين الأزرق والأبيض */}
      <View style={styles.avatarSectionContainer}>
        <View style={styles.avatarWrapper}>
          <Image
            source={{ uri: user?.avatarUrl || "https://i.pravatar.cc/150" }}
            style={styles.avatarImage}
            contentFit="cover"
          />
          {/* عرض علم الدولة المأخوذ من كائن الدولة المخزن بالستورج */}
          {user?.country?.flagSource && (
            <View
              style={[
                styles.countryFlagBadge,
                currentLang === "ar" ? { left: -4 } : { right: -4 },
              ]}
            >
              <Image
                source={user.country.flagSource}
                style={styles.flagIcon}
                contentFit="contain"
              />
            </View>
          )}
        </View>
        <Text style={styles.userNameText}>{user?.name || "Madelyn Dias"}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    position: "relative",
  },
  topSpaceFiller: {
    height: 100,
  },
  decorativeCircleTop: {
    position: "absolute",
    top: -30,
    right: -20,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  decorativeCircleBottom: {
    position: "absolute",
    top: 90,
    left: -50,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255, 255, 255, 0.04)",
  },
  header: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 16,
    height: 56,
  },
  navButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarSectionContainer: {
    position: "absolute",
    top: 96,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 99,
  },
  avatarWrapper: {
    position: "relative",
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#E2D9FA",
    padding: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 45,
  },
  countryFlagBadge: {
    position: "absolute",
    bottom: 0,
    width: 32,
    height: 32,
    borderRadius: 16, // جعل الشارة دائرية لتليق بالأفاتار
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    overflow: "hidden", // لمنع خروج زوايا العلم عن الدائرة
    padding: 4, // مسافة جمالية حول العلم داخل الخلفية البيضاء
  },
  flagIcon: {
    width: "100%",
    height: "100%",
  },
  userNameText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F1035",
    marginTop: 10,
  },
  whiteSheet: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 56,
  },
  statsCardContainer: {
    backgroundColor: "#6A5AE0",
    borderRadius: 24,
    paddingVertical: 18,
    marginTop: 30,
    marginBottom: 6,
    shadowColor: "#6A5AE0",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  statBoxDivider: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
  },
  statLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "rgba(255, 255, 255, 0.7)",
    marginTop: 6,
    letterSpacing: 0.4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 2,
  },
  tabsContainer: {
    justifyContent: "space-between",
    marginTop: 20,
    borderBottomWidth: 1,
    borderColor: "#EFF1F7",
    paddingHorizontal: 12,
  },
  tabButton: {
    alignItems: "center",
    paddingBottom: 10,
    flex: 1,
    position: "relative",
  },
  tabText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#8C8E9F",
  },
  tabTextActive: {
    color: "#6A5AE0",
    fontWeight: "700",
  },
  activeTabIndicator: {
    position: "absolute",
    bottom: -1,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#6A5AE0",
  },
  scrollGridContent: {
    paddingTop: 20,
    paddingBottom: 40,
  },
});
