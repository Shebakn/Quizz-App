import { Feather } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// استيراد أدوات التخزين المحلي
import { deleteUser, getUser } from "@/utils/user-storage";

export default function DetailsTab() {
  // حالة إدارة اللغة الحالية ديناميكياً من اللوكال ستورج
  const [currentLang, setCurrentLang] = useState<"ar" | "en">("ar");

  // بيانات المستخدم (يمكنك جلبها ديناميكياً لاحقاً من الـ storage)
  const userInfo = {
    email: "madelyn.dias@example.com",
    phone: "+966 50 123 4567",
    joinedDate: "أكتوبر 2025",
    joinedDateEn: "October 2025",
  };

  // جلب لغة المستخدم فور التركيز على التاب لقراءة التفضيلات
  useFocusEffect(
    useCallback(() => {
      async function fetchUserLang() {
        try {
          const userData = await getUser();
          if (userData?.language === "en") {
            setCurrentLang("en");
          } else {
            setCurrentLang("ar"); // افتراضي عربي بناءً على طلبك
          }
        } catch (error) {
          console.log("Error fetching language in DetailsTab:", error);
        }
      }
      fetchUserLang();
    }, []),
  );

  // دالة التعامل مع تسجيل الخروج
  const handleLogout = () => {
    const title = currentLang === "en" ? "Log Out" : "تسجيل الخروج";
    const message =
      currentLang === "en"
        ? "Are you sure you want to log out?"
        : "هل أنت متأكد أنك تريد تسجيل الخروج؟";
    const cancelText = currentLang === "en" ? "Cancel" : "إلغاء";
    const confirmText = currentLang === "en" ? "Log Out" : "خروج";

    Alert.alert(title, message, [
      { text: cancelText, style: "cancel" },
      {
        text: confirmText,
        style: "destructive",
        onPress: async () => {
          try {
            await deleteUser(); // استدعاء دالة مسح بيانات المستخدم من الستورج
            router.replace("/welcome"); // توجيهه لصفحة الترحيب / تسجيل الدخول
          } catch (error) {
            Alert.alert(
              currentLang === "en" ? "Error" : "خطأ",
              currentLang === "en"
                ? "Something went wrong"
                : "حدث خطأ ما أثناء تسجيل الخروج",
            );
          }
        },
      },
    ]);
  };

  const isAr = currentLang === "ar";

  return (
    <View style={styles.detailsContainer}>
      {/* سكشن معلومات الحساب */}
      <Text
        style={[styles.sectionTitle, { textAlign: isAr ? "right" : "left" }]}
      >
        {isAr ? "معلومات الحساب" : "Account Information"}
      </Text>

      <View style={styles.infoCard}>
        {/* سطر البريد الإلكتروني */}
        <View
          style={[
            styles.infoRow,
            { flexDirection: isAr ? "row-reverse" : "row" },
          ]}
        >
          <View
            style={[
              styles.iconBackground,
              isAr ? { marginLeft: 14 } : { marginRight: 14 },
            ]}
          >
            <Feather name="mail" size={18} color="#6A5AE0" />
          </View>
          <View
            style={[
              styles.textContainer,
              { alignItems: isAr ? "flex-end" : "flex-start" },
            ]}
          >
            <Text style={styles.infoLabel}>
              {isAr ? "البريد الإلكتروني" : "EMAIL"}
            </Text>
            <Text style={styles.infoValue}>{userInfo.email}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* سطر رقم الهاتف */}
        <View
          style={[
            styles.infoRow,
            { flexDirection: isAr ? "row-reverse" : "row" },
          ]}
        >
          <View
            style={[
              styles.iconBackground,
              isAr ? { marginLeft: 14 } : { marginRight: 14 },
            ]}
          >
            <Feather name="phone" size={18} color="#6A5AE0" />
          </View>
          <View
            style={[
              styles.textContainer,
              { alignItems: isAr ? "flex-end" : "flex-start" },
            ]}
          >
            <Text style={styles.infoLabel}>
              {isAr ? "رقم الهاتف" : "PHONE"}
            </Text>
            <Text style={styles.infoValue}>{userInfo.phone}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* سطر تاريخ الانضمام */}
        <View
          style={[
            styles.infoRow,
            { flexDirection: isAr ? "row-reverse" : "row" },
          ]}
        >
          <View
            style={[
              styles.iconBackground,
              isAr ? { marginLeft: 14 } : { marginRight: 14 },
            ]}
          >
            <Feather name="calendar" size={18} color="#6A5AE0" />
          </View>
          <View
            style={[
              styles.textContainer,
              { alignItems: isAr ? "flex-end" : "flex-start" },
            ]}
          >
            <Text style={styles.infoLabel}>
              {isAr ? "عضو منذ" : "MEMBER SINCE"}
            </Text>
            <Text style={styles.infoValue}>
              {isAr ? userInfo.joinedDate : userInfo.joinedDateEn}
            </Text>
          </View>
        </View>
      </View>

      {/* سكشن الإعدادات والإجراءات */}
      <Text
        style={[styles.sectionTitle, { textAlign: isAr ? "right" : "left" }]}
      >
        {isAr ? "التفضيلات" : "Preferences"}
      </Text>

      {/* زر تعديل البروفايل */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          styles.actionButton,
          { flexDirection: isAr ? "row-reverse" : "row" },
        ]}
      >
        <View
          style={[
            styles.actionContent,
            { flexDirection: isAr ? "row-reverse" : "row" },
          ]}
        >
          <View
            style={[
              styles.iconBackground,
              { backgroundColor: "#EFF1F7" },
              isAr ? { marginLeft: 14 } : { marginRight: 14 },
            ]}
          >
            <Feather name="user" size={18} color="#0F1035" />
          </View>
          <Text style={styles.actionText}>
            {isAr ? "تعديل الملف الشخصي" : "Edit Profile"}
          </Text>
        </View>
        <Feather
          name={isAr ? "chevron-left" : "chevron-right"}
          size={18}
          color="#8C8E9F"
        />
      </TouchableOpacity>

      {/* زر إعدادات الإشعارات */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          styles.actionButton,
          { flexDirection: isAr ? "row-reverse" : "row" },
        ]}
      >
        <View
          style={[
            styles.actionContent,
            { flexDirection: isAr ? "row-reverse" : "row" },
          ]}
        >
          <View
            style={[
              styles.iconBackground,
              { backgroundColor: "#EFF1F7" },
              isAr ? { marginLeft: 14 } : { marginRight: 14 },
            ]}
          >
            <Feather name="bell" size={18} color="#0F1035" />
          </View>
          <Text style={styles.actionText}>
            {isAr ? "إعدادات الإشعارات" : "Notification Settings"}
          </Text>
        </View>
        <Feather
          name={isAr ? "chevron-left" : "chevron-right"}
          size={18}
          color="#8C8E9F"
        />
      </TouchableOpacity>

      {/* زر تسجيل الخروج الفاخر */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          styles.actionButton,
          styles.logoutButton,
          { flexDirection: isAr ? "row-reverse" : "row" },
        ]}
        onPress={handleLogout}
      >
        <View
          style={[
            styles.actionContent,
            { flexDirection: isAr ? "row-reverse" : "row" },
          ]}
        >
          <View
            style={[
              styles.iconBackground,
              { backgroundColor: "#FFD2D7" },
              isAr ? { marginLeft: 14 } : { marginRight: 14 },
            ]}
          >
            <Feather name="log-out" size={18} color="#FF5376" />
          </View>
          <Text style={[styles.actionText, { color: "#FF5376" }]}>
            {isAr ? "تسجيل الخروج" : "Log Out"}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  detailsContainer: {
    width: "100%",
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#8C8E9F",
    marginBottom: 12,
    marginTop: 8,
    letterSpacing: 0.5,
  },
  infoCard: {
    backgroundColor: "#EFF1F7",
    borderRadius: 24,
    padding: 16,
    marginBottom: 24,
  },
  infoRow: {
    alignItems: "center",
    paddingVertical: 6,
  },
  iconBackground: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8C8E9F",
    letterSpacing: 0.3,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F1035",
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(140, 142, 159, 0.1)",
    marginVertical: 12,
  },
  actionButton: {
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EFF1F7",
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  actionContent: {
    alignItems: "center",
  },
  actionText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F1035",
  },
  logoutButton: {
    borderColor: "#FFD2D7",
    marginTop: 12,
    backgroundColor: "#FFF9FA",
  },
});
