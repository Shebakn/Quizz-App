import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { User } from "@/types/user";
import { saveUser } from "@/utils/user-storage";

import { Country, countries } from "@/data/countries";
// استيراد الـ Image الذكية من Expo لدعم الـ SVG تلقائياً دون مشاكل الـ Component
import { Image } from "expo-image";

const Welcome = () => {
  const [name, setName] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleContinue = async () => {
    const trimmedName = name.trim();

    if (trimmedName === "") {
      setErrorMessage("الرجاء إدخال اسمك للمتابعة");
      return;
    }

    if (trimmedName.length < 3) {
      setErrorMessage("يجب أن يكون الاسم مكونًا من 3 أحرف على الأقل");
      return;
    }

    if (!selectedCountry) {
      setErrorMessage("الرجاء اختيار بلدك");
      return;
    }

    try {
      const user: User = {
        name: trimmedName,
        country: selectedCountry,
      };

      await saveUser(user);

      setErrorMessage("");
      router.replace("/home");
    } catch (error) {
      Alert.alert("خطأ", "حدث خطأ ما أثناء حفظ بياناتك.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logoText}>تطبيق الاختبارات</Text>
        <Text style={styles.welcomeText}>مرحباً بك! دعنا نتعرف عليك أكثر.</Text>

        <View style={styles.inputContainer}>
          {/* حقل إدخال الاسم */}
          <TextInput
            style={[
              styles.input,
              errorMessage && name.trim() === ""
                ? styles.inputErrorBorder
                : null,
            ]}
            placeholder="أدخل اسمك هنا"
            placeholderTextColor="#B0A8F3"
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (errorMessage) setErrorMessage("");
            }}
            autoCapitalize="words"
            autoCorrect={false}
          />

          {/* حقل اختيار البلد يدعم RTL */}
          <TouchableOpacity
            style={[
              styles.dropdownButton,
              errorMessage && !selectedCountry ? styles.inputErrorBorder : null,
            ]}
            activeOpacity={0.8}
            onPress={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <View style={styles.dropdownRightSection}>
              {selectedCountry ? (
                // استخدام كامبوننت Image من expo-image لعرض الـ SVG بسلاسة
                <Image
                  source={selectedCountry.flagSource}
                  style={styles.flagIcon}
                  contentFit="contain"
                />
              ) : (
                <Feather name="globe" size={20} color="#B0A8F3" />
              )}
              <Text
                style={[
                  styles.dropdownButtonText,
                  { color: selectedCountry ? "#FFFFFF" : "#B0A8F3" },
                ]}
              >
                {selectedCountry ? selectedCountry.name : "اختر بلدك"}
              </Text>
            </View>
            <Feather
              name={isDropdownOpen ? "chevron-up" : "chevron-down"}
              size={20}
              color="#B0A8F3"
            />
          </TouchableOpacity>

          {/* القائمة المنسدلة عند النقر */}
          {isDropdownOpen && (
            <View style={styles.dropdownMenu}>
              <ScrollView nestedScrollEnabled={true} style={{ maxHeight: 180 }}>
                {countries.map((country) => (
                  <TouchableOpacity
                    key={country.id}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedCountry(country);
                      setIsDropdownOpen(false);
                      if (errorMessage) setErrorMessage("");
                    }}
                  >
                    {/* عرض الـ SVG داخل القائمة بدون التسبب بأخطاء ريندر */}
                    <Image
                      source={country.flagSource}
                      style={styles.flagIcon}
                      contentFit="contain"
                    />
                    <Text style={styles.dropdownItemText}>
                      {country.nameAr}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}

          {/* نص الخطأ */}
          {errorMessage ? (
            <Text style={styles.errorText}>{errorMessage}</Text>
          ) : null}
        </View>

        {/* زر المتابعة */}
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>متابعة</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6A5AE0",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
    bottom: 30,
  },
  logoText: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 5,
  },
  welcomeText: {
    fontSize: 18,
    color: "#D6D1FF",
    textAlign: "center",
    marginBottom: 40,
  },
  inputContainer: {
    marginBottom: 25,
    zIndex: 999,
    position: "relative",
  },
  input: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    color: "#FFFFFF",
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 20,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    textAlign: "center",
    marginBottom: 16,
  },
  dropdownButton: {
    flexDirection: "row-reverse", // قلب الاتجاه ليناسب اللغة العربية
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dropdownRightSection: {
    flexDirection: "row-reverse", // قلب اتجاه الأيقونة والنص بالداخل
    alignItems: "center",
  },
  dropdownButtonText: {
    fontSize: 16,
    marginRight: 12, // تغيير الهامش ليكون على اليمين بدلاً من اليسار
    fontWeight: "500",
  },
  flagIcon: {
    width: 24,
    height: 18,
    borderRadius: 2,
  },
  dropdownMenu: {
    position: "absolute",
    top: 130,
    left: 0,
    right: 0,
    backgroundColor: "#5243CC",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    paddingVertical: 5,
    maxHeight: 190,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  dropdownItem: {
    flexDirection: "row-reverse", // دعم الـ RTL داخل عناصر القائمة
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  dropdownItemText: {
    color: "#FFFFFF",
    fontSize: 16,
    marginRight: 12, // تعديل الهامش لليمين
  },
  inputErrorBorder: {
    borderColor: "#FF4D4D",
    backgroundColor: "rgba(255, 77, 77, 0.1)",
  },
  errorText: {
    color: "#FFD3D3",
    fontSize: 14,
    textAlign: "center",
    marginTop: 12,
    fontWeight: "500",
  },
  continueButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingVertical: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  continueButtonText: {
    color: "#6A5AE0",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default Welcome;
