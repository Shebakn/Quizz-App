import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

// تعريف الـ Types الخاصة ببيانات الكامبوننت
interface UnitCardProps {
  unit: {
    id: string;
    isLocked?: boolean;
    iconName: string;
    quizzesCount: number;
    progress: number;
    points: number;
  };
  localizedUnit: {
    title: string;
    category: string;
  };
  currentLang: "ar" | "en";
  onPress: () => void;
}

export default function UnitCard({
  unit,
  localizedUnit,
  currentLang,
  onPress,
}: UnitCardProps) {
  const isAr = currentLang === "ar";

  return (
    <TouchableOpacity
      activeOpacity={unit.isLocked ? 1 : 0.8}
      disabled={unit.isLocked}
      style={[
        styles.quizCard,
        unit.isLocked && styles.lockedCard,
        { flexDirection: isAr ? "row-reverse" : "row" },
      ]}
      onPress={onPress}
    >
      {/* القسم الجانبي: الأيقونة مع الخلفية المنحنية */}
      <View
        style={[
          styles.iconContainer,
          unit.isLocked && { backgroundColor: "#EAE9F5" },
        ]}
      >
        {!unit.isLocked && <View style={styles.iconBackgroundCurve} />}

        <MaterialCommunityIcons
          name={unit.isLocked ? "lock" : (unit.iconName as any)}
          size={26}
          color={unit.isLocked ? "#8C8E9F" : "#635BFF"}
          style={styles.quizIcon}
        />
      </View>

      {/* القسم الأوسط: النصوص والتقدم والـ Localization */}
      <View
        style={[
          styles.textContainer,
          {
            marginLeft: isAr ? 0 : 16,
            marginRight: isAr ? 16 : 0,
          },
        ]}
      >
        <Text
          style={[
            styles.quizTitle,
            unit.isLocked && { color: "#8C8E9F" },
            { textAlign: isAr ? "right" : "left" },
          ]}
          numberOfLines={1}
        >
          {localizedUnit?.title}
        </Text>

        <Text style={[styles.quizMeta, { textAlign: isAr ? "right" : "left" }]}>
          {localizedUnit?.category} • {unit.quizzesCount}{" "}
          {isAr ? "اختبارات" : "Quizzes"}
        </Text>

        {/* إظهار مؤشر التقدم والنقاط فقط إذا كانت الوحدة مفتوحة */}
        {!unit.isLocked && (
          <View style={styles.progressMainWrapper}>
            {/* شريط التقدم المرئي */}
            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${unit.progress * 100}%` },
                ]}
              />
            </View>

            {/* معلومات النسبة والنقاط المكتسبة المترجمة */}
            <View
              style={[
                styles.progressInfoRow,
                { flexDirection: isAr ? "row-reverse" : "row" },
              ]}
            >
              <Text style={styles.progressPercentText}>
                {Math.round(unit.progress * 100)}%{" "}
                {isAr ? "مكتمل" : "Completed"}
              </Text>
              <Text style={styles.pointsText}>🎯 {unit.points} XP</Text>
            </View>
          </View>
        )}
      </View>

      {/* القسم الجانبي: سهم الانتقال أو القفل المقلوب حسب اتجاه اللغة */}
      <View style={styles.arrowContainer}>
        <Feather
          name={
            unit.isLocked ? "lock" : isAr ? "chevron-left" : "chevron-right"
          }
          size={20}
          color={unit.isLocked ? "#A5A5A5" : "#635BFF"}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  quizCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#EAE9F5",
    padding: 14,
    alignItems: "center",
    marginBottom: 12,
  },
  lockedCard: {
    opacity: 0.6,
    backgroundColor: "#F9F9FB",
    borderColor: "#EFF1F7",
  },
  iconContainer: {
    width: 60,
    height: 60,
    backgroundColor: "#F0F3FF",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  iconBackgroundCurve: {
    position: "absolute",
    top: -10,
    left: -10,
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#C3D4FF",
  },
  quizIcon: {
    zIndex: 5,
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  quizTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#0F1035",
    marginBottom: 3,
  },
  quizMeta: {
    fontSize: 13,
    color: "#8C8E9F",
    fontWeight: "600",
    marginBottom: 8,
  },
  progressMainWrapper: {
    width: "100%",
    marginTop: 2,
  },
  progressBarTrack: {
    width: "100%",
    height: 6,
    backgroundColor: "#F0F2F9",
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 6,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#635BFF",
    borderRadius: 3,
  },
  progressInfoRow: {
    justifyContent: "space-between",
    alignItems: "center",
  },
  progressPercentText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  pointsText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#FF9900",
  },
  arrowContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
    marginRight: 8,
  },
});
