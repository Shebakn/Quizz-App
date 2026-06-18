import CountryDropdownCard from "@/components/settings/CountryDropdownCard";
import LanguageSelectorCard from "@/components/settings/LanguageSelectorCard";
import NameInputCard from "@/components/settings/NameInputCard";
import { Country } from "@/data/countries";
import { theme } from "@/theme";
import { User } from "@/types/user";
import { getUser, saveUser } from "@/utils/user-storage";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";
import Toast from "react-native-toast-message";

export default function SettingsScreen() {
  const [name, setName] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [language, setLanguage] = useState("en");
  const [isSaving, setIsSaving] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const colorScheme = useColorScheme();
  const isAr = language === "ar";
  const isDarkMode = colorScheme === "dark";

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const user = await getUser();
      if (!user) return;
      setName(user.name);
      setSelectedCountry(user.country);
      if (user.language) setLanguage(user.language);
    } catch (error) {
      showToast(
        "error",
        isAr ? "خطأ" : "Error",
        isAr ? "فشل في تحميل الإعدادات." : "Failed to load settings.",
      );
    }
  };

  // دالة موحدة ومختصرة لاستدعاء التوست الاحترافي بثيم النظام
  const showToast = (
    type: "success" | "error" | "info",
    title: string,
    message: string,
  ) => {
    Toast.show({
      type: type,
      text1: title,
      text2: message,
      position: "top",
      visibilityTime: 3500,
      props: { isAr: isAr, isDarkMode: isDarkMode },
    });
  };

  const handleSaveSettings = async (updatedLang?: string) => {
    const langToSave = updatedLang || language;
    const currentIsAr = updatedLang ? updatedLang === "ar" : isAr;

    if (name.trim().length < 3) {
      showToast(
        "error",
        currentIsAr ? "خطأ في التحقق" : "Validation Error",
        currentIsAr
          ? "يجب أن يكون الاسم 3 أحرف على الأقل."
          : "Name must be at least 3 characters long.",
      );
      return;
    }
    if (!selectedCountry) {
      showToast(
        "error",
        currentIsAr ? "خطأ في التحقق" : "Validation Error",
        currentIsAr ? "الرجاء اختيار الدولة." : "Please select a country.",
      );
      return;
    }

    setIsSaving(true);
    try {
      const user: User = {
        name: name.trim(),
        country: selectedCountry,
        language: langToSave,
      };

      await saveUser(user);

      // نُظهر رسالة النجاح بالتوست إذا كان الحفظ يدوياً بالزر
      if (!updatedLang) {
        showToast(
          "success",
          currentIsAr ? "تم بنجاح 🌟" : "Success 🌟",
          currentIsAr
            ? "تم تحديث إعداداتك بنجاح."
            : "Your settings have been updated successfully.",
        );
      }
    } catch (error) {
      showToast(
        "error",
        currentIsAr ? "خطأ" : "Error",
        currentIsAr ? "فشل في حفظ الإعدادات." : "Failed to save settings.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const toggleLanguage = async () => {
    const nextLang = language === "en" ? "ar" : "en";
    setLanguage(nextLang);
    await handleSaveSettings(nextLang);
  };

  return (
    <SafeAreaView
      style={[styles.screenContainer, { backgroundColor: theme.bgColor }]}
    >
      <View style={styles.decorativeCircleTop} />
      <View style={styles.decorativeCircleBottom} />

      {/* الهيدر */}
      <View
        style={[styles.header, { flexDirection: isAr ? "row-reverse" : "row" }]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Feather
            name={isAr ? "arrow-right" : "arrow-left"}
            size={24}
            color="#FFFFFF"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isAr ? "الإعدادات" : "Settings"}
        </Text>
        <View style={styles.placeholderButton} />
      </View>

      {/* الشيت الأبيض السفلي */}
      <View style={styles.whiteSheet}>
        <View style={styles.sheetIndicatorContainer}>
          <View style={styles.sheetIndicatorDot} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          nestedScrollEnabled={true}
        >
          <Text
            style={[
              styles.sectionTitle,
              { textAlign: isAr ? "right" : "left" },
            ]}
          >
            {isAr ? "ملف الحساب الشخصي" : "Account Profile"}
          </Text>

          {/* 1. كامبوننت حقل الاسم */}
          <NameInputCard name={name} setName={setName} isAr={isAr} />

          {/* 2. كامبوننت حقل الدولة */}
          <CountryDropdownCard
            selectedCountry={selectedCountry}
            setSelectedCountry={setSelectedCountry}
            isDropdownOpen={isDropdownOpen}
            setIsDropdownOpen={setIsDropdownOpen}
            isAr={isAr}
          />

          <Text
            style={[
              styles.sectionTitle,
              { textAlign: isAr ? "right" : "left" },
            ]}
          >
            {isAr ? "التفضيلات" : "Preferences"}
          </Text>

          {/* 3. كامبوننت تبديل اللغة */}
          <LanguageSelectorCard
            language={language}
            toggleLanguage={toggleLanguage}
            isAr={isAr}
          />

          {/* زر الحفظ */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.saveButton, isSaving && { opacity: 0.7 }]}
            onPress={() => handleSaveSettings()}
            disabled={isSaving}
          >
            <Text style={styles.saveButtonText}>
              {isSaving
                ? isAr
                  ? "جاري الحفظ..."
                  : "Saving..."
                : isAr
                  ? "حفظ التغييرات"
                  : "Save Changes"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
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
  header: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 24,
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
    opacity: 0.5,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#8C8E9F",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 12,
    marginTop: 8,
  },
  saveButton: {
    backgroundColor: "#6A5AE0",
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 24,
    shadowColor: "#6A5AE0",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
