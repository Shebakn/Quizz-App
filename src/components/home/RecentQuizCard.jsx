import { getUser } from "@/utils/user-storage";
// استيراد الأيقونات
import { Feather } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function RecentQuizCard() {
  const [currentLang, setCurrentLang] = useState("ar");

  // النسبة المئوية للكويز الحالي (65%)
  const percentage = 65;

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
          console.log("Error fetching language in RecentQuizCard:", error);
        }
      }
      fetchUserLang();
    }, []),
  );

  const isAr = currentLang === "ar";

  return (
    <View style={styles.screenContainer}>
      {/* الحاوية الرئيسية للكارد تدعم الاتجاهين */}
      <View
        style={[
          styles.cardContainer,
          { flexDirection: isAr ? "row-reverse" : "row" },
        ]}
      >
        {/* القسم الأيسر (أو الأيمن في العربي): النصوص والأيقونة */}
        <View
          style={[
            styles.leftSection,
            { alignItems: isAr ? "flex-end" : "flex-start" },
          ]}
        >
          <Text style={styles.subTitle}>
            {isAr ? "الاختبار الأخير" : "Recent Quiz"}
          </Text>

          <View
            style={[
              styles.titleRow,
              { flexDirection: isAr ? "row-reverse" : "row" },
            ]}
          >
            <Feather name="headphones" size={22} color="#4A0E17" />
            <Text
              style={[
                styles.mainTitle,
                isAr
                  ? { marginRight: 10, marginLeft: 0 }
                  : { marginLeft: 10, marginRight: 0 },
              ]}
              numberOfLines={1}
            >
              {isAr ? "اختبار الموسيقى الأساسي" : "A Basic Music Quiz"}
            </Text>
          </View>
        </View>

        {/* القسم الأيمن (أو الأيسر في العربي): دائرة التقدم الذكية بدون مكتبات خارجية */}
        <View
          style={[
            styles.rightSection,
            isAr
              ? { marginRight: 16, marginLeft: 0 }
              : { marginLeft: 16, marginRight: 0 },
          ]}
        >
          <View style={styles.progressCircleContainer}>
            {/* الدائرة الخلفية الفارغة */}
            <View style={styles.unfilledCircle} />

            {/* الدائرة الأمامية الملونة (تمثل نسبة التقدم 65%) */}
            <View style={styles.filledCircleDegree} />

            {/* الحاوية الداخلية لعرض النص */}
            <View style={styles.innerCircleTextContainer}>
              <Text style={styles.progressText}>{percentage}%</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    width: "100%",
  },
  cardContainer: {
    width: "100%",
    backgroundColor: "#FFD2D7",
    borderRadius: 24,
    padding: 20,
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftSection: {
    flex: 1,
    justifyContent: "center",
  },
  subTitle: {
    color: "#A36A73",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  titleRow: {
    alignItems: "center",
  },
  mainTitle: {
    color: "#4A0E17",
    fontSize: 18,
    fontWeight: "800",
  },
  rightSection: {
    justifyContent: "center",
    alignItems: "center",
  },

  /* ستايلات دائرة التقدم الاحترافية المصنوعة يدويًا */
  progressCircleContainer: {
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  unfilledCircle: {
    position: "absolute",
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 6,
    borderColor: "#FFA1B0", // اللون الباهت الخلفي
  },
  filledCircleDegree: {
    position: "absolute",
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 6,
    borderColor: "#FF8095", // اللون الأساسي لشريط التقدم
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    transform: [{ rotate: "45deg" }], // لضبط زاوية الـ 65% بشكل أنيق ومطابق
  },
  innerCircleTextContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFD2D7", // نفس لون خلفية الكارد لتبدو مفرغة
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  progressText: {
    color: "#4A0E17",
    fontSize: 13,
    fontWeight: "900",
  },
});
