import {
  Feather,
  FontAwesome5,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// استيراد دالة جلب بيانات المستخدم لمعرفة اللغة الحالية
import { getUser } from "@/utils/user-storage";

const { width } = Dimensions.get("window");

export default function StatsTab() {
  const [currentLang, setCurrentLang] = useState<"ar" | "en">("ar");

  // جلب اللغة فور التركيز على التاب لقراءة التفضيلات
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
          console.log("Error fetching language in StatsTab:", error);
        }
      }
      fetchUserLang();
    }, []),
  );

  const isAr = currentLang === "ar";
  const timePeriod = isAr ? "شهرياً" : "Monthly";

  // بيانات الأداء حسب الفئة مترجمة ثنائياً
  const performanceCategories = [
    {
      id: "1",
      name: isAr ? "الرياضيات" : "Math",
      score: "3/10",
      percentage: 35,
      color: "#FFD2D7",
    },
    {
      id: "2",
      name: isAr ? "الرياضة" : "Sports",
      score: "8/10",
      percentage: 75,
      color: "#C6D7FF",
    },
    {
      id: "3",
      name: isAr ? "الموسيقى" : "Music",
      score: "6/10",
      percentage: 55,
      color: "#B4B1FA",
    },
  ];

  return (
    <View style={styles.statsTabContentContainer}>
      {/* 1. كارت ملخص التقدم */}
      <View style={styles.overviewStatsCard}>
        <View
          style={[
            styles.overviewHeaderRow,
            { flexDirection: isAr ? "row-reverse" : "row" },
          ]}
        >
          <Text
            style={[
              styles.overviewSummaryTitle,
              { textAlign: isAr ? "right" : "left" },
            ]}
          >
            {isAr ? (
              <>
                لقد لعبت ما مجموعه{"\n"}
                <Text style={styles.highlightedStatsText}>24 اختباراً </Text>هذا
                الشهر!
              </>
            ) : (
              <>
                You have played a total{"\n"}
                <Text style={styles.highlightedStatsText}>24 quizzes </Text>this
                month!
              </>
            )}
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.filterDropdownButton,
              { flexDirection: isAr ? "row-reverse" : "row" },
            ]}
          >
            <Text style={styles.filterDropdownText}>{timePeriod}</Text>
            <Feather
              name="chevron-down"
              size={14}
              color="#6A5AE0"
              style={isAr ? { marginRight: 4 } : { marginLeft: 4 }}
            />
          </TouchableOpacity>
        </View>

        {/* المؤشر الدائري */}
        <View style={styles.circularProgressOuterSection}>
          <View style={styles.circularProgressTrack}>
            <View
              style={[
                styles.circularProgressFillMask,
                isAr && { transform: [{ rotate: "-45deg" }] },
              ]}
            />
            <View style={styles.circularInnerContainer}>
              <Text
                style={[
                  styles.circularMainScoreNumber,
                  { flexDirection: isAr ? "row-reverse" : "row" },
                ]}
              >
                {isAr ? (
                  <Text style={styles.circularSubTotalText}>50/</Text>
                ) : null}
                37
                {!isAr ? (
                  <Text style={styles.circularSubTotalText}>/50</Text>
                ) : null}
              </Text>
              <Text style={styles.circularProgressLabel}>
                {isAr ? "اختباراً مكملاً" : "quiz played"}
              </Text>
            </View>
          </View>
        </View>

        {/* العدادات التوأم */}
        <View
          style={[
            styles.dualCountersContainer,
            { flexDirection: isAr ? "row-reverse" : "row" },
          ]}
        >
          <View
            style={[
              styles.singleCounterBoxItem,
              { flexDirection: isAr ? "row-reverse" : "row" },
            ]}
          >
            <View
              style={[
                styles.counterTextContentSide,
                { alignItems: isAr ? "flex-end" : "flex-start" },
              ]}
            >
              <Text style={styles.counterPrimaryValue}>5</Text>
              <Text style={styles.counterSubLabel}>
                {isAr ? "اختبارات منشأة" : "Quiz Created"}
              </Text>
            </View>
            <View style={styles.counterIconBadgeBackground}>
              <Feather name="edit-3" size={18} color="#0F1035" />
            </View>
          </View>

          <View
            style={[
              styles.singleCounterBoxItem,
              {
                backgroundColor: "#6A5AE0",
                flexDirection: isAr ? "row-reverse" : "row",
              },
            ]}
          >
            <View
              style={[
                styles.counterTextContentSide,
                { alignItems: isAr ? "flex-end" : "flex-start" },
              ]}
            >
              <Text style={[styles.counterPrimaryValue, { color: "#FFFFFF" }]}>
                21
              </Text>
              <Text
                style={[
                  styles.counterSubLabel,
                  { color: "rgba(255, 255, 255, 0.7)" },
                ]}
              >
                {isAr ? "اختبارات فزت بها" : "Quiz Won"}
              </Text>
            </View>
            <View
              style={[
                styles.counterIconBadgeBackground,
                { backgroundColor: "rgba(255, 255, 255, 0.15)" },
              ]}
            >
              <FontAwesome5 name="medal" size={16} color="#FFFFFF" />
            </View>
          </View>
        </View>
      </View>

      {/* 2. كارت مخطط الأعمدة البياني الفاخر */}
      <View style={styles.performanceChartCardContainer}>
        <View
          style={[
            styles.chartHeaderBlockRow,
            { flexDirection: isAr ? "row-reverse" : "row" },
          ]}
        >
          <Text style={styles.chartMainTitleHeader}>
            {isAr ? "أعلى أداء حسب الفئة" : "Top performance by category"}
          </Text>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.chartActionButtonIcon}
          >
            <MaterialCommunityIcons
              name="chart-bar"
              size={20}
              color="#FFFFFF"
              opacity={0.9}
            />
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.chartLegendIndicatorsRow,
            { flexDirection: isAr ? "row-reverse" : "row" },
          ]}
        >
          {performanceCategories.map((cat) => (
            <View
              key={cat.id}
              style={[
                styles.legendItemUnit,
                { flexDirection: isAr ? "row-reverse" : "row" },
              ]}
            >
              <View
                style={[
                  styles.legendIndicatorDot,
                  isAr ? { marginLeft: 6 } : { marginRight: 6 },
                  { backgroundColor: cat.color },
                ]}
              />
              <Text style={styles.legendItemUnitLabel}>{cat.name}</Text>
            </View>
          ))}
        </View>

        <View style={styles.chartGraphMainBodyArea}>
          <View style={styles.chartYAxisBackgroundLinesContainer}>
            {["100%", "75%", "50%", "25%", "0%"].map((label, index) => (
              <View
                key={index}
                style={[
                  styles.chartYGridLineRow,
                  { flexDirection: isAr ? "row-reverse" : "row" },
                ]}
              >
                <Text
                  style={[
                    styles.chartYAxisLabelText,
                    { textAlign: isAr ? "left" : "right" },
                  ]}
                >
                  {label}
                </Text>
                <View style={styles.chartDashedGridLineSpacer} />
              </View>
            ))}
          </View>

          <View
            style={[
              styles.chartBarsFlexOverlayContainer,
              { flexDirection: isAr ? "row-reverse" : "row" },
              isAr
                ? { paddingRight: 36, paddingLeft: 0 }
                : { paddingLeft: 36, paddingRight: 0 },
            ]}
          >
            {performanceCategories.map((cat) => (
              <View key={cat.id} style={styles.individualBarWrapperColumn}>
                <View style={styles.barVerticalTrackContainer}>
                  <View
                    style={[
                      styles.barActiveColorFillHeight,
                      {
                        height: `${cat.percentage}%`,
                        backgroundColor: cat.color,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.barScoreValueBottomText}>{cat.score}</Text>
                <Text style={styles.barCategorySubtitleBottomText}>
                  {isAr ? `إجابات\nصحيحة` : `Questions\nAnswered`}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  statsTabContentContainer: {
    width: "100%",
  },
  overviewStatsCard: {
    backgroundColor: "#EFF1F7",
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },
  overviewHeaderRow: {
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  overviewSummaryTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0F1035",
    lineHeight: 22,
  },
  highlightedStatsText: {
    color: "#6A5AE0",
    fontWeight: "700",
  },
  filterDropdownButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  filterDropdownText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#6A5AE0",
  },
  circularProgressOuterSection: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 24,
  },
  circularProgressTrack: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 10,
    borderColor: "#E2E5ED",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  circularProgressFillMask: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 10,
    borderColor: "#6A5AE0",
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    transform: [{ rotate: "45deg" }],
  },
  circularInnerContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  circularMainScoreNumber: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F1035",
  },
  circularSubTotalText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#8C8E9F",
  },
  circularProgressLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8C8E9F",
    marginTop: 2,
  },
  dualCountersContainer: {
    justifyContent: "space-between",
    gap: 12,
  },
  singleCounterBoxItem: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    justifyContent: "space-between",
  },
  counterTextContentSide: {
    flex: 1,
  },
  counterPrimaryValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0F1035",
  },
  counterSubLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8C8E9F",
    marginTop: 2,
  },
  counterIconBadgeBackground: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#EFF1F7",
    alignItems: "center",
    justifyContent: "center",
  },
  performanceChartCardContainer: {
    backgroundColor: "#6A5AE0",
    borderRadius: 24,
    padding: 20,
  },
  chartHeaderBlockRow: {
    justifyContent: "space-between",
    alignItems: "center",
  },
  chartMainTitleHeader: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  chartActionButtonIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  chartLegendIndicatorsRow: {
    marginTop: 16,
    gap: 16,
  },
  legendItemUnit: {
    alignItems: "center",
  },
  legendIndicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendItemUnitLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "rgba(255, 255, 255, 0.8)",
  },
  chartGraphMainBodyArea: {
    height: 200,
    marginTop: 24,
    position: "relative",
    justifyContent: "flex-end",
  },
  chartYAxisBackgroundLinesContainer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: "space-between",
  },
  chartYGridLineRow: {
    alignItems: "center",
    height: 14,
  },
  chartYAxisLabelText: {
    width: 36,
    fontSize: 11,
    fontWeight: "600",
    color: "rgba(255, 255, 255, 0.6)",
  },
  chartDashedGridLineSpacer: {
    flex: 1,
    height: 1,
    borderWidth: 0.5,
    borderColor: "rgba(255, 255, 255, 0.15)",
    borderStyle: "dashed",
  },
  chartBarsFlexOverlayContainer: {
    justifyContent: "space-around",
    alignItems: "flex-end",
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  individualBarWrapperColumn: {
    alignItems: "center",
    justifyContent: "flex-end",
    height: "100%",
    width: 60,
  },
  barVerticalTrackContainer: {
    width: 24,
    height: 130,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 8,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  barActiveColorFillHeight: {
    width: "100%",
    borderRadius: 8,
  },
  barScoreValueBottomText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 8,
  },
  barCategorySubtitleBottomText: {
    fontSize: 9,
    fontWeight: "500",
    color: "rgba(255, 255, 255, 0.5)",
    textAlign: "center",
    marginTop: 2,
    lineHeight: 12,
  },
});
