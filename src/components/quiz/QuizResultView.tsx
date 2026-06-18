import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface QuizResultViewProps {
  score: number;
  totalQuestions: number;
  totalXpEarned: number;
  currentLang: "ar" | "en";
  onReset: () => void;
  onBack: () => void;
  onNextUnit?: () => void; // دالة اختيارية للانتقال للوحدة التالية عند الفوز
}

export default function QuizResultView({
  score,
  totalQuestions,
  totalXpEarned,
  currentLang,
  onReset,
  onBack,
  onNextUnit,
}: QuizResultViewProps) {
  const isAr = currentLang === "ar";

  // حساب النسبة المئوية بدقة
  const accuracyPercentage =
    totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  // شرط الفوز: الإجابة على 75% أو أكثر من الأسئلة
  const isWinner = accuracyPercentage >= 75;

  return (
    <View style={styles.resultContainer}>
      {/* أيقونة الكأس عند الفوز أو أيقونة المحاولة المكسورة عند الخسارة */}
      <View
        style={[
          styles.resultIconWrapper,
          { backgroundColor: isWinner ? "#FFF3E0" : "#FFEBEE" },
        ]}
      >
        <MaterialCommunityIcons
          name={isWinner ? "trophy-outline" : "emoticon-sad-outline"}
          size={64}
          color={isWinner ? "#FF9900" : "#FF5376"}
        />
      </View>

      {/* نصوص العنوان بناءً على حالة النتيجة واللغة */}
      <Text style={styles.resultTitle}>
        {isWinner
          ? isAr
            ? "تهانينا، لقد فزت! 🎉"
            : "Congratulations, You Won! 🎉"
          : isAr
            ? "حاول مرة أخرى! 💔"
            : "Keep Trying! 💔"}
      </Text>

      <Text style={styles.resultSubtitle}>
        {isWinner
          ? isAr
            ? "لقد اجتزت الاختبار بنجاح باهر"
            : "You have successfully passed the quiz!"
          : isAr
            ? "تحتاج إلى 75% أو أكثر لتخطّي هذه الوحدة"
            : "You need 75% or higher to pass this unit."}
      </Text>

      {/* شبكة الإحصائيات */}
      <View
        style={[
          styles.statsGridRow,
          { flexDirection: isAr ? "row-reverse" : "row" },
        ]}
      >
        <View style={styles.statMiniCard}>
          <Text
            style={[
              styles.statCardValue,
              { color: isWinner ? "#3CD070" : "#FF5376" },
            ]}
          >
            {score}/{totalQuestions}
          </Text>
          <Text style={styles.statCardLabel}>
            {isAr ? "الإجابات الصحيحة" : "Correct Answers"}
          </Text>
        </View>

        <View style={styles.statMiniCard}>
          <Text style={[styles.statCardValue, { color: "#635BFF" }]}>
            {accuracyPercentage}%
          </Text>
          <Text style={styles.statCardLabel}>
            {isAr ? "الدقة الحالية" : "Accuracy"}
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.statsGridRow,
          { flexDirection: isAr ? "row-reverse" : "row" },
        ]}
      >
        <View style={styles.statMiniCard}>
          <Text style={[styles.statCardValue, { color: "#3CD070" }]}>
            +{totalXpEarned}
          </Text>
          <Text style={styles.statCardLabel}>
            {isAr ? "النقاط المكتسبة" : "XP Earned"}
          </Text>
        </View>
      </View>

      {/* أزرار التحكم والعمليات التفاعلية */}
      {isWinner ? (
        <>
          {/* في حال الفوز: يظهر زر الوحدة التالية كإجراء أساسي */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.primaryActionBtn,
              { flexDirection: isAr ? "row-reverse" : "row" },
            ]}
            onPress={onNextUnit || onBack}
          >
            <Feather
              name={isAr ? "arrow-left" : "arrow-right"}
              size={18}
              color="#FFFFFF"
              style={isAr ? { marginLeft: 8 } : { marginRight: 8 }}
            />
            <Text style={styles.primaryActionBtnText}>
              {isAr ? "الوحدة التالية" : "Next Unit"}
            </Text>
          </TouchableOpacity>

          {/* زر ثانوي لإعادة المحاولة حتى لو فاز */}
          <TouchableOpacity
            activeOpacity={0.7}
            style={[
              styles.secondaryActionBtn,
              { flexDirection: isAr ? "row-reverse" : "row" },
            ]}
            onPress={onReset}
          >
            <Feather
              name="refresh-cw"
              size={14}
              color="#8C8E9F"
              style={isAr ? { marginLeft: 6 } : { marginRight: 6 }}
            />
            <Text style={styles.secondaryActionBtnText}>
              {isAr ? "إعادة الاختبار" : "Retake Quiz"}
            </Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          {/* في حال الخسارة: يظهر زر إعادة المحاولة كإجراء أساسي إجباري */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.primaryActionBtn,
              {
                backgroundColor: "#FF5376",
                flexDirection: isAr ? "row-reverse" : "row",
              },
            ]}
            onPress={onReset}
          >
            <Feather
              name="refresh-cw"
              size={18}
              color="#FFFFFF"
              style={isAr ? { marginLeft: 8 } : { marginRight: 8 }}
            />
            <Text style={styles.primaryActionBtnText}>
              {isAr ? "إعادة المحاولة" : "Try Again"}
            </Text>
          </TouchableOpacity>
        </>
      )}

      {/* زر العودة للوحدات الموحد أسفل الشاشة */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.backHomeBtn}
        onPress={onBack}
      >
        <Text style={styles.backHomeBtnText}>
          {isAr ? "العودة لقائمة الوحدات" : "Back to Units"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  resultContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  resultIconWrapper: {
    width: 110,
    height: 110,
    borderRadius: 55,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#0F1035",
    marginBottom: 6,
    textAlign: "center",
  },
  resultSubtitle: {
    fontSize: 14,
    color: "#8C8E9F",
    fontWeight: "600",
    marginBottom: 24,
    textAlign: "center",
    paddingHorizontal: 10,
  },
  statsGridRow: {
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 12,
  },
  statMiniCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    alignItems: "center",
    marginHorizontal: 6,
    borderWidth: 1,
    borderColor: "#EAE9F5",
  },
  statCardValue: {
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 2,
  },
  statCardLabel: {
    fontSize: 12,
    color: "#8C8E9F",
    fontWeight: "700",
  },
  primaryActionBtn: {
    backgroundColor: "#635BFF",
    width: "100%",
    height: 54,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    shadowColor: "#635BFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  primaryActionBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  secondaryActionBtn: {
    width: "100%",
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  secondaryActionBtnText: {
    color: "#8C8E9F",
    fontSize: 14,
    fontWeight: "700",
  },
  backHomeBtn: {
    width: "100%",
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },
  backHomeBtnText: {
    color: "#635BFF",
    fontSize: 14,
    fontWeight: "700",
  },
});
