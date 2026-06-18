import { theme } from "@/theme";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Discover() {
  const [activeTab, setActiveTab] = useState("Top");

  // بيانات التبويبات (Tabs) كما في الصورة بالظبط
  const tabs = ["Top", "Quiz", "Categories", "Friends"];

  // بيانات الكويزات (Quiz Section) مع حاويات الأيقونات الهندسية الملونة
  const quizzes = [
    {
      id: "1",
      title: "Statistics Math Quiz",
      meta: "Math • 12 Quizzes",
      iconName: "chart-bar",
      iconColor: "#6A5AE0",
      iconBg: "#E9E6FF",
      isTopCurve: true, // الشكل الهندسي المقطوع من الأعلى المميّز لكارد الإحصاء
    },
    {
      id: "2",
      title: "Matrices Quiz",
      meta: "Math • 6 Quizzes",
      iconName: "grid",
      iconColor: "#FF7396",
      iconBg: "#FFF0F2",
      isTopCurve: false, // الشكل المربع ذو الحواف الناعمة لكارد المصفوفات
    },
  ];

  // بيانات الأصدقاء (Friends Section) مع خلفيات الـ Avatars الملونة والأعلام
  const friends = [
    {
      id: "1",
      name: "Maren Workman",
      points: "325 points",
      avatarBg: "#FFE3E8",
      flag: "🇩🇪", // إيموجي علم ألمانيا كمثال محاكاة للصورة
      avatarUrl: "https://i.pravatar.cc/150?img=47",
    },
    {
      id: "2",
      name: "Brandon Matrovs",
      points: "124 points",
      avatarBg: "#E1F5FE",
      flag: "🇨🇿", // علم التشيك
      avatarUrl: "https://i.pravatar.cc/150?img=33",
    },
    {
      id: "3",
      name: "Manuela Lipshutz",
      points: "437 points",
      avatarBg: "#E8F5E9",
      flag: "🇮🇹", // علم إيطاليا
      avatarUrl: "https://i.pravatar.cc/150?img=49",
    },
  ];

  return (
    <View style={[styles.screenContainer, { backgroundColor: theme.bgColor }]}>
      {/* الهيدر العلوي النظيف */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Discover</Text>
        <View style={styles.placeholderButton} />
      </View>

      {/* شريط البحث البنفسجي الشفاف (Search Bar) المتواجد بالخلفية العلوية */}
      <View style={styles.searchContainer}>
        <Feather
          name="search"
          size={20}
          color="rgba(255, 255, 255, 0.7)"
          style={styles.searchIcon}
        />
        <TextInput
          placeholder="Map"
          placeholderTextColor="rgba(255, 255, 255, 0.7)"
          style={styles.searchInput}
          editable={false} // لمحاكاة التصميم الثابت مؤقتاً
        />
      </View>

      {/* الشيت السفلي الأبيض المنحني الممسك بالنقطة المركزية */}
      <View style={styles.whiteSheet}>
        <View style={styles.sheetIndicatorContainer}>
          <View style={styles.sheetIndicatorDot} />
        </View>

        {/* سكرول محتوى الصفحة بالكامل */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          {/* شريط التبويبات (Tabs Layout) */}
          <View style={styles.tabsRow}>
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={styles.tabButton}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[styles.tabText, isActive && styles.activeTabText]}
                  >
                    {tab}
                  </Text>
                  {isActive && <View style={styles.activeTabDot} />}
                </TouchableOpacity>
              );
            })}
          </View>

          {/* سكشن الـ Quiz */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quiz</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>

          {quizzes.map((quiz) => (
            <TouchableOpacity
              key={quiz.id}
              style={styles.quizCard}
              activeOpacity={0.8}
            >
              {/* حاوية الأيقونة الهندسية الفريدة */}
              <View
                style={[
                  styles.quizIconWrapper,
                  { backgroundColor: quiz.iconBg },
                ]}
              >
                {quiz.isTopCurve ? (
                  // محاكاة الانحناء الدائري العلوي المقطوع المخصص لكارد الإحصاء
                  <View
                    style={[
                      styles.customIconShape,
                      { borderColor: quiz.iconColor },
                    ]}
                  />
                ) : (
                  // محاكاة مربع المصفوفات ذو الحواف المنحنية الداخلية
                  <View
                    style={[
                      styles.matrixBoxShape,
                      { borderColor: quiz.iconColor },
                    ]}
                  />
                )}
                <MaterialCommunityIcons
                  name={quiz.iconName}
                  size={22}
                  color={quiz.iconColor}
                  style={styles.absoluteCenterIcon}
                />
              </View>

              <View style={styles.quizTextContainer}>
                <Text style={styles.quizTitle}>{quiz.title}</Text>
                <Text style={styles.quizMeta}>{quiz.meta}</Text>
              </View>

              <Feather name="chevron-right" size={24} color="#6A5AE0" />
            </TouchableOpacity>
          ))}

          {/* سكشن الـ Friends */}
          <Text
            style={[styles.sectionTitle, { marginTop: 24, marginBottom: 16 }]}
          >
            Friends
          </Text>

          {friends.map((friend) => (
            <View key={friend.id} style={styles.friendRow}>
              {/* صورة الصديق مع علم الدولة المدمج في أسفل اليمين */}
              <View style={styles.avatarContainer}>
                <View
                  style={[
                    styles.avatarBgWrapper,
                    { backgroundColor: friend.avatarBg },
                  ]}
                >
                  <Image
                    source={{ uri: friend.avatarUrl }}
                    style={styles.avatarImage}
                  />
                </View>
                <View style={styles.flagBadge}>
                  <Text style={styles.flagText}>{friend.flag}</Text>
                </View>
              </View>

              <View style={styles.friendTextContainer}>
                <Text style={styles.friendName}>{friend.name}</Text>
                <Text style={styles.friendPoints}>{friend.points}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    paddingTop: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
    textAlign: "center",
  },
  placeholderButton: {
    width: 40,
  },
  // تصميم شريط البحث البنفسجي البيضاوي الأنيق
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.15)", // تأثير زجاجي شفاف متطابق مع صورتك
    borderRadius: 18,
    marginHorizontal: 24,
    paddingHorizontal: 16,
    height: 46,
    marginBottom: 24,
    width: 110, // ممتد بشكل قصير على اليسار تماماً كما في لقطة الشاشة
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  whiteSheet: {
    flex: 1,
    backgroundColor: "#FFFFFF", // الشيت هنا أبيض صريح يبرز التبويبات وقائمة الأصدقاء
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    overflow: "hidden",
  },
  sheetIndicatorContainer: {
    width: "100%",
    alignItems: "center",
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
  scrollContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  // ستايل التبويبات (Tabs) والنقطة النشطة بالأسفل بالملي
  tabsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    marginBottom: 12,
  },
  tabButton: {
    alignItems: "center",
    paddingVertical: 4,
  },
  tabText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#A2A5BD", // رمادي باهت للتبويبات غير النشطة
  },
  activeTabText: {
    color: "#6A5AE0", // اللون البنفسجي للتبويب النشط
  },
  activeTabDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: "#6A5AE0",
    marginTop: 6,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F1035",
  },
  seeAllText: {
    fontSize: 14,
    color: "#6A5AE0",
    fontWeight: "700",
  },
  // كروت الكويزات الطولية الأنيقة بنسختها المسطحة الفخمة
  quizCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#F1F2F7",
  },
  quizIconWrapper: {
    width: 54,
    height: 54,
    borderRadius: 16,
    position: "relative",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  absoluteCenterIcon: {
    zIndex: 3,
  },
  // رسم الأشكال الهندسية الداخلية للأيقونات المأخوذة من صورتك
  customIconShape: {
    position: "absolute",
    top: -2,
    left: -2,
    width: 32,
    height: 32,
    borderTopLeftRadius: 16,
    borderBottomRightRadius: 16,
    borderWidth: 2,
    opacity: 0.4,
  },
  matrixBoxShape: {
    position: "absolute",
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 2,
    opacity: 0.3,
  },
  quizTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  quizTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F1035",
    marginBottom: 4,
  },
  quizMeta: {
    fontSize: 12,
    color: "#8C8E9F",
    fontWeight: "500",
  },
  // ستايل صفوف الأصدقاء (Friends) المتطابقة مع الهوية
  friendRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarContainer: {
    position: "relative",
    width: 52,
    height: 52,
  },
  avatarBgWrapper: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  flagBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: "#FFFFFF",
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  flagText: {
    fontSize: 11,
  },
  friendTextContainer: {
    marginLeft: 16,
  },
  friendName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F1035",
    marginBottom: 3,
  },
  friendPoints: {
    fontSize: 12,
    color: "#8C8E9F",
    fontWeight: "500",
  },
});
