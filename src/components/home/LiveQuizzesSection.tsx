import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
// استدعاء حزم الأيقونات الفيكتور
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";

export default function LiveQuizzesSection() {
  // بيانات الكويزات مع تحديد اسم حزمة الخط والأيقونة المناسبة لكل كويز ديناميكياً
  const quizzes = [
    {
      id: "1",
      title: "Statistics Math Quiz",
      category: "Math",
      count: 12,
      iconName: "chart-bar", // أيقونة الأعمدة البيانية للإحصاء
    },
    {
      id: "2",
      title: "Integers Quiz",
      category: "Math",
      count: 10,
      iconName: "function-variant", // أيقونة الدالة رياضية (fx) للتكامل والأعداد الصحيحة
    },
  ];

  return (
    <View style={styles.sectionContainer}>
      {/* الهيدر الخاص بالسكشن (العنوان وزر See all) */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Live Quizzes</Text>
        <TouchableOpacity activeOpacity={0.6}>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>

      {/* قائمة الكويزات تنزل تحت بعض بشكل ديناميكي */}
      {quizzes.map((quiz) => (
        <TouchableOpacity
          key={quiz.id}
          activeOpacity={0.8}
          style={styles.quizCard}
        >
          {/* القسم الأيسر: الأيقونة الفيكتور مع الخلفية الملتوية */}
          <View style={styles.iconContainer}>
            <View style={styles.iconBackgroundCurve} />

            {/* الأيقونة البرمجية بديلة الصورة */}
            <MaterialCommunityIcons
              name={quiz.iconName}
              size={28}
              color="#635BFF"
              style={styles.quizIcon}
            />
          </View>

          {/* القسم الأوسط: النصوص */}
          <View style={styles.textContainer}>
            <Text style={styles.quizTitle} numberOfLines={1}>
              {quiz.title}
            </Text>
            <Text style={styles.quizMeta}>
              {quiz.category} • {quiz.count} Quizzes
            </Text>
          </View>

          {/* القسم الأيمن: سهم الانتقال الفيكتور */}
          <View style={styles.arrowContainer}>
            <Feather name="chevron-right" size={24} color="#635BFF" />
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 32,
    padding: 16,
    marginTop: 24,
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#0F1035",
  },
  seeAllText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#635BFF",
  },
  quizCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#EAE9F5",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  iconContainer: {
    width: 64,
    height: 64,
    backgroundColor: "#F0F3FF",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  iconBackgroundCurve: {
    position: "absolute",
    top: -10,
    left: -10,
    width: 45,
    height: 45,
    borderRadius: 16,
    backgroundColor: "#C3D4FF",
  },
  quizIcon: {
    zIndex: 5,
  },
  textContainer: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "center",
  },
  quizTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#0F1035",
    marginBottom: 6,
  },
  quizMeta: {
    fontSize: 14,
    color: "#8C8E9F",
    fontWeight: "500",
  },
  arrowContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
});
