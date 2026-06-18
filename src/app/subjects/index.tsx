import { theme } from "@/theme";
import {
  Feather,
  FontAwesome5,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// استيراد الداتا والـ Type والستورج
import { subjectsData } from "@/data/subjects1";
import { Subject } from "@/types/subject1";
import { getUser } from "@/utils/user-storage";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 56) / 2;

export default function SubjectsScreen() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentLang, setCurrentLang] = useState<"ar" | "en">("en");

  // جلب لغة المستخدم من اللوكال ستورج عند التركيز على الشاشة
  useFocusEffect(
    useCallback(() => {
      async function fetchUserLang() {
        try {
          const userData = await getUser();
          if (userData?.language === "ar") {
            setCurrentLang("ar");
          } else {
            setCurrentLang("en");
          }
        } catch (error) {
          console.log("Error fetching user language in subjects:", error);
        }
      }
      fetchUserLang();
    }, []),
  );

  // الفلترة والبحث الذكي بناءً على حقل الترجمة المحدث للغة الحالية
  const filteredSubjects = subjectsData.filter((subject) => {
    const title = subject[currentLang]?.title || "";
    return title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // دالة رندر الأيقونات مع دعم حزمة MaterialIcons
  const renderIcon = (subject: Subject) => {
    const props = {
      name: subject.iconName as any,
      size: 26,
      color: subject.accentColor,
    };

    if (subject.iconPack === "FontAwesome5") return <FontAwesome5 {...props} />;
    if (subject.iconPack === "Feather") return <Feather {...props} />;
    if (subject.iconPack === "MaterialIcons")
      return <MaterialIcons {...props} />;
    return <MaterialCommunityIcons {...props} />;
  };

  return (
    <View style={[styles.screenContainer, { backgroundColor: theme.bgColor }]}>
      <View style={styles.decorativeCircleTop} />
      <View style={styles.decorativeCircleBottom} />

      {/* الهيدر والبحث مع دعم كامل للاتجاهات */}
      <View style={styles.headerContainer}>
        <View
          style={[
            styles.headerTopRow,
            { flexDirection: currentLang === "ar" ? "row-reverse" : "row" },
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.backButton}
            onPress={() => router.replace("/home")}
          >
            <Feather
              name={currentLang === "ar" ? "arrow-right" : "arrow-left"}
              size={24}
              color="#FFFFFF"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {currentLang === "en" ? "Explore Subjects" : "استكشف المواد"}
          </Text>
          <View style={styles.placeholderButton} />
        </View>

        <View
          style={[
            styles.searchBarContainer,
            { flexDirection: currentLang === "ar" ? "row-reverse" : "row" },
          ]}
        >
          <Feather
            name="search"
            size={20}
            color="#9E9E9E"
            style={
              currentLang === "en" ? { marginRight: 10 } : { marginLeft: 10 }
            }
          />
          <TextInput
            style={[
              styles.searchInput,
              { textAlign: currentLang === "ar" ? "right" : "left" },
            ]}
            placeholder={
              currentLang === "en" ? "Search Subjects..." : "ابحث عن المواد..."
            }
            placeholderTextColor="#A5A5A5"
            value={searchQuery}
            onChangeText={(text) => setSearchQuery(text)}
            autoCorrect={false}
          />
        </View>
      </View>

      {/* الشيت السفلي الأبيض المنحني */}
      <View style={styles.whiteSheet}>
        <View style={styles.sheetIndicatorContainer}>
          <View style={styles.sheetIndicatorDot} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollGrid,
            { flexDirection: currentLang === "ar" ? "row-reverse" : "row" },
          ]}
        >
          {filteredSubjects.map((subject) => {
            // استخراج بيانات اللغة الحالية للمادة
            const localizedData = subject[currentLang];

            return (
              <TouchableOpacity
                key={subject.id}
                activeOpacity={0.8}
                style={[
                  styles.card,
                  styles.unlockedCard,
                  {
                    alignItems:
                      currentLang === "ar" ? "flex-end" : "flex-start",
                  },
                ]}
                onPress={() =>
                  router.push({
                    pathname: "/subjects/[id]",
                    params: {
                      id: subject.id,
                    },
                  })
                }
              >
                <View
                  style={[
                    styles.iconWrapper,
                    { backgroundColor: subject.bgColor },
                  ]}
                >
                  {renderIcon(subject)}
                </View>

                <View style={styles.textWrapper}>
                  <Text
                    style={[
                      styles.cardTitle,
                      { textAlign: currentLang === "ar" ? "right" : "left" },
                    ]}
                    numberOfLines={2}
                  >
                    {localizedData?.title}
                  </Text>

                  <Text
                    style={[
                      styles.cardSubTitle,
                      { textAlign: currentLang === "ar" ? "right" : "left" },
                    ]}
                  >
                    {subject.unitsCount}{" "}
                    {currentLang === "en" ? "Units" : "وحدات"}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    paddingTop: 20,
    position: "relative",
  },
  decorativeCircleTop: {
    position: "absolute",
    top: -40,
    right: -30,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
  },
  decorativeCircleBottom: {
    position: "absolute",
    top: 60,
    left: -40,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "rgba(255, 255, 255, 0.04)",
  },
  headerContainer: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  headerTopRow: {
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.2,
  },
  placeholderButton: {
    width: 40,
  },
  searchBarContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    alignItems: "center",
    paddingHorizontal: 16,
    height: 48,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    color: "#333333",
    fontSize: 16,
    height: "100%",
  },
  whiteSheet: {
    flex: 1,
    backgroundColor: "#EFF1F7",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: "hidden",
  },
  sheetIndicatorContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 12,
    paddingBottom: 4,
  },
  sheetIndicatorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#6A5AE0",
    opacity: 0.8,
  },
  scrollGrid: {
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 100,
  },
  card: {
    width: CARD_WIDTH,
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
  },
  unlockedCard: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#5E5A8A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  iconWrapper: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  textWrapper: {
    width: "100%",
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F1035",
    marginBottom: 4,
    minHeight: 36,
    lineHeight: 18,
  },
  cardSubTitle: {
    fontSize: 12,
    color: "#8C8E9F",
    fontWeight: "600",
  },
});
