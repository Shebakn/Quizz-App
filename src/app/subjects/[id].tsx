import UnitCard from "@/components/units/UnitCard"; // استدعاء الكامبوننت الجديد
import { subjectsData } from "@/data/subjects1";
import { unitsData } from "@/data/units1";
import { theme } from "@/theme";
import { getUser } from "@/utils/user-storage";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function UnitsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [currentLang, setCurrentLang] = useState<"ar" | "en">("en");

  useFocusEffect(
    useCallback(() => {
      async function fetchUserLang() {
        try {
          const userData = await getUser();
          setCurrentLang(userData?.language === "ar" ? "ar" : "en");
        } catch (error) {
          console.log("Error fetching user language in units:", error);
        }
      }
      fetchUserLang();
    }, []),
  );

  const currentSubject = subjectsData.find((sub) => sub.id === id);

  const filteredUnits = id
    ? unitsData
        .filter((unit) => unit.subjectId === id)
        .map((unit, index) => ({
          ...unit,
          progress: index === 0 ? 0.75 : index === 1 ? 0.4 : 0,
          points: index === 0 ? 150 : index === 1 ? 60 : 0,
        }))
    : [];

  return (
    <View style={[styles.screenContainer, { backgroundColor: theme.bgColor }]}>
      {/* هيدر الشاشة */}
      <View
        style={[
          styles.headerContainer,
          { flexDirection: currentLang === "ar" ? "row-reverse" : "row" },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Feather
            name={currentLang === "ar" ? "arrow-right" : "arrow-left"}
            size={24}
            color="#FFFFFF"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {currentSubject
            ? currentSubject[currentLang]?.title
            : currentLang === "en"
              ? "Learning Units"
              : "الوحدات التعليمية"}
        </Text>
        <View style={styles.placeholderButton} />
      </View>

      {/* الشيت السفلي الأبيض */}
      <View style={styles.whiteSheet}>
        <View style={styles.sectionContainer}>
          <View
            style={[
              styles.headerRow,
              { flexDirection: currentLang === "ar" ? "row-reverse" : "row" },
            ]}
          >
            <Text style={styles.sectionTitle}>
              {currentLang === "en" ? "Modules" : "الوحدات"}
            </Text>
            <Text style={styles.seeAllText}>
              {currentLang === "en"
                ? `Total: ${filteredUnits.length}`
                : `الإجمالي: ${filteredUnits.length}`}
            </Text>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listScroll}
          >
            {filteredUnits.length > 0 ? (
              filteredUnits.map((unit) => (
                <UnitCard
                  key={unit.id}
                  unit={unit}
                  localizedUnit={unit[currentLang]}
                  currentLang={currentLang}
                  onPress={() =>
                    router.push({ pathname: `/quizzes/${unit.id}` })
                  }
                />
              ))
            ) : (
              <View style={styles.emptyContainer}>
                <MaterialCommunityIcons
                  name="folder-open-outline"
                  size={48}
                  color="#8C8E9F"
                />
                <Text style={styles.emptyText}>
                  {currentLang === "en"
                    ? "No units available for this subject yet."
                    : "لا توجد وحدات متاحة لهذه المادة بعد."}
                </Text>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    paddingTop: 20,
  },
  headerContainer: {
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingBottom: 20,
    height: 60,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    flex: 1,
    textAlign: "center",
  },
  placeholderButton: {
    width: 40,
  },
  whiteSheet: {
    flex: 1,
    backgroundColor: "#EFF1F7",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: "hidden",
  },
  sectionContainer: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 20,
  },
  headerRow: {
    alignItems: "center",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#0F1035",
  },
  seeAllText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#8C8E9F",
  },
  listScroll: {
    paddingBottom: 60,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 14,
    color: "#8C8E9F",
    fontWeight: "600",
    marginTop: 12,
    textAlign: "center",
  },
});
