import * as NavigationBar from "expo-navigation-bar";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
// استيراد حاوية التوست الرئيسية
import Toast from "react-native-toast-message";

export default function RootLayout() {
  useEffect(() => {
    async function setup() {
      // إخفاء شريط التنقل السفلي الخاص بنظام الأندرويد
      await NavigationBar.setVisibilityAsync("hidden");
    }

    setup();
  }, []);

  return (
    <>
      <StatusBar style="dark" />

      {/* إضافة screenOptions لإخفاء الهيدر الافتراضي عن جميع شاشات الستاك */}
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
      </Stack>

      {/* وضع حاوية التوست في نهاية الملف لتظهر كطبقة علوية فوق كل الشاشات */}
      <Toast />
    </>
  );
}
